import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArticle } from "../services/api";

function ArticlePage() {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        setError("");
  
        const data = await getArticle(slug);
  
        setArticle(data.article);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
  
    fetchArticle();
  }, [slug]);

  if (loading) {
    return <p>Loading article...</p>;
  }
  
  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <main>
      <Link to="/articles">Back to articles</Link>
  
      <article>
        <h1>{article.title}</h1>
  
        <p>{article.description}</p>
  
        <div className="author-info">
        <img
          className="author-image"
          src={article.author.image}
          alt={article.author.username}
          width="50"
        />

        <span>{article.author.username}</span>
      </div>
  
        <p>{article.body}</p>
  
        <p>Favorites: ♥ {article.favoritesCount}</p>
  
        <div>
          {article.tagList.map((tag) => (
            <span key={tag}>{tag} </span>
          ))}
        </div>
      </article>
    </main>
  );
}

export default ArticlePage;