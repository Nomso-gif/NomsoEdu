import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();

  // Wait until AuthContext finishes checking localStorage
  if (loading) {
    return <p>Loading...</p>;
  }

  // If no token after loading, redirect
  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
