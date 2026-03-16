import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import "../styles/Register.css";

function ForgotPassword() {

const [email, setEmail] = useState("");

const handleForgotPassword = async (e) => {
e.preventDefault();


try {

  await axios.post("http://localhost:5000/api/auth/forgot-password", {
    email
  });

  Swal.fire({
    icon: "success",
    title: "Email Sent",
    text: "Password reset link has been sent to your email",
    timer: 2000,
    showConfirmButton: false
  });

} catch (error) {

  Swal.fire({
    icon: "error",
    title: "Error",
    text: error.response?.data?.message || "Something went wrong"
  });

}

};

return (

<div className="auth-root">

  <div className="auth-card">

    <p className="auth-eyebrow">Forgot Password</p>

    <h1 className="auth-title">
      Reset <em>Password</em>
    </h1>

    <p className="auth-subtitle">
      Enter your email to receive a reset link
    </p>

    <div className="divider-line" />

    <form onSubmit={handleForgotPassword}>

      <div className="field-group">
        <label className="field-label">Email address</label>

        <input
          type="email"
          className="field-input"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button type="submit" className="auth-btn">
        Send Reset Link →
      </button>

    </form>

    <p className="auth-footer">
      Back to <Link to="/">Login</Link>
    </p>

  </div>

</div>

);
}

export default ForgotPassword;
