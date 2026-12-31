import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { supabaseClient } from "../supabaseClient.tsx";

function Dashboard() {
  const { session, signOut: signOutUser } = useAuth();

  const handleSignout = async () => {
    // e.preventDefault();

    try {
      await signOutUser();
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
