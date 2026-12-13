
const express = require("express");
const router = express.Router();

const {
  createReservation,
  getMyReservations,
  getReservations,
  updateReservationStatus,
  cancelMyReservation,
} = require("../controllers/reservationController");

const { protectAdmin } = require("../middleware/authMiddleware");
const { protectCustomer } = require("../middleware/customerAuthMiddleware");

const optionalCustomerAuth = require(
  "../middleware/optionalCustomerAuth"
);

// Public booking with optional customer authentication
router.post("/", optionalCustomerAuth, createReservation);

// Customer reservation history
router.get("/my-reservations", protectCustomer, getMyReservations);

router.patch(
  "/my-reservations/:id/cancel",
  protectCustomer,
  cancelMyReservation
);

// Admin reservation management
router.get("/", protectAdmin, getReservations);
router.patch("/:id/status", protectAdmin, updateReservationStatus);

module.exports = router;
