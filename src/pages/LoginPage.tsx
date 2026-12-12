// import React from "react";
import "../styles/LoginPage.css";

const LoginPage = () => {
  return (
    <>
      <div className="form">
        <h2>
          Welcome back, <span>Tesisa.</span>
        </h2>
        <p>Sign in to your Tesisa's account to continue.</p>

        <label>Student Number</label>
        <input
          type="text"
          name="number"
          className="student-number"
          id="studentNumber"
          placeholder="e.g., 25-1-1-****"
          required
        />
        <label>Password</label>
        <input
          type="password"
          name="password"
          id="password"
          className="password"
          required
          placeholder="Enter your password"
        />
        <button className="login-button" id="loginButton">
          Log In
        </button>
        <p id="status"></p>
      </div>
    </>
  );
};

export default LoginPage;
