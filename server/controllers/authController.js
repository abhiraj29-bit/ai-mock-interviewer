const bcrypt = require("bcrypt");
const User = require("../models/User");// mongo user model
const AppError = require("../utils/AppError");//we use app error because we want 
// to know which type of error it is ..like bad request(400) or unauthorized access(401)
// or server error(500) or 
const catchAsync = require("../utils/catchAsync");
const { signToken } = require("../utils/jwt"); // creates JWT token => this returns
// eyJhbGciOiJIUzI1Ni... which is a JWT token 

const sanitizeUser = (user) => ({// sanitise user => used to send only useful data to the 
  id: user._id,                  // frontend...and if this is not present then password
  name: user.name,               // may also be sent to the frontend which is not safe
  email: user.email,
  createdAt: user.createdAt,
});

const register = catchAsync(async (req, res) => {// handles regisration/sign up 
  const { name, email, password } = req.body;// from the body of the data we sent extract
  // the name , email and password .
  if (!name || !email || !password) {
    throw new AppError("Name, email, and password are required.", 400);
  } // if any field missing then return this 400

  if (password.length < 6) {
    throw new AppError("Password must be at least 6 characters long.", 400);
  } // if password's length < 6 then throw error 

  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError("A user with this email already exists.", 409);
  } // means if user with this email already exists => conflict(409) .

  const hashedPassword = await bcrypt.hash(password, 10);//hash the password sent by the user 
  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
  }); // send the data to the database according to this schema 

  const token = signToken({ id: user._id }); // as you sign up this creates a JWT token 
  // which is used further for verification 

  res.status(201).json({
    success: true,
    message: "User registered successfully.",
    token,
    user: sanitizeUser(user),
  });
}); // now after all the verifications return "User registered successfully" 
// and also you can see that while we login the response of server is a token
//and sanitised data which is sent to the browser and browser further sends it whenever 
// verification has to be done from server side .


// LOGIN PART 
const login = catchAsync(async (req, res) => {
  const { email, password } = req.body; //extract the email from the body of the data entered

  if (!email || !password) {
    throw new AppError("Email and password are required.", 400);
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  } 

  const isMatch = await bcrypt.compare(password, user.password);// compare the bcrypt password
  // and return true if it matches with the one in database 

  if (!isMatch) {
    throw new AppError("Invalid email or password.", 401);
  } // if isMatch is false then return 401=> invalid email or pass 

  const token = signToken({ id: user._id }); // generate token whenever you login 

  res.status(200).json({
    success: true,
    message: "Login successful.",
    token,
    user: sanitizeUser(user),
  });
});// again similar as above in registration 

module.exports = { register, login } ;
// export the register and login so others can use it from here 
