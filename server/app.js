const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const executeRoutes = require("./routes/executeRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const problemRoutes = require("./routes/problemRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { env } = require("./config/env");

const app = express();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

if (env.nodeEnv !== "production") {
  app.use(morgan("dev"));
}

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "AI Mock Interviewer API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/execute", executeRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/resume", resumeRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
