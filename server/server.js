const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const courseRoutes = require("./routes/courseRoutes");

const app = express();

app.use(cors());          // يسمح للـ React يكلم السيرفر
app.use(express.json());  // يخلي السيرفر يفهم الـ JSON

mongoose.connect("mongodb+srv://justhalefr_db_user:6RsjTLdZwqZe19J2@webdev.ttb4lsz.mongodb.net/")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/courses", courseRoutes);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
