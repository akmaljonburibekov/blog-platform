import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, authLoading, children }) {
  if (authLoading) {
    return <p>Loading...</p>;
  }
  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
}

export default ProtectedRoute;