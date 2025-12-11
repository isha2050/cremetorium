import React, { useEffect, useState } from "react";
import { slotBooking } from "../../utils/axios";
import { Listbox } from "@headlessui/react";
import {
  FaExclamationCircle,
  FaUser,
  FaCalendarAlt,
  FaVenusMars,
  FaUserTie,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import green_circle from "/assets/icons/green_circle.png";

const genders = [
  { id: 0, name: "Select Gender", disabled: true },
  { id: 1, name: "Male", value: 1 },
  { id: 2, name: "Female", value: 2 },
  { id: 3, name: "Other", value: 3 },
];

const ageUnits = [
  { id: 1, name: "Years", value: "years" },
  { id: 2, name: "Months", value: "months" },
  { id: 3, name: "Days", value: "days" },
];

const BookingForm = ({
  onClose,
  selectedSlot,
  selectedDate,
  refreshAvailabilityData,
  selectedArea,
}) => {
  const today = new Date().toISOString().split("T")[0];
  const userId = localStorage.getItem("user_id");

  const [formData, setFormData] = useState({
    death_person_name: "",
    death_person_age: "",
    death_person_age_unit: "years",
    relative_name: "",
    relative_contact_number: "",
    slot_row_id: "",
    cemetery_row_id: "",
    shade_row_id: "",
    user_id: userId,
    slot_booking_date: selectedDate,
  });

  const [loading, setLoading] = useState(false);
  const [selectedGender, setSelectedGender] = useState(genders[0]);
  const [selectedAgeUnit, setSelectedAgeUnit] = useState(ageUnits[0]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // ✅ Block numbers & special characters for name fields
    if (
      (name === "death_person_name" || name === "relative_name") &&
      value !== "" &&
      !/^[a-zA-Z\s]*$/.test(value)
    ) {
      return;
    }

    // ✅ Allow only numbers for contact number
    if (
      name === "relative_contact_number" &&
      value !== "" &&
      !/^\d*$/.test(value)
    ) {
      return;
    }

    setFormData({
      ...formData,
      [name]:
        name === "death_person_age" && value !== "" ? Number(value) : value,
    });
  };

  useEffect(() => {
    if (selectedSlot) {
      console.log("Selected slot data:", selectedSlot);
      setFormData((prev) => ({
        ...prev,
        slot_row_id: selectedSlot.slot_id,
        cemetery_row_id: selectedSlot.cemetery_id || selectedSlot.cemetry_id,
        shade_row_id: selectedSlot.shade_id,
      }));
    }
  }, [selectedSlot]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      slot_booking_date: selectedDate,
    }));
  }, [selectedDate]);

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

  const validateForm = () => {
    if (!formData.death_person_name.trim()) {
      toast.error("Please enter the name of the deceased.", toastOptions);
      return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(formData.death_person_name.trim())) {
      toast.error(
        "Name of deceased should contain only letters.",
        toastOptions
      );
      return false;
    }
    // if (!formData.death_person_age || formData.death_person_age <= 0) {
    //   toast.error("Please enter a valid age.", toastOptions);
    //   return false;
    // }
    if (!selectedGender?.value) {
      toast.error("Please select a gender.", toastOptions);
      return false;
    }
    // if (!formData.relative_name.trim()) {
    //   toast.error("Please enter applicant's name.", toastOptions);
    //   return false;
    // }
    // if (!/^[a-zA-Z\s]+$/.test(formData.relative_name.trim())) {
    //   toast.error("Applicant's name should contain only letters.", toastOptions);
    //   return false;
    // }
    // if (!/^[6-9]\d{9}$/.test(formData.relative_contact_number.trim())) {
    //   toast.error("Please enter a valid 10-digit mobile number.", toastOptions);
    //   return false;
    // }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    setLoading(true);
    try {
      const payload = {
        ...formData,
        death_person_gender: selectedGender?.value,
        death_person_age: formData.death_person_age,
        death_person_age_unit: selectedAgeUnit?.value,
      };

      console.log("Booking payload:", payload);
      await slotBooking(payload);
      toast.success("Booking successful", toastOptions);

      if (refreshAvailabilityData) {
        refreshAvailabilityData();
      }

      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Booking failed", toastOptions);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-lg w-full sm:max-w-lg max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center px-5 py-3 border-b gap-2 sticky top-0 bg-white z-10">
          <h2 className="text-xl font-semibold">
            Book {selectedSlot?.slot_name}
          </h2>
          <span className="bg-[#22C55E] text-white px-3 py-1 rounded-full text-[12px] font-semibold tracking-wide flex items-center justify-center gap-2">
            <img src={green_circle} alt="PMC Logo" className="h-3 w-3" />
            Available
          </span>
          <button
            onClick={onClose}
            className="absolute right-4 top-3 text-gray-800 hover:text-black text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Slot Info */}
        <div className="m-4 flex items-center gap-2 bg-blue-100 border border-blue-300 text-blue-800 px-4 py-3 rounded">
          <FaExclamationCircle className="p-1 text-3xl" />
          <p className="text-sm">
            <strong>Category:</strong> {selectedSlot.cremation_type} |{" "}
            <strong>Date:</strong>{" "}
            {new Date(selectedDate).toLocaleDateString("en-GB")} |{" "}
            <strong>Location:</strong> {selectedArea.name}
          </p>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="px-5 pb-5 space-y-4">
          <h3 className="font-semibold text-gray-700">Booking Details</h3>
          {/* Name of Deceased */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaUser className="h-5 w-5 text-gray-500" /> Name of Deceased *
            </label>
            <input
              type="text"
              name="death_person_name"
              placeholder="Enter full name"
              value={formData.death_person_name}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          {/* Age of Deceased */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="w-full">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <FaCalendarAlt className="h-5 w-5 text-gray-500" /> Age of
                Deceased
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="death_person_age"
                  placeholder="Enter age"
                  value={formData.death_person_age}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <Listbox value={selectedAgeUnit} onChange={setSelectedAgeUnit}>
                  <div className="relative mt-1 w-80">
                    <Listbox.Button className="relative w-full cursor-default border rounded bg-white py-2 pl-3 pr-10 text-left focus:ring-2 focus:ring-blue-500">
                      <span className="block truncate">
                        {selectedAgeUnit?.name}
                      </span>
                      <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <FiChevronDown className="h-5 w-5 text-gray-400" />
                      </span>
                    </Listbox.Button>
                    <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-10">
                      {ageUnits.map((unit) => (
                        <Listbox.Option
                          key={unit.id}
                          value={unit}
                          className={({ active }) =>
                            `cursor-default select-none py-2 pl-10 pr-4 ${
                              active
                                ? "bg-blue-100 text-blue-900"
                                : "text-blue-900"
                            }`
                          }
                        >
                          {({ selected }) => (
                            <span
                              className={`block truncate ${
                                selected ? "font-medium" : "font-normal"
                              }`}
                            >
                              {unit.name}
                            </span>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                </Listbox>
              </div>
            </div>
          </div>

          {/* Gender */}
          <div className="w-full">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaVenusMars className="h-5 w-5 text-gray-500" /> Gender *
            </label>
            <Listbox value={selectedGender} onChange={setSelectedGender}>
              <div className="relative mt-1">
                <Listbox.Button className="relative w-full cursor-default border rounded bg-white py-2 pl-3 pr-10 text-left focus:ring-2 focus:ring-blue-500">
                  <span className="block truncate">{selectedGender?.name}</span>
                  <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                    <FiChevronDown className="h-5 w-5 text-gray-400" />
                  </span>
                </Listbox.Button>
                <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-10">
                  {genders.map((gender) => (
                    <Listbox.Option
                      key={gender.id}
                      value={gender}
                      disabled={gender.disabled}
                      className={({ active, disabled }) =>
                        `cursor-default select-none py-2 pl-10 pr-4 ${
                          disabled
                            ? "text-gray-400"
                            : active
                            ? "bg-blue-100 text-blue-900"
                            : "text-blue-900"
                        }`
                      }
                    >
                      {({ selected }) => (
                        <span
                          className={`block truncate ${
                            selected ? "font-medium" : "font-normal"
                          }`}
                        >
                          {gender.name}
                        </span>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </div>
            </Listbox>
          </div>

          {/* Applicant Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaUserTie className="h-5 w-5 text-gray-500" /> Booked By
              (Applicant)
            </label>
            <input
              type="text"
              name="relative_name"
              placeholder="Enter applicant name"
              value={formData.relative_name}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaPhoneAlt className="h-5 w-5 text-gray-500" /> Contact Number
            </label>
            <input
              type="tel"
              name="relative_contact_number"
              maxLength={10}
              placeholder="Enter 10-digit mobile number"
              value={formData.relative_contact_number}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Hidden auto-set Date */}
          <input
            type="hidden"
            name="slot_booking_date"
            value={formData.slot_booking_date}
          />

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 border rounded-lg text-gray-500 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-primaryGradient text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
