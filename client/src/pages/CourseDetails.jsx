import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const filtered = courses.filter((c) =>
  c.title.toLowerCase().includes(search.toLowerCase())
);

  useEffect(() => {
  fetch(`${API}/${id}`)
    .then((res) => {
      if (!res.ok) {
        setNotFound(true);
        return null;
      }
      return res.json();
    })
    .then((data) => {
      if (data) setCourse(data);
    });
 }, [id]);

  const handleDelete = async () => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    navigate("/courses");
  };

  if (notFound) return <p>Course not found.</p>;
  if (!course) return <p>Loading...</p>;

  // بيحول لينك يوتيوب العادي للينك ينفع يتعرض جوه iframe
  const videoLink = course.video ? course.video.replace("watch?v=", "embed/") : "";

  return (
    <div className="details">
      {videoLink ? (
        <iframe src={videoLink} title={course.title} allowFullScreen></iframe>
      ) : (
        <img src={course.image} alt={course.title} />
      )}
      <div>
        <h1>{course.title}</h1>
        <p><b>Instructor:</b> {course.instructor}</p>
        <p>{course.description}</p>
        <p className="price">{course.price ? course.price + " EGP" : "Free"}</p>
        <button className="btn delete" onClick={handleDelete}>Delete Course</button>
      </div>
    </div>
  );
}

export default CourseDetails;
