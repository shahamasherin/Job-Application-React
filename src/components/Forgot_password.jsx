import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Forgot.css"; // <-- CSS file import

function Forgot_password() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const userdata = { email };

      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/forgot_password/",
        userdata
      );

      console.log("Response:", res.data);

      if (res.data.task === "Email sent Successfully") {
        alert("Sent OTP to your registered email");
        localStorage.setItem("email", email);
        navigate("/otp_code");
      } else if (res.data.task === "email_not_found") {
        alert("Email not found!");
      } else if (res.data.task === "email_error") {
        alert("Error sending email!");
      } else {
        alert("Something went wrong!");
      }
    } catch (err) {
      alert("Server error!");
      console.log(err);
    }
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-box">

        <h3>Forgot Password</h3>

        <input
          type="email"
          placeholder="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={submit} className="continue-btn">
          Continue
        </button>
      </div>
    </div>
  );
}

export default Forgot_password;
