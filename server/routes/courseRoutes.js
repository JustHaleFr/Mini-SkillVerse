const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// هات كل الكورسات
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// هات كورس واحد بالـ id
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
});

// ضيف كورس جديد
router.post("/", async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

// امسح كورس
router.delete("/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

module.exports = router;
