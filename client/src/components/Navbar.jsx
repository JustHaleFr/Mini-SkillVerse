import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Mini Skill-Verse</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/add">Add Course</Link>
      </div>
    </nav>
  );
}

export default Navbar;
