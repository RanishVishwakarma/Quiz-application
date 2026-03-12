import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const isAdmin = sessionStorage.getItem("admin");

  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
