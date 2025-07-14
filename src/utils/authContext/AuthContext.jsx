import { createContext, useContext } from "react";
import useAuthProvider from "../authProvider/AuthProvider";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const auth = useAuthProvider(); // ✅ Get user, logout, loading, refreshUser

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
