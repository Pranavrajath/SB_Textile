const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    unit: {
      type: String,
      enum: ["meter", "piece", "set"],
      required: true,
    },
    sizes: { type: [String], default: [] },
    image: { type: String, trim: true },
    rating: { type: Number, min: 0, max: 5 },
    ratingCount: { type: Number, min: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
