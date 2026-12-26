import { useForm } from "react-hook-form";
import { updateUser } from "../services/api";
import { useEffect } from "react";

function SettingsPage({ user, setUser }) {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      bio: "",
      image: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      // Bo'sh password yuborilmasligi uchun ajratamiz
      const { password, ...userData } = data;

      const updatedData = {
        ...userData,
        ...(password && { password }),
      };

      const response = await updateUser(updatedData, token);

      setUser(response.user);

      console.log("Profile updated successfully");
    } catch (error) {
      Object.entries(error.errors || {}).forEach(([field, messages]) => {
        if (["username", "email", "password", "image"].includes(field)) {
          setError(field, {
            type: "server",
            message: messages.join(", "),
          });
        }
      });
    }
  };

  useEffect(() => {
    if (user) {
      reset({
        username: user.username || "",
        email: user.email || "",
        bio: user.bio || "",
        image: user.image || "",
      });
    }
  }, [user, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1>Your Settings</h1>
      {/* Username */}
      <input
        type="text"
        placeholder="Username"
        {...register("username", {
          required: "Username kiritish shart",
        })}
      />
      {errors.username && <p>{errors.username.message}</p>}

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: "Email kiritish shart",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Email manzil noto'g'ri",
          },
        })}
      />
      {errors.email && <p>{errors.email.message}</p>}

      {/* Password */}
      <input
        type="password"
        placeholder="New Password"
        {...register("password", {
          minLength: {
            value: 6,
            message: "Password kamida 6 ta belgidan iborat bo'lishi kerak",
          },
          maxLength: {
            value: 40,
            message: "Password 40 ta belgidan oshmasligi kerak",
          },
        })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      {/* Bio maydoni */}
      <textarea placeholder="Short bio about you" {...register("bio")} />

      {/* Avatar */}
      <input
        type="url"
        placeholder="Avatar Image URL"
        {...register("image", {
          required: "Avatar URL kiritish shart",
          validate: (value) => {
            try {
              const url = new URL(value);
              return (
                ["http:", "https:"].includes(url.protocol) ||
                "To'g'ri URL kiriting"
              );
            } catch {
              return "To'g'ri URL kiriting";
            }
          },
        })}
      />
      {errors.image && <p>{errors.image.message}</p>}

      <button type="submit">Update Settings</button>
    </form>
  );
}

export default SettingsPage;
