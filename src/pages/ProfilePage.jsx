import "./ProfilePage.css";
import { useEffect, useState } from "react";
import { getUserArticles } from "../services/api";
import { Link } from "react-router-dom";

function ProfilePage({ user }) {
    // Foydalanuvchi maqolalarini saqlash
    const [articles, setArticles] = useState([]);

    // Yuklanish holati
    const [loading, setLoading] = useState(true);
  
    // Xatolik holati
    const [error, setError] = useState("");

      // Foydalanuvchi maqolalarini yuklash
  useEffect(() => {
    if (!user?.username) {
      setLoading(false);
      return;
    }

    getUserArticles(user.username)
      .then((data) => {
        setArticles(data.articles);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user?.username]);

  if (!user) {
    return <p className="profile-message">Please sign in to view your profile.</p>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img
          src={user.image || "https://api.realworld.io/images/smiley-cyrus.jpeg"}
          alt={user.username}
          className="profile-avatar"
        />

        <h1>{user.username}</h1>

        <p>{user.bio || "No bio available."}</p>

        <p className="profile-email">{user.email}</p>
      </div>

            {/* Foydalanuvchi maqolalari */}
            <div className="profile-articles">
        <h2>My Articles</h2>

        {loading && <p>Loading articles...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && articles.length === 0 && (
          <p>You haven't published any articles yet.</p>
        )}

        {!loading && articles.map((article) => (
          <div className="profile-article-card" key={article.slug}>
            <h3>
              <Link to={`/articles/${article.slug}`}>
                {article.title}
              </Link>
            </h3>

            <p>{article.description}</p>

            <span>♥ {article.favoritesCount}</span>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default ProfilePage;