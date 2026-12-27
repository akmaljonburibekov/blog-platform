import "./ArticlesPage.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArticles } from "../services/api";

// App.jsx dan Favorites ma'lumotlarini qabul qilamiz
function ArticlesPage({ favorites, setFavorites, user }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");

  const limit = 10;

  // Maqolalarni qidiruv bo'yicha filtrlash
  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Maqolani Favorites ro'yxatiga qo'shish yoki o'chirish
  const toggleFavorite = (slug) => {
    // Agar foydalanuvchi login qilmagan bo'lsa
    if (!user) {
      return;
    }

    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(slug)) {
        return prevFavorites.filter((item) => item !== slug);
      }

      return [...prevFavorites, slug];
    });
  };

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        setError("");

        // Serverdan 10 ta maqola olamiz
        const data = await getArticles(limit, (currentPage - 1) * limit);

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
    return <p className="articles-loading">Loading articles...</p>;
  }

  if (error) {
    return (
      <div className="articles-error">
        <h2>Something went wrong!</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  // Serverdan kelgan maqolalar
  const totalPages = Math.ceil(articlesCount / limit);

  return (
    <main className="articles-page">
      <div className="articles-header">
        <h1>Explore Articles</h1>
        <p>Discover interesting stories and ideas.</p>
      </div>

      <div className="search-wrapper">
        <input
          className="search-input"
          type="text"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {filteredArticles.length > 0 ? (
        <div className="articles-grid">
          {filteredArticles.map((article) => (
            <article className="article-card" key={article.slug}>
              <div className="article-card-header">
                <span className="article-author">
                  By {article.author.username}
                </span>

                <button
                  className="favorite-button"
                  onClick={() => toggleFavorite(article.slug)}
                  disabled={!user}
                  title={
                    !user ? "Please sign in to like articles" : "Like article"
                  }
                >
                  {favorites.includes(article.slug) ? "♥" : "♡"}
                  <span>{article.favoritesCount}</span>
                </button>
              </div>

              <h2>
                <Link to={`/articles/${article.slug}`}>{article.title}</Link>
              </h2>

              <p className="article-description">{article.description}</p>

              <Link className="read-more" to={`/articles/${article.slug}`}>
                Read more →
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="no-articles">No articles found.</p>
      )}

      {totalPages > 0 && (
        <div className="pagination">
          <button
            className="pagination-button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>

          <button
            className="pagination-button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default ArticlesPage;
