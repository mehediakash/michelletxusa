const mongoose = require("mongoose");

const AmenitiesCardSchema = new mongoose.Schema({
  resident: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true }, // USD, e.g., 500
  bonusAmount: { type: Number, default: 0 }, // 5% or 10% for higher tiers
  totalAmount: { type: Number, required: true }, // amount + bonus
  paymentIntentId: { type: String, required: true },
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("AmenitiesCard", AmenitiesCardSchema);
