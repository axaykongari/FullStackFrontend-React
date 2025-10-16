import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC<{ setIsAuthenticated?: (v: boolean) => void }> = ({
    setIsAuthenticated,
}) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.dispatchEvent(new Event("authChanged")); // ✅ notify app
        if (setIsAuthenticated) setIsAuthenticated(false);
        navigate("/");
    };

    return (
        <nav className="bg-blue-600 text-white px-4 py-3 flex justify-between">
            <div className="space-x-4">
                <Link to="/dashboard" className="hover:underline">
                    Dashboard
                </Link>
                <Link to="/tasks" className="hover:underline">Tasks</Link>
                <Link to="/profile" className="hover:underline">
                    Profile
                </Link>
            </div>
            <button
                onClick={handleLogout}
                className="bg-blue-800 px-3 py-1 rounded-md hover:bg-blue-900"
            >
                Logout
            </button>
        </nav>
    );
};

export default Navbar;
