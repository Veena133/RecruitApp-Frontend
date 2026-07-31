import { useEffect, useRef } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  getLoggedInUser,
  isAdminUser,
  handleAdminAccessDenied,
} from "../utils/roleUtils";

function AdminRoute({ children }) {
  const navigate = useNavigate();
  const deniedRef = useRef(false);

  const user = getLoggedInUser();

  useEffect(() => {
    if (!user) return;

    if (!isAdminUser() && !deniedRef.current) {
      deniedRef.current = true;

      handleAdminAccessDenied({
        navigate,
        shouldRedirect: true,
        delay: 1800,
      });
    }
  }, [navigate]); // <-- removed user

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdminUser()) {
    return null;
  }

  return children;
}

export default AdminRoute;