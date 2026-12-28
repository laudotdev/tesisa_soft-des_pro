import { createBrowserRouter } from "react-router-dom";

import LoginPage from "./pages/LoginPage.tsx";
import SignupPage from "./pages/SignupPage.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Devs from "./pages/Devs.tsx"
import App from "./App.tsx";
export const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/devs", element: <Devs /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignupPage heading="Tesisa" /> },
  // { path: "/lading", element: <LoginPage />},
]);