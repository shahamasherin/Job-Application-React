import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NewForgot.css"; // <-- add CSS file

function New_forgott_password() {
  const [newpassword, setNew] = useState("");
  const [confirmpassword, setConfirm] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (newpassword !== confirmpassword) {
      alert("New password and confirm password don't match!");
      return;
    }

    const email = localStorage.getItem("email");
    const userdata = { email, newpassword };

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/myapp/new_forgott_password/",
        userdata
      );

      if (res.data.task === "ok") {
        alert("Password changed successfully!");
        navigate("/login");
      } else {
        alert(res.data.message || "Password change failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="change-wrapper">
      <div className="change-box">
        <h3>Reset Password</h3>

        <form onSubmit={submit}>
          <input
            type="password"
            placeholder="Enter New Password"
            onChange={(e) => setNew(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button type="submit" className="change-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default New_forgott_password;
