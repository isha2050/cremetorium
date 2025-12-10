import { useState } from "react";
import { FaCalendarDays } from "react-icons/fa6";
import {
  FiChevronDown, 
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
export const DatePicker = ({ selectedDate, setSelectedDate }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      dates.push({
        id: i + 1,
        date: date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        apiDate: date.toISOString().split("T")[0],
        disabled: i >= 5,  
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        dateObj: date,
      });
    }

    return dates;
  };

  const dates = generateDates();

  // Get days in month for the calendar view
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(year, month, i);
      days.push(dayDate);
    }

    return days;
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = getDaysInMonth(currentMonth);

  const isDateDisabled = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Disable past dates
    if (date < today) return true;

    // Disable dates beyond 5 days from today
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 4);

    return date > maxDate;
  };

  const handleDateSelect = (date) => {
    if (!date || isDateDisabled(date)) return;
    // Find the date in our generated dates array
    const dateIndex = dates.findIndex(
      (d) => d.dateObj.getTime() === date.getTime()
    );

    if (dateIndex !== -1) {
      setSelectedDate(dateIndex + 1);
    }

    setShowDatePicker(false);
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  return (
    <div className="relative">
      {/* Show the calendar button with selected date */}
      <button
        onClick={() => setShowDatePicker(!showDatePicker)}
        className="px-4 py-3 rounded-md font-medium text-sm border border-gray-300 text-gray-700 hover:bg-gray-100 flex items-center gap-2 w-full justify-between"
      >
        <div className="flex items-center gap-2">
          <FaCalendarDays className="text-lg" />
          <span>
            {selectedDate
              ? dates.find((d) => d.id === selectedDate)?.date
              : "Select Date"}
          </span>
        </div>
        <FiChevronDown className="text-lg" />
      </button>

      {showDatePicker && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 w-80">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <FiChevronLeft />
            </button>
            <h3 className="font-semibold">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <FiChevronRight />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-gray-500 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {daysInMonth.map((date, index) => {
              if (!date) {
                return <div key={index} className="h-8"></div>;
              }

              const isDisabled = isDateDisabled(date);
              const isSelected = dates.some(
                (d) =>
                  d.dateObj.getTime() === date.getTime() &&
                  d.id === selectedDate
              );

              return (
                <button
                  key={index}
                  onClick={() => handleDateSelect(date)}
                  disabled={isDisabled}
                  className={`h-8 rounded-full text-sm flex items-center justify-center
                    ${isSelected ? "bg-blue-600 text-white" : ""}
                    ${!isSelected && !isDisabled ? "hover:bg-gray-100" : ""}
                    ${isDisabled ? "text-gray-300 cursor-not-allowed" : ""}
                  `}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Only dates within the next 5 days are available for booking
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
