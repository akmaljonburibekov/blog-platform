import ArticleForm from "../components/ArticleForm";
import { useNavigate } from "react-router-dom";
import { createArticle } from "../services/api";
import "./CreateArticlePage.css";

function CreateArticlePage() {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      const articleData = {
        title: data.title,
        description: data.description,
        body: data.body,
        tagList: data.tagList
          ? data.tagList.split(",").map((tag) => tag.trim()).filter(Boolean)
          : [],
      };

      const response = await createArticle(articleData, token);

      console.log("Yangi maqola:", response);

      navigate(`/articles/${response.article.slug}`);
    } catch (error) {
      console.log("Maqola yaratishda xatolik:", error);
      console.log("Serverdan kelgan xabar:", error.errors);
    }
  };

  
  return (
    <div className="create-article-page">
      <h1>Create New Article</h1>
  
      <ArticleForm
        onSubmit={onSubmit}
        buttonText="Publish Article"
      />
    </div>
  );

}

export default CreateArticlePage;