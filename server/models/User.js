const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],// means req is true and return Name is req if false
      trim: true,// suppose user enters " Abhiraj " then due to trim database stores "Abhiraj"
      minlength: 2,
      maxlength: 60,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,// if user enters "ABHIRAJ..@.COM" then database store this is in lowercase
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],// means email sholud be of 
      // format "abc@gmail.com" else it will return "Please enter a valid email"
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,// this is very important => when user requests 
      // // this is very important => when user requests ==>> const user = await User.findOne({
  // email: "abhiraj@gmail.com" then it "does not" return the "password" it returns name and email
  //this ensures security.
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },//similar as in interview schema
  }
);

module.exports = mongoose.model("User", userSchema); //means User has all the records of the 
//user and can be used as User in other files also .

