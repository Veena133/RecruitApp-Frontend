import { Navigate } from "react-router-dom";
import { getLoggedInUser, isAdminUser } from "../utils/roleUtils";

function ProtectedRoute({ children }) {
  const user = getLoggedInUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdminUser()) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;