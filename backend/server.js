
const dns = require("node:dns");

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);


const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/db");
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const app = express();
const contactRoutes = require("./routes/contactRoutes");


app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/reservations", reservationRoutes);

app.use("/api/customers", customerRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Royal Dine API is running!",
  });
});

app.use("/api/foods", foodRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup failed. Verify MongoDB Atlas is active and the URI hostname, DNS, and network access are correct.");
    process.exitCode = 1;
  }
};

startServer();
