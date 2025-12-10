import React, { useState, Fragment, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import { Listbox, Transition } from "@headlessui/react";
import {
  FaBolt,
  FaPlug,
  FaExclamationCircle,
  FaUser,
  FaMapMarkerAlt, 
  FaLock,
} from "react-icons/fa";
import { GiGasStove, GiWoodPile } from "react-icons/gi";
import { TfiMenuAlt } from "react-icons/tfi";
import Modal from "./BookingModal";
import {
  getCremationTypeData,
  getLCemetryLsit,
  getCemeteryAvailability,
} from "../../utils/axios";
import BookingForm from "./BookingForm";
import BookedDetails from "./BookedDetails";
import Loader from "../../common/Loader";
import Layout from "../../components/SideBar";
import { FaCalendarDays, FaFilter } from "react-icons/fa6";
import { DatePicker } from "./DatePicker";
import SelectedArea from "./SelectedArea";

const iconMap = {
  All: TfiMenuAlt,
  "APC Wood": GiWoodPile,
  "APC+Wood": GiWoodPile,
  Electric: FaBolt,
  Gas: GiGasStove,
  "Electric+Gas": FaPlug,
  Wood: GiWoodPile,
};

// Frontend slot locking mechanism
const createSlotLockManager = () => {
  const locks = new Map();

  return { 
    isSlotLocked: (slotId, date, cemeteryId) => {
      const lockKey = `${cemeteryId}-${slotId}-${date}`;
      const lock = locks.get(lockKey);
      if (!lock) return false;
      const now = Date.now();
      if (now - lock.timestamp > 1 * 60 * 1000) {
        locks.delete(lockKey);
        return false;
      }
      return true;
    },

    lockSlot: (slotId, date, cemeteryId, userId) => {
      const lockKey = `${cemeteryId}-${slotId}-${date}`;
      locks.set(lockKey, {
        userId,
        timestamp: Date.now(),
        slotId,
        date,
        cemeteryId,
      });

      setTimeout(() => {
        if (locks.get(lockKey)?.timestamp === Date.now() - 1 * 60 * 1000) {
          locks.delete(lockKey);
        }
      }, 1 * 60 * 1000);
    },
 
    releaseSlot: (slotId, date, cemeteryId) => {
      const lockKey = `${cemeteryId}-${slotId}-${date}`;
      locks.delete(lockKey);
    },
 
    hasUserLock: (slotId, date, cemeteryId, userId) => {
      const lockKey = `${cemeteryId}-${slotId}-${date}`;
      const lock = locks.get(lockKey);
      return lock && lock.userId === userId;
    },
 
    cleanupExpiredLocks: () => {
      const now = Date.now();
      for (const [key, lock] of locks.entries()) {
        if (now - lock.timestamp > 1 * 60 * 1000) {
          locks.delete(key);
        }
      }
    },
  };
};

const slotLockManager = createSlotLockManager();
const CrematoriumBooking = () => {
  const [selectedDate, setSelectedDate] = useState(1);
  const [cemetryList, setCemetryList] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [types, setTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [availabilityData, setAvailabilityData] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [selectedCemeteryId, setSelectedCemeteryId] = useState(null);
  const userRole = localStorage.getItem("user_role");
  const userId = localStorage.getItem("user_id");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [filteredCemeteries, setFilteredCemeteries] = useState([]);
  const [selectedArea, setSelectedArea] = useState(null);
  const [verifyingSlot, setVerifyingSlot] = useState(false);
  const [slotVerificationError, setSlotVerificationError] = useState(null);
  const [nextBookingPopup, setNextBookingPopup] = useState({
    isOpen: false,
    slot: null,
    shade: null,
    isBlocked: false,
  });
  const [slotLocks, setSlotLocks] = useState(new Map());
  const storedCemeteryId = localStorage.getItem("user_cemetry");

  const generateDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 5; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);

      dates.push({
        id: i + 1,
        date: date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        apiDate: date.toISOString().split("T")[0],
        disabled: false,
      });
    }

    return dates;
  };

  const dates = generateDates();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const resCremationTypeData = await getCremationTypeData();
        const resCemetryList = await getLCemetryLsit();

        const cemeteries = resCemetryList?.data?.pothole_types || [];

        const formattedList = cemeteries.map((item) => ({
          id: item.id,
          name: item.title,
        }));

        setCemetryList(formattedList);
        if (storedCemeteryId) {
          const filtered = formattedList.filter(
            (cemetery) => cemetery.id.toString() === storedCemeteryId
          );
          setFilteredCemeteries(filtered);
          if (filtered.length > 0) {
            setSelectedFacility(filtered[0]);
            setSelectedArea(filtered[0]);
            setSelectedCemeteryId(filtered[0].id);
          } else {
            setFilteredCemeteries(formattedList);
            setSelectedFacility(null);
            setSelectedArea(null);
          }
        } else {
          setFilteredCemeteries(formattedList);
          setSelectedFacility(null);
          setSelectedArea(null);
        }

        const apiTypes = resCremationTypeData?.data?.data || [];
        setTypes([{ id: 0, type_name: "All" }, ...apiTypes]);
      } catch (error) {
        console.error("Error fetching data:", error);
        const fallbackList = [{ id: 1, name: "Crematorium" }];
        setCemetryList(fallbackList);
        if (storedCemeteryId) {
          const filtered = fallbackList.filter(
            (cemetery) => cemetery.id.toString() === storedCemeteryId
          );
          setFilteredCemeteries(filtered);
          if (filtered.length > 0) {
            setSelectedFacility(filtered[0]);
            setSelectedArea(filtered[0]);
          } else {
            setFilteredCemeteries(fallbackList);
          }
        } else {
          setFilteredCemeteries(fallbackList);
        }

        setTypes([
          { id: 0, type_name: "All" },
          { id: 1, type_name: "Electric" },
          { id: 2, type_name: "Gas" },
          { id: 3, type_name: "Electric+Gas" },
          { id: 4, type_name: "APC Wood" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [storedCemeteryId]);

  useEffect(() => {
    const fetchAvailabilityData = async () => {
      if (!selectedFacility) return;

      try {
        setAvailabilityLoading(true);
        const response = await getCemeteryAvailability(selectedFacility.id);
        const transformedData = transformAvailabilityData(response || []);
        setAvailabilityData(transformedData); 
        slotLockManager.cleanupExpiredLocks();
      } catch (error) {
        console.error("Error fetching availability data:", error);
        setAvailabilityData([]);
      } finally {
        setAvailabilityLoading(false);
      }
    };

    fetchAvailabilityData();
  }, [selectedFacility]);

  useEffect(() => {
    if (selectedArea) {
      setSelectedFacility(selectedArea);
      setSelectedCemeteryId(selectedArea.id);
    }
  }, [selectedArea]);

  const transformAvailabilityData = (apiData) => {
    const dateMap = {};

    apiData.forEach((slotData) => {
      const {
        cemetry_id,
        cremantion_type_name,
        shade_id,
        shade_name,
        slot_id,
        slot_name,
        availability,
      } = slotData;

      availability.forEach((avail) => {
        if (!dateMap[avail.date]) {
          dateMap[avail.date] = {
            date: avail.date,
            shades: [],
          };
        }

        let shadeEntry = dateMap[avail.date].shades.find(
          (s) => s.shade_id === shade_id
        );

        if (!shadeEntry) {
          shadeEntry = {
            shade_id: shade_id,
            shade_name: shade_name,
            cremation_type: cremantion_type_name,
            cemetery_id: cemetry_id,
            slots: [],
          };
          dateMap[avail.date].shades.push(shadeEntry);
        }
 
        let slotEntry = shadeEntry.slots.find((s) => s.slot_id === slot_id);

        if (!slotEntry) { 
          const bookingDetails =
            avail.booking_details ||
            (avail.next_booking_details && !avail.is_available
              ? avail.next_booking_details
              : null);

          slotEntry = {
            slot_id: slot_id,
            slot_name: slot_name.trim(),
            availability: avail.is_available ? 1 : 0,
            booking_details: bookingDetails,  
            cemetery_id: cemetry_id,
            has_next_booking: avail.has_next_booking || false,
            next_booking_date: avail.next_booking_date || null,
            is_blocked_by_next_booking:
              avail.is_blocked_by_next_booking || false,
            has_previous_booking: avail.has_previous_booking || false,
            is_blocked_by_previous_booking:
              avail.is_blocked_by_previous_booking || false,
            previous_booking_details: avail.previous_booking_details || null,
          };
          shadeEntry.slots.push(slotEntry);
        }
      });
    });

    return Object.values(dateMap);
  };
  const filteredFacilities = cemetryList.filter((facility) =>
    facility.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAvailabilityForSelectedDate = () => {
    if (!selectedDate) return [];

    const selectedDateObj = dates.find((d) => d.id === selectedDate);
    if (!selectedDateObj || !availabilityData.length) return [];

    return (
      availabilityData.find((item) => item.date === selectedDateObj.apiDate)
        ?.shades || []
    );
  };

  const filteredShades = getAvailabilityForSelectedDate().filter(
    (shade) => selectedType === "All" || shade.cremation_type === selectedType
  );
 
  const verifySlotBeforeBooking = async (slot, shade) => {
    if (!selectedFacility || !selectedDate || !userId) return false;

    try {
      setVerifyingSlot(true);
      setSlotVerificationError(null);

      const selectedDateObj = dates.find((d) => d.id === selectedDate);
      const lockKey = `${selectedFacility.id}-${slot.slot_id}-${selectedDateObj.apiDate}`;
 
      if (
        slotLockManager.isSlotLocked(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        ) &&
        !slotLockManager.hasUserLock(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id,
          userId
        )
      ) {
        setSlotVerificationError(
          "This slot is currently being booked by another user. Please try again in a few moments."
        );
        return false;
      }
 
      slotLockManager.lockSlot(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id,
        userId
      );
 
      const response = await getCemeteryAvailability(selectedFacility.id);
      const transformedData = transformAvailabilityData(response || []);

      const latestAvailability = transformedData.find(
        (item) => item.date === selectedDateObj.apiDate
      );

      if (!latestAvailability) {
        slotLockManager.releaseSlot(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
        setSlotVerificationError("Slot availability data not found.");
        return false;
      }
 
      const latestShade = latestAvailability.shades.find(
        (s) => s.shade_id === shade.shade_id
      );

      if (!latestShade) {
        slotLockManager.releaseSlot(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
        setSlotVerificationError("Shade not found in latest data.");
        return false;
      }

      const latestSlot = latestShade.slots.find(
        (s) => s.slot_id === slot.slot_id
      );

      if (!latestSlot) {
        slotLockManager.releaseSlot(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
        setSlotVerificationError("Slot not found in latest data.");
        return false;
      }
 
      if (latestSlot.is_blocked_by_next_booking === true) {
        slotLockManager.releaseSlot(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
        setSlotVerificationError(
          "This slot is now blocked due to an upcoming booking. Please select another slot."
        );
        setAvailabilityData(transformedData);
        return false;
      }

      if (latestSlot.availability === 1) { 
        setAvailabilityData(transformedData);
        return true;
      } else {
        slotLockManager.releaseSlot(
          slot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
        setSlotVerificationError(
          "This slot is no longer available. Please select another slot."
        ); 
        setAvailabilityData(transformedData);
        return false;
      }
    } catch (error) {
      console.error("Error verifying slot:", error);
      slotLockManager.releaseSlot(
        slot.slot_id,
        dates.find((d) => d.id === selectedDate)?.apiDate,
        selectedFacility.id
      );
      setSlotVerificationError(
        "Error verifying slot availability. Please try again."
      );
      return false;
    } finally {
      setVerifyingSlot(false);
    }
  };

  const handleSlotClick = async (slot, shade) => { 
    console.log("Slot data:", slot);
    console.log("Booking details:", slot.booking_details);
    if (slot.is_blocked_by_next_booking === true) { 
      setNextBookingPopup({
        isOpen: true,
        slot: slot,
        shade: shade,
        isBlocked: true,
      });
      return;
    }
 
    const slotData = {
      ...slot,
      shade_name: shade.shade_name,
      cremation_type: shade.cremation_type,
      shade_id: shade.shade_id,
      cemetery_id: slot.cemetery_id || shade.cemetery_id,
    };
 
    const isAvailable = slot.availability === 1;
 
    if (userRole == 1 && !isAvailable && slot.booking_details) {
      setSelectedSlot(slotData);
      setBookingDetails(slot.booking_details);
      setIsOpen(true);
      return;
    }
 
    if ((userRole == 2 || userRole == 3) && isAvailable) {
      const isStillAvailable = await verifySlotBeforeBooking(slot, shade);

      if (!isStillAvailable) {
        return;
      }
    }
 
    setSelectedSlot(slotData);

    if (!isAvailable && slot.booking_details) {
      setBookingDetails(slot.booking_details);
    } else {
      setBookingDetails(null);
    }

    setIsOpen(true);
  };
 
  const getSlotColor = (slot) => {
    const isAvailable = slot.availability === 1;
    const selectedDateObj = dates.find((d) => d.id === selectedDate);
    const isLocked =
      selectedDateObj &&
      selectedFacility &&
      slotLockManager.isSlotLocked(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id
      ) &&
      !slotLockManager.hasUserLock(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id,
        userId
      );

    if (!isAvailable) {
      return "bg-redGradient border-red-600 text-white";
    }

    if (isLocked) {
      return "bg-gray-400 border-gray-500 text-white cursor-not-allowed";
    }
 
    if (slot.is_blocked_by_next_booking === true) {
      return "bg-red-400 border-red-500 text-white cursor-not-allowed";
    }
 
    if (
      slot.is_blocked_by_next_booking === false ||
      slot.is_blocked_by_next_booking === null
    ) {
      return "bg-greenGradient border-green-600 text-white hover:brightness-110";
    }

    return "bg-greenGradient border-green-600 text-white hover:brightness-110";
  };
 
  const getSlotStatusText = (slot) => {
    const isAvailable = slot.availability === 1;
    const selectedDateObj = dates.find((d) => d.id === selectedDate);
    const isLocked =
      selectedDateObj &&
      selectedFacility &&
      slotLockManager.isSlotLocked(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id
      ) &&
      !slotLockManager.hasUserLock(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id,
        userId
      );

    if (!isAvailable) {
      return "Booked";
    }

    if (isLocked) {
      return "Booking in Progress";
    } 
    if (slot.is_blocked_by_next_booking === true) {
      return "Blocked (Next Booking)";
    } 
    if (
      slot.is_blocked_by_next_booking === false ||
      slot.is_blocked_by_next_booking === null
    ) {
      return "Available";
    }

    return "Available";
  };
 
  const getSlotIcon = (slot) => {
    const isAvailable = slot.availability === 1;
    const selectedDateObj = dates.find((d) => d.id === selectedDate);
    const isLocked =
      selectedDateObj &&
      selectedFacility &&
      slotLockManager.isSlotLocked(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id
      ) &&
      !slotLockManager.hasUserLock(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id,
        userId
      );

    if (!isAvailable) {
      return null;
    }

    if (isLocked) {
      // return <FaLock className="inline mr-1 text-xs" />;
    }

    if (slot.is_blocked_by_next_booking === true) {
      return <FaLock className="inline mr-1 text-xs" />;
    }

    return null;
  };
 
  const isSlotDisabled = (slot) => {
    const isAvailable = slot.availability === 1;
    const selectedDateObj = dates.find((d) => d.id === selectedDate);
    const isLocked =
      selectedDateObj &&
      selectedFacility &&
      slotLockManager.isSlotLocked(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id
      ) &&
      !slotLockManager.hasUserLock(
        slot.slot_id,
        selectedDateObj.apiDate,
        selectedFacility.id,
        userId
      ); 
    return (
      (userRole == 1 && isAvailable) ||
      isLocked ||
      slot.is_blocked_by_next_booking === true ||
      verifyingSlot
    );
  };

  const refreshAvailabilityData = async () => {
    if (!selectedFacility) return;

    try {
      setAvailabilityLoading(true);
      const response = await getCemeteryAvailability(selectedFacility.id);
      const transformedData = transformAvailabilityData(response || []);
      setAvailabilityData(transformedData);
    } catch (error) {
      console.error("Error refreshing availability data:", error);
    } finally {
      setAvailabilityLoading(false);
    }
  }; 
  const handleModalClose = () => {
    if (selectedSlot && selectedFacility) {
      const selectedDateObj = dates.find((d) => d.id === selectedDate);
      if (selectedDateObj) {
        slotLockManager.releaseSlot(
          selectedSlot.slot_id,
          selectedDateObj.apiDate,
          selectedFacility.id
        );
      }
    }

    setIsOpen(false);
    setSelectedSlot(null);
    setBookingDetails(null);
    setSlotVerificationError(null);
  };

  const groupAPCWoodShades = (shades) => {
    const apcWoodShades = shades.filter(
      (shade) => shade.cremation_type === "APC Wood"
    );
    const otherShades = shades.filter(
      (shade) => shade.cremation_type !== "APC Wood"
    );

    if (apcWoodShades.length > 0) {
      return [
        {
          isAPCWoodGroup: true,
          cremation_type: "APC Wood",
          shades: apcWoodShades,
          totalAvailable: apcWoodShades.reduce(
            (total, shade) =>
              total +
              shade.slots.filter(
                (s) =>
                  s.availability === 1 &&
                  (s.is_blocked_by_next_booking === false ||
                    s.is_blocked_by_next_booking === null)
              ).length,
            0
          ),
        },
        ...otherShades,
      ];
    }
    return otherShades;
  };

  const groupedShades = groupAPCWoodShades(filteredShades);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        <Loader size="w-8 h-8" color="border-t-blue-900" />
      </div>
    );
  }

  if (!cemetryList || cemetryList.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No crematorium data available.
      </div>
    );
  }

  console.log(filteredFacilities,'filteredFacilities')
  return (
    <Layout
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
      selectedArea={selectedArea}
      setSelectedArea={setSelectedArea}
      filteredFacilities={filteredFacilities}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      userRole={userRole}
      setSelectedFacility={setSelectedFacility}
    >
      <div className="container mx-auto min-h-screen">
        {/* Slot Verification Error Alert */}
        {slotVerificationError && (
          <div className="m-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{slotVerificationError}</span>
            <button
              className="absolute top-0 right-0 px-4 py-3"
              onClick={() => setSlotVerificationError(null)}
            >
              ×
            </button>
          </div>
        )}

        {/* Availability Filters */}
        <section className="bg-white shadow-md p-6 m-4 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-gray-200">
            {/* Booking Date */}
            <div className="flex flex-col gap-2 px-0 md:px-6 ">
              <h6 className="font-medium flex gap-1">
                <FaCalendarDays className="mr-1 text-green-600 text-xl" />{" "}
                Booking Date
              </h6>
              <DatePicker
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </div>

            {/* SelectedArea Dropdown */}
            <SelectedArea
              selectedFacility={selectedFacility}
              setSelectedFacility={setSelectedFacility}
              cemetryList={cemetryList}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              filteredFacilities={filteredFacilities}
              storedCemeteryId={storedCemeteryId}
              filteredCemeteries={filteredCemeteries}
              setSelectedArea={setSelectedArea}
              setSelectedCemeteryId={setSelectedCemeteryId}
            />

            {/* Category Filter */}
            <div className="flex flex-col gap-2 pl-0 md:pl-6">
              <h6 className="font-medium flex gap-1">
                <FaFilter className="text-purple-600 text-xl" />
                Cremation Category Type
              </h6>
              <Listbox value={selectedType} onChange={setSelectedType}>
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer border bg-white py-3 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3E4095] sm:text-sm">
                    <span className="flex items-center gap-2">
                      {iconMap[selectedType] &&
                        React.createElement(iconMap[selectedType], {
                          className: "text-lg",
                        })}
                      {selectedType}
                    </span>
                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <FiChevronDown className="h-5 w-5 text-gray-400" />
                    </span>
                  </Listbox.Button>

                  <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Listbox.Options className="absolute mt-1 max-h-64 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-10">
                      {types.map((type) => {
                        const Icon = iconMap[type.type_name] || TfiMenuAlt;
                        return (
                          <Listbox.Option
                            key={type.id}
                            value={type.type_name}
                            className={({ active }) =>
                              `cursor-pointer select-none py-2 pl-4 pr-10 flex items-center gap-2 ${
                                active
                                  ? "bg-[#3E4095] text-white"
                                  : "text-gray-900"
                              }`
                            }
                          >
                            <Icon className="text-lg" />
                            <span className="text-md">{type.type_name}</span>
                          </Listbox.Option>
                        );
                      })}
                    </Listbox.Options>
                  </Transition>
                </div>
              </Listbox>
            </div>
          </div>
        </section>

        {/* Available Slots */}
        <section className="p-4 sm:p-6">
          {!selectedDate ? (
            <div className="text-center py-8 text-gray-500">
              Please select a date to view available slots
            </div>
          ) : !selectedFacility ? (
            <div className="text-center py-8 text-gray-500">
              Please select an area to view available slots
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold mb-4">
                Available Slots{" "}
                <span className="text-gray-500">
                  {dates.find((d) => d.id === selectedDate)?.date}
                </span>
              </h2>

              {availabilityLoading || verifyingSlot ? (
                <div className="text-center py-8 text-gray-500">
                  <Loader size="w-8 h-8" color="border-t-blue-900" />
                  {verifyingSlot && (
                    <p className="mt-2">Verifying slot availability...</p>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {groupedShades.length > 0 ? (
                    <>
                      {/* Render non-APCWoodGroup shades */}
                      {groupedShades
                        .filter((item) => !item.isAPCWoodGroup)
                        .map((item, idx) => {
                          const Icon =
                            iconMap[item.cremation_type] || GiWoodPile;

                          return (
                            <div
                              key={`default-${idx}`}
                              className="bg-white shadow rounded-lg p-4 mb-6 border"
                            >
                              {/* Header */}
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                                <h3 className="flex items-center gap-2 text-lg font-medium text-gray-800">
                                  <Icon className="text-xl text-[#3E4095]" />
                                  {item.shade_name} Cremation
                                </h3>
                                <span className="text-sm text-gray-500 mt-2 sm:mt-0">
                                  {
                                    item.slots.filter(
                                      (s) =>
                                        s.availability == 1 &&
                                        (s.is_blocked_by_next_booking ===
                                          false ||
                                          s.is_blocked_by_next_booking === null)
                                    ).length
                                  }{" "}
                                  Slots Available
                                </span>
                              </div>

                              {/* Slots */}
                              <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-12 gap-2">
                                {item.slots.map((slot, index) => {
                                  const isDisabled = isSlotDisabled(slot);

                                  return (
                                    <button
                                      key={index}
                                      onClick={() => {
                                        if (!isDisabled)
                                          handleSlotClick(slot, item);
                                      }}
                                      disabled={isDisabled}
                                      className={`rounded-lg py-[6px] text-center border font-medium transition-all duration-200 ${getSlotColor(
                                        slot
                                      )} ${
                                        isDisabled
                                          ? "opacity-50 cursor-not-allowed"
                                          : ""
                                      }`}
                                      title={getSlotStatusText(slot)}
                                    >
                                      <span className="block text-base">
                                        {slot.slot_name}
                                      </span>
                                      <div className="mt-1 text-[12px] flex items-center justify-center">
                                        {getSlotIcon(slot)}
                                        {getSlotStatusText(slot)}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}

                      {/* Render APCWoodGroup shades */}
                      {groupedShades
                        .filter((item) => item.isAPCWoodGroup)
                        .map((item, idx) => {
                          const Icon =
                            iconMap[item.cremation_type] || GiWoodPile;

                          return (
                            <div
                              key={`wood-${idx}`}
                              className="bg-white shadow rounded-lg p-4 border mb-6"
                            >
                              {/* Header */}
                              <div className="flex justify-between items-center mb-6">
                                <div>
                                  <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                                    <Icon className="text-2xl text-[#3E4095]" />
                                    {item.cremation_type} Crematorium
                                  </h3>
                                  <p className="text-gray-500 text-sm">
                                    Traditional wood Crematorium facilities
                                  </p>
                                </div>
                                <span className="text-sm text-gray-600">
                                  {item.totalAvailable} Available Slots
                                </span>
                              </div>

                              {/* Shades Layout */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {item.shades.map((shade, shadeIdx) => (
                                  <div
                                    key={shadeIdx}
                                    className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-300"
                                  >
                                    <div className="flex justify-between items-center mb-3">
                                      <div className="flex items-center gap-3">
                                        <span
                                          className={`p-1 h-6 w-6 text-white text-sm rounded-md flex justify-center items-center ${
                                            shadeIdx % 4 === 0
                                              ? "bg-blue-600"
                                              : shadeIdx % 4 === 1
                                              ? "bg-purple-600"
                                              : shadeIdx % 4 === 2
                                              ? "bg-green-600"
                                              : "bg-red-600"
                                          }`}
                                        >
                                          {shadeIdx + 1}
                                        </span>
                                        <h4 className="font-medium">
                                          {shade.shade_name}
                                        </h4>
                                      </div>
                                      <span className="text-sm text-[#15803D] bg-[#DCFCE7] rounded-full px-2 py-[2px]">
                                        {
                                          shade.slots.filter(
                                            (s) =>
                                              s.availability == 1 &&
                                              (s.is_blocked_by_next_booking ===
                                                false ||
                                                s.is_blocked_by_next_booking ===
                                                  null)
                                          ).length
                                        }{" "}
                                        Available
                                      </span>
                                    </div>

                                    {/* Slots */}
                                    <div className="grid grid-cols-3 lg:grid-cols-6 gap-2">
                                      {shade.slots.map((slot, i) => {
                                        const isDisabled = isSlotDisabled(slot);

                                        return (
                                          <button
                                            key={i}
                                            onClick={() => {
                                              if (!isDisabled)
                                                handleSlotClick(slot, shade);
                                            }}
                                            disabled={isDisabled}
                                            className={`rounded-lg text-center py-2 font-medium transition-all duration-200 ${getSlotColor(
                                              slot
                                            )} ${
                                              isDisabled
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                            }`}
                                            title={getSlotStatusText(slot)}
                                          >
                                            {slot.slot_name}
                                            <div className="text-xs mt-1 flex items-center justify-center">
                                              {getSlotIcon(slot)}
                                              {getSlotStatusText(slot)}
                                            </div>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Warning Note */}
                              <div className="mt-4 flex items-center gap-2 bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-3 rounded">
                                <FaExclamationCircle />
                                <p className="text-sm">
                                  Traditional wood cremation requires advance
                                  preparation time
                                </p>
                              </div>
                            </div>
                          );
                        })}
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      {availabilityData.length === 0
                        ? "No availability data found."
                        : "No shades available for the selected category and date."}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Blocked Slot Popup Modal */}
          <Modal
            isOpen={nextBookingPopup.isOpen}
            onClose={() =>
              setNextBookingPopup({
                isOpen: false,
                slot: null,
                shade: null,
                isBlocked: false,
              })
            }
            size="md"
          >
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <FaLock className="text-red-600 text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Slot Blocked
                </h3>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-gray-600">
                  This slot is blocked due to an upcoming booking and cannot be
                  booked for the selected date.
                </p>
                <div className="bg-red-50 border border-red-200 rounded-md p-3">
                  <div className="flex items-center gap-2">
                    <FaLock className="text-red-600" />
                    <span className="font-medium text-red-800">
                      Slot: {nextBookingPopup.slot?.slot_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <FaMapMarkerAlt className="text-red-600 text-sm" />
                    <span className="text-sm text-red-700">
                      {nextBookingPopup.shade?.shade_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <FaCalendarDays className="text-red-600 text-sm" />
                    <span className="text-sm text-red-700">
                      Next Booking: {nextBookingPopup.slot?.next_booking_date}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-red-600 font-medium">
                  Please select a different slot or date.
                </p>
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() =>
                    setNextBookingPopup({
                      isOpen: false,
                      slot: null,
                      shade: null,
                      isBlocked: false,
                    })
                  }
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </Modal>

          {/* Booking Modal */}
          {(userRole == 1 || userRole == 2 || userRole == 3) && (
            <Modal isOpen={isOpen} onClose={handleModalClose} size="lg">
              {/* Check if slot is booked (availability === 0) OR if it's not available */}
              {selectedSlot && selectedSlot.availability === 0 ? (
                <BookedDetails
                  selectedSlot={selectedSlot}
                  bookingDetails={bookingDetails}
                  onClose={handleModalClose}
                />
              ) : (
                // Show BookingForm for available slots (availability === 1)
                <BookingForm
                  selectedSlot={selectedSlot}
                  bookingDetails={bookingDetails}
                  availabilityData={availabilityData}
                  selectedArea={selectedArea}
                  setAvailabilityData={setAvailabilityData}
                  selectedDate={
                    dates.find((d) => d.id === selectedDate)?.apiDate
                  }
                  refreshAvailabilityData={refreshAvailabilityData}
                  onClose={handleModalClose}
                />
              )}
            </Modal>
          )}

          {/* For no role → also only booked */}
          {!userRole && bookingDetails && (
            <Modal isOpen={isOpen} onClose={handleModalClose} size="sm">
              <div className="relative bg-white rounded-md shadow-lg">
                {/* Close button */}
                <div className="bg-[linear-gradient(90deg,rgba(239,68,68,1)_0%,rgba(220,38,38,1)_50%)] w-full py-3">
                  <button
                    onClick={handleModalClose}
                    className="absolute top-3 right-3 text-white hover:text-gray-200 text-xl font-bold"
                  >
                    ✕
                  </button>
                  <h2 className="text-lg font-semibold mb-2 text-white ps-4">
                    Booking Info
                  </h2>
                </div>

                {/* Modal Content */}
                <div className="p-3">
                  <div className="text-gray-800 text-base flex gap-3 items-center">
                    <p>
                      {" "}
                      <FaUser className="h-5 w-5 text-gray-500" />
                    </p>{" "}
                    <div>
                      <p> Name of Deceased </p>
                      <p className="font-semibold">
                        {bookingDetails?.death_person_name?.trim() || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="text-gray-800 text-base flex gap-3 items-center mt-4">
                    <p>
                      {" "}
                      <FaMapMarkerAlt className="h-5 w-5 text-gray-500" />
                    </p>{" "}
                    <div>
                      <p> Location</p>
                      <p className="font-semibold">
                        {bookingDetails?.cemetry_name?.trim() || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Modal>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default CrematoriumBooking;
