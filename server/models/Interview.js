const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, default: "" },
    score: { type: Number, default: 0, min: 0, max: 10 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestions: [{ type: String }],
  },
  { _id: false }// since you dont need id for evaluation so disable it 
);

const interviewSchema = new mongoose.Schema(
  {
    userId: {// Connect each interview to the user who took it  

      type: mongoose.Schema.Types.ObjectId,// suppose user sends it login credintials as
      // id,email,pass ...so rather than storing all the params it stores only the "ID"

      ref: "User", // refer to the "User" whose "ID" you have stored 
      // there is a feature named populate() => https://chatgpt.com/c/6a32d459-f514-83ee-8698-b2eacd29eec8

      required: true,// means this field is compulsory

      index: true,// this is like a content page in the book which help you find the chapters 
      // easily ..similarily database has thousands of data's so out of which when a user wants 
      // to find his history so he requests and database responds by checking it in the 
      // index and returning the list of interviews with same uid
    },
    role: {// decides the role 
      type: String,
      required: true,
      enum: ["MERN", "DSA", "Java Backend", "HR"],
    },
    difficulty: {// decides the difficulty level 
      type: String,
      required: true,
      enum: ["Easy", "Medium", "Hard"],
    },
    problemIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Problem",
      },
    ],
    questions: { // stores the question asked in array of strings
      type: [String], // type is array of strings
      required: true,// compulsory field 
      validate: {
        validator: (value) => Array.isArray(value) && value.length >= 1 && value.length <= 5,
        message: "Between 1 and 5 questions are required",
      },
    },
    answers: {// stores the answer given by the user 
      type: [String],
      default: [],// means no answer is given by the user 
    },
    evaluations: {
      type: [evaluationSchema], // this calls the evaluation schema 
      default: [],
    },
    score: {//tell the score 
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    feedback: {//feedback mechanism 
      strengths: [{ type: String }], // all the below four return array of strings
      weaknesses: [{ type: String }],
      suggestions: [{ type: String }],
      summary: { type: String, default: "" },
    },
    durationMinutes: {
      type: Number,
      default: 45,
      min: 5,
      max: 180,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false }, // tells Mongoose to automatically manage time fields.
  }// when you do createdAt: true the Mongodb creates the time and date automatically 
  // updatedAt is kept false to avoid extra space 
);

module.exports = mongoose.model("Interview", interviewSchema);

