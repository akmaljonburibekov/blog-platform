import "./SignInPage.css";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function SignInPage({ setUser }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      setUser(response.user);
      localStorage.setItem("token", response.user.token);
      navigate("/");
    } catch (error) {
      console.log("Login xatosi:", error.status, error.errors, error.message);
      const serverErrors = error.errors || {};

      if (serverErrors.email) {
        setError("email", {
          type: "server",
          message: serverErrors.email.join(", "),
        });
      }

      if (serverErrors.password) {
        setError("password", {
          type: "server",
          message: serverErrors.password.join(", "),
        });
      }

      if (!serverErrors.email && !serverErrors.password) {
        setError("root.server", {
          type: "server",
          message: "Email yoki parol noto'g'ri.",
        });
      }
    }
  };

  return (
    <form className="sign-in-form" onSubmit={handleSubmit(onSubmit)}>
      <h1>Sign In</h1>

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

      {/* Passeord */}
      <input
        type="password"
        placeholder="Password"
        {...register("password", {
          required: "Password kiritish shart",
        })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      {errors.root?.server && <p>{errors.root.server.message}</p>}
      <button type="submit">Sign In</button>
    </form>
  );
}

export default SignInPage;
