import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";

export const DatePicker = ({
  selectedDate,
  onDateChange,
  minDate,
  maxDate,
  className = "",
  placeholder = "Select date",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date(selectedDate || minDate));
  const datePickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Helper function to create date without time component
  const createDateWithoutTime = (dateString) => {
    if (!dateString) return null;

    const date = new Date(dateString);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return placeholder;
    const date = createDateWithoutTime(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };
  const prevMonth = () => {
    setViewDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const nextMonth = () => {
    setViewDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const isDateSelectable = (date) => {
    const dateWithoutTime = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    const min = createDateWithoutTime(minDate);
    const max = createDateWithoutTime(maxDate);

    return dateWithoutTime >= min && dateWithoutTime <= max;
  };

  // Check if a date is selected
  const isDateSelected = (date) => {
    if (!selectedDate) return false;

    const selected = createDateWithoutTime(selectedDate);
    const compareDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

    return compareDate.getTime() === selected.getTime();
  };

  const handleDateSelect = (date) => {
    if (isDateSelectable(date)) {
      // Format as YYYY-MM-DD without time component
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      onDateChange(`${year}-${month}-${day}`);
      setIsOpen(false);
    }
  };

  const generateDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysFromPrevMonth = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const days = [];

    // Previous month days
    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      days.push({
        date,
        isCurrentMonth: false,
        isSelectable: isDateSelectable(date),
        isSelected: isDateSelected(date),
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date,
        isCurrentMonth: true,
        isSelectable: isDateSelectable(date),
        isSelected: isDateSelected(date),
      });
    }

    // Next month days (to fill the grid)
    const totalCells = 42;
    const nextMonthDays = totalCells - days.length;

    for (let i = 1; i <= nextMonthDays; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false,
        isSelectable: isDateSelectable(date),
        isSelected: isDateSelected(date),
      });
    }

    return days;
  };

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className={`relative ${className}`} ref={datePickerRef}>
      {/* Input field */}
      <div
        className="flex items-center border py-3 px-3 text-sm cursor-pointer bg-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaCalendarDays className="text-gray-500 mr-4 text-lg" />
        <span
          className={
            selectedDate
              ? "text-gray-800 text-md font-semibold"
              : "text-gray-500 text-md font-semibold"
          }
        >
          {formatDisplayDate(selectedDate)}
        </span>
      </div>

      {/* Calendar dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 w-80 p-4">
          {/* Calendar header with month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <FaChevronLeft className="text-gray-600" />
            </button>

            <h3 className="font-semibold text-gray-800">
              {viewDate.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h3>

            <button
              type="button"
              onClick={nextMonth}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <FaChevronRight className="text-gray-600" />
            </button>
          </div>

          {/* Day names header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-gray-500 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {generateDays().map((day, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleDateSelect(day.date)}
                disabled={!day.isSelectable}
                className={`
                  h-8 text-sm rounded-md flex items-center justify-center
                  ${!day.isCurrentMonth ? "text-gray-400" : ""}
                  ${
                    !day.isSelectable
                      ? "text-gray-300 cursor-not-allowed"
                      : "hover:bg-gray-100"
                  }
                  ${
                    day.isSelected
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : ""
                  }
                  ${
                    day.isCurrentMonth && day.isSelectable && !day.isSelected
                      ? "text-gray-800"
                      : ""
                  }
                `}
              >
                {day.date.getDate()}
              </button>
            ))}
          </div>

          {/* Info text about date constraints */}
          <div className="mt-3 text-xs text-gray-500 text-center">
            Only dates within the next 5 days are selectable
          </div>
        </div>
      )}
    </div>
  );
};
