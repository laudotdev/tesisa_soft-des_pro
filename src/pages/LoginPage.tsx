// import React from "react";
import "../styles/LoginPage.css";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.tsx";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  // const [fullName, setFullName] = useState("");
  // const [studentNumber, setStudentNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // const auth = UserAuth();

  const { loginUser } = useAuth();
  // const {
  //   session,
  //   signupNewUser,
  //   signInUser,
  //   signOut: signOutUser,
  // } = auth?.session;
  // console.log(session);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await loginUser({
        email,
        password,
      });

      if (result.success) {
        navigate("/dashboard");
        console.log("hello login success");
      } else {
        setError(result.error ?? "Invalid email or Password");
      }
    } catch (err) {
      setError("an error occured-login");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <form onSubmit={handleLogin} className="form">
        <h2>
          Welcome back, <span>Tesisa.</span>
        </h2>
        <p>Sign in to your Tesisa's account to continue.</p>

        <label>Email</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          name="number"
          className="email"
          id="email"
          placeholder="e.g., cpelaur****@laupyde.online"
          required
        />
        <label>Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          name="password"
          id="password"
          className="password"
          required
          placeholder="Enter your password"
        />
        <button
          type="submit"
          disabled={loading}
          className="login-button"
          id="loginButton"
        >
          Log In
        </button>
        <p id="status"></p>
      </form>
    </>
  );
};

export default LoginPage;
