import React from "react";

const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");

  if (!token) {

    window.location.href =
      "https://zerodha-frontend-f9qb.onrender.com/login";

    return null;
  }

  return children;
};

export default ProtectedRoute;