
import { useForm } from "react-hook-form";

function ArticleForm({ onSubmit, defaultValues, buttonText }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  return (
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

      {/* Maqola tavsifi */}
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

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default ArticleForm;
