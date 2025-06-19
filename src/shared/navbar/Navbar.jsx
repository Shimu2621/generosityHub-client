import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import navlogo from "../../../public/images/navbarlogo/navlogo1.png";
import toast from "react-hot-toast";
import useAuthProvider from "../../utils/authProvider/AuthProvider";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthProvider(); // Get user and logout function from authProvider.js
  console.log("user:", user);

  const handleLogout = () => {
    logout(); // Call the logout function to remove the token and clear user state
    toast.success("You Logged Out successfully!");
    navigate("/");
  };

  return (
    <div className="navbar bg-base-100 flex  items-center justify-center gap-6 sm:gap-4 lg:gap-8 px-4 sm:px-6 lg:px-10 max-w-screen-xl mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost block lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 mt-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="green"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-md dropdown-content bg-base-100 rounded-box z-[1] m-3  mt-3  w-[120px]  shadow-lg"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/donationPage">Donation</NavLink>
            </li>
            <li>
              <NavLink to="/fundraiserPage">Fundraiser</NavLink>
            </li>
            <li>
              <NavLink to="/aboutus">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/contactus">Contact Us</NavLink>
            </li>
          </ul>
        </div>
        {/* Logo Container */}
        <div className="btn btn-ghost relative text-lg  items-start mx-auto gap-0  lg:flex md:flex hidden ">
          <img
            src={navlogo}
            alt="Logo"
            className="h-16 w-16 object-contain rounded-full pb-2"
          />
          <a
            style={{ boxShadow: "0 1px 0 0 gray" }}
            className="font-bold text-sm lg:text-lg text-center underline decoration-gray-500 decoration-2 text-neutral-500 pt-2"
          >
            Generosity
            <span className="text-green-600 text-lg lg:text-xl">Hub</span>
          </a>
        </div>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal flex justify-center items-center space-x-6 text-center px-1">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-bold"
                  : "text-gray-500 font-bold"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/donationPage"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-bold"
                  : "text-gray-500 font-bold"
              }
            >
              Donation
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/fundraiserPage"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-bold"
                  : "text-gray-500 font-bold"
              }
            >
              Fund Raiser
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/aboutus"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-bold"
                  : "text-gray-500 font-bold"
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contactus"
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-bold"
                  : "text-gray-500 font-bold"
              }
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>
      {user && user.userPhoto ? (
        <div className="dropdown">
          <div tabIndex={0} role="button" className=" m-1">
            <div className="avatar">
              <div className="w-14 rounded-full">
                <img src={user.userPhoto} />
              </div>
            </div>
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[2]  underline-offset-auto w-40 p-2 shadow "
          >
            <li>
              <a>{user.userName}</a>
            </li>
            <li>
              <Link to="/profile">My Profile</Link>
            </li>
            {user.role === "user" && (
              <li className="text-sm">
                <Link to="/user-transaction">My Transaction</Link>
              </li>
            )}
            {user.role === "admin" && ( // Check if user is an admin
              <li>
                <Link to="/admin/admin-home">Admin Panel</Link>
              </li>
            )}
            <li>
              <a onClick={handleLogout}>Log Out</a>
            </li>
          </ul>
        </div>
      ) : (
        // <button className="btn btn-sm lg:btn-md custom-btn-size bg-gradient-to-r from-green-500 to-green-900 text-white font-bold rounded-lg shadow-lg hover:shadow-green-500/50 transition-shadow">
        //   <Link to="/login">
        //     <p>Join Us</p>
        //   </Link>
        //   <svg
        //     xmlns="http://www.w3.org/2000/svg"
        //     className="h-6 w-6"
        //     fill="none"
        //     viewBox="0 0 24 24"
        //     stroke="currentColor"
        //   >
        //     <path
        //       strokeLinecap="round"
        //       strokeLinejoin="round"
        //       strokeWidth="2"
        //       d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        //     />
        //   </svg>
        // </button>
        <Link to="/login">
          <button className="lg:btn btn-sm btn-green text-white px-3 sm:px-1 lg:px-4 py-1 lg:py-2 bg-gradient-to-r from-green-500 to-green-900  font-bold rounded-lg shadow-lg hover:shadow-green-500/50 transition-shadow">
            Join Us <span className="ml-2">❤️</span>
          </button>
        </Link>
      )}
    </div>
  );
};

export default Navbar;
