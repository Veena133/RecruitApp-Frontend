import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const response = await api.get(
        `/users?email=${email}&password=${password}`
      );

      if (response.data.length > 0) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data[0])
        );

        toast.success("Login successful");
        navigate("/");

        window.location.reload();

      } else {

        toast.error("Invalid email or password");
      }

    } catch (error) {

      console.log(error);

      toast.error("Something went wrong.");

    }

  }

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h2>Welcome Back</h2>

        <p>Login to your RecruitPro account</p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            className="auth-btn"
            type="submit"
          >
            Login
          </button>

        </form>

        <div className="divider"></div>

        <p className="auth-footer">

          Don't have an account?

          <Link to="/signup">
            Signup
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;