import "./EditArticlePage.css";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getArticle, updateArticle } from "../services/api";

function EditArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Mavjud maqolani yuklash
  useEffect(() => {
    getArticle(slug)
      .then((data) => {
        const article = data.article;

        reset({
          title: article.title,
          description: article.description,
          body: article.body,
          tagList: article.tagList.join(", "),
        });
      })
      .catch((error) => {
        console.log("Maqolani yuklashda xatolik:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug, reset]);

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

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Article Title"
          {...register("title", {
            required: "Sarlavha kiritish shart",
          })}
        />
        {errors.title && <p>{errors.title.message}</p>}

        <input
          type="text"
          placeholder="Article Description"
          {...register("description", {
            required: "Tavsif kiritish shart",
          })}
        />
        {errors.description && <p>{errors.description.message}</p>}

        <textarea
          placeholder="Write your article"
          {...register("body", {
            required: "Maqola matnini yozish shart",
          })}
        />
        {errors.body && <p>{errors.body.message}</p>}

        <input
          type="text"
          placeholder="Tags separated by commas"
          {...register("tagList")}
        />

        <button type="submit">Update Article</button>
      </form>
    </div>
  );
}

export default EditArticlePage;