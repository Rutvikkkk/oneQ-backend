const express = require("express");
const router = express.Router();

const { submitVote } = require("../controllers/pollController");

// POST /api/vote
router.post("/vote", submitVote);

module.exports = router;
