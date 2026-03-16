import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { setToken } from "../utils/auth";
import "../styles/Login.css";
import { Link } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      const token = response.data.token;

    
      setToken(token);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome to Music Library",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => {
        window.location.href = "/songs";
      });

    } catch (error) {
     
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid email or password",
        confirmButtonColor: "#ef4444",
      });
    }
  };

  return (
    <>
      <div className="auth-root">
        <div className="noise-overlay" />
        <div className="dot-grid" />

        <div className="auth-card">
          <div className="ornament" />

          <p className="auth-eyebrow">Welcome back</p>

          <h1 className="auth-title">
            Sign <em>in</em>
          </h1>

          <p className="auth-subtitle">Access your music library</p>

          <div className="divider-line" />

          <form onSubmit={handleLogin}>
            <div className="field-group">
              <label className="field-label">Email address</label>

              <input
                type="email"
                className="field-input"
                placeholder="you@example.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Password</label>

              <input
                type="password"
                className="field-input"
                placeholder="••••••••"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
<Link to="/forgot-password">Forgot Password?</Link>
            <button type="submit" className="auth-btn">
              Continue →
            </button>
          </form>

          <p className="auth-footer">
            Don't have an account? <a href="/register">Create one</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;