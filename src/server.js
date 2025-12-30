const mongoose = require("mongoose");
const app = require("./app");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  })
  .finally(() => {
    // Start the server regardless of DB connection state so endpoints are testable in dev
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
