import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import './Navigation.css';
import {  } from "console";


export default function Navigation() {

    const {currentUser, logout} = useAuth();
    const navigate = useNavigate();

    // handle user logout
    async function handleLogout() {
        try {
            await logout();
        navigate("/login");
        } catch (error) {
            console.error('failed to loging' + error);
            
        }

    }

    return (
        <div className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-log">Registration  </Link>

                <div className="nav-menu">
                    {currentUser ? (
                        // show user menu when logged in
                        <div className="nav-user">
                            <span className="nav-username">
                                hellow, {currentUser.displayName || currentUser.email}
                            </span>
                            <Link to="/dashboard" className="nav-link">Dashboard</Link>
                            <button className="nav-logout" onClick={handleLogout}>Logout</button>
                        </div>
                    ) : (
                        // show auth links when not logged in
                        <div className="nav-auth">
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/signup" className="nav-link nav-register">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}