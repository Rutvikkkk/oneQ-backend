const express = require("express");
const router = express.Router();

const { getTodayQuestion, createTodayQuestion } = require("../controllers/questionController");

router.get("/question/today", getTodayQuestion);
router.post("/question", createTodayQuestion);
module.exports = router;
