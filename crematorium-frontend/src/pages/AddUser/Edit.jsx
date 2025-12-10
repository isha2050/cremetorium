import React, { useEffect, useState } from "react";
import { getRoleLsit, updateUser } from "../../utils/axios";

const Edit = ({ isOpen, onClose, user, onSave }) => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState(user || {});
  const [userRole, setUserRole] = useState([]);

  useEffect(() => {
    setFormData(user || {});
  }, [user]);

  useEffect(() => {
    if (isOpen) setShow(true);
    else {
      const timer = setTimeout(() => setShow(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await updateUser(user.Id || user.id, formData);
      alert("User updated successfully!");
      onSave(res.data || formData);  
      onClose();
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user");
    }
  };

  // ✅ Fetch roles
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resUserRole = await getRoleLsit();
        console.log("Full response:", resUserRole);

        const roles =
          resUserRole?.data?.data?.role || resUserRole?.data?.role || [];
        setUserRole(roles);
      } catch (error) {
        console.error("Error fetching roles:", error);
      }
    };

    fetchData();
  }, []);

  if (!show) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${
          isOpen ? "opacity-30" : "opacity-0"
        }`}
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-1/2 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Edit User</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-lg font-bold"
            >
              ✕
            </button>
          </div>

          {user ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="DisplayName"
                  value={formData.DisplayName || ""}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="text"
                  name="Phone"
                  value={formData.Phone || ""}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium mb-1">Designation</label>
                <select
                  name="role_id"
                  value={formData.role_id || ""}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" disabled>
                    Select Designation
                  </option>
                  {userRole.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status || 1}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                >
                  <option value={1}>Active</option>
                  <option value={0}>Inactive</option>
                </select>
              </div>

              {/* Submit */}
              <div className="mt-auto">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <p className="text-gray-500">No user selected</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Edit;
