import "./Favorites.css";
import { getArticle, unfavoriteArticle } from "../services/api";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function FavoritesPage({ favorites, setFavorites, user }) {
  // Favorites maqolalarining to'liq ma'lumotlarini saqlaymiz
  const [favoriteArticles, setFavoriteArticles] = useState([]);
  // Maqolalar yuklanayotganini kuzatamiz
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Maqolani Favorites ro'yxatidan o'chirish
  const removeFavorite = async (slug) => {
    if (!user) return;

    const token = localStorage.getItem("token");

    try {
      await unfavoriteArticle(slug, token);

      setFavorites((prevFavorites) =>
        prevFavorites.filter((item) => item !== slug),
      );
    } catch (error) {
      console.error("Favoritesdan o'chirishda xatolik:", error);
      alert("Maqolani o'chirishda xatolik yuz berdi.");
    }
  };

  // API'dan maqolalarni yuklaymiz
  useEffect(() => {
    async function fetchFavoriteArticles() {
      if (favorites.length === 0) {
        setFavoriteArticles([]);
        setError("");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError("");

        const data = await Promise.all(
          favorites.map((slug) => getArticle(slug)),
        );

        setFavoriteArticles(data.map((item) => item.article));
      } catch (error) {
        setError(error.message);
        console.error("Maqolalarni yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFavoriteArticles();
  }, [favorites]);

  return (
    <main className="favorites-page">
      <h1>My Favorite Articles</h1>
      {loading && (
        <p className="articles-loading">Loading favorite articles...</p>
      )}
      {!loading && error && (
        <div className="favorites-error">
          <h2>Something went wrong!</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      )}

      {!loading && !error && favoriteArticles.length === 0 && (
        <div className="empty-favorites">
          <h2>No Favorite Articles Yet</h2>
          <p>
            You haven't saved any articles. Explore articles and add them to
            your favorites!
          </p>
          <Link to="/articles">Explore Articles</Link>
        </div>
      )}

      {favoriteArticles.map((article) => (
        <article className="favorite-card" key={article.slug}>
          {user && (
            <button onClick={() => removeFavorite(article.slug)}>
              ♥ Remove from Favorites
            </button>
          )}
          <h2>
            <Link to={`/articles/${article.slug}`}>{article.title}</Link>
          </h2>

          <p>{article.description}</p>

          <p>Author: {article.author.username}</p>
        </article>
      ))}
    </main>
  );
}

export default FavoritesPage;
