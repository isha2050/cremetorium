import React, { Fragment, useState, useEffect } from "react";
import { Dialog, Transition, Listbox } from "@headlessui/react";
import {
  FiX,
  FiInfo,
  FiUser,
  FiPhone,
  FiCalendar,
  FiChevronDown,
  FiCheck,
  FiClipboard,
  FiMapPin,
  FiAlertTriangle,
  FiMessageSquare,
} from "react-icons/fi";
import { FaBolt, FaUnlock } from "react-icons/fa";
import clsx from "clsx";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const reasons = [
  {
    id: 0,
    name: "Completed",
  },
  {
    id: 1,
    name: "Incorrect Booking",
  },
  {
    id: 2,
    name: "Change in Plan",
  },
  { id: 3, name: "Other" },
];

const ReleaseSlotModal = ({ isOpen, onClose, onConfirm, selectedSlot }) => {
  const [selectedReason, setSelectedReason] = useState(null);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedReason(null);
      setDescription("");
      setError(null);
    }
    console.log("Selected Slot Data:", selectedSlot);
  }, [isOpen, selectedSlot]);

  // Helper function to get the correct booking details
  const getBookingDetails = () => {
    if (!selectedSlot) return null;

    // The actual booking details are in previous_booking_details
    return (
      selectedSlot?.availabilityData?.previous_booking_details ||
      selectedSlot?.rawSlot?.availability?.previous_booking_details ||
      selectedSlot?.rawSlot?.availability?.next_booking_details ||
      "N/A"
    );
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

  const handleConfirm = async () => {
    if (!selectedReason) {
      setError("Please select a reason for releasing the slot");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await onConfirm(selectedReason, description);
      toast.success("Slot released successfully", toastOptions);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "An error occurred while releasing the slot"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Get the booking details
  const bookingDetails = getBookingDetails();
  const getBookingDate = (bookingDetails) => {
    if (!bookingDetails) return null;

    // handle both previous and next booking details
    const dateValue = bookingDetails?.date || bookingDetails?.booking_date;

    return dateValue
      ? new Date(dateValue).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "numeric",
          day: "numeric",
        })
      : null;
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        {/* Panel */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-xl bg-white shadow-xl transition-all">
                {/* Header */}
                <div className="flex justify-between items-center border-b px-6 py-4">
                  <Dialog.Title className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <span className="text-red-600 rounded-full p-2 text-2xl font-semibold">
                      <FaUnlock />
                    </span>
                    Release Slot
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600"
                    disabled={isLoading}
                  >
                    <FiX size={20} />
                  </button>
                </div>

                {/* Body */}
                <div className="px-6 py-4 space-y-5 text-sm">
                  {/* Error message */}
                  {error && (
                    <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-md">
                      <FiAlertTriangle className="mt-0.5" />
                      <p>{error}</p>
                    </div>
                  )}

                  {/* Info text */}
                  <p className="text-gray-600">
                    You are about to release{" "}
                    <span className="font-semibold text-red-600">
                      Slot{" "}
                      {selectedSlot?.slot_name || selectedSlot?.id || "N/A"}
                    </span>{" "}
                    {bookingDetails?.booking_id && (
                      <>
                        {/* (Booking ID:{" "}
                        <span className="font-medium">
                          #{bookingDetails.booking_id}
                        </span>
                        ) */}
                        (Booking Date:{" "}
                        <span className="font-medium">
                          {getBookingDate(bookingDetails) || "N/A"}
                        </span>
                        )
                      </>
                    )}
                  </p>

                  {/* Slot Details */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <FiInfo className="text-blue-500" /> Slot Details
                      (Read-Only)
                    </h4>
                    <div className="space-y-3 text-gray-700 text-sm">
                      {/* Slot Name */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiClipboard className="text-gray-500" />
                          <span className="font-medium">Slot Name:</span>
                        </div>
                        <span>
                          {selectedSlot?.slot_name || selectedSlot?.id || "N/A"}
                        </span>
                      </div>

                      {/* Booking ID */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiClipboard className="text-gray-500" />
                          <span className="font-medium">Booking ID:</span>
                        </div>
                        <span>
                          {bookingDetails?.booking_id
                            ? `${bookingDetails.booking_id}`
                            : "N/A"}
                        </span>
                      </div>

                      {/* Category */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FaBolt className="text-yellow-500" />
                          <span className="font-medium">Category:</span>
                        </div>
                        <span>
                          {bookingDetails?.cremantion_type_name || "N/A"}
                        </span>
                      </div>

                      {/* Crematorium Area */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiMapPin className="text-purple-500" />
                          <span className="font-medium">Crematorium Area:</span>
                        </div>
                        <span>{bookingDetails?.cemetry_name || "N/A"}</span>
                      </div>

                      {/* Booking Date */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-blue-500" />
                          <span className="font-medium">Booking Date:</span>
                        </div>
                        <span>
                          <span className="font-medium">
                            {getBookingDate(bookingDetails) || "N/A"}
                          </span>
                        </span>
                      </div>

                      {/* Deceased Name */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiUser className="text-green-600" />
                          <span className="font-medium">Deceased Name:</span>
                        </div>
                        <span>
                          {bookingDetails?.death_person_name || "N/A"}
                        </span>
                      </div>

                      {/* Booked By */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiUser className="text-green-600" />
                          <span className="font-medium">Booked By:</span>
                        </div>
                        <span>{bookingDetails?.relative_name || "N/A"}</span>
                      </div>

                      {/* Contact Number */}
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div className="flex items-center gap-2">
                          <FiPhone className="text-teal-500" />
                          <span className="font-medium">Contact Number:</span>
                        </div>
                        <span>
                          {bookingDetails?.relative_contact_number || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reason Dropdown */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <FiClipboard className="text-purple-500" /> Reason for
                      Releasing Slot <span className="text-red-500">*</span>
                    </label>
                    <Listbox
                      value={selectedReason}
                      onChange={setSelectedReason}
                      disabled={isLoading}
                    >
                      <div className="relative mt-1">
                        <Listbox.Button className="relative w-full cursor-pointer rounded-md border bg-white py-2 pl-3 pr-10 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                          <span className="flex items-center gap-2">
                            {selectedReason
                              ? selectedReason.name
                              : "Select reason"}
                          </span>
                          <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                            <FiChevronDown className="h-5 w-5 text-gray-400" />
                          </span>
                        </Listbox.Button>
                        <Transition
                          as={Fragment}
                          leave="transition ease-in duration-100"
                          leaveFrom="opacity-100"
                          leaveTo="opacity-0"
                        >
                          <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black/10 focus:outline-none sm:text-sm z-10">
                            {reasons.map((reason) => (
                              <Listbox.Option
                                key={reason.id}
                                value={reason}
                                className={({ active }) =>
                                  clsx(
                                    "relative cursor-pointer select-none py-2 pl-3 pr-9 flex items-center gap-2",
                                    active
                                      ? "bg-blue-100 text-blue-900"
                                      : "text-gray-700"
                                  )
                                }
                              >
                                {({ selected }) => (
                                  <>
                                    <span
                                      className={clsx(
                                        "block truncate",
                                        selected && "font-medium"
                                      )}
                                    >
                                      {reason.name}
                                    </span>
                                    {selected && (
                                      <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-blue-600">
                                        <FiCheck />
                                      </span>
                                    )}
                                  </>
                                )}
                              </Listbox.Option>
                            ))}
                          </Listbox.Options>
                        </Transition>
                      </div>
                    </Listbox>
                  </div>

                  {/* Remarks */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <FiMessageSquare className="text-blue-500" /> Remarks
                      (Optional)
                    </label>
                    <textarea
                      rows="3"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full border rounded-md px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                      placeholder="Additional remarks or notes..."
                      disabled={isLoading}
                    ></textarea>
                  </div>

                  {/* Warning */}
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-md">
                    <FiAlertTriangle className="mt-0.5 text-3xl" />
                    <p>
                      <p className="font-semibold">Warning</p>
                      Releasing this slot will make it available for others to
                      book. This action cannot be undone.
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 border-t px-6 py-4">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-md border text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                    disabled={isLoading}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={!selectedReason || isLoading}
                    className={clsx(
                      "px-4 py-2 rounded-md text-white flex items-center justify-center",
                      selectedReason && !isLoading
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-gray-400 cursor-not-allowed"
                    )}
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Releasing...
                      </>
                    ) : (
                      "Confirm Release"
                    )}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ReleaseSlotModal;
