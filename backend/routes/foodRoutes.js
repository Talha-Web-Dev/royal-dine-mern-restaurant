
const express = require("express");
const router = express.Router();

const {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} = require("../controllers/foodController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getFoods);
router.get("/:id", getFoodById);

// Admin-only routes
router.post("/", protectAdmin, createFood);
router.put("/:id", protectAdmin, updateFood);
router.delete("/:id", protectAdmin, deleteFood);

module.exports = router;
