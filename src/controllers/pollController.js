const UserMeta = require("../models/UserMeta");
const Question = require("../models/Question");
const Vote = require("../models/Vote");
const { updateStreak } = require("../utils/streakUtils");

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * POST /api/vote
 */
async function submitVote(req, res) {
  try {
    const { deviceId, option, country, ageGroup } = req.body;

    const ALLOWED_AGE_GROUPS = ["1-16", "17-21", "22-27", "28-35", "35+"];

    if (!deviceId || !option) {
      return res.status(400).json({
        message: "deviceId and option are required",
      });
    }

    if (ageGroup && !ALLOWED_AGE_GROUPS.includes(ageGroup)) {
      return res.status(400).json({
        message: `Invalid ageGroup. Allowed values: ${ALLOWED_AGE_GROUPS.join(
          ", "
        )}`,
      });
    }

    const today = getTodayDate();

    // 1️⃣ Get today's question
    const question = await Question.findOne({
      date: today,
      isActive: true,
    });

    if (!question) {
      return res.status(404).json({
        message: "No active question today",
      });
    }

    // 2️⃣ Validate option
    if (!question.options.includes(option)) {
      return res.status(400).json({
        message: "Invalid option",
      });
    }

    // 3️⃣ Check if already voted today
    const alreadyVoted = await Vote.findOne({
      questionId: question._id,
      deviceId,
      date: today,
    });

    if (alreadyVoted) {
      return res.status(200).json({
        message: "Already voted today",
      });
    }

    // 4️⃣ Save vote
    await Vote.create({
      questionId: question._id,
      deviceId,
      option,
      date: today,
    });

    // 5️⃣ Update user streak
    let userMeta = await UserMeta.findOne({ deviceId });
    if (!userMeta) {
      userMeta = new UserMeta({ deviceId, country, ageGroup });
    }

    updateStreak(userMeta);
    await userMeta.save();

    res.json({
      message: "Vote recorded successfully",
      currentStreak: userMeta.currentStreak,
      longestStreak: userMeta.longestStreak,
    });
  } catch (error) {
    console.error(error);

    // Handle duplicate vote safely
    if (error.code === 11000) {
      return res.status(200).json({
        message: "Already voted today",
      });
    }

    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  submitVote,
};
