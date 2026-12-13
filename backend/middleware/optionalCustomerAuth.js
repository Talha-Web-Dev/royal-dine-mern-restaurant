const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const optionalCustomerAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    req.customer = null;
    return next();
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.CUSTOMER_JWT_SECRET
    );

    if (decoded.type !== "customer" || decoded.role !== "customer") {
      req.customer = null;
      return next();
    }

    const customer = await Customer.findById(decoded.id).select(
      "name email phone"
    );

    req.customer = customer
      ? {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
        }
      : null;

    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired customer token.",
    });
  }
};

module.exports = optionalCustomerAuth;