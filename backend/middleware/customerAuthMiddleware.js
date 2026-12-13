
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const protectCustomer = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.CUSTOMER_JWT_SECRET
    );

    if (
      decoded.type !== "customer" ||
      decoded.role !== "customer"
    ) {
      return res.status(403).json({
        success: false,
        message: "Customer access only.",
      });
    }

    const customer = await Customer.findById(decoded.id).select(
      "name email phone"
    );

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: "Customer account not found.",
      });
    }

    req.customer = {
      id: customer._id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired customer token.",
    });
  }
};

module.exports = { protectCustomer };
