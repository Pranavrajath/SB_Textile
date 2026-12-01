require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const Product = require("./models/Product");
const {
  authRouter,
  requireAccount,
  requireAdmin,
  requireClientOrigin,
} = require("./routes/auth");

const app = express();

if (!process.env.CLIENT_ORIGIN) {
  throw new Error("Set CLIENT_ORIGIN in server/.env.");
}

app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

app.use("/api/auth", authRouter);

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("GET /api/products failed:", error);
    res.status(500).json({ message: "Could not load products." });
  }
});

app.post(
  "/api/products",
  requireClientOrigin,
  requireAccount,
  requireAdmin,
  async (req, res) => {
    try {
      const { name, category, price, unit } = req.body ?? {};

      if (typeof price !== "number" || !Number.isFinite(price)) {
        return res.status(400).json({ message: "Price must be a number." });
      }

      const product = await Product.create({ name, category, price, unit });
      res.status(201).json(product);
    } catch (error) {
      if (error.name === "ValidationError") {
        return res.status(400).json({ message: error.message });
      }

      console.error("POST /api/products failed:", error);
      res.status(500).json({ message: "Could not save the product." });
    }
  },
);

async function start() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB host:", mongoose.connection.host);
  console.log("MongoDB port:", mongoose.connection.port);
  console.log("Database:", mongoose.connection.name);
  console.log("Collection:", Product.collection.name);
  console.log("Product count:", await Product.countDocuments({}));

  const port = Number(process.env.PORT || 5000);
  app.listen(port, "127.0.0.1", () => {
    console.log(`MongoDB connected. API running at http://127.0.0.1:${port}`);
  });
}

start().catch((error) => {
  console.error("Could not start the server:", error.message);
  process.exitCode = 1;
});