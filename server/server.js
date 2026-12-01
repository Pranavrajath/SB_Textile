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

async function saveProduct(req, res) {
  const { id } = req.params;
  const { name, category, price, unit, image, sizes } = req.body ?? {};

  if (id && !mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: "Invalid product ID." });
  }

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !["meter", "piece", "set"].includes(unit)
  ) {
    return res
      .status(400)
      .json({
        message: "Enter a name, category, valid price and selling unit.",
      });
  }

  if (
    (image !== undefined && typeof image !== "string") ||
    (sizes !== undefined &&
      (!Array.isArray(sizes) || sizes.some((size) => typeof size !== "string")))
  ) {
    return res
      .status(400)
      .json({ message: "Enter valid image and size fields." });
  }

  const fields = { name, category, price, unit };
  if (image !== undefined) fields.image = image;
  if (sizes !== undefined) fields.sizes = sizes;

  try {
    if (!id) {
      const product = await Product.create(fields);
      return res.status(201).json(product);
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: fields },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    return res.json(product);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    console.error("Product save failed:", error);
    return res.status(500).json({ message: "Could not save the product." });
  }
}

const adminOnly = [requireClientOrigin, requireAccount, requireAdmin];
app.post("/api/products", adminOnly, saveProduct);
app.patch("/api/products/:id", adminOnly, saveProduct);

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
