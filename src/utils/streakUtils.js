// src/utils/streakUtils.js

function getTodayDate() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function getYesterdayDate() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function updateStreak(userMeta) {
  const today = getTodayDate();
  const yesterday = getYesterdayDate();

  // First ever answer
  if (!userMeta.lastAnsweredDate) {
    userMeta.currentStreak = 1;
  }
  // Continued streak
  else if (userMeta.lastAnsweredDate === yesterday) {
    userMeta.currentStreak += 1;
  }
  // Same day re-answer (do nothing)
  else if (userMeta.lastAnsweredDate === today) {
    return;
  }
  // Streak broken
  else {
    userMeta.currentStreak = 1;
  }

  userMeta.longestStreak = Math.max(
    userMeta.longestStreak,
    userMeta.currentStreak
  );

  userMeta.lastAnsweredDate = today;
}

module.exports = {
  updateStreak,
};
