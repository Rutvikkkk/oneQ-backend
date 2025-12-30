const express = require("express");
const cors = require("cors");

const pollRoutes = require("./routes/pollRoutes");
const questionRoutes = require("./routes/questionRoutes");
const resultRoutes = require("./routes/resultRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

app.get("/", (req, res) => {
  res.send("oneQ backend running 🚀");
});


app.use("/api", pollRoutes);
app.use("/api", questionRoutes);
app.use("/api", resultRoutes);


module.exports = app;
