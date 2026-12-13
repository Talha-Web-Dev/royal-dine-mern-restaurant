
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Food = require("../models/Food");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const customerId = req.customer?.id || null;
    const {
      customer,
      deliveryAddress,
      items,
      notes,
    } = req.body;

    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.phone ||
      !deliveryAddress
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all customer and delivery details.",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty.",
      });
    }

    // Validate item IDs and quantities
    for (const item of items) {
      if (
        !mongoose.isValidObjectId(item.foodId) ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1 ||
        Number(item.quantity) > 99
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid food item or quantity.",
        });
      }
    }

    // Fetch actual food records from MongoDB
    const foodIds = [...new Set(items.map((item) => item.foodId))];

    const foods = await Food.find({
      _id: { $in: foodIds },
      isAvailable: true,
    });

    if (foods.length !== foodIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more food items are unavailable.",
      });
    }

    // Calculate prices on the server
    const orderItems = items.map((item) => {
      const food = foods.find(
        (food) => food._id.toString() === item.foodId
      );

      return {
        food: food._id,
        name: food.name,
        price: food.price,
        quantity: Number(item.quantity),
        image: food.image || "",
      };
    });

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Keep delivery fee at zero until your delivery policy is decided
    const deliveryFee = 0;
    const total = subtotal + deliveryFee;

    const orderNumber = `RD-${Date.now()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

   const order = await Order.create({
  customerId,
  orderNumber,
  customer: {
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
  },
  deliveryAddress,
  items: orderItems,
  subtotal,
  deliveryFee,
  total,
  paymentMethod: "Cash on Delivery",
  notes,
});

    res.status(201).json({
      success: true,
      message: "Your order has been placed successfully.",
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET orders for the authenticated customer
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.customer.id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL ORDERS
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE ORDER
const getOrderById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Preparing",
      "Ready",
      "Delivered",
      "Cancelled",
    ];

    const { orderStatus } = req.body;

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated.",
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


//GET MY ORDERS

const getMyOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!require("mongoose").Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: id,
      customerId: req.customer.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch order details.",
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
  getMyOrderById,
  
};
