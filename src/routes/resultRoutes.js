const express = require("express");
const router = express.Router();

const { getTodayResults } = require("../controllers/resultController");

router.get("/question/today/results", getTodayResults);

module.exports = router;
