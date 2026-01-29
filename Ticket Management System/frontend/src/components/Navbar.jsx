import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">CINEBOOK</Link>
                <div>
                    {/* Placeholder for Login/Signup */}
                    <button className="btn btn-primary">Sign In</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
