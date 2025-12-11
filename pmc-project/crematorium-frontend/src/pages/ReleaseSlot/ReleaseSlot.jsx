import React, { useState, useEffect, useRef, Fragment } from "react";
import { FiSearch, FiCheck, FiChevronDown } from "react-icons/fi";
import { FaBolt, FaLock, FaBox, FaPlug } from "react-icons/fa";
import { Listbox, Transition } from "@headlessui/react";
import { FaLocationDot, FaCalendarDays, FaFilter } from "react-icons/fa6";
import axiosClient from "../../utils/Interceptor";
import { RELEASE_SLOT } from "../../utils/api";
import ReleaseSlotModal from "./ReleaseSlotModal";
import Loader from "../../common/Loader";
import Layout from "../../components/SideBar";
import SlotCard from "./SlotCard";
import { GiGasStove, GiWoodPile } from "react-icons/gi";
import { toast } from "react-toastify";
import { DatePicker } from "./DatePicker";
import { TfiMenuAlt } from "react-icons/tfi";
import { getCremationTypeData, getLCemetryLsit } from "../../utils/axios";

export const CEMETERY_AVAILABILITY = (cemeteryId) =>
  `cemetryAvailabilty/${cemeteryId}/slots/availability`;

// export const getCemeteryAvailability = async (cemeteryId, filters = {}) => {
//   const params = new URLSearchParams();

//   if (filters.bookingId) params.append("booking_id", filters.bookingId);

//   if (filters.bookingDate) {
//     const formattedDate = formatDateForBackend(filters.bookingDate);
//     params.append("booking_date", formattedDate);
//   }

//   if (filters.category && filters.category !== "All Categories") {
//     const categoryId = filters.category.includes(":")
//       ? filters.category.split(":")[0]
//       : filters.category;
//     params.append("category_id", categoryId);
//   }

//   const queryString = params.toString();
//   const url = queryString
//     ? `${CEMETERY_AVAILABILITY(cemeteryId)}?${queryString}`
//     : CEMETERY_AVAILABILITY(cemeteryId);

//   const res = await axiosClient.get(url);
//   return res.data;
// };

export const getCemeteryAvailability = async (cemeteryId, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.bookingId) params.append("booking_id", filters.bookingId);

  if (filters.bookingDate) {
    const formattedDate = formatDateForBackend(filters.bookingDate);
    params.append("booking_date", formattedDate);
  }

  if (filters.category && filters.category !== "All Categories") {
    const categoryId = filters.category.includes(":")
      ? filters.category.split(":")[0]
      : filters.category;
    params.append("category_id", categoryId);
  }

  const queryString = params.toString();
  const url = queryString
    ? `${CEMETERY_AVAILABILITY(cemeteryId)}?${queryString}`
    : CEMETERY_AVAILABILITY(cemeteryId);

  console.log("Fetching URL:", url); // Debug log

  const res = await axiosClient.get(url);
  return res.data;
};
const formatDateForBackend = (dateString) => {
  if (!dateString) return "";

  try {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  } catch (error) {
    console.error("Error formatting date for backend:", error);
    return dateString;
  }
};

const getDateConstraints = () => {
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 4);

  return {
    minDate: today.toISOString().split("T")[0],
    maxDate: maxDate.toISOString().split("T")[0],
  };
};

// Main ReleaseSlot Component
export default function ReleaseSlot() {
  const [selectedArea, setSelectedArea] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [bookingId, setBookingId] = useState("");
  const dateConstraints = getDateConstraints();
  const [bookingDate, setBookingDate] = useState(dateConstraints.minDate);
  const [searchTerm, setSearchTerm] = useState("");
  const [cemeteryList, setCemeteryList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [filteredCemeteries, setFilteredCemeteries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [slotData, setSlotData] = useState([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [totalBookedSlots, setTotalBookedSlots] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [open, setOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const userCemetery = localStorage.getItem("user_cemetry");
  const releaser_id = localStorage.getItem("user_id");
  const hasUserCemetery = !!userCemetery;

  const RELEASE_SLOT_ENDPOINT = (bookingId) => `${RELEASE_SLOT}/${bookingId}`;

  const categoryIcons = {
    "All Categories": TfiMenuAlt,
    "APC Wood": GiWoodPile,
    "APC+Wood": GiWoodPile,
    Electric: FaBolt,
    Gas: GiGasStove,
    "Electric+Gas": FaPlug,
    Wood: GiWoodPile,
  };

  const getDisplayName = (name) =>
    name?.includes(":") ? name.split(":")[1] : name;

  const getIcon = (name) => {
    const displayName = getDisplayName(name);
    const Icon = categoryIcons[displayName] || TfiMenuAlt;
    return <Icon className="text-lg" />;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Date not available";

    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return "Invalid date";
      }
      return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch (error) {
      console.error("Error formatting date:", error, dateString);
      return "Invalid date";
    }
  };

  // const transformSlotData = (apiData) => {
  //   if (!apiData || !Array.isArray(apiData)) {
  //     return [];
  //   }

  //   const groupedByType = {};

  //   apiData.forEach((item) => {
  //     if (!item || !item.type_id) return;

  //     if (!groupedByType[item.type_id]) {
  //       groupedByType[item.type_id] = {
  //         type_id: item.type_id,
  //         type_name: item.type_name || "Unknown Type",
  //         shades: [],
  //       };
  //     }

  //     if (item.shades && Array.isArray(item.shades)) {
  //       item.shades.forEach((shade) => {
  //         const existingShade = groupedByType[item.type_id].shades.find(
  //           (s) => s.shade_id === shade.shade_id
  //         );

  //         if (!existingShade) {
  //           groupedByType[item.type_id].shades.push({
  //             shade_id: shade.shade_id,
  //             shade_name: shade.shade_name || "Unknown Shade",
  //             slots: [],
  //           });
  //         }

  //         const shadeObj = groupedByType[item.type_id].shades.find(
  //           (s) => s.shade_id === shade.shade_id
  //         );

  //         if (!shadeObj) return;

  //         if (shade.slots && Array.isArray(shade.slots)) {
  //           shade.slots.forEach((slot) => {
  //             const existingSlot = shadeObj.slots.find(
  //               (s) => s.slot_id === slot.slot_id
  //             );

  //             if (!existingSlot) {
  //               // Handle availability as object (not array)
  //               const availability = slot.availability || {};
  //               const isBooked =
  //                 slot.is_booked === 1 || !availability.is_available;

  //               // Get booking details from availability or slot
  //               const bookingDetails =
  //                 availability.booking_details ||
  //                 (slot.is_booked === 1
  //                   ? {
  //                       booking_id: slot.booking_row_id,
  //                       date: availability.date,
  //                     }
  //                   : null);

  //               const transformedSlot = {
  //                 slot_id: slot.slot_name,
  //                 slot_name: (slot.slot_name || "").trim(),
  //                 is_booked: slot.is_booked,
  //                 booking_row_id: slot.booking_row_id,
  //                 availability: {
  //                   is_available: availability.is_available,
  //                   booking_details: bookingDetails,
  //                   has_previous_booking: availability.has_previous_booking,
  //                   is_blocked_by_previous_booking:
  //                     availability.is_blocked_by_previous_booking,
  //                   previous_booking_details:
  //                     availability.previous_booking_details,
  //                   next_booking_details: availability.next_booking_details,
  //                   date:
  //                     availability.date ||
  //                     availability.next_booking_details?.booking_date ||
  //                     availability.is_blocked_by_previous_booking?.date ||
  //                     availability.previous_booking_details?.date,
  //                 },
  //               };
  //               shadeObj.slots.push(transformedSlot);
  //             }
  //           });
  //         }
  //       });
  //     }
  //   });

  //   return Object.values(groupedByType).map((type) => {
  //     let icon;
  //     const typeName = (type.type_name || "").toLowerCase();

  //     switch (typeName) {
  //       case "electric":
  //         icon = <FaBolt className="text-2xl text-[#3E4095]" />;
  //         break;
  //       case "gas":
  //         icon = <GiGasStove className="text-2xl text-[#3E4095]" />;
  //         break;
  //       case "apc wood":
  //         icon = <GiWoodPile className="text-2xl text-[#3E4095]" />;
  //         break;
  //       default:
  //         icon = <FaLock className="text-2xl text-[#3E4095]" />;
  //     }

  //     let availableCount = 0;
  //     let bookedCount = 0;

  //     type.shades.forEach((shade) => {
  //       shade.slots.forEach((slot) => {
  //         // Use is_booked flag from API to determine status
  //         if (slot.is_booked === 1) {
  //           bookedCount++;
  //         } else {
  //           availableCount++;
  //         }
  //       });
  //     });

  //     // Check if we need to group by sheds or show as flat list
  //     const hasMultipleShades = type.shades.length > 1;
  //     const hasDistinctShadeNames = type.shades.some(
  //       (shade) =>
  //         shade.shade_name.toLowerCase() !== type.type_name.toLowerCase()
  //     );

  //     if (hasMultipleShades && hasDistinctShadeNames) {
  //       // Group by sheds
  //       return {
  //         name: type.type_name + " Category",
  //         icon,
  //         stats: { available: availableCount, booked: bookedCount },
  //         sheds: type.shades.map((shade) => ({
  //           shed: shade.shade_name,
  //           slots: shade.slots.map((slot) => ({
  //             id: slot.slot_name,
  //             slot_name: slot.slot_name,
  //             booked: slot.is_booked === 1,
  //             bookingId:
  //               slot.is_booked === 1 ? `#CR${slot.booking_row_id || slot.availability?.next_booking_details?.booking_id}` : null,
  //             date: formatDate(
  //               slot.availability?.date ||
  //                 slot.availability?.booking_details?.date || slot.availability?.next_booking_details?.date
  //             ),
  //             customer:
  //               slot.availability?.booking_details?.death_person_name ||
  //               slot.availability?.previous_booking_details
  //                 ?.death_person_name ||
  //               slot.availability?.next_booking_details
  //                 ?.death_person_name ||
  //               null,
  //             availabilityData: slot.availability,
  //             rawSlot: slot,
  //           })),
  //         })),
  //       };
  //     } else {
  //       // Flat list (single shade or shades with same name as type)
  //       return {
  //         name: type.type_name + " Category",
  //         icon,
  //         stats: { available: availableCount, booked: bookedCount },
  //         slots: type.shades.flatMap((shade) =>
  //           shade.slots.map((slot) => ({
  //             id: slot.slot_id,
  //             slot_name: slot.slot_name,
  //             booked: slot.is_booked === 1,
  //             bookingId:
  //               slot.is_booked === 1 ? `#CR${slot.booking_row_id}` : null,
  //             date: formatDate(
  //               slot.availability?.date ||
  //                 slot.availability?.booking_details?.date
  //             ),
  //             customer:
  //               slot.availability?.booking_details?.death_person_name ||
  //               slot.availability?.previous_booking_details
  //                 ?.death_person_name ||
  //               null,
  //             availabilityData: slot.availability,
  //             rawSlot: slot,
  //           }))
  //         ),
  //       };
  //     }
  //   });
  // };

  const transformSlotData = (apiData) => {
    if (!apiData || !Array.isArray(apiData)) {
      return [];
    }

    console.log("Transforming API data:", apiData); // For debugging

    // Group by cremation type
    const groupedByType = {};

    apiData.forEach((item) => {
      if (!item || !item.cremantion_type_id) return;

      const typeId = item.cremantion_type_id;

      if (!groupedByType[typeId]) {
        groupedByType[typeId] = {
          type_id: typeId,
          type_name: item.cremantion_type_name || "Unknown Type",
          shades: [],
        };
      }

      // Find or create shade
      let shade = groupedByType[typeId].shades.find(
        (s) => s.shade_id === item.shade_id
      );

      if (!shade) {
        shade = {
          shade_id: item.shade_id,
          shade_name: item.shade_name || "Unknown Shade",
          slots: [],
        };
        groupedByType[typeId].shades.push(shade);
      }

      // Process slot availability for the selected date
      const selectedDate = bookingDate; // Use the current booking date from state

      // Find availability for the selected date
      const dateAvailability =
        item.availability?.find((avail) => avail.date === selectedDate) ||
        item.availability?.[0]; // Fallback to first availability if exact date not found

      // Determine if slot is booked based on multiple factors
      const isBooked =
        item.is_booked === 1 ||
        (dateAvailability && !dateAvailability.is_available) ||
        item.locked_by_booking_id !== null;

      // Get booking details
      let bookingDetails = null;
      if (isBooked) {
        // Priority: next_booking_details > booking_details > previous_booking_details
        bookingDetails =
          dateAvailability?.next_booking_details ||
          dateAvailability?.booking_details ||
          dateAvailability?.previous_booking_details ||
          (item.next_booking_date
            ? {
                booking_id: item.locked_by_booking_id,
                date: item.next_booking_date,
                death_person_name: "Unknown",
                relative_name: "Unknown",
                relative_contact_number: "Unknown",
                status: item.next_booking_status,
              }
            : null);
      }

      const transformedSlot = {
        slot_id: item.slot_name,
        slot_name: (item.slot_name || "").trim(),
        is_booked: isBooked ? 1 : 0,
        booking_row_id: item.locked_by_booking_id,
        availability: {
          is_available: dateAvailability?.is_available ?? true,
          booking_details: bookingDetails,
          has_previous_booking: dateAvailability?.has_previous_booking || false,
          is_blocked_by_previous_booking:
            dateAvailability?.is_blocked_by_previous_booking || false,
          previous_booking_details: dateAvailability?.previous_booking_details,
          next_booking_details: dateAvailability?.next_booking_details,
          date: selectedDate || dateAvailability?.date,
          all_availability: item.availability, // Keep all availability data for reference
        },
        rawData: item, // Keep original data for debugging
      };

      // Check if slot already exists (avoid duplicates)
      const existingSlot = shade.slots.find(
        (s) => s.slot_id === transformedSlot.slot_id
      );
      if (!existingSlot) {
        shade.slots.push(transformedSlot);
      }
    });

    // Transform to the final structure expected by your UI
    return Object.values(groupedByType).map((type) => {
      let icon;
      const typeName = (type.type_name || "").toLowerCase();

      switch (typeName) {
        case "electric":
          icon = <FaBolt className="text-2xl text-[#3E4095]" />;
          break;
        case "gas":
          icon = <GiGasStove className="text-2xl text-[#3E4095]" />;
          break;
        case "apc wood":
          icon = <GiWoodPile className="text-2xl text-[#3E4095]" />;
          break;
        default:
          icon = <FaLock className="text-2xl text-[#3E4095]" />;
      }

      let availableCount = 0;
      let bookedCount = 0;

      type.shades.forEach((shade) => {
        shade.slots.forEach((slot) => {
          if (slot.is_booked === 1) {
            bookedCount++;
          } else {
            availableCount++;
          }
        });
      });

      // Check if we need to group by sheds or show as flat list
      const hasMultipleShades = type.shades.length > 1;
      const hasDistinctShadeNames = type.shades.some(
        (shade) =>
          shade.shade_name.toLowerCase() !== type.type_name.toLowerCase()
      );

      if (hasMultipleShades && hasDistinctShadeNames) {
        // Group by sheds
        return {
          name: type.type_name + " Category",
          icon,
          stats: { available: availableCount, booked: bookedCount },
          sheds: type.shades.map((shade) => ({
            shed: shade.shade_name,
            slots: shade.slots.map((slot) => ({
              id: slot.slot_id,
              slot_name: slot.slot_name,
              booked: slot.is_booked === 1,
              bookingId:
                slot.is_booked === 1
                  ? `#CR${
                      slot.availability?.booking_details?.booking_id ||
                      slot.booking_row_id ||
                      slot.availability?.next_booking_details?.booking_id
                    }`
                  : null,
              date: formatDate(
                slot.availability?.date ||
                  slot.availability?.booking_details?.date ||
                  slot.availability?.next_booking_details?.date
              ),
              customer:
                slot.availability?.booking_details?.death_person_name ||
                slot.availability?.previous_booking_details
                  ?.death_person_name ||
                slot.availability?.next_booking_details?.death_person_name ||
                null,
              availabilityData: slot.availability,
              rawSlot: slot,
            })),
          })),
        };
      } else {
        // Flat list (single shade or shades with same name as type)
        return {
          name: type.type_name + " Category",
          icon,
          stats: { available: availableCount, booked: bookedCount },
          slots: type.shades.flatMap((shade) =>
            shade.slots.map((slot) => ({
              id: slot.slot_id,
              slot_name: slot.slot_name,
              booked: slot.is_booked === 1,
              bookingId:
                slot.is_booked === 1
                  ? `#CR${
                      slot.availability?.booking_details?.booking_id ||
                      slot.booking_row_id ||
                      slot.availability?.next_booking_details?.booking_id
                    }`
                  : null,
              date: formatDate(
                slot.availability?.date ||
                  slot.availability?.booking_details?.date ||
                  slot.availability?.next_booking_details?.date
              ),
              customer:
                slot.availability?.booking_details?.death_person_name ||
                slot.availability?.previous_booking_details
                  ?.death_person_name ||
                slot.availability?.next_booking_details?.death_person_name ||
                null,
              availabilityData: slot.availability,
              rawSlot: slot,
            }))
          ),
        };
      }
    });
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [cemeteriesRes, categoriesRes] = await Promise.all([
          getLCemetryLsit(),
          getCremationTypeData(),
        ]);

        setCemeteryList(cemeteriesRes.data.pothole_types || []);
        setFilteredCemeteries(cemeteriesRes.data.pothole_types || []);

        const formattedCategories = categoriesRes.data.data.map((cat) => ({
          id: cat.id,
          name: `${cat.id}:${cat.type_name}`,
        }));
        setCategoryList(formattedCategories);

        if (hasUserCemetery && cemeteriesRes.data.pothole_types.length > 0) {
          const userCemeteryObj = cemeteriesRes.data.pothole_types.find(
            (cemetery) =>
              cemetery.id.toString() === userCemetery ||
              cemetery.title === userCemetery
          );

          if (userCemeteryObj) {
            setSelectedArea(userCemeteryObj);
            const todayFilters = {
              bookingId: "",
              bookingDate: bookingDate,
              category: "All Categories",
            };
            fetchCemeterySlots(userCemeteryObj.id, todayFilters);
          }
        } else if (cemeteriesRes.data.pothole_types.length > 0) {
          const defaultCemetery = cemeteriesRes.data.pothole_types[0];
          setSelectedArea(defaultCemetery);
          const todayFilters = {
            bookingId: "",
            bookingDate: bookingDate,
            category: "All Categories",
          };
          fetchCemeterySlots(defaultCemetery.id, todayFilters);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (selectedArea) {
      const filters = {
        bookingId: bookingId,
        bookingDate: bookingDate,
        category: selectedCategory,
      };
      fetchCemeterySlots(selectedArea.id, filters);
    }
  }, [selectedArea]);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredCemeteries(cemeteryList);
    } else {
      const filtered = cemeteryList.filter((cemetery) =>
        cemetery.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCemeteries(filtered);
    }
  }, [searchTerm, cemeteryList]);

  const fetchCemeterySlots = async (cemeteryId, filterParams = {}) => {
    try {
      setIsLoadingSlots(true);
      const availabilityData = await getCemeteryAvailability(
        cemeteryId,
        filterParams
      );

      if (!availabilityData || !Array.isArray(availabilityData)) {
        setSlotData([]);
        setTotalBookedSlots(0);
        return;
      }

      console.log("API Response:", availabilityData); // For debugging

      const transformedData = transformSlotData(availabilityData);
      setSlotData(transformedData);

      let totalBooked = 0;
      transformedData.forEach((category) => {
        totalBooked += category.stats.booked;
      });
      setTotalBookedSlots(totalBooked);
    } catch (error) {
      console.error("Error fetching cemetery slots:", error);
      setSlotData([]);
      setTotalBookedSlots(0);
    } finally {
      setIsLoadingSlots(false);
    }
  };

  const handleSearch = () => {
    const filters = {
      bookingId: bookingId,
      bookingDate: bookingDate,
      category: selectedCategory,
    };

    if (selectedArea) {
      fetchCemeterySlots(selectedArea.id, filters);
    }
  };

  const handleReleaseSlot = (slot) => {
    setSelectedSlot(slot);
    setOpen(true);
  };

  // const handleConfirmRelease = async (reason, description) => {
  //   try {
  //     if (!selectedSlot) return;

  //     // Try multiple possible sources for booking ID
  //     const bookingId =
  //       selectedSlot.availabilityData?.booking_details?.booking_id ||
  //       selectedSlot.availabilityData?.previous_booking_details?.booking_id ||
  //       selectedSlot.availabilityData?.next_booking_details?.booking_id ||
  //       selectedSlot.rawSlot?.booking_row_id;

  //     if (!bookingId) {
  //       toast.error("Booking ID not found for this slot");
  //       return;
  //     }

  //     const payload = {
  //       release_reason: reason.name || reason,
  //       description: description,
  //       slot_id: selectedSlot.id,
  //     };

  //     const response = await axiosClient.put(
  //       RELEASE_SLOT_ENDPOINT(bookingId),
  //       payload
  //     );

  //     // toast.success("Slot released successfully");
  //     if (
  //       response.data.success ||
  //       response.data.status === "success" ||
  //       response.status === 200
  //     ) {
  //       const filters = {
  //         bookingId: bookingId,
  //         bookingDate: bookingDate,
  //         category: selectedCategory,
  //       };

  //       if (selectedArea) {
  //         await fetchCemeterySlots(selectedArea.id, filters);
  //       }
  //     } else {
  //       if (response.data.message) {
  //         toast.error(response.data.message);
  //       } else {
  //         toast.error("Failed to release slot");
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error releasing slot:", error);
  //     if (error.response?.data?.message) {
  //       toast.error(error.response.data.message);
  //     } else if (error.message) {
  //       toast.error(error.message);
  //     } else {
  //       toast.error("An error occurred while releasing the slot");
  //     }
  //   } finally {
  //     setOpen(false);
  //     setSelectedSlot(null);
  //   }
  // };

  const handleConfirmRelease = async (reason, description) => {
    try {
      if (!selectedSlot) return;

      // Extract booking ID from multiple possible sources
      const bookingId =
        selectedSlot.availabilityData?.booking_details?.booking_id ||
        selectedSlot.availabilityData?.previous_booking_details?.booking_id ||
        selectedSlot.availabilityData?.next_booking_details?.booking_id ||
        selectedSlot.rawSlot?.booking_row_id ||
        selectedSlot.rawSlot?.rawData?.locked_by_booking_id;

      if (!bookingId) {
        toast.error("Booking ID not found for this slot");
        return;
      }

      const payload = {
        release_reason: reason.name || reason,
        description: description,
        slot_id: selectedSlot.id,
        releaser_id: releaser_id,
      };

      console.log(
        "Releasing slot with payload:",
        payload,
        "Booking ID:",
        bookingId
      );

      const response = await axiosClient.put(
        RELEASE_SLOT_ENDPOINT(bookingId),
        payload
      );

      if (
        response.data.success ||
        response.data.status === "success" ||
        response.status === 200
      ) {
        // toast.success("Slot released successfully");

        // Refresh the slot data
        const filters = {
          bookingId: bookingId,
          bookingDate: bookingDate,
          category: selectedCategory,
        };

        if (selectedArea) {
          await fetchCemeterySlots(selectedArea.id, filters);
        }
      } else {
        if (response.data.message) {
          toast.error(response.data.message);
        } else {
          toast.error("Failed to release slot");
        }
      }
    } catch (error) {
      console.error("Error releasing slot:", error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.message) {
        toast.error(error.message);
      } else {
        toast.error("An error occurred while releasing the slot");
      }
    } finally {
      setOpen(false);
      setSelectedSlot(null);
    }
  };
  const handleViewDetails = (slot) => {
    console.log("Viewing details for slot:", slot);
  };

  const getCategoryDisplayName = (categoryValue) => {
    if (categoryValue === "All Categories") return "All Categories";
    if (categoryValue.includes(":")) return categoryValue.split(":")[1];
    return categoryValue;
  };

  if (isLoading) {
    return (
      <div className="p-6 text-center text-gray-500">
        <Loader size="w-8 h-8" color="border-t-blue-900" />
      </div>
    );
  }

  return (
    <Layout
      isSidebarOpen={isSidebarOpen}
      setIsSidebarOpen={setIsSidebarOpen}
      selectedArea={selectedArea}
      setSelectedArea={setSelectedArea}
      cemeteryList={cemeteryList}
      filteredCemeteries={filteredCemeteries}
      setFilteredCemeteries={setFilteredCemeteries}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    >
      <div className="bg-gray-50 min-h-screen space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-500 rounded-lg">
              <FaLocationDot className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
                {selectedArea?.title || "No cemetery selected"}
              </h1>
            </div>
          </div>
          <div className="mt-2 sm:mt-0 text-right">
            <span className="font-semibold text-gray-800 text-lg">
              Active Bookings
            </span>
            <br />
            <span className="text-gray-500 text-sm">
              {totalBookedSlots} slots currently booked
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Booking Date */}
          <div>
            <label className="flex items-center text-gray-700 font-medium mb-1 text-md">
              <FaCalendarDays className="mr-1 text-xl text-green-600" /> Booking
              Date
            </label>
            <DatePicker
              selectedDate={bookingDate}
              onDateChange={setBookingDate}
              minDate={dateConstraints.minDate}
              maxDate={dateConstraints.maxDate}
              className="w-full"
              placeholder="Select booking date"
            />
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center text-gray-700 font-medium mb-1 text-md">
              <FaFilter className="mr-1 text-xl text-blue-500" /> Cremation
              Category Type
            </label>
            <Listbox value={selectedCategory} onChange={setSelectedCategory}>
              <div className="relative">
                {/* Button */}
                <Listbox.Button className="w-full border px-3 py-3 text-sm flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    {getIcon(selectedCategory)}
                    {getDisplayName(selectedCategory)}
                  </span>
                  <FiChevronDown className="text-gray-500 ml-2" />
                </Listbox.Button>

                {/* Options */}
                <Listbox.Options className="absolute mt-1 w-full bg-white border rounded-md shadow-lg z-10">
                  {/* All Categories */}
                  <Listbox.Option
                    value="All Categories"
                    className={({ active }) =>
                      `cursor-pointer select-none py-2 pl-4 pr-10 flex items-center gap-2 ${
                        active ? "bg-[#3E4095] text-white" : "text-gray-900"
                      }`
                    }
                  >
                    <span className="flex items-center gap-2">
                      {getIcon("All Categories")}
                      All Categories
                    </span>
                  </Listbox.Option>

                  {/* Dynamic Categories */}
                  {categoryList.map((category) => {
                    const displayName = getDisplayName(category.name);
                    const Icon = categoryIcons[displayName] || TfiMenuAlt;
                    return (
                      <Listbox.Option
                        key={category.id}
                        value={category.name}
                        className={({ active }) =>
                          `cursor-pointer select-none py-2 pl-4 pr-10 flex items-center gap-2 ${
                            active ? "bg-[#3E4095] text-white" : "text-gray-900"
                          }`
                        }
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="text-lg" />
                          {displayName}
                        </span>
                      </Listbox.Option>
                    );
                  })}
                </Listbox.Options>
              </div>
            </Listbox>
          </div>

          {/* Search Button */}
          <div className="">
            <label className="flex items-center text-gray-700 font-medium text-md mt-7"></label>
            <button
              onClick={handleSearch}
              className="w-full bg-[#3E4095] text-white px-4 py-2 text-lg flex items-center justify-center gap-2 rounded-sm"
            >
              <FiSearch className="mr-1 text-white text-xl" /> Search Bookings
            </button>
          </div>
        </div>

        {/* Loading state for slots */}
        {isLoadingSlots && (
          <div className="p-6 text-center text-gray-500">
            <Loader size="w-8 h-8" color="border-t-blue-900" />
          </div>
        )}

        {/* Categories */}
        {!isLoadingSlots &&
          slotData.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-4 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-2 text-gray-800 font-semibold">
                  <span className="p-2 rounded-md">{cat.icon}</span>{" "}
                  <span className="text-base font-semibold">
                    {cat.name} - All Slots
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {cat.stats.available} Available | {cat.stats.booked} Booked
                </div>
              </div>
              {cat.sheds ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {cat.sheds.map((shed, i) => (
                    <div key={i} className="bg-gray-50 rounded-lg p-3 border">
                      <h4 className="font-semibold text-gray-700 mb-2 flex gap-3 items-center">
                        <span
                          className={`p-1 h-6 w-6 text-white text-sm rounded-md flex justify-center items-center ${
                            i % 4 === 0
                              ? "bg-blue-600"
                              : i % 4 === 1
                              ? "bg-purple-600"
                              : i % 4 === 2
                              ? "bg-orange-600"
                              : "bg-red-600"
                          }`}
                        >
                          {i + 1}
                        </span>
                        {shed.shed} - Slots
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {shed.slots.map((slot, j) => (
                          <SlotCard
                            key={j}
                            slot={slot}
                            onRelease={handleReleaseSlot}
                            onViewDetails={handleViewDetails}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.slots.map((slot, j) => (
                    <SlotCard
                      key={j}
                      slot={slot}
                      onRelease={handleReleaseSlot}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}

        {!isLoadingSlots && slotData.length === 0 && (
          <div className="bg-white rounded-lg shadow p-4 text-center">
            No slots available for this cemetery
          </div>
        )}

        <ReleaseSlotModal
          isOpen={open}
          onClose={() => {
            setOpen(false);
            setSelectedSlot(null);
          }}
          onConfirm={handleConfirmRelease}
          selectedSlot={selectedSlot}
        />
      </div>
    </Layout>
  );
}
