const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "../.env") });

const User = require("../models/User");
const Interview = require("../models/Interview");
const Submission = require("../models/Submission");
const Resume = require("../models/Resume");

const emailToDelete = process.argv[2] || "chouhanabhiraj9@gmail.com";

async function deleteUserAndData() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ai-mock-interviewer";
  console.log(`Connecting to MongoDB at ${mongoUri}...`);
  await mongoose.connect(mongoUri);

  const normalizedEmail = emailToDelete.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    console.log(`No user found with email: ${normalizedEmail}`);
    await mongoose.disconnect();
    return;
  }

  const userId = user._id;

  // Delete all associated records for this user
  const interviewsDeleted = await Interview.deleteMany({ userId });
  const submissionsDeleted = await Submission.deleteMany({ userId });
  const resumesDeleted = await Resume.deleteMany({ userId });
  await User.deleteOne({ _id: userId });

  console.log(`Successfully deleted user: ${normalizedEmail} (ID: ${userId})`);
  console.log(`Cleaned up:`);
  console.log(`- ${interviewsDeleted.deletedCount} interviews`);
  console.log(`- ${submissionsDeleted.deletedCount} submissions`);
  console.log(`- ${resumesDeleted.deletedCount} resumes`);

  await mongoose.disconnect();
  console.log("Done! You can now register a brand new account with this email.");
}

deleteUserAndData().catch((err) => {
  console.error("Error deleting user:", err.message);
  process.exit(1);
});
