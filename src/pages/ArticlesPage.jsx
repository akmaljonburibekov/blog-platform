
import "./ArticlesPage.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArticles, getAllArticles } from "../services/api";

// App.jsx dan Favorites ma'lumotlarini qabul qilamiz
function ArticlesPage({ favorites, setFavorites }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [allArticles, setAllArticles] = useState([]);

  const limit = 10;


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


  useEffect(() => {
    async function fetchAllArticles() {
      try {
        const data = await getAllArticles();
        setAllArticles(data);
      } catch (error) {
        console.error("Barcha maqolalarni yuklashda xatolik:", error);
      }
    }
  
    fetchAllArticles();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);


  if (loading) {
    return <p>Loading articles...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

      // Maqolalarni qidiruv matni bo'yicha filtrlash
    const filteredArticles = allArticles.filter((article) =>
  article.title.toLowerCase().includes(searchTerm.toLowerCase())
);

const totalPages = Math.ceil(filteredArticles.length / limit);

const startIndex = (currentPage - 1) * limit;

const paginatedArticles = filteredArticles.slice(
  startIndex,
  startIndex + limit
);

  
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
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>

    {filteredArticles.length > 0 ? (
      <div className="articles-grid">
        {paginatedArticles.map((article) => (
          <article className="article-card" key={article.slug}>
            <div className="article-card-header">
              <span className="article-author">
                By {article.author.username}
              </span>

              <button
                className="favorite-button"
                onClick={() => toggleFavorite(article.slug)}
              >
                {favorites.includes(article.slug) ? "♥" : "♡"}
                <span>{article.favoritesCount}</span>
              </button>
            </div>

            <h2>
              <Link to={`/articles/${article.slug}`}>
                {article.title}
              </Link>
            </h2>

            <p className="article-description">
              {article.description}
            </p>

            <Link
              className="read-more"
              to={`/articles/${article.slug}`}
            >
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
