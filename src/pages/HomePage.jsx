import { Link } from "react-router-dom";
import ArticlesPage from "./ArticlesPage";
import "./HomePage.css";

function HomePage({ favorites, setFavorites, user }) {
  return (
    <main className="home-page">
      <section className="hero">
        <h1>Welcome to BlogSpace</h1>

        <p>
          Discover interesting articles, share ideas,
          and explore new topics.
        </p>

        <Link to="/articles" className="hero-button">
          Explore Articles
        </Link>
      </section>

      {/* Maqolalar ro'yxati */}
      <ArticlesPage
        favorites={favorites}
        setFavorites={setFavorites}
        user={user}
      />
    </main>
  );
}

export default HomePage;