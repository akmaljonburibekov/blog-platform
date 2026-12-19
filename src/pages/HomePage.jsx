
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <main className="home-page">
      <section className="hero">
        {/* Asosiy sarlavha */}
        <h1>Welcome to BlogSpace</h1>

        {/* Qisqacha ma'lumot */}
        <p>
          Discover interesting articles, share ideas,
          and explore new topics.
        </p>

        {/* Maqolalar sahifasiga o'tish */}
        <Link to="/articles" className="hero-button">
          Explore Articles
        </Link>
      </section>
    </main>
  );
}

export default HomePage;
