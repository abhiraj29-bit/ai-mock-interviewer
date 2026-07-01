const multer = require("multer");
const AppError = require("../utils/AppError");

const allowedMimeTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(new AppError("Only PDF, DOCX, and TXT resumes are supported.", 400));
    }

    cb(null, true);
  },
});

module.exports = { upload };

