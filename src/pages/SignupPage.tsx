import "../styles/SignupPage.css";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.tsx";
import { useNavigate, Link } from "react-router-dom";

interface SignupPageProps {
  heading: string;
}

const SignupPage = ({ heading }: SignupPageProps) => {
  const [studentNumber, setStudentNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // const auth = UserAuth();

  const { signupNewUser } = useAuth();
  // const {
  //   session,
  //   signupNewUser,
  //   signInUser,
  //   signOut: signOutUser,
  // } = auth?.session;
  // console.log(session);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signupNewUser({
        fullName,
        studentNumber,
        email,
        password,
      });

      if (result.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError("an error occured-sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>
        {heading}
        <span>.</span>
      </h1>
      <p>Create an account to get started</p>
      <form onSubmit={handleSignup} className="create-account">
        <h3>Create New Account</h3>
        <p className="fill">
          Fill in the details below to create a new account.
        </p>

        <label>Account Type</label>
        <select name="account-type" id="select" className="select">
          <option id="member" selected>
            Member
          </option>
          <option disabled id="admin">
            Administrator
          </option>
        </select>
        <label>Student Number</label>
        <input
          onChange={(e) => setStudentNumber(e.target.value)}
          type="text"
          name="student-number"
          id="signupStudentNumber"
          className="student-number-signup"
          placeholder="e.g., 25-1-1-****"
          required
        />
        <label>Full Name</label>
        <input
          onChange={(e) => setFullName(e.target.value)}
          type="text"
          name=""
          className="full-name"
          id="fullName"
          placeholder="e.g., John Doe"
        />
        <label>Email Address</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          name="email"
          id="email"
          className="email"
          placeholder="e.g., cpelau****@laupyde.online"
        />
        <label>Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          name="password"
          className="password-signup"
          id=""
          placeholder="Enter your password"
        />
        <button
          type="submit"
          disabled={loading}
          id="createAccountBtn"
          className="create-account-btn"
        >
          Sign Up
        </button>
        {error && <p>{error}</p>}
        <Link to="/login">Back to Login</Link>
      </form>
    </>
  );
};

export default SignupPage;
