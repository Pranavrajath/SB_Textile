const mongoose = require("mongoose");

const refreshSessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  accountId: { type: mongoose.Schema.Types.ObjectId, required: true },
  role: { type: String, enum: ["admin", "user"], required: true },
  expiresAt: { type: Date, required: true, expires: 0 },
});

module.exports = mongoose.model("RefreshSession", refreshSessionSchema);
