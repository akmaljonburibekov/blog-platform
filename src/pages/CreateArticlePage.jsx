import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { createArticle } from "../services/api";
import "./CreateArticlePage.css";

function CreateArticlePage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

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

    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Maqola sarlavhasi */}
      <input
        type="text"
        placeholder="Article Title"
        {...register("title", {
          required: "Sarlavha kiritish shart",
        })}
      />
      {errors.title && <p>{errors.title.message}</p>}

      {/* Qisqacha tavsif */}
      <input
        type="text"
        placeholder="What's this article about?"
        {...register("description", {
          required: "Tavsif kiritish shart",
        })}
      />
      {errors.description && <p>{errors.description.message}</p>}

      {/* Maqola matni */}
      <textarea
        placeholder="Write your article (in Markdown)"
        {...register("body", {
          required: "Maqola matnini yozish shart",
        })}
      />
      {errors.body && <p>{errors.body.message}</p>}

      {/* Teglar */}
      <input
        type="text"
        placeholder="Enter tags separated by commas"
        {...register("tagList")}
      />

      <button type="submit">Publish Article</button>
    </form>
  </div>
);

}

export default CreateArticlePage;