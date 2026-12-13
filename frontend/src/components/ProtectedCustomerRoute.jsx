import { Navigate, Outlet } from "react-router-dom";
import useCustomerAuth from "../hooks/useCustomerAuth";

const ProtectedCustomerRoute = () => {
  const { isCustomerAuthenticated, loading } = useCustomerAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-dark text-cream flex items-center justify-center">
        Checking your account...
      </div>
    );
  }

  return isCustomerAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/customer/login" replace />
  );
};

export default ProtectedCustomerRoute;
