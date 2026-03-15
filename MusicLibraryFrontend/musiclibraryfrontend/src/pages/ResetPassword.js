import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useParams } from "react-router-dom";

function ResetPassword() {

const { token } = useParams();

const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const handleResetPassword = async (e) => {
e.preventDefault();

if (password !== confirmPassword) {
  Swal.fire("Error", "Passwords do not match", "error");
  return;
}

try {

  await axios.post("http://localhost:5000/api/auth/reset-password", {
    token,
    password
  });

  Swal.fire({
    icon: "success",
    title: "Password Reset Successful",
    text: "You can now login with your new password",
    timer: 2000,
    showConfirmButton: false
  }).then(() => {
    window.location.href = "/";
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

    <h1 className="auth-title">Reset Password</h1>

    <form onSubmit={handleResetPassword}>

      <input
        type="password"
        placeholder="New Password"
        className="field-input"
        required
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        className="field-input"
        required
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button type="submit" className="auth-btn">
        Reset Password
      </button>

    </form>

  </div>

</div>

);
}

export default ResetPassword;
