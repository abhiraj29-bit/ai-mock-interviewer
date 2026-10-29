const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { createRateLimiter } = require("../middleware/rateLimiter");
const {
  getProblems,
  getProblemBySlug,
  runCode,
  submitCode,
} = require("../controllers/problemController");

const router = express.Router();

const runRateLimiter = createRateLimiter({
  windowMs: 60000,
  max: 20,
  message: "Too many code runs.",
});

const submitRateLimiter = createRateLimiter({
  windowMs: 60000,
  max: 10,
  message: "Too many code submissions.",
});

router.get("/", protect, getProblems);
router.get("/:slug", protect, getProblemBySlug);
router.post("/:slug/run", protect, runRateLimiter, runCode);
router.post("/:slug/submit", protect, submitRateLimiter, submitCode);

module.exports = router;
