import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Candidates from "../pages/Candidates";
import CandidateDetails from "../pages/CandidateDetails";
import AddCandidate from "../pages/AddCandidate";
import EditCandidate from "../pages/EditCandidate";
import Logout from "../pages/Logout";
import Shortlisted from "../pages/Shortlisted";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/logout" element={<Logout />} />

      <Route path="/candidates" element={<Candidates />} />

      <Route
        path="/candidates/:id"
        element={<CandidateDetails />}
      />

      <Route
        path="/add-candidate"
        element={
          <ProtectedRoute>
            <AddCandidate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-candidate/:id"
        element={
          <ProtectedRoute>
            <EditCandidate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/shortlisted"
        element={<Shortlisted />}
      />

    </Routes>
  );
}

export default AppRoutes;