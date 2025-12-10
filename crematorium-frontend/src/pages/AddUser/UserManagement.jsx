import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import { FiEdit, FiTrash2, FiUserPlus, FiSearch } from "react-icons/fi";
import Heading from "../../components/Heading";
import { useNavigate } from "react-router-dom";
import OffCanvasEdit from "./Edit";
import { getUsersList } from "../../utils/axios";

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const usersPerPage = 10;

  const filteredUsers = users.filter((u) => {
    const name = u.name?.toLowerCase() || "";
    const email = u.email?.toLowerCase() || "";
    const role = u.role?.toLowerCase() || "";
    return (
      name.includes(searchTerm.toLowerCase()) ||
      email.includes(searchTerm.toLowerCase()) ||
      role.includes(searchTerm.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  // ✅ Open edit modal
  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsEditOpen(true);
  };

  // ✅ Update or save user data
  const handleSaveUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id || u.Id === updatedUser.Id ? updatedUser : u
      )
    );
    setIsEditOpen(false);
  };

  // ✅ Fetch user data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resUserList = await getUsersList();
        console.log("Full response:", resUserList);

        const userList = resUserList?.data || [];
        console.log("User List:", userList);

        setUsers(userList);
      } catch (error) {
        console.error("Error fetching userList:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="bg-white shadow p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <Heading
          title="User Management"
          description="View and manage all users"
          icon={<FaUsers />}
          bgColor="bg-blue-100"
          textColor="text-blue-600"
        />
      </div>

      <div className="mx-auto bg-white p-6 border border-gray-200 shadow-sm">
        {/* Search + Add */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex items-center bg-gray-50 px-3 py-2 border border-gray-300 rounded-md shadow-sm w-full sm:w-1/3">
            <FiSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent focus:outline-none w-full"
            />
          </div>
          <button
            onClick={() => navigate("/add-user")}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 shadow hover:bg-blue-700 transition rounded-sm"
          >
            <FiUserPlus size={18} />
            Add User
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-300">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-100 border-b border-gray-300 uppercase text-gray-700">
              <tr>
                <th className="border border-gray-300 py-3 px-4 text-left">
                  Sr No
                </th>
                <th className="border border-gray-300 py-3 px-4 text-left">
                  Name
                </th>
                <th className="border border-gray-300 py-3 px-4 text-left">
                  Designation
                </th>
                <th className="border border-gray-300 py-3 px-4 text-left">
                  Phone
                </th>
                {/* <th className="border border-gray-300 py-3 px-4 text-left">Cemetery </th> */}
                <th className="border border-gray-300 py-3 px-4 text-left">
                  Status
                </th>
                <th className="border border-gray-300 py-3 px-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <tr
                    key={user.id || user.Id || index}
                    className={`hover:bg-blue-50 transition ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="border border-gray-300 py-3 px-4 text-gray-700">
                      {startIndex + index + 1}
                    </td>
                    <td className="border border-gray-300 py-3 px-4 font-medium text-gray-800">
                      {user.DisplayName || "-"}
                    </td>
                    <td className="border border-gray-300 py-3 px-4 text-gray-600">
                      {user.Designation || "-"}
                    </td>
                    <td className="border border-gray-300 py-3 px-4 text-gray-600">
                      {user.Phone || "-"}
                    </td>
                    {/* <td className="border border-gray-300 py-3 px-4 text-gray-600">
                      {user.DisplayName || "-"}
                    </td> */}
                    <td className="border border-gray-300 py-3 px-4">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          user.status === 1
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {user.status === 1 ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="border border-gray-300 py-3 px-4 flex justify-center gap-3 text-gray-600">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="hover:text-green-600 transition"
                      >
                        <FiEdit size={18} />
                      </button>
                      {/* <button className="hover:text-red-600 transition">
                        <FiTrash2 size={18} />
                      </button> */}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-500 italic border border-gray-300"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredUsers.length > 0 && (
          <div className="flex justify-between items-center mt-6 text-sm">
            <span className="text-gray-600">
              Page <b>{currentPage}</b> of <b>{totalPages}</b>
            </span>
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Prev
              </button>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Off-canvas edit */}
      <OffCanvasEdit
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        user={selectedUser}
        onSave={handleSaveUser}
      />
    </div>
  );
};

export default UserManagement;
