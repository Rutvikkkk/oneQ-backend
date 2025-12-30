const Question = require("../models/Question");
const Vote = require("../models/Vote");

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

// GET /api/question/today/results
async function getTodayResults(req, res) {
  try {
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

    // 2️⃣ Aggregate votes
    const aggregation = await Vote.aggregate([
      {
        $match: {
          questionId: question._id,
          date: today,
        },
      },
      {
        $group: {
          _id: "$option",
          count: { $sum: 1 },
        },
      },
    ]);

    // 3️⃣ Prepare results
    const totalVotes = aggregation.reduce(
      (sum, r) => sum + r.count,
      0
    );

    const results = question.options.map((opt) => {
      const found = aggregation.find((a) => a._id === opt);
      const count = found ? found.count : 0;
      const percentage =
        totalVotes === 0 ? 0 : ((count / totalVotes) * 100).toFixed(1);

      return {
        option: opt,
        count,
        percentage: Number(percentage),
      };
    });

    res.json({
      question: question.question,
      totalVotes,
      results,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getTodayResults,
};
