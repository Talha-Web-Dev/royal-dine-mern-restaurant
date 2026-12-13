
const mongoose = require("mongoose");
const Reservation = require("../models/Reservation");

// Create a new reservation
const createReservation = async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      reservationDate,
      reservationTime,
      guests,
      specialRequests,
    } = req.body;

    // Validate required fields
    if (
      !customerName ||
      !email ||
      !phone ||
      !reservationDate ||
      !reservationTime ||
      guests === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required reservation details.",
      });
    }

    // Validate customer name
    if (customerName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Customer name must contain at least 2 characters.",
      });
    }

    // Validate email
    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate phone
    if (!/^[+0-9\s()-]{7,20}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number.",
      });
    }

    // Validate date format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(reservationDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation date.",
      });
    }

    const date = new Date(`${reservationDate}T00:00:00.000Z`);

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== reservationDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid reservation date.",
      });
    }

    // Validate time format: HH:mm
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(reservationTime)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid reservation time.",
      });
    }

    // Interpret reservation time as Pakistan Standard Time (UTC+05:00)
    const bookingDateTime = new Date(
      `${reservationDate}T${reservationTime}:00+05:00`
    );

    if (bookingDateTime <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please select a future reservation date and time.",
      });
    }

    // Validate number of guests
    const guestCount = Number(guests);

    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 20
    ) {
      return res.status(400).json({
        success: false,
        message: "Guests must be between 1 and 20.",
      });
    }

    // Prevent duplicate bookings by the same email for the same slot
    const existingReservation = await Reservation.findOne({
      email: normalizedEmail,
      reservationDate: date,
      reservationTime,
      status: { $in: ["Pending", "Confirmed"] },
    });

    if (existingReservation) {
      return res.status(409).json({
        success: false,
        message: "You already have a reservation for this date and time.",
      });
    }

    // Create reservation
   const reservation = await Reservation.create({
  customerId: req.customer?._id || req.customer?.id || null,
  customerName: customerName.trim(),
  email: normalizedEmail,
  phone: phone.trim(),
  reservationDate: date,
  reservationTime,
  guests: guestCount,
  specialRequests: specialRequests?.trim() || "",
});
    return res.status(201).json({
      success: true,
      message: "Reservation request submitted successfully.",
      data: reservation,
    });
  } catch (error) {
    console.error("Create Reservation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create reservation.",
    });
  }
};

// Get reservations belonging to logged-in customer
const getMyReservations = async (req, res) => {
  try {
    const customerId = req.customer?._id || req.customer?.id;

    if (!customerId) {
      return res.status(401).json({
        success: false,
        message: "Customer authentication required.",
      });
    }

    const reservations = await Reservation.find({
      customerId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    console.error("Get Customer Reservations Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve your reservations.",
    });
  }
};

const cancelMyReservation = async (req, res) => {
  try {
    const { id } = req.params;

    const customerId = req.customer?._id || req.customer?.id;

    if (!customerId) {
      return res.status(401).json({
        success: false,
        message: "Please log in to cancel your reservation.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation ID.",
      });
    }

    // Find the reservation belonging to this customer only.
    const reservation = await Reservation.findOne({
      _id: id,
      customerId,
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    // Only Pending and Confirmed reservations can be cancelled.
    if (!["Pending", "Confirmed"].includes(reservation.status)) {
      return res.status(400).json({
        success: false,
        message: `A ${reservation.status} reservation cannot be cancelled.`,
      });
    }

    reservation.status = "Cancelled";
    await reservation.save();

    return res.status(200).json({
      success: true,
      message: "Your reservation has been cancelled successfully.",
      data: reservation,
    });
  } catch (error) {
    console.error("Customer reservation cancellation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to cancel your reservation.",
    });
  }
};

// Get all reservations (admin)
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    console.error("Get Reservations Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve reservations.",
    });
  }
};

// Update reservation status (admin)
const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation ID.",
      });
    }

    const allowedStatuses = [
      "Confirmed",
      "Rejected",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation status.",
      });
    }

    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    // Only Pending reservations can be confirmed or rejected.
    if (
      reservation.status !== "Pending" &&
      !(reservation.status === "Confirmed" && status === "Cancelled")
    ) {
      return res.status(400).json({
        success: false,
        message: `A ${reservation.status} reservation cannot be changed to ${status}.`,
      });
    }

    reservation.status = status;
    await reservation.save();

    return res.status(200).json({
      success: true,
      message: `Reservation ${status.toLowerCase()} successfully.`,
      data: reservation,
    });
  } catch (error) {
    console.error("Update reservation status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update reservation status.",
    });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  getReservations,
  updateReservationStatus,
  cancelMyReservation,
};