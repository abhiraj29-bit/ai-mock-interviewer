const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "../.env") });

const User = require("../models/User");

const targetEmail = process.argv[2] || "chouhanabhiraj9@gmail.com";
const newPassword = process.argv[3] || "password123";

async function resetUserPassword() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ai-mock-interviewer";
  console.log(`Connecting to MongoDB at ${mongoUri}...`);
  await mongoose.connect(mongoUri);

  const normalizedEmail = targetEmail.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    console.log(`No user found with email: ${normalizedEmail}`);
    await mongoose.disconnect();
    return;
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedPassword;
  await user.save();

  console.log(`Successfully reset password for: ${normalizedEmail}`);
  console.log(`New Password: ${newPassword}`);

  await mongoose.disconnect();
}

resetUserPassword().catch((err) => {
  console.error("Error resetting password:", err.message);
  process.exit(1);
});
