import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");

  if (!token) {

    return (
      <Navigate
        to="https://zerodha-frontend-f9qb.onrender.com/login"
      />
    );

  }

  return children;
};

export default ProtectedRoute;