import { useState } from "react";
import { FiUser, FiMail, FiPhone, FiCamera, FiBriefcase } from "react-icons/fi";
import api from "../../../api/api.js";
import { toast } from "react-toastify";

const UpdateProfile = ({ profile, onSuccess }) => {
  const [formData, setFormData] = useState({
    full_name: profile.full_name || "",
    email: profile.email || "",
    phone: profile.phone || "",
    designation: profile.designation || "",
    gender: profile.gender || "",
    profile_picture: null,
  });

  const [loading, setLoading] = useState(false);

  /* ===========================
     HANDLE CHANGE
     =========================== */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  /* ===========================
     UPDATE PROFILE (ADMIN)
     =========================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== "") {
          data.append(key, formData[key]);
        }
      });

      // Laravel PUT spoofing
      data.append("_method", "PUT");

      // ✅ CORRECT API (WITH PROFILE ID)
      await api.post(`/profile/${profile.id}`, data);

      toast.success("Profile updated successfully");
      onSuccess(); // modal close + table refresh
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[90vh] overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl h-full flex flex-col">
        {/* HEADER */}
        <div className="bg-linear-to-r from-green-600 to-emerald-600 px-10 py-6 text-white">
          <h1 className="text-3xl font-bold">Update Profile</h1>
          <p className="opacity-90">Modify user details and save changes</p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 p-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* FULL NAME */}
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <div className="relative mt-1">
              <FiUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full pl-10 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="relative mt-1">
              <FiMail className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm font-medium">Phone</label>
            <div className="relative mt-1">
              <FiPhone className="absolute left-3 top-3 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-10 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* DESIGNATION */}
          <div>
            <label className="text-sm font-medium">Designation</label>
            <div className="relative mt-1">
              <FiBriefcase className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full pl-10 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* GENDER */}
          <div>
            <label className="text-sm font-medium">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* PROFILE PICTURE */}
          <div>
            <label className="text-sm font-medium">Profile Picture</label>
            <label className="flex items-center gap-3 mt-2 cursor-pointer bg-green-50 px-4 py-3 rounded-lg hover:bg-green-100">
              <FiCamera className="text-green-600" />
              <span className="text-green-700 font-medium">Upload New</span>
              <input
                type="file"
                name="profile_picture"
                accept="image/*"
                onChange={handleChange}
                hidden
              />
            </label>
          </div>

          {/* SUBMIT */}
          <div className="md:col-span-2 pt-6">
            <button
              disabled={loading}
              className="w-full bg-linear-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
