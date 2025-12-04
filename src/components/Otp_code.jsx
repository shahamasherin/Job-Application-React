import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OtpCode.css"; // 👉 add CSS file

function Otp_code() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/myapp/otp/",
        {
          email: localStorage.getItem("email"),
          otp,
        }
      );

      if (response.data.task === "ok") {
        navigate("/new_forgott_password");
      } else {
        alert("Invalid OTP");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="otp-wrapper">
      <div className="otp-box">
        <h3>Verify OTP</h3>

        <input
          type="text"
          placeholder="Enter 4 digit OTP"
          maxLength={4}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button className="otp-btn" onClick={submit}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default Otp_code;
