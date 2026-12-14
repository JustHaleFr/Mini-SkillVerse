import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddCourse() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", instructor: "", description: "", price: "", image: "", video: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    navigate("/courses");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>Add New Course</h1>
      <input name="title" placeholder="Course Title" onChange={handleChange} required />
      <input name="instructor" placeholder="Instructor Name" onChange={handleChange} />
      <textarea name="description" placeholder="Description" onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" onChange={handleChange} />
      <input name="image" type="url" placeholder="Image URL" onChange={handleChange} />
      <input name="video" type="url" placeholder="YouTube Video URL" onChange={handleChange} />
      <button className="btn" type="submit">Add Course</button>
    </form>
  );
}

export default AddCourse;
