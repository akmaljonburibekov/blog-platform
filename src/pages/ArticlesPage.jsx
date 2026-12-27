import "./ArticlesPage.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getArticles,
  favoriteArticle,
  unfavoriteArticle,
} from "../services/api";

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
    article.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Maqolani Favorites ro'yxatiga qo'shish yoki o'chirish
  const toggleFavorite = async (slug) => {
    if (!user) return;
  
    const token = localStorage.getItem("token");
  
    // Kerakli maqolani topamiz
    const currentArticle = articles.find(
      (article) => article.slug === slug
    );
  
    if (!currentArticle) return;
  
    try {
      // Serverdagi holatni tekshiramiz
      const response = currentArticle.favorited
        ? await unfavoriteArticle(slug, token)
        : await favoriteArticle(slug, token);
  
      // Serverdan kelgan yangi maqola ma'lumotlarini saqlaymiz
      setArticles((prevArticles) =>
        prevArticles.map((article) =>
          article.slug === slug ? response.article : article
        )
      );
  
      // Favorites ro'yxatini ham yangilaymiz
      setFavorites((prevFavorites) =>
        currentArticle.favorited
          ? prevFavorites.filter((item) => item !== slug)
          : [...prevFavorites, slug]
      );
    } catch (error) {
      console.error("Like funksiyasida xatolik:", error);
      alert("Like holatini o'zgartirishda xatolik yuz berdi.");
    }
  };

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        setError("");

        // Serverdan 10 ta maqola olamiz
        const token = localStorage.getItem("token");

        const data = await getArticles(limit, (currentPage - 1) * limit, token);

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
                  {article.favorited ? "♥" : "♡"}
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
