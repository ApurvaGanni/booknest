
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [
    {
      book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
      quantity: Number
    }
  ],
  totalPrice: Number,
  status: { type: String, default: "Processing" }
});

module.exports = mongoose.model("Order", orderSchema);
