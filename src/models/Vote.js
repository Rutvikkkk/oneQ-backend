const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true,
  },
  deviceId: {
    type: String,
    required: true,
  },
  option: {
    type: String,
    required: true,
  },
  date: {
    type: String, // YYYY-MM-DD
    required: true,
  },
});

// Prevent same device voting twice on same question same day
voteSchema.index(
  { questionId: 1, deviceId: 1, date: 1 },
  { unique: true }
);

module.exports = mongoose.model("Vote", voteSchema);
