import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import TaskPage from "./pages/TaskPage";
import TaskEditPage from "./pages/TaskEditPage";

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
        !!localStorage.getItem("token")
    );
    const navigate = useNavigate();

    useEffect(() => {
        const syncAuth = () => setIsAuthenticated(!!localStorage.getItem("token"));
        window.addEventListener("storage", syncAuth);
        window.addEventListener("authChanged", syncAuth);
        return () => {
            window.removeEventListener("storage", syncAuth);
            window.removeEventListener("authChanged", syncAuth);
        };
    }, []);

    useEffect(() => {
        if (!isAuthenticated && window.location.pathname !== "/register") {
            navigate("/");
        }
    }, [isAuthenticated, navigate]);

    return (
        <>
            {isAuthenticated && <Navbar setIsAuthenticated={setIsAuthenticated} />}
            <div className="container mx-auto p-4">
                <Routes>
                    <Route
                        path="/"
                        element={
                            isAuthenticated ? (
                                <Navigate to="/dashboard" />
                            ) : (
                                <Login setIsAuthenticated={setIsAuthenticated} />
                            )
                        }
                    />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/dashboard"
                        element={
                            isAuthenticated ? <Dashboard /> : <Navigate to="/" />
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            isAuthenticated ? <Profile /> : <Navigate to="/" />
                        }
                    />
                    <Route path="/tasks" element={<TaskPage />} />
                    <Route path="/tasks/edit/:id" element={<TaskEditPage />} />
                </Routes>
            </div>
        </>
    );
};

export default App;
