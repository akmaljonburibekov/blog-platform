import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { registerUser } from "../services/api";

function SignUpPage({ setUser }) {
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

      localStorage.setItem("token", response.user.token);
      setUser(response.user);
    } catch (error) {
      Object.entries(error.errors || {}).forEach(([field, messages]) => {
        if (field === "email" || field === "username") {
          setError(field, {
            type: "server",
            message: messages.join(", "),
          });
        }
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1>Create Account</h1>
      {/* Username */}
      <input
        type="text"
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
      {errors.password && <p>{errors.password.message}</p>}

      {/* Repeat Password */}
      <input
        type="password"
        placeholder="Repeat password"
        {...register("repeatPassword", {
          required: "Parolni qayta kiriting",
          validate: (value, formValues) =>
            value === formValues.password || "Parollar bir xil emas",
        })}
      />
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
