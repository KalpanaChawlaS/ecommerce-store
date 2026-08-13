import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isLoggedIn = JSON.parse(
    localStorage.getItem("isLoggedIn")
  );

  return isLoggedIn ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;