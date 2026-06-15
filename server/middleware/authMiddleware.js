const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { env } = require("../config/env");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

const protect = catchAsync(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authorization token is missing.", 401);
  }

  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, env.jwtSecret);
  const user = await User.findById(decoded.id);

  if (!user) {
    throw new AppError("User associated with this token no longer exists.", 401);
  }

  req.user = user;
  next();
});

module.exports = { protect };

