import { 
  FaEye,
  FaUnlock,
} from "react-icons/fa";
const SlotCard = ({ slot, onRelease, onViewDetails }) => {
  return (
    <div
      className={`border rounded-lg p-3 text-sm flex flex-col justify-between ${
        slot.booked ? "bg-white" : "bg-green-50"
      }`}
    >
      <div className="flex justify-between items-center">
        <span
          className={`flex items-center justify-center text-sm px-4 py-2 rounded-md text-white font-semibold ${
            slot.booked ? "bg-red-500" : "bg-green-600"
          }`}
        >
          {slot.id}
        </span>
        <span
          className={`text-xs px-3 py-1 rounded-md font-semibold ${
            slot.booked
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {slot.booked ? "Booked" : "Available"}
        </span>
      </div>

      <div className="flex justify-between">
        {slot.booked ? (
          <div className="text-gray-700">
            <p className="font-medium text-sm">{slot.bookingId}</p>
            <p className="text-xs text-gray-500">{slot.date}</p>
            <p className="text-xs text-gray-500">{slot.customer}</p>
          </div>
        ) : (
          <p ></p>
        )}

        {slot.booked && (
          <div className="flex gap-2 items-center ml-3">
            {/* <button
              className="flex items-center justify-center text-blue-500 bg-blue-100 h-7 w-7 rounded-md"
              onClick={() => onViewDetails(slot)}
            >
              <FaEye className="text-sm" />
            </button> */}
            <button
              className="flex items-center justify-center text-white bg-red-500 h-7 w-7 rounded-md"
              onClick={() => onRelease(slot)}
            >
              <FaUnlock className="text-sm" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlotCard;
