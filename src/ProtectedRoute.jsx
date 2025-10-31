import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) {
    return <div>Loading...</div>; // Wait until AuthContext finishes reading localStorage
  }
  if (!user) {
    return <Navigate to="/" replace />; //redirect to Login if not logged in
  }
  return children;
}

export default ProtectedRoute;
