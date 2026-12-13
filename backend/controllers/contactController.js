
const ContactMessage = require("../models/ContactMessage");

const createContactMessage = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
    } = req.body;

    // Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !subject?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate lengths
    if (
      name.trim().length > 80 ||
      email.trim().length > 120 ||
      (phone && phone.trim().length > 25) ||
      subject.trim().length > 120 ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    const contactMessage = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || "",
      subject: subject.trim(),
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: {
        id: contactMessage._id,
      },
    });

  } catch (error) {
    console.error("Contact Message Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while sending your message.",
    });
  }
};


// GET all contact messages
const getContactMessages = async (req, res) => {
  try {
    const {
      status,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (
      status &&
      ["new", "read", "replied", "archived"].includes(status)
    ) {
      filter.status = status;
    }

    if (search?.trim()) {
      const keyword = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: keyword, $options: "i" } },
        { email: { $regex: keyword, $options: "i" } },
        { subject: { $regex: keyword, $options: "i" } },
      ];
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(
      50,
      Math.max(1, Number(limit) || 10)
    );

    const total = await ContactMessage.countDocuments(filter);

    const messages = await ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize)
      .lean();

    res.status(200).json({
      success: true,
      data: messages,
      pagination: {
        total,
        page: currentPage,
        pages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Get Contact Messages:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch contact messages.",
    });
  }
};

// GET message statistics
const getContactMessageStats = async (req, res) => {
  try {
    const [total, newMessages, read, replied, archived] =
      await Promise.all([
        ContactMessage.countDocuments(),
        ContactMessage.countDocuments({ status: "new" }),
        ContactMessage.countDocuments({ status: "read" }),
        ContactMessage.countDocuments({ status: "replied" }),
        ContactMessage.countDocuments({ status: "archived" }),
      ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        new: newMessages,
        read,
        replied,
        archived,
      },
    });
  } catch (error) {
    console.error("Contact Statistics:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch message statistics.",
    });
  }
};

// GET single message
const getContactMessageById = async (req, res) => {
  try {
    const contactMessage = await ContactMessage.findById(
      req.params.id
    );

    if (!contactMessage) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: contactMessage,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid contact message ID.",
    });
  }
};

// UPDATE message status
const updateContactMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "new",
      "read",
      "replied",
      "archived",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid message status.",
      });
    }

    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message status updated successfully.",
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update message status.",
    });
  }
};

// DELETE message
const deleteContactMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(
      req.params.id
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid contact message ID.",
    });
  }
};

module.exports = {
  createContactMessage,
  getContactMessages,
  getContactMessageStats,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
};


