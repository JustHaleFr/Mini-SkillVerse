import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div>
        <h1>Learn New Skills Online</h1>
        <p>Simple courses to help you start your learning journey.</p>
        <Link to="/courses" className="btn">Browse Courses</Link>
      </div>
      <img src="https://placehold.co/600x400/4f46e5/white?text=Learn+Online" alt="Learning" />
    </section>
  );
}

export default Home;
