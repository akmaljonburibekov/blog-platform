
import "./ArticlesPage.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArticles } from "../services/api";

// App.jsx dan Favorites ma'lumotlarini qabul qilamiz
function ArticlesPage({ favorites, setFavorites }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);

  const limit = 10;
  const totalPages = Math.ceil(articlesCount / limit);

  // Maqolani Favorites ro'yxatiga qo'shish yoki undan o'chirish
const toggleFavorite = (slug) => {
  setFavorites((prevFavorites) => {

    // Agar maqola ro'yxatda mavjud bo'lsa, uni o'chiramiz
    if (prevFavorites.includes(slug)) {
      return prevFavorites.filter((item) => item !== slug);
    }

    // Agar mavjud bo'lmasa, ro'yxatga qo'shamiz
    return [...prevFavorites, slug];
  });
};

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        setError("");

        const data = await getArticles(
          limit,
          (currentPage - 1) * limit
        );

        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, [currentPage]);


  if (loading) {
    return <p>Loading articles...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <main className="articles-page">
      <h1>Articles</h1>

      {articles.map((article) => (
        <article className="article-card" key={article.slug}>
          <h2>
            <Link to={`/articles/${article.slug}`}>
              {article.title}
            </Link>
          </h2>

          <p>{article.description}</p>

          <p>Author: {article.author.username}</p>

          <button onClick={() => toggleFavorite(article.slug)}>
          {/* Maqola Favorites ro'yxatida borligini tekshiramiz */}
          {favorites.includes(article.slug) ? "♥" : "♡"}

          {/* Maqolaning Favorites sonini ko'rsatamiz */}
          {article.favoritesCount}
        </button>
        </article>
      ))}

      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </main>
  );
}

export default ArticlesPage;
