const mongoose = require("mongoose");
const Course = require("./models/Course");

mongoose.connect("mongodb+srv://justhalefr_db_user:6RsjTLdZwqZe19J2@webdev.ttb4lsz.mongodb.net/").then(async () => {
  await Course.deleteMany();
  await Course.insertMany([
    {
      title: "HTML & CSS Basics",
      instructor: "Ahmed Ali",
      description: "Learn how to build your first web page.",
      price: 0,
      image: "https://placehold.co/600x400/4f46e5/white?text=HTML+CSS",
      video: ""
    },
    {
      title: "React for Beginners",
      instructor: "Sara Mohamed",
      description: "Understand components, props and state.",
      price: 200,
      image: "https://placehold.co/600x400/4f46e5/white?text=React",
      video: ""
    },
    {
      title: "Node & Express",
      instructor: "Omar Hassan",
      description: "Build your first server with Express.",
      price: 150,
      image: "https://placehold.co/600x400/4f46e5/white?text=Node+Express",
      video: ""
    }
  ]);
  console.log("Sample data added");
  mongoose.disconnect();
});
