// src/models/UserMeta.js
const mongoose = require("mongoose");

const userMetaSchema = new mongoose.Schema({
  deviceId: { type: String, unique: true },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastAnsweredDate: { type: String },
  country: String,
  ageGroup: { type: String, enum: ["1-16", "17-21", "22-27", "28-35", "35+"] },
});

module.exports = mongoose.model("UserMeta", userMetaSchema);
