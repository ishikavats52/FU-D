import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading, isGuest } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or your custom loading component
  }

  // Allow access if user is logged in OR is a guest
  if (!user && !isGuest && !localStorage.getItem('isGuest')) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;