
import React from "react";
import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Protected = ({ children }) => {
    const { loading, user } = useAuth();

    // Handle authentication loading state
    if (loading) {
        return (
            <main className="auth-loading">
                <p>Verifying your session, please wait...</p>
            </main>
        );
    }

    // Redirect unauthenticated users
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default Protected;
