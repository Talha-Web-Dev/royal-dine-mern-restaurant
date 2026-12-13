
const express = require("express");

const router = express.Router();

const {
  createContactMessage,
  getContactMessages,
  getContactMessageStats,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
} = require("../controllers/contactController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public route
router.post("/", createContactMessage);

// Protected admin routes
router.get("/admin/stats", protectAdmin, getContactMessageStats);
router.get("/admin", protectAdmin, getContactMessages);
router.get("/admin/:id", protectAdmin, getContactMessageById);

router.patch(
  "/admin/:id/status",
  protectAdmin,
  updateContactMessageStatus
);

router.delete(
  "/admin/:id",
  protectAdmin,
  deleteContactMessage
);

module.exports = router;
