import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";

const ProtectedRoute = ({ children }) => {
  // Read userId from URL if present and save to localStorage
  const params = new URLSearchParams(window.location.search);
  const userIdFromURL = params.get("userId");

  if (userIdFromURL) {
    localStorage.setItem("userId", userIdFromURL);
    // Clean URL without reloading
    window.history.replaceState({}, "", "/");
  }

  const isLoggedIn = localStorage.getItem("userId");

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = "http://localhost:3000/login";
    }
  }, [isLoggedIn]);

  return isLoggedIn ? children : null;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
