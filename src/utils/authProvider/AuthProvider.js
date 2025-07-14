// import { useEffect, useState } from "react";
// import { jwtDecode } from "jwt-decode";
// import Cookies from "js-cookie";

// const useAuthProvider = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const token = Cookies.get("accessToken");
//   console.log(token);

//   useEffect(() => {
//     const getUserFromToken = async () => {
//       try {
//         const token = await Cookies.get("accessToken");
//         console.log("All cookies:", Cookies.get()); // Debug: see all cookies
//         console.log("Token from cookies:", token);

//         if (token) {
//           const decoded = jwtDecode(token);
//           console.log("Decoded token:", decoded);
//           setUser(decoded);
//         } else {
//           console.log("No token found in cookies");
//           setUser(null);
//         }
//       } catch (error) {
//         console.error("Error decoding token:", error);
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getUserFromToken();
//   }, []);

//   const logout = () => {
//     Cookies.remove("accessToken", {
//       path: "/",
//       domain:
//         window.location.hostname === "localhost"
//           ? undefined
//           : ".yourdomain.com",
//     });
//     setUser(null);
//   };

//   return { user, logout, loading };
// };

// export default useAuthProvider;

// New Auth Provider

import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";

const useAuthProvider = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // This function handles reading the token and decoding
  const loadUserFromToken = async () => {
    try {
      const token = Cookies.get("accessToken");
      console.log("All cookies:", Cookies.get());
      console.log("Token from cookies:", token);

      if (token) {
        const decoded = jwtDecode(token);
        console.log("Decoded token:", decoded);
        setUser(decoded);
      } else {
        console.log("No token found in cookies");
        setUser(null);
      }
    } catch (error) {
      console.error("Error decoding token:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserFromToken();
  }, []);

  // BONUS: Call this after login to refresh auth state
  const refreshUser = () => {
    setLoading(true);
    loadUserFromToken();
  };

  const logout = () => {
    Cookies.remove("accessToken");
    setUser(null);
  };

  return { user, logout, loading, refreshUser };
};

export default useAuthProvider;
