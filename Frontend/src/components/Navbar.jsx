
import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../features/auth/auth.context";
import { logout } from "../features/auth/services/auth.api";
import "./navbar.scss";

const Navbar = () => {
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loggingOut, setLoggingOut] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const onLogout = async () => {
        setLoggingOut(true);

        try {
            await logout();
            setUser(null);
            closeMenu();
            navigate("/login", { replace: true });
        } catch (err) {
            console.error("Unable to logout:", err);
            alert("Logout failed. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    };

    const navLinks = (
        <>
            <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                    `navbar-link ${isActive ? "active" : ""}`
                }
            >
                Home
            </NavLink>

            <NavLink
                to="/reports"
                onClick={closeMenu}
                className={({ isActive }) =>
                    `navbar-link ${isActive ? "active" : ""}`
                }
            >
                My Reports
            </NavLink>

            <NavLink
                to="/profile"
                onClick={closeMenu}
                className={({ isActive }) =>
                    `navbar-link ${isActive ? "active" : ""}`
                }
            >
                Profile
            </NavLink>
        </>
    );

    return (
        <nav className="app-navbar">
            <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
                <span className="brand-icon">H</span>
                <span>HirePrep</span>
            </NavLink>

            <div className={`navbar-links ${menuOpen ? "menu-open" : ""}`}>
                {navLinks}

                <div className="mobile-menu-user">
                    <span>{user?.username || "User"}</span>
                    <button
                        className="logout-btn"
                        onClick={onLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </div>

            <div className="navbar-user">
                <span className="navbar-username">
                    {user?.username || "User"}
                </span>

                <button
                    className="logout-btn"
                    onClick={onLogout}
                    disabled={loggingOut}
                >
                    {loggingOut ? "Logging out..." : "Logout"}
                </button>
            </div>

            <button
                className={`menu-toggle ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    );
};

export default Navbar;
