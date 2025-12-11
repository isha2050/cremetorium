import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { FaSignInAlt, FaRegUser } from "react-icons/fa";
import { loginUser } from "../authentication/Login";
import logo_img from "/logo.svg";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});
    setErrorMsg("");

    const newErrors = {};
    if (!username.trim()) newErrors.username = "User ID is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await loginUser(username, password);
      if (res && !res.error && res.data) {
        console.log("Login successful:", res.data);
        // localStorage.setItem("access_token", res.data.access_token);
        localStorage.setItem("user_role", res.data.user_role);

        if (res.data.user_role == 1) {
          navigate("/crematorium-availability");
        } else if (res.data.user_role == 2) {
          navigate("/release-slot");
        } else if (res.data.user_role == 3) {
          navigate("/crematorium-availability");
        } else if (res.data.user_role == 4) {
          navigate("/crematorium-management");
        } else {
          navigate("/");
        }
      } else {
        setErrorMsg("Invalid user ID or password!");
      }
    } catch (err) {
      setErrorMsg("Invalid user ID or password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-[#EEF3F9] to-[#E0E7FF] flex flex-col items-center justify-center px-4 py-4">
        <div className="bg-white shadow-xl rounded-xl w-full max-w-md ">
          {/* Logo & Title */}
          <div className="bg-primaryGradient rounded-t-xl text-center pt-4 px-4 text-white">
            <img
              src={logo_img}
              alt="PMC Logo"
              className="w-24 h-24 mb-4 mx-auto"
            />
            <h4 className="font-bold text-2xl text-center">
              Pune Municipal Corporation
            </h4>
            <h5 className="text-md text-center mb-4 pb-4">
              Crematorium Monitoring System
            </h5>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="w-full space-y-5 px-8">
            {/* Username */}
            <div>
              <h6 className="text-2xl font-bold text-center">User Login</h6>
              <label htmlFor="username" className="block my-2 font-medium">
                User ID
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 gap-2 focus-within:border-blue-500">
                <FaRegUser className="text-gray-500 w-5 h-5" />
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your user ID"
                  autoComplete="username"
                  className="flex-1 outline-none bg-transparent"
                />
              </div>
              {errors.username && (
                <p className="text-red-500 text-sm">{errors.username}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block mb-2 font-medium">
                Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 gap-2 focus-within:border-blue-500">
                <FiLock className="text-gray-500 w-5 h-5" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="flex-1 outline-none bg-transparent"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}

              {/* Error */}
              {errorMsg && (
                <p className="text-red-500 text-sm my-1">{errorMsg}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1D4ED8] text-white py-3 rounded-md flex items-center justify-center gap-2 hover:bg-blue-800 transition disabled:opacity-70"
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                <>
                  <FaSignInAlt className="w-5 h-5" />
                  <span className="text-lg">Login</span>
                </>
              )}
            </button>
          </form>

          <div className="h-[2px] bg-gray-300 mx-8 mt-5"></div>

          {/* Footer */}
          <p className="text-md text-gray-500 mt-4 mb-6 px-8">
            Public User?{" "}
            <Link
              to="/crematorium-availability"
              className="text-blue-600 hover:underline"
            >
              View Availability
            </Link>
          </p>
        </div>
        <div className="mt-6 text-center text-gray-500  text-sm">
          <p>© 2025 Pune Municipal Corporation. All rights reserved.</p>
          <p>Privacy Policy | Terms of Service | Contact Us</p>
        </div>
      </div>
    </>
  );
};

export default Login;
