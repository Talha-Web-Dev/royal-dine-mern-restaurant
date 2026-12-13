const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
  getMyOrderById
} = require("../controllers/orderController");

const { protectAdmin } = require("../middleware/authMiddleware");
const { protectCustomer } = require("../middleware/customerAuthMiddleware");
const optionalCustomerAuth = require("../middleware/optionalCustomerAuth");


// Public checkout, optionally linked to customer
router.post("/", optionalCustomerAuth, createOrder);

// Customer-only route
router.get("/my-orders", protectCustomer, getMyOrders);

router.get(
  "/my-orders/:id",
  protectCustomer,
  getMyOrderById
);

// Admin-only routes
router.get("/", protectAdmin, getOrders);
router.get("/:id", protectAdmin, getOrderById);
router.patch("/:id/status", protectAdmin, updateOrderStatus);

module.exports = router;
