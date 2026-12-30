const jwt = require("jsonwebtoken");
const { env } = require("../config/env");

const signToken = (payload) =>
  jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
// signing token requires payload ,secret key and expiry time 
module.exports = { signToken };

