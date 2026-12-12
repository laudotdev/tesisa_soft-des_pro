import "../styles/SignupPage.css";

interface SignupPageProps {
  heading: string;
}

const SignupPage = ({ heading }: SignupPageProps) => {
  return (
    <>
      <h1>
        {heading}
        <span>.</span>
      </h1>
      <p>Create an account to get started</p>
      <div className="create-account">
        <h3>Create New Account</h3>
        <p className="fill">
          Fill in the details below to create a new account.
        </p>

        <label>Account Type</label>
        <select name="account-type" id="select" className="select">
          <option id="member" selected>
            Member
          </option>
          <option id="admin">Administrator</option>
        </select>
        <label>Student Number</label>
        <input
          type="text"
          name="student-number"
          id="signupStudentNumber"
          className="student-number-signup"
          placeholder="e.g., 25-1-1-****"
          required
        />
        <label>Full Name</label>
        <input
          type="text"
          name=""
          className="full-name"
          id="fullName"
          placeholder="e.g., John Doe"
        />
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          id="email"
          className="email"
          placeholder="e.g., cpelau****@laupyde.online"
        />
        <label>Password</label>
        <input
          type="password"
          name="password"
          className="password-signup"
          id=""
          placeholder="Enter your password"
        />
        <button id="createAccountBtn" className="create-account-btn">
          Create Account
        </button>
        <a href="../pages/LoginPage.tsx" target="_blank">
          Back to Login
        </a>
      </div>
    </>
  );
};

export default SignupPage;
