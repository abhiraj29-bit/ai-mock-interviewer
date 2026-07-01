const express = require("express");
const { getLatestResume, getResumeHistory, uploadResume } = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

const router = express.Router();

router.use(protect);

router.post("/upload", upload.single("resume"), uploadResume);
router.get("/latest", getLatestResume);
router.get("/history", getResumeHistory);

module.exports = router;

