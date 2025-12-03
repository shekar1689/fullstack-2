import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css"; // Uses same styles as LoginPage

function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await axios.post(process.env.REACT_APP_MOVIES_SERVICE_API + "/users", form);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Create Your Account</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Name</label>
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            name="email"
            placeholder="Email"
            type="email"
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            placeholder="Password"
            type="password"
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            placeholder="Confirm Password"
            type="password"
            onChange={handleChange}
            required
          />

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="register-text">
          Already have an account?{" "}
          <button className="register-link" onClick={() => navigate("/login")}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
