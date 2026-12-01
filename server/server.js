require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./models/Product");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const {
  authRouter,
  requireAccount,
  requireAdmin,
  requireClientOrigin,
} = require("./routes/auth");

const app = express();
if (!process.env.SESSION_SECRET) {
  throw new Error("Set SESSION_SECRET in server/.env.");
}

app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "16kb" }));

app.use(
  session({
    name: "sb_session",
    secret: process.env.SESSION_SECRET,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 8 * 60 * 60 * 1000,
    },
  }),
);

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

      console.error(error);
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
