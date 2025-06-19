import React, { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import toast from "react-hot-toast";
import axios from "axios";
import useAuthProvider from "../../utils/authProvider/AuthProvider";

const Profile = () => {
  const { user, loading } = useAuthProvider();
  const [userProfile, setUserProfile] = useState({
    userName: "",
    email: "",
    userPhone: "",
    address: {
      street: "",
      city: "",
      zipCode: "",
      country: "",
    },
    message: "",
    userPhoto: "",
  });
  console.log("Address:", userProfile.address);

  // useEffect(() => {
  //   const fetchProfile = async () => {
  //     if (!user?.id) return; // Ensure user.id exists before making the request
  //     try {
  //       const response = await axios.get(
  //         `https://generosityhub-server.vercel.app/api/get-user/${user.id}`
  //       );
  //       console.log("Get user:", response);
  //       setUserProfile(response.data);
  //     } catch (error) {
  //       console.log("Failed to fetch user profile:", error);
  //     }
  //   };
  //   fetchProfile();
  // }, [user?.id]);

  // // Handle form input changes
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   // Check name contains address related field
  //   if (name.includes("address.")) {
  //     const addressField = name.split(".")[1];
  //     setUserProfile((prev) => ({
  //       ...prev,
  //       address: { ...prev.address, [addressField]: value },
  //     }));
  //   } else {
  //     setUserProfile((prev) => ({ ...prev, [name]: value }));
  //   }
  // };

  // const handleUpdate = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const response = await axios.put(
  //       `https://generosityhub-server.vercel.app/api/users/${user.id}`
  //     );
  //     console.log("Update User:", response);
  //     setUserProfile(response.data);
  //   } catch (error) {
  //     console.log("Update error:", error);
  //   }
  // };

  if (!user) {
    return <div>Please log in to view your profile!</div>;
  }

  // Spinner for Loading State
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-green-500 border-b-transparent border-l-transparent"></div>
          <div className="absolute inset-2 animate-spin-slower rounded-full border-4 border-t-transparent border-b-green-500 border-r-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto pt-20 h-auto">
      <h2 className="m-8 text-2xl font-semibold text-gray-700 mb-6">
        My Profile
      </h2>
      {/* Photo */}
      <div className="border border-gray-100 h-auto rounded-md shadow-2xl">
        <div className="px-8 flex flex-col md:flex-row justify-between items-center pt-4">
          <img
            className="w-36 h-36 object-cover rounded-full"
            src={user?.userPhoto || "/default-avatar.png"}
            alt="User"
          />
          {/* edit button */}
          <button className="flex justify-center items-center gap-2 btn btn-success text-sm md:text-base py-2 px-4 bg-gradient-to-r from-green-500 to-green-900 text-white font-bold  shadow-lg hover:shadow-green-500/50 transition-shadow">
            <span className="text-white">
              <CiEdit size={20} />
            </span>
            Edit
          </button>
        </div>

        {/* Divider */}
        <div className="h-[1px] m-4 bg-gray-300 my-4"></div>

        {/* Card */}
        <div className="text-green-600 font-medium mt-4 px-8"></div>

        {
          <div className="card bg-gray-100 m-5 w-full max-w-[960px] rounded-md">
            <h2 className="p-6 text-xl font-semibold text-gray-500">
              Personal Information
            </h2>
            <form className="card-body pt-0 py-2 px-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Fullname */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-gray-500 font-medium">
                    Fullname
                  </span>
                </label>
                <input
                  type="text"
                  name="userName"
                  defaultValue={user.userName}
                  placeholder="Enter your name"
                  className="input input-bordered rounded-md"
                  required
                />
              </div>
              {/* Email */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-gray-500 font-medium break-words">
                    Email Address
                  </span>
                </label>
                <input
                  type="email"
                  name="email"
                  defaultValue={user.email}
                  placeholder="Enter your email"
                  className="input input-bordered rounded-md"
                  required
                />
              </div>

              {/* Member date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-gray-500 font-medium break-words">
                    Member Since
                  </span>
                </label>
                <input
                  type="date"
                  defaultValue={
                    new Date(user?.createdAt || Date.now())
                      .toISOString()
                      .split("T")[0]
                  }
                  className="input input-bordered text-gray-500 rounded-md"
                  readOnly
                />
              </div>
            </form>

            {/* <form className="card-body pt-0 py-2 px-5 grid grid-cols-1 md:grid-cols-2 gap-4">
             
              {userProfile.address &&
                ["street", "city", "zipCode", "country"].map((field) => (
                  <div key={field} className="form-control">
                    <label className="label">
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </label>
                    <input
                      type="text"
                      name={`address.${field}`}
                      value={userProfile.address[field] || ""}
                      placeholder={userProfile.address[field] || ""}
                      onChange={handleChange}
                      className="input input-bordered rounded-md"
                    />
                  </div>
                ))}
            </form> */}
          </div>
        }
      </div>
    </div>
  );
};

export default Profile;
