const Question = require("../models/Question");

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

// GET /api/question/today
async function getTodayQuestion(req, res) {
  try {
    const today = getTodayDate();

    const question = await Question.findOne({
      date: today,
      isActive: true,
    });

    if (!question) {
      return res.status(404).json({
        message: "No question for today",
      });
    }

    res.json(question);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

        async function createTodayQuestion(req, res) {
  try {
    const { question, options } = req.body;

    if (!question || !options || options.length < 2) {
      return res.status(400).json({
        message: "Question and at least 2 options are required",
      });
    }

    const today = getTodayDate();

    // 🚫 Only one question per day
    const existing = await Question.findOne({ date: today });
    if (existing) {
      return res.status(409).json({
        message: "Question already exists for today",
      });
    }

    const newQuestion = new Question({
      question,
      options,
      date: today,
      isActive: true,
    });

    await newQuestion.save();

    res.status(201).json({
      message: "Today's question created",
      question: newQuestion,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getTodayQuestion,
  createTodayQuestion,
};
