const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  instructor: String,
  description: String,
  price: Number,
  image: String,
  video: String
});

module.exports = mongoose.model("Course", courseSchema);
