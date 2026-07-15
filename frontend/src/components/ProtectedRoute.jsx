import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// Wrap any page that requires login with this component.
// If we're still checking the token, show nothing (avoids a flash).
// If there's no user, redirect to /login.
// Otherwise, render the page that was passed in as children.
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen bg-background text-text'>
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to='/login' replace />;
  }

  return children;
};

export default ProtectedRoute;
