import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";

function Dashboard() {
  const { session, signOut: signOutUser } = useAuth();
  const navigate = useNavigate();

  const handleSignout = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signOutUser();
      navigate("/login");
    } catch (err) {
      console.error("Error signing out: ", err);
    }
  };

  return (
    <>
      <h1>This is the dashboard</h1>
      <p>{session?.user?.email}</p>
      {/* {session === undefined ? (
        // <p>hello, {session?.user?.email}!</p>
      ) : (
        <p>hello null</p>
      )} */}

      <button onClick={handleSignout}>Logout</button>
    </>
  );
}

export default Dashboard;
