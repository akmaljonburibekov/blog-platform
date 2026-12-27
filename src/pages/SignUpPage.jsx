import "./SignUpPage.css";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import { useState } from "react";

function SignUpPage({ setUser }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
      });
      console.log("Signup javobi:", response);

      localStorage.setItem("token", response.user.token);
      setUser(response.user);
      navigate("/profile");
    } catch (error) {
      console.log("Server xatosi:", error);

      const serverErrors = error.errors || {};

      Object.entries(serverErrors).forEach(([field, messages]) => {
        if (field === "username" || field === "email") {
          setError(field, {
            type: "server",
            message: messages.join(", "),
          });
        } else {
          setError("root.server", {
            type: "server",
            message: messages.join(", "),
          });
        }
      });

      if (Object.keys(serverErrors).length === 0) {
        setError("root.server", {
          type: "server",
          message: "Ro'yxatdan o'tishda xatolik yuz berdi.",
        });
      }
    }
  };

  return (
    <form className="sign-up-form" onSubmit={handleSubmit(onSubmit)}>
      <h1>Create Account</h1>
      {/* Username */}
      <input
        type="text"
        autoComplete="username"
        placeholder="Username"
        {...register("username", {
          required: "Username kiritish shart",
          minLength: {
            value: 3,
            message: "Kamida 3 ta belgi kiriting",
          },
          maxLength: {
            value: 20,
            message: "20 ta belgidan oshmasin",
          },
        })}
      />
      {errors.username && <p>{errors.username.message}</p>}

      {/* Email */}
      <input
        type="email"
        autoComplete="email"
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
      {errors.root?.server && <p>{errors.root.server.message}</p>}

      {/* Password */}
      <div className="password-wrapper">
        <input
          autoComplete="new-password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          {...register("password", {
            required: "Password kiritish shart",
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

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>

      {errors.password && <p>{errors.password.message}</p>}

      {/* Repeat Password */}
      <div className="password-wrapper">
        <input
          type={showRepeatPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Repeat password"
          {...register("repeatPassword", {
            required: "Parolni qayta kiriting",
            validate: (value, formValues) =>
              value === formValues.password || "Parollar bir xil emas",
          })}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowRepeatPassword(!showRepeatPassword)}
        >
          {showRepeatPassword ? "🙈" : "👁️"}
        </button>
      </div>

      {errors.repeatPassword && <p>{errors.repeatPassword.message}</p>}

      {/* Agreement checkbox */}
      <label>
        <input
          type="checkbox"
          {...register("agree", {
            required: "Rozilik berishingiz shart",
          })}
        />
        I agree to the processing of my personal data
      </label>
      {errors.agree && <p>{errors.agree.message}</p>}

      <button type="submit">Create Account</button>

      <p>
        Don't have an account? <Link to="/sign-up">Sign up</Link>
      </p>
    </form>
  );
}

export default SignUpPage;
