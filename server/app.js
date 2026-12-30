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
// The CORS middleware configures which cross-origin requests browsers are permitted to read.
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));// When the frontend sends JSON data,
//  Express parses the request body into a JavaScript value and makes it available through req.body.

app.use(express.urlencoded({ extended: true }));// The express.urlencoded() middleware in Express.js is used to parse URL-encoded form data,
//  making it accessible as a JavaScript object in req.body.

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
