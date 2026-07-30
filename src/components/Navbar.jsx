import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );
  const shortlisted = useSelector(
    state => state.shortlisted
  );

  return (

    <nav>

      <div className="logo">
        Recruit<span>Pro</span>
      </div>

      <div className="nav-links">

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/candidates">
          Candidates
        </NavLink>

        {user && (
          <NavLink to="/add-candidate">
            Add Candidate
          </NavLink>
        )}

        {!user && (
          <>
            <NavLink to="/signup">
              Signup
            </NavLink>

            <NavLink to="/login">
              Login
            </NavLink>
          </>
        )}

        {user && (
          <NavLink to="/logout">
            Logout
          </NavLink>
        )}
        <Link to="/shortlisted">
          Shortlisted ({shortlisted.length})
        </Link>
      </div>

    </nav>

  );
}

export default Navbar;