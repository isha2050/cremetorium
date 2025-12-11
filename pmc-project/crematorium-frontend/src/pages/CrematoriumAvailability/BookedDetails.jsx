import {
  FaPhoneAlt,
  FaCircle,
  FaExclamationCircle,
  FaUser,
  FaIdCard,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUserCheck,
} from "react-icons/fa";
import { MdOutlineCategory } from "react-icons/md";

const BookedDetails = ({ selectedSlot, bookingDetails, onClose }) => {
  const details =
    bookingDetails ||
    selectedSlot?.previous_booking_details ||
    selectedSlot?.booking_details ||
    {};

  return (
    <div className="w-full bg-white rounded-xl p-0">
      {/* Header */}
      <div className="bg-[linear-gradient(90deg,rgba(239,68,68,1)_0%,rgba(220,38,38,1)_50%)] text-white px-5 py-3">
        <div className="flex items-center relative">
          <h2 className="text-lg font-semibold">
            Slot {selectedSlot?.slot_name} - {selectedSlot?.shade_name}
          </h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-3 text-white hover:text-gray-200 text-xl font-bold"
          >
            ✕
          </button>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <FaCircle className="text-white text-xs" />
          <span className="text-sm font-medium">Booked</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center gap-2 my-4 mt-1">
            <FaUser className="text-gray-500 h-5 w-5" />
            <div>
              <p className="text-sm text-gray-500">Name of Deceased</p>
              <p className="font-medium capitalize">
                {details?.death_person_name?.trim() || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4 mt-1">
            <FaIdCard className="text-gray-500 h-5 w-5" />
            <div>
              <p className="text-sm text-gray-500">Booking ID</p>
              <p className="font-medium">
                {details?.booking_id?.toString().trim() || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <FaCalendarAlt className="text-gray-500 h-5 w-5" />
            <div>
              <p className="text-sm text-gray-500">Booking Date</p>
              <p className="font-medium">
                {details?.date
                  ? new Date(details.date).toLocaleDateString("en-GB")
                  : "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <MdOutlineCategory className="text-gray-500 h-6 w-6" />
            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="font-medium">
                {details?.cremantion_type_name?.trim() || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <FaMapMarkerAlt className="text-gray-500 h-5 w-5" />
            <div>
              <p className="text-sm text-gray-500">Crematorium Location</p>
              <p className="font-medium">
                {details?.cemetry_name?.trim() || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <FaUserCheck className="text-gray-500 h-6 w-6" />
            <div>
              <p className="text-sm text-gray-500">Booked By</p>
              <p className="font-medium capitalize">
                {details?.relative_name?.trim() || "N/A"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <FaPhoneAlt className="text-gray-500 h-5 w-5" />
            <div>
              <p className="text-sm text-gray-500">Contact Number</p>
              <p className="font-medium">
                {details?.relative_contact_number?.trim() || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Alert */}
        <div className="mt-4 flex items-center gap-2 bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded">
          <FaExclamationCircle />
          <p className="text-sm">
            This slot cannot be rebooked. Please check other available slots.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookedDetails;
