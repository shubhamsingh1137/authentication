import React, { useEffect, useState } from "react";
import api from "../../api/api.js";
import { IoIosAddCircle, IoMdCreate, IoMdTrash } from "react-icons/io";
import Swal from "sweetalert2";

import CreateProfile from "../Dashboard/Profile/CreateProfile.jsx";
import UpdateProfile from "../Dashboard/Profile/UpdateProfile.jsx";

const CreatedUser = () => {
  const [profiles, setProfiles] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [mode, setMode] = useState("create"); // create | update
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ======================
     FETCH PROFILES
     ====================== */
  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const res = await api.get("/profiles");
      setProfiles(res.data.data || []);
    } catch (err) {
      Swal.fire("Error", "Failed to load profiles", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  /* ======================
     CREATE / UPDATE
     ====================== */
  const openCreate = () => {
    setMode("create");
    setSelectedProfile(null);
    setOpenModal(true);
  };

  const openUpdate = (profile) => {
    setMode("update");
    setSelectedProfile(profile);
    setOpenModal(true);
  };

  /* ======================
     DELETE PROFILE
     ====================== */
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/profile/${id}`);
        Swal.fire("Deleted!", "Profile has been deleted.", "success");
        fetchProfiles();
      } catch (err) {
        Swal.fire("Error!", "Delete failed.", "error");
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">User Profiles</h1>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          <IoIosAddCircle className="text-xl" />
          Add Profile
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Picture</th>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Designation</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-10">
                  Loading...
                </td>
              </tr>
            ) : profiles.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No profiles found
                </td>
              </tr>
            ) : (
              profiles.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50 transition">
                  <td className="px-6 py-4">{p.id}</td>
                  <td className="px-6 py-4">
                    {p.profile_picture_url ? (
                      <img
                        src={p.profile_picture_url}
                        alt={p.full_name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium">{p.full_name}</td>
                  <td className="px-6 py-4">{p.email}</td>
                  <td className="px-6 py-4">{p.designation || "-"}</td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => openUpdate(p)}
                        className="text-green-600 hover:text-green-800"
                        title="Update"
                      >
                        <IoMdCreate size={20} />
                      </button>

                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <IoMdTrash size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl relative overflow-hidden">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-4 right-5 text-2xl text-gray-600 hover:text-black"
            >
              ✕
            </button>

            {mode === "create" ? (
              <CreateProfile
                onSuccess={() => {
                  setOpenModal(false);
                  fetchProfiles();
                  Swal.fire(
                    "Success",
                    "Profile created successfully!",
                    "success"
                  );
                }}
              />
            ) : (
              <UpdateProfile
                profile={selectedProfile}
                onSuccess={() => {
                  setOpenModal(false);
                  fetchProfiles();
                  Swal.fire(
                    "Success",
                    "Profile updated successfully!",
                    "success"
                  );
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatedUser;
