// import React from "react";
// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({ children, allowedRoles }) {
//   const username = localStorage.getItem("username");
//   const role = localStorage.getItem("role");

//   if (!username) {
//     // Not logged in
//     return <Navigate to="/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(role)) {
//     // Logged in but role not allowed
//     return <Navigate to="/unauthorized" replace />;
//   }

//   // Allowed
//   return children;
// }

// src/components/ProtectedRoute.jsx
//import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  if (!username) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
