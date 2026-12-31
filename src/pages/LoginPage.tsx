// import React from "react";
import "../styles/LoginPage.css";
import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { useAuth } from "../context/AuthContext.tsx";
import { useNavigate, Link } from "react-router-dom"; // to use Linnk future
import { validateLogin } from "../validation/loginAndSignupValidation.ts";

const LoginPage = () => {
  // const [fullName, setFullName] = useState("");
  // const [studentNumber, setStudentNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const { loginUser } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // validate first
    if (emailRef.current && passwordRef.current) {
      const valid = validateLogin(emailRef.current, passwordRef.current);

      if (!valid) {
        setError("Please fill all the fields");
        return;
      }
    }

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
      setError("An error occured-login");
    } finally {
      setLoading(false);
    }
  };

  // for token session, check if users already logged in;
  const { session } = useAuth();
  useEffect(() => {
    if(session) {
      navigate('/dashboard');
    }
  }, [session, navigate]);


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
          ref={emailRef}
          type="text"
          name="number"
          className="email"
          id="email"
          
          placeholder="e.g., cpelaur****@laupyde.online"
        />
        <label>Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          ref={passwordRef}
          type="password"
          name="password"
          id="password"
          className="password"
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
        {error && <p className="error-message">{error}</p>}
        <Link to="/signup">Create an account</Link>
      </form>
    </>
  );
};

export default LoginPage;
