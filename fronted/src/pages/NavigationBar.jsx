import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SiAuth0 } from "react-icons/si";
import api from "../api/api";

const NavigationBar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      api
        .get("/me")
        .then((res) => setUser(res.data.user))
        .catch(() => setUser(null));
    } else {
      setUser(null);
    }
  }, [token]);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      localStorage.clear();
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LEFT: Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <SiAuth0 />
          <span>Authentication</span>
        </div>

        {/* CENTER: Welcome */}
        <div className="text-center">
          {user && (
            <p className="text-gray-700 font-medium">
              Welcome, <span className="text-blue-600">{user.name}</span>
            </p>
          )}
        </div>

        {/* RIGHT: Buttons */}
        <div className="flex items-center gap-4">
          {!token ? (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {/* ✅ DASHBOARD BUTTON (ONLY WHEN LOGGED IN) */}
              <Link
                to="/dashboard/users/created_user"
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
