require("dotenv").config();
const mongoose = require("mongoose");
mongoose.connect(process.env.mongoUrl);

const { Schema } = mongoose;

const userSchema = new Schema({
  email: { type: String, required: true },
  password: { type: String },
  name: { type: String, required: true },
  company: { type: String },
  role: { type: String },
  city: { type: String },
  area: { type: String },
  lon: { type: Number },
  lat: { type: Number },
  contact: { type: String },
  batch: { type: String },
  college: { type: String },
});

const userModel = mongoose.model("user", userSchema);

module.exports = {
  userModel,
};
