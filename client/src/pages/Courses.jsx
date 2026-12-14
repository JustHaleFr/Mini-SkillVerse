import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState(""); 
  const filtered = courses.filter((c) =>
  c.title.toLowerCase().includes(search.toLowerCase())
);

  useEffect(() => {
  fetch(API)
    .then((res) => res.json())
    .then((data) => {
      if (Array.isArray(data)) {
        setCourses(data);
      }
    })
    .catch(() => console.log("Could not load courses"));
 }, []);

  return (
    <div>
      <h1>All Courses</h1>

      <input
        className="search"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filtered.map((course) => (
          <div className="card" key={course._id}>
            <img src={course.image || "https://placehold.co/600x400/4f46e5/white?text=No+Image"} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.instructor}</p>
            <p className="price">{course.price ? course.price + " EGP" : "Free"}</p>
            <Link to={`/courses/${course._id}`} className="btn">View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
