import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../features/auth/auth.context";
import { logout } from "../features/auth/services/auth.api";
import "./navbar.scss";

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  const onLogout = async () => {
    setLoggingOut(true);

    try {
      await logout();
      setUser(null);
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Unable to logout:", err);
      alert("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="app-navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="brand-icon">H</span>
        <span>HirePrep</span>
      </NavLink>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : ""}`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : ""}`
          }
        >
          My Reports
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : ""}`
          }
        >
          Profile
        </NavLink>
      </div>

      <div className="navbar-user">
        <span className="navbar-username">{user?.username || "User"}</span>

        <button className="logout-btn" onClick={onLogout} disabled={loggingOut}>
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
