import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiSettings,
  FiChevronRight,
  FiLogOut,
  FiDatabase,
} from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { useEffect, useState } from "react";
import api from "../../api/api.js";
import Swal from "sweetalert2";

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    api
      .get("/me")
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.clear();
        navigate("/login");
      });
  }, [token, navigate]);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#2563eb",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "No, Stay here",
    });

    if (result.isConfirmed) {
      try {
        await api.post("/logout");
      } catch (error) {
        console.log("Logout API error", error);
      } finally {
        localStorage.clear();
        setUser(null);

        await Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: "You have been logged out successfully",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate("/login");
      }
    }
  };

  if (!user) return null; // loader bhi laga sakte ho

  return (
    <div className="h-screen flex bg-gray-200 ">
      {/* ================= LEFT SIDEBAR ================= */}
      <aside className="w-72 bg-white shadow-lg flex flex-col h-screen overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <FiDatabase />
            API Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">Manage Data via REST API</p>
        </div>

        {/* User Info */}
        <div className="p-6 border-b flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold uppercase">
            {user.name?.charAt(0)}
          </div>
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">
              {user.role || "User"}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <SidebarLink to="users" icon={<FiUser />} label="Users" />

          <div className="ml-8 space-y-1">
            <SubLink to="users/created_user" label="Created Users" />
            <SubLink to="users/login_user" label="Login Users" />
          </div>

          <SidebarLink to="settings" icon={<FiSettings />} label="Settings" />
          <SidebarLink to="/" icon={<FaHome />} label="Home" />
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= RIGHT CONTENT ================= */}
      <main className="flex-1 p-8 h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;

/* ================= Sidebar Link ================= */
const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center justify-between px-4 py-3 rounded-lg transition ${
        isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
      }`
    }
  >
    <div className="flex items-center gap-3">
      {icon}
      <span>{label}</span>
    </div>
    <FiChevronRight />
  </NavLink>
);

/* ================= Sub Link ================= */
const SubLink = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-4 py-2 rounded-md text-sm transition ${
        isActive
          ? "bg-blue-100 text-blue-600 font-medium"
          : "text-gray-600 hover:bg-gray-100"
      }`
    }
  >
    {label}
  </NavLink>
);
