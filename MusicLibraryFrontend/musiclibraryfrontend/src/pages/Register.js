
// import React, { useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import "../Register.css";

// function Register() {

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");

//   const [otp, setOtp] = useState("");
//   const [showOtp, setShowOtp] = useState(false);

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     try {

//       await axios.post("http://localhost:5000/api/auth/register", {
//         name,
//         email,
//         phone,
//         password
//       });

//       Swal.fire({
//         icon: "success",
//         title: "OTP Sent",
//         text: "Check your email for OTP",
//         timer: 1500,
//         showConfirmButton: false
//       });

//       setShowOtp(true);

//     } catch (error) {

//       Swal.fire({
//         icon: "error",
//         title: "Registration Failed",
//         text: error.response?.data?.message || "Something went wrong"
//       });

//     }
//   };

//   const verifyOtp = async () => {

//     try {

//       await axios.post("http://localhost:5000/api/auth/verify-otp", {
//         email,
//         otp
//       });

//       Swal.fire({
//         icon: "success",
//         title: "OTP Verified",
//         text: "Account verified successfully",
//         timer: 1500,
//         showConfirmButton: false
//       }).then(() => {
//         window.location.href = "/";
//       });

//     } catch (error) {

//       Swal.fire({
//         icon: "error",
//         title: "Verification Failed",
//         text: error.response?.data?.message || "Invalid OTP"
//       });

//     }
//   };

//   const resendOtp = async () => {

//     try {

//       await axios.post("http://localhost:5000/api/auth/resend-otp", {
//         email
//       });

//       Swal.fire({
//         icon: "success",
//         title: "OTP Resent",
//         text: "Check your email again",
//         timer: 1500,
//         showConfirmButton: false
//       });

//     } catch (error) {

//       Swal.fire({
//         icon: "error",
//         title: "Error",
//         text: "Could not resend OTP"
//       });

//     }
//   };

//   return (
//     <div className="auth-root">
//       <div className="noise-overlay" />
//       <div className="dot-grid" />

//       <div className="auth-card">

//         <p className="auth-eyebrow">Get started</p>

//         <h1 className="auth-title">
//           Cre<em>ate</em>
//         </h1>

//         <p className="auth-subtitle">Join and start listening</p>

//         <div className="divider-line" />

//         <form onSubmit={handleRegister}>

//           <div className="field-row">

//             <div className="field-group">
//               <label className="field-label">Full Name</label>

//               <input
//                 type="text"
//                 className="field-input"
//                 placeholder="Your name"
//                 required
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </div>

//             <div className="field-group">
//               <label className="field-label">Phone</label>

//               <input
//                 type="text"
//                 className="field-input"
//                 placeholder="+1 234 567 89"
//                 required
//                 onChange={(e) => setPhone(e.target.value)}
//               />
//             </div>

//           </div>

//           <div className="field-group">
//             <label className="field-label">Email address</label>

//             <input
//               type="email"
//               className="field-input"
//               placeholder="you@example.com"
//               required
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div className="field-group">
//             <label className="field-label">Password</label>

//             <input
//               type="password"
//               className="field-input"
//               placeholder="••••••••"
//               required
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           {!showOtp && (
//             <button type="submit" className="auth-btn">
//               Create account →
//             </button>
//           )}

//         </form>

//         {showOtp && (

//           <div className="field-group" style={{ marginTop: "20px" }}>

//             <label className="field-label">Enter OTP</label>

//             <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

//               <input
//                 type="text"
//                 className="field-input"
//                 placeholder="Enter OTP"
//                 value={otp}
//                 onChange={(e) => setOtp(e.target.value)}
//               />

//               <button
//                 onClick={verifyOtp}
//                 className="auth-btn"
//                 style={{ padding: "10px 15px" }}
//               >
//                 Verify
//               </button>

//               <button
//                 onClick={resendOtp}
//                 title="Resend OTP"
//                 style={{
//                   background: "transparent",
//                   border: "none",
//                   cursor: "pointer",
//                   fontSize: "20px"
//                 }}
//               >
//                 🔄
//               </button>

//             </div>

//           </div>

//         )}

//         <p className="auth-footer">
//           Already have an account? <Link to="/">Sign in</Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// export default Register;


import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "../Register.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [timer, setTimer] = useState(30);

  const inputs = useRef([]);

  useEffect(() => {
    let interval;

    if (showOtp && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [showOtp, timer]);

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        phone,
        password
      });

      Swal.fire({
        icon: "success",
        title: "OTP Sent",
        text: "Check your email for OTP",
        timer: 1500,
        showConfirmButton: false
      });

      setShowOtp(true);
      setTimer(30);

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.message || "Something went wrong"
      });

    }
  };

  const handleOtpChange = (value, index) => {

    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }

  };

  const verifyOtp = async () => {

    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      Swal.fire("Error", "Enter complete OTP", "error");
      return;
    }

    try {

      await axios.post("http://localhost:5000/api/auth/verify-otp", {
        email,
        otp: otpCode
      });

      Swal.fire({
        icon: "success",
        title: "OTP Verified",
        text: "Account verified successfully",
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        window.location.href = "/";
      });

    } catch (error) {

      Swal.fire(
        "Verification Failed",
        error.response?.data?.message || "Invalid OTP",
        "error"
      );

    }

  };

  const resendOtp = async () => {

    try {

      await axios.post("http://localhost:5000/api/auth/resend-otp", {
        email
      });

      setTimer(30);

      Swal.fire({
        icon: "success",
        title: "OTP Resent",
        text: "Check your email again",
        timer: 1500,
        showConfirmButton: false
      });

    } catch (error) {

      Swal.fire("Error", "Could not resend OTP", "error");

    }

  };

  return (
    <div className="auth-root">
      <div className="noise-overlay" />
      <div className="dot-grid" />

      <div className="auth-card">

        <p className="auth-eyebrow">Get started</p>

        <h1 className="auth-title">
          Cre<em>ate</em>
        </h1>

        <p className="auth-subtitle">Join and start listening</p>

        <div className="divider-line" />

        {!showOtp && (

          <form onSubmit={handleRegister}>

            <div className="field-row">

              <div className="field-group">
                <label className="field-label">Full Name</label>

                <input
                  type="text"
                  className="field-input"
                  placeholder="Your name"
                  required
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label">Phone</label>

                <input
                  type="text"
                  className="field-input"
                  placeholder="+1 234 567 89"
                  required
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

            </div>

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

            <button type="submit" className="auth-btn">
              Create account →
            </button>

          </form>

        )}

        {showOtp && (

          <div className="otp-container">

            <p style={{ marginBottom: "15px" }}>Enter OTP</p>

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>

              {otp.map((digit, index) => (

                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  ref={(el) => (inputs.current[index] = el)}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  style={{
                    width: "45px",
                    height: "50px",
                    fontSize: "20px",
                    textAlign: "center",
                    borderRadius: "6px",
                    border: "1px solid #ccc"
                  }}
                />

              ))}

            </div>

            <button
              onClick={verifyOtp}
              className="auth-btn"
              style={{ marginTop: "20px" }}
            >
              Verify OTP
            </button>

            <div style={{ marginTop: "15px" }}>

              {timer > 0 ? (
                <p>Resend OTP in {timer}s</p>
              ) : (
                <button
                  onClick={resendOtp}
                  style={{
                    border: "none",
                    background: "none",
                    color: "#2563eb",
                    cursor: "pointer"
                  }}
                >
                  🔄 Resend OTP
                </button>
              )}

            </div>

          </div>

        )}

        <p className="auth-footer">
          Already have an account? <Link to="/">Sign in</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;