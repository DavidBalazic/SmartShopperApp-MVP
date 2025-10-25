import { Navigate } from "react-router-dom";
import UserService from "../api//UserService";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = UserService.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;