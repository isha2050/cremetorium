import { Navigate } from "react-router-dom";

const PrivateRoute = ({ element, allowedRoles }) => {
  const userRole = Number(localStorage.getItem("user_role") || 0);
  if (userRole && allowedRoles?.includes(userRole)) {
    return (
      <>
        {/* <Header /> */}
        {element}
      </>
    );
  }

  return <Navigate to="/" replace />;
};

export default PrivateRoute;
