
const express = require("express");
const router = express.Router();

const {
  registerCustomer,
  loginCustomer,
  getCustomerProfile,
  updateCustomerProfile,
  changeCustomerPassword,
} = require("../controllers/customerController");

const {
  protectCustomer,
} = require("../middleware/customerAuthMiddleware");

// Public customer routes
router.post("/register", registerCustomer);
router.post("/login", loginCustomer);

// Protected customer routes
router.get("/me", protectCustomer, getCustomerProfile);
router.patch("/me", protectCustomer, updateCustomerProfile);

router.patch(
  "/change-password",
  protectCustomer,
  changeCustomerPassword
);

module.exports = router;
