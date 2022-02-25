const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    captureID: { type: String, trim: true },
    email: { type: String, trim: true },
    theme: { type: String, trim: true },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
