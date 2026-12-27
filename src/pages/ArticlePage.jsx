import "./ArticlePage.css";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getArticle, deleteArticle } from "../services/api";
import ReactMarkdown from "react-markdown";

function ArticlePage({favorites, setFavorites, user }) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Izoh muallifining ismi
  const [authorName, setAuthorName] = useState("");

  // Izoh yozish uchun state
  const [commentText, setCommentText] = useState("");

  // Barcha izohlarni localStorage'dan yuklash
  const [comments, setComments] = useState(() => {
    const savedComments = localStorage.getItem("comments");
    return savedComments ? JSON.parse(savedComments) : {};
  });

  // Maqolani Favorites ro'yxatiga qo'shish yoki o'chirish
  const toggleFavorite = (slug) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(slug)) {
        return prevFavorites.filter((item) => item !== slug);
      }

      return [...prevFavorites, slug];
    });
  };

  // Maqolani o'chirish
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");

      await deleteArticle(article.slug, token);

      alert("Maqola muvaffaqiyatli o'chirildi!");
      navigate("/articles");
    } catch (error) {
      console.log("Maqolani o'chirishda xatolik:", error);
      alert("Maqolani o'chirishda xatolik yuz berdi.");
    }
  };

  // Yangi izoh qo'shish
  const addComment = (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    // Yangi izoh ma'lumotlari
    const newComment = {
      id: Date.now(),
      text: commentText.trim(),
      author: authorName.trim() || "Guest",
    };

    setComments((prevComments) => ({
      ...prevComments,
      [article.slug]: [...(prevComments[article.slug] || []), newComment],
    }));

    setCommentText("");
    setAuthorName("");
  };

  // Izohni o'chirish
  const deleteComment = (commentId) => {
    setComments((prevComments) => ({
      ...prevComments,
      [article.slug]: (prevComments[article.slug] || []).filter(
        (comment) => comment.id !== commentId,
      ),
    }));
  };

  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        setError("");

        const data = await getArticle(slug);

        setArticle(data.article);
        console.log("Sahifaga yuklangan maqola:", data.article);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchArticle();
  }, [slug]);

  // Izohlar o'zgarganda localStorage'ga saqlash
  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  if (loading) {
    return <p className="articles-loading">Loading article...</p>;
  }

  if (error) {
    return (
      <div className="article-error">
        <h2>Something went wrong!</h2>
        <p>{error}</p>
        <Link to="/articles">Back to articles</Link>
      </div>
    );
  }

  return (
    <>
      {showDeleteModal && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <h2>Delete Article?</h2>
            <p>Are you sure you want to delete this article?</p>

            <div className="delete-modal-actions">
              <button
                className="cancel-delete-button"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>

              <button className="confirm-delete-button" onClick={handleDelete}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="article-page">
        <Link className="back-link" to="/articles">
          ← Back to articles
        </Link>

        <article className="article-details">
          <header className="article-header">
            <h1>{article.title}</h1>
            <p>{article.description}</p>
          </header>

          <div className="author-info">
            {!imageError && article.author.image ? (
              <img
                className="author-image"
                src={article.author.image}
                alt={article.author.username}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="author-avatar">
                {article.author.username.charAt(0).toUpperCase()}
              </div>
            )}

            <div>
              <span className="author-name">{article.author.username}</span>
              <span className="author-label">Article author</span>
            </div>
          </div>

          <div className="article-body">
            <ReactMarkdown>{article.body}</ReactMarkdown>
          </div>

          <div className="article-footer">
            {user?.username === article.author.username && (
              <Link
                className="edit-article-button"
                to={`/articles/${article.slug}/edit`}
              >
                Edit Article
              </Link>
            )}

            {user?.username === article.author.username && (
              <button
                className="delete-article-button"
                onClick={() => setShowDeleteModal(true)}
              >
                Delete Article
              </button>
            )}

            {user && (
              <button
                className="article-favorites"
                onClick={() => toggleFavorite(article.slug)}
              >
                {favorites.includes(article.slug) ? "♥" : "♡"}{" "}
                {favorites.includes(article.slug)
                  ? "Saved"
                  : "Add to Favorites"}
              </button>
            )}

            <div className="article-tags">
              {article.tagList.map((tag) => (
                <span className="article-tag" key={tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Comments bo'limi */}
          <section className="comments-section">
            <h2>Comments ({(comments[article.slug] || []).length})</h2>

            {user && (
              <form onSubmit={addComment} className="comment-form">
                <input
                  type="text"
                  placeholder="Your name..."
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                />

                <textarea
                  placeholder="Write your comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />

                <button type="submit">Post Comment</button>
              </form>
            )}

            <div className="comments-list">
              {(comments[article.slug] || []).map((comment) => (
                <div className="comment-card" key={comment.id}>
                  <div className="comment-author">
                    <div className="comment-avatar">
                      {(comment.author || "Guest").charAt(0).toUpperCase()}
                    </div>
                    <strong>{comment.author || "Guest"}</strong>
                  </div>

                  <p>{comment.text}</p>

                  {user && (
                    <button onClick={() => deleteComment(comment.id)}>
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
}

export default ArticlePage;
