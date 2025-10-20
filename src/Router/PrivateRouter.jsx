import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router";
import Loading from "../Components/Loading";

const PrivateRouter = ({ children }) => {
  const { user, loading } = use(AuthContext);
  console.log(loading, user);

  if (loading) {
     return <Loading></Loading>;
  }
  if (user && user?.email) {
    return children;
  }
  return <Navigate to={"/auth/login"}></Navigate>;
};

export default PrivateRouter;
