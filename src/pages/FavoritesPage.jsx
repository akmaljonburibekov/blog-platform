import "./Favorites.css";
import { getArticles } from "../services/api";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function FavoritesPage({ favorites, setFavorites  }) {

  // Favorites maqolalarining to'liq ma'lumotlarini saqlaymiz
const [favoriteArticles, setFavoriteArticles] = useState([]);
// Maqolalar yuklanayotganini kuzatamiz
const [loading, setLoading] = useState(true);


// Maqolani Favorites ro'yxatidan o'chiramiz
const removeFavorite = (slug) => {
  setFavorites((prevFavorites) =>
    prevFavorites.filter((item) => item !== slug)
  );
};

// API'dan maqolalarni yuklaymiz
useEffect(() => {
  async function fetchFavoriteArticles() {
    try {
      const data = await getArticles(100, 0);
      const filteredArticles = data.articles.filter((article) =>
        favorites.includes(article.slug)
      );
      setFavoriteArticles(filteredArticles);
    } catch (error) {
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
    {loading && <p>Loading favorites...</p>}
    {!loading && favoriteArticles.length === 0 && (
      <p>You haven't added any favorite articles yet.</p>
    )}

    {favoriteArticles.map((article) => (
      <article className="favorite-card" key={article.slug}>
      <button onClick={() => removeFavorite(article.slug)}>
        ♥ Remove from Favorites
      </button>
              <h2>
          <Link to={`/articles/${article.slug}`}>
            {article.title}
          </Link>
        </h2>

        <p>{article.description}</p>

        <p>Author: {article.author.username}</p>
      </article>
    ))}
  </main>
);
}

export default FavoritesPage;