
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      minlength: 2,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
customerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Customer",
  default: null,
},
    reservationDate: {
      type: Date,
      required: [true, "Reservation date is required"],
    },

    reservationTime: {
      type: String,
      required: [true, "Reservation time is required"],
    },

    guests: {
      type: Number,
      required: true,
      min: 1,
      max: 20,
    },

    specialRequests: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Rejected", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);
