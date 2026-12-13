import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function ProtectedRoute() {

    const { isAuthenticated } = useContext(UserContext);

    if (!isAuthenticated) {

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;