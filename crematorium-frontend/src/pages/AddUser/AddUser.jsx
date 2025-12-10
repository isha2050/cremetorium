import React, { useEffect, useState } from "react";
import { FaUser, FaUserPlus, FaShieldAlt, FaCog, FaKey } from "react-icons/fa";
import { addUser, getLCemetryLsit, getRoleLsit } from "../../utils/axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Heading from "../../components/Heading";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    role_id: "",
    cemetry_id: "",
    user_name: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [userRole, setUserRole] = useState([]);
  const [cemetryList, setCemetryList] = useState([]);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim())
      newErrors.first_name = "First name is required";
    if (!formData.last_name.trim())
      newErrors.last_name = "Last name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.role_id) newErrors.role_id = "User role is required";
    if (!formData.user_name.trim())
      newErrors.user_name = "Username is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const toastOptions = {
    position: "top-right",
    autoClose: 2000,
    style: {
      background: "#fff",
      color: "#333",
      border: "1px solid #ddd",
      borderRadius: "0px",
      fontSize: "14px",
    },
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await addUser(formData);
      console.log("Raw addUser response:", response);

      let status;
      let data;
      let ok;

      if (response && typeof response.ok === "boolean") {
        // fetch Response
        ok = response.ok;
        status = response.status;
        try {
          data = await response.json();
        } catch (err) {
          data = null;
        }
      } else {
        status = response?.status;
        data = response?.data ?? response;
        ok =
          typeof status === "number"
            ? status >= 200 && status < 300
            : !!data && !data?.error;
      }

      const apiErrorMessage =
        (data && (data.error?.message || data.error || data.message)) || null;

      // Decide success vs failure
      if (ok && !data?.error) {
        // success
        toast.success(
          data?.message || "User created successfully!",
          toastOptions
        );
        navigate("/user-management");
        // Reset form
        setFormData({
          first_name: "",
          last_name: "",
          phone: "",
          role_id: "",
          cemetry_id: "",
          user_name: "",
          password: "",
        });
        setErrors({});
        // setSubmitStatus({
        //   type: "success",
        //   message: data?.message || "User created successfully!",
        // });
      } else {
        const errMsg =
          apiErrorMessage ||
          `Request failed${status ? ` (status ${status})` : ""}`;
        toast.error(errMsg, toastOptions);
        setSubmitStatus({ type: "error", message: errMsg });
      }
    } catch (error) {
      console.error("Error adding user (caught):", error);
      const caughtMsg =
        error?.response?.data?.error?.message ||
        error?.message ||
        "Network error. Please check your connection.";
      toast.error(caughtMsg, toastOptions);
      setSubmitStatus({ type: "error", message: caughtMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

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

  useEffect(() => {
    const fetchCemetery = async () => {
      try {
        const cemeteryResponse = await getLCemetryLsit();
        console.log("Full Cemetery Response:", cemeteryResponse);

        // ✅ Correct extraction
        const cemeteries = cemeteryResponse?.data?.pothole_types || [];

        setCemetryList(cemeteries);
        console.log("Cemeteries fetched successfully:", cemeteries);
      } catch (error) {
        console.error("Error fetching cemetery:", error);
      }
    };

    fetchCemetery();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 items-center justify-center p-4">
      <div className="bg-white shadow p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <Heading
          title="Add New User"
          description="Create a new user account for the crematorium monitoring system"
          icon={<FaUserPlus />}
          bgColor="bg-blue-100"
          textColor="text-blue-600"
        />
      </div>
      <div className="bg-white w-full shadow-md p-6">
        {/* Status Message */}
        {submitStatus && (
          <div
            className={`mb-4 p-3 rounded-sm ${
              submitStatus.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {submitStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="bg-blue-600 text-white p-2 rounded-sm mr-2">
                <FaUser />
              </span>
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.first_name ? "border-red-500" : ""
                  }`}
                />
                {errors.first_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.first_name}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.last_name ? "border-red-500" : ""
                  }`}
                />
                {errors.last_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.last_name}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile no"
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? "border-red-500" : ""
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Role & Permissions */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="bg-purple-600 text-white p-2 rounded-sm mr-2">
                <FaShieldAlt />
              </span>
              Role & Permissions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  User Role <span className="text-red-500">*</span>
                </label>
                <select
                  name="role_id"
                  value={formData.role_id}
                  onChange={handleChange}
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.role_id ? "border-red-500" : ""
                  }`}
                >
                  <option disabled selected value="">
                    Select Role
                  </option>
                  {userRole.map((role) => (
                    <option
                      key={role.id}
                      value={role.id}
                      className="cursor-pointer"
                    >
                      {role.name}
                    </option>
                  ))}
                </select>

                {errors.role_id && (
                  <p className="text-red-500 text-xs mt-1">{errors.role_id}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Crematorium Access <span className="text-red-500">*</span>
                </label>
                <select
                  name="cemetry_id"
                  value={formData.cemetry_id}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Crematorium</option>
                  {cemetryList.map((cem) => (
                    <option key={cem.id} value={cem.id}>
                      {cem.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="bg-green-600 text-white p-2 rounded-sm mr-2">
                <FaKey />
              </span>
              Account Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Enter user name"
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.user_name ? "border-red-500" : ""
                  }`}
                />
                {errors.user_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.user_name}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter temporary password"
                  className={`mt-1 w-full border rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.password ? "border-red-500" : ""
                  }`}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              className="px-4 py-2 border rounded-sm text-gray-600 hover:bg-gray-100"
              onClick={() => {
                setFormData({
                  first_name: "",
                  last_name: "",
                  phone: "",
                  role_id: "",
                  cemetry_id: "Vaikunth Crematorium",
                  user_name: "",
                  password: "",
                });
                setErrors({});
                setSubmitStatus(null);
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700 disabled:bg-blue-400"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
