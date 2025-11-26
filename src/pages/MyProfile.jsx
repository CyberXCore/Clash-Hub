import React from "react";
import { useNavigate } from "react-router-dom";

const MyProfile = ({ user }) => {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-4 py-12">
      <div className="bg-gray-900/90 backdrop-blur-md p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-700">
        {/* title */}
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center drop-shadow-lg">
          My Profile
        </h1>

        {/* profile info */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={user?.photoURL || "https://via.placeholder.com/96"}
            alt="profile"
            className="w-24 h-24 rounded-full mb-4 border-2 border-yellow-400 shadow-md object-cover"
          />
          <span className="text-gray-200 text-lg font-semibold">
            {user?.displayName || "User"}
          </span>
          <span className="text-gray-400 text-sm">{user?.email}</span>
        </div>

        {/* update button */}
        <button
          onClick={() => nav("/update-profile")}
          className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:from-yellow-500 hover:to-yellow-600 transition shadow-md"
        >
          Update Information
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
