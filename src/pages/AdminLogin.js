import React, { useState } from "react";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    adminId: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Admin Login:", formData);
    alert("Admin Logged In Successfully!");
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">

        <h2 className="admin-login-title">Admin Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          className="admin-input"
          onChange={handleChange}
        />

        <input
          type="text"
          name="adminId"
          placeholder="Enter Admin ID"
          className="admin-input"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          className="admin-input"
          onChange={handleChange}
        />

        <button className="admin-login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
