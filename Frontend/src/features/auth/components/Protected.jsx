
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Protected = ({ children }) => {
    const { user, loading } = useAuth();

    // Show loading screen while checking authentication
    if (loading) {
        return (
            <div className="auth-loading">
                <h3>Checking your authentication...</h3>
                <p>Please wait while we verify your account.</p>
            </div>
        );
    }

    // Redirect users who are not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Allow authenticated users to access protected routes
    return children;
};

export default Protected;
