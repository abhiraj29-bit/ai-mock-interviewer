const express = require("express");
const {
  startInterview,
  submitInterview,
  getHistory,
  getInterviewById,
} = require("../controllers/interviewController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/start", startInterview);
router.post("/submit", submitInterview);
router.get("/history", getHistory);
router.get("/:id", getInterviewById);

module.exports = router;

