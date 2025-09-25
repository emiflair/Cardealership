import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import "./Header.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    
    const logout = async (e) => {
        e.preventDefault();
        let logout_url = window.location.origin + "/djangoapp/logout";
        const res = await fetch(logout_url, {
            method: "GET",
        });
        
        const json = await res.json();
        if (json) {
            let username = sessionStorage.getItem('username');
            sessionStorage.removeItem('username');
            window.location.href = window.location.origin;
            window.location.reload();
            alert("Logging out " + username + "...")
        } else {
            alert("The user could not be logged out.")
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    // Get the username in the current session
    let curr_user = sessionStorage.getItem('username');

    return (
        <header className="professional-header">
            <nav className="professional-navbar">
                <div className="navbar-container">
                    {/* Brand Logo */}
                    <div className="navbar-brand">
                        <a href="/" className="header-brand">
                            🚗 Dealerships
                        </a>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="navbar-nav">
                        <a 
                            href="/" 
                            className={`nav-link ${isActive('/') ? 'active' : ''}`}
                        >
                            Home
                        </a>
                        <a 
                            href="/dealers" 
                            className={`nav-link ${isActive('/dealers') ? 'active' : ''}`}
                        >
                            Dealerships
                        </a>
                        <a 
                            href="/about" 
                            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                        >
                            About Us
                        </a>
                        <a 
                            href="/contact" 
                            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                        >
                            Contact Us
                        </a>
                    </div>

                    {/* User Section */}
                    <div className="navbar-user">
                        {curr_user && curr_user !== "" ? (
                            <>
                                <span className="user-welcome">
                                    Welcome, {curr_user}
                                </span>
                                <a 
                                    href="/djangoapp/logout" 
                                    onClick={logout}
                                    className="auth-btn logout-btn"
                                >
                                    Logout
                                </a>
                            </>
                        ) : (
                            <>
                                <a href="/login" className="auth-btn login-btn">
                                    Login
                                </a>
                                <a href="/register" className="auth-btn register-btn">
                                    Register
                                </a>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className="mobile-toggle"
                        onClick={toggleMenu}
                        aria-label="Toggle navigation"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <a 
                            href="/" 
                            className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Home
                        </a>
                        <a 
                            href="/dealers" 
                            className={`mobile-nav-link ${isActive('/dealers') ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Dealerships
                        </a>
                        <a 
                            href="/about" 
                            className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            About Us
                        </a>
                        <a 
                            href="/contact" 
                            className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Contact Us
                        </a>
                        
                        <div className="mobile-user-section">
                            {curr_user && curr_user !== "" ? (
                                <>
                                    <span className="mobile-user-welcome">
                                        Welcome, {curr_user}
                                    </span>
                                    <a 
                                        href="/djangoapp/logout" 
                                        onClick={logout}
                                        className="auth-btn logout-btn"
                                    >
                                        Logout
                                    </a>
                                </>
                            ) : (
                                <>
                                    <a href="/login" className="auth-btn login-btn">
                                        Login
                                    </a>
                                    <a href="/register" className="auth-btn register-btn">
                                        Register
                                    </a>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Header
