import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "Recruiter",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleToggle(e) {
    setUser((prev) => ({
      ...prev,
      role: e.target.checked ? "Admin" : "Recruiter",
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      // Check existing email
      const { data } = await api.get(`/users?email=${user.email}`);

      if (data.length > 0) {
        toast.error("Email already exists!");
        return;
      }

      await api.post("/users", user);

      toast.success(`${user.role} account created successfully!`);

      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>

        <p>Create your RecruitPro account</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          {/* Role Toggle */}
          <div className="toggle-wrapper">
            <span className="toggle-text">
              {user.role === "Admin"
                ? "Admin Account"
                : "Recruiter Account"}
            </span>

            <label className="switch">
              <input
                type="checkbox"
                checked={user.role === "Admin"}
                onChange={handleToggle}
              />
              <span className="slider"></span>
            </label>
          </div>

          <button type="submit" className="auth-btn">
            Create {user.role} Account
          </button>
        </form>

        <div className="divider"></div>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;