import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { auth } from "../firebase";
import { sendPasswordResetEmail } from "firebase/auth";

const ForgetPassword = () => {
  const params = new URLSearchParams(useLocation().search);
  const [email, setEmail] = useState(params.get("email") || "");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // send reset email
  const resetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      setMsg("Password reset email sent! Check Gmail.");
      setErr("");
      window.open("https://mail.google.com/mail/u/0/#inbox", "_blank");
    } catch (e) {
      setErr(e.message);
      setMsg("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-4">
      <div className="bg-gray-900/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700">
        <h1 className="text-3xl font-bold text-yellow-400 mb-6 text-center drop-shadow">
          Reset Password
        </h1>

        {/* email input */}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="px-4 py-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          required
        />

        {/* reset button */}
        <button
          onClick={resetPassword}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:from-yellow-500 hover:to-yellow-600 transition shadow-md"
        >
          Reset Password
        </button>

        {/* messages */}
        {msg && <p className="mt-4 text-green-400">{msg}</p>}
        {err && <p className="mt-4 text-red-400">{err}</p>}
      </div>
    </div>
  );
};

export default ForgetPassword;
