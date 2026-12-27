import "./EditArticlePage.css";
import ArticleForm from "../components/ArticleForm";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getArticle, updateArticle } from "../services/api";

function EditArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [article, setArticle] = useState(null);
 

  // Mavjud maqolani yuklash
  useEffect(() => {
    getArticle(slug)
      .then((data) => {
        setArticle(data.article);
      })
      .catch((error) => {
        console.log("Maqolani yuklashda xatolik:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  // Maqolani yangilash
  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      const articleData = {
        title: data.title,
        description: data.description,
        body: data.body,
        tagList: data.tagList.split(",").map((tag) => tag.trim()).filter(Boolean),
      };
      console.log("Formadan kelgan Tags:", data.tagList);

      console.log("Yuborilayotgan maqola:", articleData);
      const response = await updateArticle(slug, articleData, token);
      console.log("Yangilangan maqola:", response.article);

      navigate(`/articles/${response.article.slug}`);
    } catch (error) {
      console.log("Maqolani yangilashda xatolik:", error);
    }
  };

  if (loading) {
    return <p>Loading article...</p>;
  }

  return (
  <div className="edit-article-page">
    <h1>Edit Article</h1>

    {article && (
      <ArticleForm
        defaultValues={{
          title: article.title,
          description: article.description,
          body: article.body,
          tagList: article.tagList.join(", "),
        }}
        onSubmit={onSubmit}
        buttonText="Update Article"
      />
    )}
  </div>
);
}

export default EditArticlePage;