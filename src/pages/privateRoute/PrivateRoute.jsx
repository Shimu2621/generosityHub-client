/* eslint-disable react/prop-types */
import { Navigate } from "react-router";
import { useAuth } from "@/utils/authContext/AuthContext";

const PrivateRoute = ({ element, allowedRole }) => {
  const { user, loading } = useAuth();

  console.log(user);
  console.log(allowedRole);

  if (loading) {
    return <p>...Loading</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  // if (allowedRole && !allowedRole.includes(user.role)) {
  //   return <Navigate to="/" />;
  // }

  if (allowedRole && (!user.role || !allowedRole.includes(user.role))) {
    return <Navigate to="/" />;
  }

  return element;
};

export default PrivateRoute;
