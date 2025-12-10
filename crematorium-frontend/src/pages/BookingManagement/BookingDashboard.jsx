// import { useState, useEffect, Fragment } from "react";
// import { Listbox, Transition } from "@headlessui/react";
// import {
//   FiChevronDown,
//   FiCalendar,
//   FiCheckCircle,
//   FiClock,
//   FiXCircle,
//   FiLayers,
//   FiRefreshCw,
//   FiAlertTriangle,
// } from "react-icons/fi";
// import { MdOutlineFileDownload } from "react-icons/md";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import {
//   getBookingList,
//   getCremationTypeData,
//   getLCemetryLsit,
// } from "../../utils/axios";
// import {
//   FaCalendarDays,
//   FaCircleInfo,
//   FaFilter,
//   FaLocationDot,
// } from "react-icons/fa6";
// import Loader from "../../common/Loader";
// import Heading from "../../components/Heading";
// import { FaCalendarAlt } from "react-icons/fa";
// import { StatCard } from "./CommonComponents";

// const statuses = [
//   "All Status",
//   "Completed",
//   "Pending",
//   "Incorrect Booking",
//   "Change in Plan",
//   "Other",
// ];

// // Dropdown Components
// const Dropdown = ({ selected, setSelected, options }) => {
//   return (
//     <div className="relative">
//       <Listbox value={selected} onChange={setSelected}>
//         <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
//           <span className="block truncate">{selected}</span>
//           <span className="absolute inset-y-0 right-0 flex items-center pr-2">
//             <FiChevronDown className="h-4 w-4 text-gray-400" />
//           </span>
//         </Listbox.Button>
//         <Transition
//           as={Fragment}
//           leave="transition ease-in duration-100"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
//             {options.map((option, index) => (
//               <Listbox.Option
//                 key={index}
//                 className={({ active }) =>
//                   `relative cursor-default select-none py-2 pl-10 pr-4 ${
//                     active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                   }`
//                 }
//                 value={option}
//               >
//                 {({ selected }) => (
//                   <>
//                     <span
//                       className={`block truncate ${
//                         selected ? "font-medium" : "font-normal"
//                       }`}
//                     >
//                       {option}
//                     </span>
//                     {selected && (
//                       <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                         <FiCheckCircle className="h-4 w-4" />
//                       </span>
//                     )}
//                   </>
//                 )}
//               </Listbox.Option>
//             ))}
//           </Listbox.Options>
//         </Transition>
//       </Listbox>
//     </div>
//   );
// };

// const CemeteryDropdown = ({ selected, setSelected, options }) => {
//   return (
//     <div className="relative">
//       <Listbox value={selected} onChange={setSelected}>
//         <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
//           <span className="block truncate">{selected.name}</span>
//           <span className="absolute inset-y-0 right-0 flex items-center pr-2">
//             <FiChevronDown className="h-4 w-4 text-gray-400" />
//           </span>
//         </Listbox.Button>
//         <Transition
//           as={Fragment}
//           leave="transition ease-in duration-100"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
//             {options.map((option) => (
//               <Listbox.Option
//                 key={option.id}
//                 className={({ active }) =>
//                   `relative cursor-default select-none py-2 pl-10 pr-4 ${
//                     active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                   }`
//                 }
//                 value={option}
//               >
//                 {({ selected: isSelected }) => (
//                   <>
//                     <span
//                       className={`block truncate ${
//                         isSelected ? "font-medium" : "font-normal"
//                       }`}
//                     >
//                       {option.name}
//                     </span>
//                     {isSelected && (
//                       <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                         <FiCheckCircle className="h-4 w-4" />
//                       </span>
//                     )}
//                   </>
//                 )}
//               </Listbox.Option>
//             ))}
//           </Listbox.Options>
//         </Transition>
//       </Listbox>
//     </div>
//   );
// };

// const CategoryDropdown = ({ selected, setSelected, options }) => {
//   return (
//     <div className="relative">
//       <Listbox value={selected} onChange={setSelected}>
//         <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
//           <span className="block truncate">
//             {typeof selected === "object" ? selected.type_name : selected}
//           </span>
//           <span className="absolute inset-y-0 right-0 flex items-center pr-2">
//             <FiChevronDown className="h-4 w-4 text-gray-400" />
//           </span>
//         </Listbox.Button>
//         <Transition
//           as={Fragment}
//           leave="transition ease-in duration-100"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
//             {options.map((option) => (
//               <Listbox.Option
//                 key={option.id}
//                 className={({ active }) =>
//                   `relative cursor-default select-none py-2 pl-10 pr-4 ${
//                     active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                   }`
//                 }
//                 value={option}
//               >
//                 {({ selected: isSelected }) => (
//                   <>
//                     <span
//                       className={`block truncate ${
//                         isSelected ? "font-medium" : "font-normal"
//                       }`}
//                     >
//                       {option.type_name}
//                     </span>
//                     {isSelected && (
//                       <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                         <FiCheckCircle className="h-4 w-4" />
//                       </span>
//                     )}
//                   </>
//                 )}
//               </Listbox.Option>
//             ))}
//           </Listbox.Options>
//         </Transition>
//       </Listbox>
//     </div>
//   );
// };

// const RecordsPerPageDropdown = ({ selected, setSelected }) => {
//   const options = ["10", "25", "50", "100"];

//   return (
//     <div className="relative">
//       <Listbox value={selected} onChange={setSelected}>
//         <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white">
//           <span className="block truncate">{selected} per page</span>
//           <span className="absolute inset-y-0 right-0 flex items-center pr-2">
//             <FiChevronDown className="h-4 w-4 text-gray-400" />
//           </span>
//         </Listbox.Button>
//         <Transition
//           as={Fragment}
//           leave="transition ease-in duration-100"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
//             {options.map((option) => (
//               <Listbox.Option
//                 key={option}
//                 className={({ active }) =>
//                   `relative cursor-default select-none py-2 pl-10 pr-4 ${
//                     active ? "bg-blue-100 text-blue-900" : "text-gray-900"
//                   }`
//                 }
//                 value={option}
//               >
//                 {({ selected: isSelected }) => (
//                   <>
//                     <span
//                       className={`block truncate ${
//                         isSelected ? "font-medium" : "font-normal"
//                       }`}
//                     >
//                       {option} per page
//                     </span>
//                     {isSelected && (
//                       <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
//                         <FiCheckCircle className="h-4 w-4" />
//                       </span>
//                     )}
//                   </>
//                 )}
//               </Listbox.Option>
//             ))}
//           </Listbox.Options>
//         </Transition>
//       </Listbox>
//     </div>
//   );
// };

// export default function BookingDashboard() {
//   const [selectedCategory, setSelectedCategory] = useState("All Categories");
//   const [selectedStatus, setSelectedStatus] = useState(statuses[0]);
//   const [selectedCemetery, setSelectedCemetery] = useState({
//     id: "all",
//     name: "All Cemeteries",
//   });
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [bookingList, setBookingList] = useState([]);
//   const [cemetryList, setCemetryList] = useState([]);
//   const [categoriesList, setCategoriesList] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [stats, setStats] = useState({
//     total_bookings: 0,
//     completed: 0,
//     available_today: 0,
//     already_booked: 0,
//     incorrect_booking_count: 0,
//     change_in_plan_count: 0,
//     other_count: 0,
//   });

//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage, setRecordsPerPage] = useState(10);

//   // Function to build filter parameters
//   const buildFilterParams = () => {
//     const params = {};

//     if (fromDate) params.from_date = fromDate;
//     if (toDate) params.to_date = toDate;
//     if (selectedCemetery.id !== "all") params.cemetery = selectedCemetery.id;

//     if (selectedCategory && selectedCategory !== "All Categories") {
//       const categoryId =
//         typeof selectedCategory === "object"
//           ? selectedCategory.id
//           : categoriesList.find((cat) => cat.type_name === selectedCategory)
//               ?.id || selectedCategory;
//       params.category = categoryId;
//     }

//     if (selectedStatus !== "All Status") params.status = selectedStatus;

//     return params;
//   };

//   // Function to fetch data with filters
//   const fetchData = async (filters = {}) => {
//     setIsLoading(true);
//     try {
//       const [bookingResponse, cemeteryResponse, categoriesResponse] =
//         await Promise.all([
//           getBookingList(filters),
//           getLCemetryLsit(),
//           getCremationTypeData(),
//         ]);

//       // Extract cemetery data safely
//       const cemeteries =
//         cemeteryResponse?.data?.pothole_types ||
//         cemeteryResponse?.data?.cemetery_list ||
//         [];

//       // Filter only cemetery with ID 27
//       const filteredCemeteries = cemeteries.filter(
//         (c) => Number(c.id || c.cemetery_id) == 27
//       );

//       setCemetryList(filteredCemeteries);

//       // Extract categories from getCremationTypeData() response
//       const categoriesData = categoriesResponse?.data?.data || [];
//       const categoryOptions = [
//         { id: "all", type_name: "All Categories" },
//         ...categoriesData.map((cat) => ({
//           id: cat.id,
//           type_name: cat.type_name,
//         })),
//       ];
//       setCategoriesList(categoryOptions);

//       const data = bookingResponse?.data || bookingResponse || {};
//       const bookingData =
//         data.booking_all_list || data.data?.booking_all_list || [];

//       setBookingList(bookingData);

//       setStats({
//         total_bookings: data.total_bookings || 0,
//         completed: data.completed || 0,
//         available_today: data.available_today || 0,
//         already_booked: data.already_booked || 0,
//         incorrect_booking_count: data.incorrect_booking_count || 0,
//         change_in_plan_count: data.change_in_plan_count || 0,
//         other_count: data.other_count || 0,
//       });
//     } catch (error) {
//       console.error("Error fetching bookings:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Initial data fetch
//   useEffect(() => {
//     fetchData();
//   }, []);

//   // Apply filters function
//   const applyFilters = () => {
//     const filters = buildFilterParams();
//     setCurrentPage(1);
//     fetchData(filters);
//   };

//   // Reset filters function
//   const resetFilters = () => {
//     setFromDate("");
//     setToDate("");
//     setSelectedCemetery({
//       id: "all",
//       name: "All Cemeteries",
//     });
//     setSelectedCategory("All Categories");
//     setSelectedStatus("All Status");
//     setCurrentPage(1);
//     fetchData();
//   };

//   // Card filter handler
//   const handleCardFilter = (filterType) => {
//     console.log("Applying filter:", filterType);

//     // Reset all filters first
//     setFromDate("");
//     setToDate("");
//     setSelectedCemetery({
//       id: "all",
//       name: "All Cemeteries",
//     });
//     setSelectedCategory("All Categories");

//     let statusFilter = "All Status";
//     let dateFilterFrom = "";
//     let dateFilterTo = "";

//     switch (filterType) {
//       case "completed":
//         statusFilter = "Completed";
//         break;
//       case "incorrect_booking":
//         statusFilter = "Incorrect Booking";
//         break;
//       case "change_in_plan":
//         statusFilter = "Change in Plan";
//         break;
//       case "other":
//         statusFilter = "Other";
//         break;
//       case "available_today":
//         const today = new Date().toISOString().split("T")[0];
//         dateFilterFrom = today;
//         dateFilterTo = today;
//         statusFilter = "All Status";
//         break;
//       case "today_bookings":
//         const todayDate = new Date().toISOString().split("T")[0];
//         dateFilterFrom = todayDate;
//         dateFilterTo = todayDate;
//         statusFilter = "All Status";
//         break;
//       default:
//         statusFilter = "All Status";
//     }
 
//     setSelectedStatus(statusFilter);
//     setFromDate(dateFilterFrom);
//     setToDate(dateFilterTo);
//     setCurrentPage(1);
 
//     const filters = {};

//     if (dateFilterFrom) filters.from_date = dateFilterFrom;
//     if (dateFilterTo) filters.to_date = dateFilterTo;
//     if (statusFilter !== "All Status") filters.status = statusFilter;

//     console.log("Final filters:", filters);
//     fetchData(filters);
//   };
 
//   const indexOfLastRecord = currentPage * recordsPerPage;
//   const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//   const currentRecords = bookingList.slice(
//     indexOfFirstRecord,
//     indexOfLastRecord
//   );
//   const totalPages = Math.ceil(bookingList.length / recordsPerPage);

//   const handleNext = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
//   };

//   const handlePrev = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1);
//   };

//   const handleRecordsChange = (value) => {
//     setRecordsPerPage(Number(value));
//     setCurrentPage(1);
//   };
 
//   const handleDownloadExcel = () => {
//     if (bookingList.length === 0) {
//       alert("No bookings available to download!");
//       return;
//     }

//     const worksheetData = bookingList.map((b) => ({
//       "Booking ID": b.booking_id || "N/A",
//       "Cremation Person": b.cremation_person_name || "N/A",
//       "Booking Person": b.booking_person_name || "N/A",
//       "Crematorium Location": b.crematorium_location || "N/A",
//       Category: b.category || "N/A",
//       "Slot Number": b.slot_number || "N/A",
//       Booker: `${b.booking_user_first_name || "N/A"} ${
//         b.booking_user_last_name || "N/A"
//       }`,
//       "Booking Time": b.booking_time || "N/A",
//       "Booking Date": b.booking_date || "N/A",
//       "Release Person": `${b.releaser_first_name || "N/A"} ${
//         b.releaser_last_name || "N/A"
//       }`,
//       "Release Time": b.release_time || "N/A",
//       "Release Date": b.release_date || "N/A",
//       Status: b.status || "N/A",
//     }));

//     const ws = XLSX.utils.json_to_sheet(worksheetData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Bookings");

//     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     const data = new Blob([excelBuffer], { type: "application/octet-stream" });
//     saveAs(data, "Booking_Report.xlsx");
//   };
 
//   const cemeteryOptions = [
//     { id: "all", name: "All Cemeteries" },
//     ...cemetryList.map((c) => ({
//       id: c.id || c.cemetery_id || "N/A",
//       name: c.title || c.name || "N/A",
//     })),
//   ];

//   if (isLoading) {
//     return (
//       <div className="p-6 text-center text-gray-500">
//         <Loader size="w-8 h-8" color="border-t-blue-900" />
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto p-4 sm:p-6 min-h-screen space-y-6 bg-gray-50">
//       {/* Header */}
//       <div className="bg-white shadow rounded-md p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
//         <Heading
//           title="Recent Bookings"
//           description="View and manage all bookings"
//           icon={<FaCalendarAlt />}
//           bgColor="bg-green-100"
//           textColor="text-green-600"
//         />
//       </div>

//       {/* Filters */}
//       <div className="bg-white rounded-lg shadow p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//         <div className="flex flex-col">
//           <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
//             <FaCalendarDays className="text-blue-600 text-lg" /> From Date
//           </label>
//           <input
//             type="date"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//             className="outline-none w-full border rounded-md px-3 py-2 text-sm"
//           />
//         </div>

//         <div className="flex flex-col">
//           <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
//             <FaCalendarDays className="text-blue-600 text-lg" /> To Date
//           </label>
//           <input
//             type="date"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//             className="outline-none w-full border rounded-md px-3 py-2 text-sm"
//           />
//         </div>

//         {/* Cemeteries Dropdown */}
//         <div className="flex flex-col">
//           <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
//             <FaLocationDot className="text-green-600 text-lg" /> Select
//             Cremation Ground
//           </label>
//           <CemeteryDropdown
//             selected={selectedCemetery}
//             setSelected={setSelectedCemetery}
//             options={cemeteryOptions}
//           />
//         </div>

//         {/* Categories Dropdown */}
//         <div className="flex flex-col">
//           <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
//             <FaFilter className="text-purple-600 text-lg" /> Category
//           </label>
//           <CategoryDropdown
//             selected={selectedCategory}
//             setSelected={setSelectedCategory}
//             options={categoriesList}
//           />
//         </div>

//         <div className="flex flex-col">
//           <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
//             <FaCircleInfo className="text-orange-600 text-lg" /> Status
//           </label>
//           <Dropdown
//             selected={selectedStatus}
//             setSelected={setSelectedStatus}
//             options={statuses}
//           />
//         </div>

//         <div className="flex items-end justify-start sm:justify-end lg:col-span-5 gap-2">
//           <button
//             onClick={applyFilters}
//             className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 h-[38px]"
//           >
//             Apply Filters
//           </button>
//           <button
//             onClick={resetFilters}
//             className="w-full sm:w-auto px-4 py-2 bg-gray-500 text-white rounded-md text-sm hover:bg-gray-600 h-[38px]"
//           >
//             Reset
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards - Now Clickable */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//         <StatCard
//           title="Total Bookings"
//           value={stats.total_bookings || 0}
//           icon={<FiCalendar />}
//           color="text-blue-600"
//           backgroundColor="bg-blue-100"
//           onClick={() => resetFilters()}
//           clickable={true}
//         />
//         <StatCard
//           title="Completed"
//           value={stats.completed || 0}
//           icon={<FiCheckCircle />}
//           color="text-orange-600"
//           backgroundColor="bg-orange-100"
//           onClick={() => handleCardFilter("completed")}
//           clickable={true}
//         />
//         <StatCard
//           title="Incorrect Booking"
//           value={stats.incorrect_booking_count || 0}
//           icon={<FiAlertTriangle />}
//           color="text-red-600"
//           backgroundColor="bg-red-100"
//           onClick={() => handleCardFilter("incorrect_booking")}
//           clickable={true}
//         />
//         <StatCard
//           title="Change in Plan"
//           value={stats.change_in_plan_count || 0}
//           icon={<FiRefreshCw />}
//           color="text-yellow-600"
//           backgroundColor="bg-yellow-100"
//           onClick={() => handleCardFilter("change_in_plan")}
//           clickable={true}
//         />
//         <StatCard
//           title="Other"
//           value={stats.other_count || 0}
//           icon={<FiLayers />}
//           color="text-purple-600"
//           backgroundColor="bg-purple-100"
//           onClick={() => handleCardFilter("other")}
//           clickable={true}
//         />
//         <StatCard 
//           title="Available Today"
//           value={stats.available_today || 0}
//           icon={<FiClock />}
//           color="text-green-600"
//           backgroundColor="bg-green-100" 
//           clickable={true}
//         />
//         <StatCard
//           title="Booked Today"
//           value={stats.already_booked || 0}
//           icon={<FiXCircle />}
//           color="text-red-600"
//           backgroundColor="bg-red-100" 
//           clickable={true}
//         />
//       </div>

//       {/* Rest of your component remains the same */}
//       {/* Table Section */}
//       <div className="bg-white shadow-md border overflow-hidden rounded-lg">
//         <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-2 px-4 py-3 border-b">
//           <div className="flex gap-4">
//             <button
//               onClick={handleDownloadExcel}
//               className="bg-green-600 text-white px-4 py-2 rounded flex justify-center items-center gap-2 hover:bg-green-700 text-sm"
//             >
//               Export Excel
//               <MdOutlineFileDownload size={20} />
//             </button>
//             <RecordsPerPageDropdown
//               selected={recordsPerPage.toString()}
//               setSelected={handleRecordsChange}
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-600 min-w-[900px] border border-gray-300">
//             <thead className="bg-gray-100 text-gray-700 text-xs uppercase border-b border-gray-300">
//               <tr className="text-[13px] sm:text-[14px]">
//                 <th className="px-4 py-3 border border-gray-300">Booking ID</th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Cremation Person
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Booking Person
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Crematorium Location
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">Category</th>
//                 <th className="px-4 py-3 border border-gray-300">Slot</th>
//                 <th className="px-4 py-3 border border-gray-300">Booker</th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Booking Time & Date
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Release Person
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">
//                   Release Time & Date
//                 </th>
//                 <th className="px-4 py-3 border border-gray-300">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentRecords.length > 0 ? (
//                 currentRecords.map((items, idx) => (
//                   <tr
//                     key={idx}
//                     className="hover:bg-gray-50 border-t border-gray-300"
//                   >
//                     <td className="px-4 py-3 border border-gray-300 text-blue-600 font-medium">
//                       {items.booking_id || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.cremation_person_name || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.booking_person_name || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.crematorium_location || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.category || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.slot_number || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.booking_user_first_name || "N/A"}{" "}
//                       {items.booking_user_last_name || ""}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       <span className="font-semibold">Time: </span>
//                       {items.booking_time || "N/A"} <br />
//                       <span className="font-semibold">Date: </span>
//                       {items.booking_date || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       {items.releaser_first_name || "N/A"}{" "}
//                       {items.releaser_last_name || ""}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       <span className="font-semibold">Time: </span>
//                       {items.release_time || "N/A"} <br />
//                       <span className="font-semibold">Date: </span>
//                       {items.release_date || "N/A"}
//                     </td>
//                     <td className="px-4 py-3 border border-gray-300">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs ${
//                           items.status === "Completed"
//                             ? "bg-green-100 text-green-700"
//                             : items.status === "Pending"
//                             ? "bg-yellow-100 text-yellow-700"
//                             : "bg-red-100 text-red-700"
//                         }`}
//                       >
//                         {items.status || "N/A"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan="11"
//                     className="text-center py-6 text-gray-500 italic border border-gray-300"
//                   >
//                     No bookings available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         {bookingList.length > 0 && (
//           <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-t bg-gray-50 text-sm gap-3">
//             <span className="text-gray-600">
//               Page <b>{currentPage}</b> of <b>{totalPages}</b> | Showing{" "}
//               <b>{currentRecords.length}</b> of <b>{bookingList.length}</b>{" "}
//               records
//             </span>

//             <div className="flex gap-2">
//               <button
//                 disabled={currentPage === 1}
//                 onClick={handlePrev}
//                 className={`px-3 py-1 rounded-md border ${
//                   currentPage === 1
//                     ? "text-gray-400 border-gray-300 cursor-not-allowed"
//                     : "bg-blue-600 text-white hover:bg-blue-700"
//                 }`}
//               >
//                 Prev
//               </button>
//               <button
//                 disabled={currentPage === totalPages}
//                 onClick={handleNext}
//                 className={`px-3 py-1 rounded-md border ${
//                   currentPage === totalPages
//                     ? "text-gray-400 border-gray-300 cursor-not-allowed"
//                     : "bg-blue-600 text-white hover:bg-blue-700"
//                 }`}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }




import { useState, useEffect, Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import {
  FiChevronDown,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiLayers,
  FiRefreshCw,
  FiAlertTriangle,
} from "react-icons/fi";
import { MdOutlineFileDownload } from "react-icons/md";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  getBookingList,
  getCremationTypeData,
  getLCemetryLsit,
} from "../../utils/axios";
import {
  FaCalendarDays,
  FaCircleInfo,
  FaFilter,
  FaLocationDot,
} from "react-icons/fa6";
import Loader from "../../common/Loader";
import Heading from "../../components/Heading";
import { FaCalendarAlt } from "react-icons/fa";
import { StatCard } from "./CommonComponents";

const statuses = [
  "All Status",
  "Completed",
  "Pending",
  "Incorrect Booking",
  "Change in Plan",
  "Other",
];

// Dropdown Components
const Dropdown = ({ selected, setSelected, options }) => {
  return (
    <div className="relative">
      <Listbox value={selected} onChange={setSelected}>
        <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
          <span className="block truncate">{selected}</span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">
            <FiChevronDown className="h-4 w-4 text-gray-400" />
          </span>
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((option, index) => (
              <Listbox.Option
                key={index}
                className={({ active }) =>
                  `relative cursor-default select-none py-2 pl-10 pr-4 ${
                    active ? "bg-blue-100 text-blue-900" : "text-gray-900"
                  }`
                }
                value={option}
              >
                {({ selected }) => (
                  <>
                    <span
                      className={`block truncate ${
                        selected ? "font-medium" : "font-normal"
                      }`}
                    >
                      {option}
                    </span>
                    {selected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                        <FiCheckCircle className="h-4 w-4" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </Listbox>
    </div>
  );
};

const CemeteryDropdown = ({ selected, setSelected, options }) => {
  return (
    <div className="relative">
      <Listbox value={selected} onChange={setSelected}>
        <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
          <span className="block truncate">{selected.name}</span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">
            <FiChevronDown className="h-4 w-4 text-gray-400" />
          </span>
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((option) => (
              <Listbox.Option
                key={option.id}
                className={({ active }) =>
                  `relative cursor-default select-none py-2 pl-10 pr-4 ${
                    active ? "bg-blue-100 text-blue-900" : "text-gray-900"
                  }`
                }
                value={option}
              >
                {({ selected: isSelected }) => (
                  <>
                    <span
                      className={`block truncate ${
                        isSelected ? "font-medium" : "font-normal"
                      }`}
                    >
                      {option.name}
                    </span>
                    {isSelected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                        <FiCheckCircle className="h-4 w-4" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </Listbox>
    </div>
  );
};

const CategoryDropdown = ({ selected, setSelected, options }) => {
  return (
    <div className="relative">
      <Listbox value={selected} onChange={setSelected}>
        <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500">
          <span className="block truncate">
            {typeof selected === "object" ? selected.type_name : selected}
          </span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">
            <FiChevronDown className="h-4 w-4 text-gray-400" />
          </span>
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((option) => (
              <Listbox.Option
                key={option.id}
                className={({ active }) =>
                  `relative cursor-default select-none py-2 pl-10 pr-4 ${
                    active ? "bg-blue-100 text-blue-900" : "text-gray-900"
                  }`
                }
                value={option}
              >
                {({ selected: isSelected }) => (
                  <>
                    <span
                      className={`block truncate ${
                        isSelected ? "font-medium" : "font-normal"
                      }`}
                    >
                      {option.type_name}
                    </span>
                    {isSelected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                        <FiCheckCircle className="h-4 w-4" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </Listbox>
    </div>
  );
};

const RecordsPerPageDropdown = ({ selected, setSelected }) => {
  const options = ["10", "25", "50", "100"];

  return (
    <div className="relative">
      <Listbox value={selected} onChange={setSelected}>
        <Listbox.Button className="relative w-full border rounded-md px-3 py-2 text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white">
          <span className="block truncate">{selected} per page</span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">
            <FiChevronDown className="h-4 w-4 text-gray-400" />
          </span>
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute z-10 w-full py-1 mt-1 overflow-auto text-sm bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((option) => (
              <Listbox.Option
                key={option}
                className={({ active }) =>
                  `relative cursor-default select-none py-2 pl-10 pr-4 ${
                    active ? "bg-blue-100 text-blue-900" : "text-gray-900"
                  }`
                }
                value={option}
              >
                {({ selected: isSelected }) => (
                  <>
                    <span
                      className={`block truncate ${
                        isSelected ? "font-medium" : "font-normal"
                      }`}
                    >
                      {option} per page
                    </span>
                    {isSelected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                        <FiCheckCircle className="h-4 w-4" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </Listbox>
    </div>
  );
};

export default function BookingDashboard() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState(statuses[0]);
  const [selectedCemetery, setSelectedCemetery] = useState({
    id: "all",
    name: "All Cemeteries",
  });
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [bookingList, setBookingList] = useState([]);
  const [cemetryList, setCemetryList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({
    total_bookings: 0,
    completed: 0,
    available_today: 0,
    already_booked: 0,
    incorrect_booking_count: 0,
    change_in_plan_count: 0,
    other_count: 0,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  // Function to build filter parameters
  const buildFilterParams = () => {
    const params = {};

    if (fromDate) params.from_date = fromDate;
    if (toDate) params.to_date = toDate;
    if (selectedCemetery.id !== "all") params.cemetery = selectedCemetery.id;

    if (selectedCategory && selectedCategory !== "All Categories") {
      const categoryId =
        typeof selectedCategory === "object"
          ? selectedCategory.id
          : categoriesList.find((cat) => cat.type_name === selectedCategory)
              ?.id || selectedCategory;
      params.category = categoryId;
    }

    if (selectedStatus !== "All Status") params.status = selectedStatus;

    return params;
  };

  // Function to fetch data with filters
  const fetchData = async (filters = {}) => {
    setIsLoading(true);
    try {
      const [bookingResponse, cemeteryResponse, categoriesResponse] =
        await Promise.all([
          getBookingList(filters),
          getLCemetryLsit(),
          getCremationTypeData(),
        ]);

      // Extract cemetery data safely
      const cemeteries =
        cemeteryResponse?.data?.pothole_types ||
        cemeteryResponse?.data?.cemetery_list ||
        [];

      // Filter only cemetery with ID 27
      const filteredCemeteries = cemeteries.filter(
        (c) => Number(c.id || c.cemetery_id) == 27
      );

      setCemetryList(filteredCemeteries);

      // Extract categories from getCremationTypeData() response
      const categoriesData = categoriesResponse?.data?.data || [];
      const categoryOptions = [
        { id: "all", type_name: "All Categories" },
        ...categoriesData.map((cat) => ({
          id: cat.id,
          type_name: cat.type_name,
        })),
      ];
      setCategoriesList(categoryOptions);

      const data = bookingResponse?.data || bookingResponse || {};
      const bookingData =
        data.booking_all_list || data.data?.booking_all_list || [];

      setBookingList(bookingData);

      setStats({
        total_bookings: data.total_bookings || 0,
        completed: data.completed || 0,
        available_today: data.available_today || 0,
        already_booked: data.already_booked || 0,
        incorrect_booking_count: data.incorrect_booking_count || 0,
        change_in_plan_count: data.change_in_plan_count || 0,
        other_count: data.other_count || 0,
      });
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, []);

  // Apply filters function
  const applyFilters = () => {
    const filters = buildFilterParams();
    setCurrentPage(1);
    fetchData(filters);
  };

  // Reset filters function
  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setSelectedCemetery({
      id: "all",
      name: "All Cemeteries",
    });
    setSelectedCategory("All Categories");
    setSelectedStatus("All Status");
    setCurrentPage(1);
    fetchData();
  };

  // Card filter handler - FIXED: Preserve date filters
  const handleCardFilter = (filterType) => {
    console.log("Applying filter:", filterType);

    let statusFilter = "All Status";

    switch (filterType) {
      case "completed":
        statusFilter = "Completed";
        break;
      case "incorrect_booking":
        statusFilter = "Incorrect Booking";
        break;
      case "change_in_plan":
        statusFilter = "Change in Plan";
        break;
      case "other":
        statusFilter = "Other";
        break;
      case "available_today":
        // For available today, set today's date but preserve other filters
        const today = new Date().toISOString().split("T")[0];
        setFromDate(today);
        setToDate(today);
        statusFilter = "All Status";
        break;
      case "today_bookings":
        // For today bookings, set today's date but preserve other filters
        const todayDate = new Date().toISOString().split("T")[0];
        setFromDate(todayDate);
        setToDate(todayDate);
        statusFilter = "All Status";
        break;
      default:
        statusFilter = "All Status";
    }

    // Only update status, don't reset dates
    setSelectedStatus(statusFilter);
    setCurrentPage(1);

    // Build filters with current date values and new status
    const filters = {};

    // Use current fromDate and toDate values (they might have been updated above for today cases)
    if (fromDate) filters.from_date = fromDate;
    if (toDate) filters.to_date = toDate;
    
    // Preserve other filters
    if (selectedCemetery.id !== "all") filters.cemetery = selectedCemetery.id;
    
    if (selectedCategory && selectedCategory !== "All Categories") {
      const categoryId =
        typeof selectedCategory === "object"
          ? selectedCategory.id
          : categoriesList.find((cat) => cat.type_name === selectedCategory)
              ?.id || selectedCategory;
      params.category = categoryId;
    }

    if (statusFilter !== "All Status") filters.status = statusFilter;

    console.log("Final filters with preserved dates:", filters);
    fetchData(filters);
  };

  // Handle available today card click - FIXED: Preserve other filters
  const handleAvailableTodayClick = () => {
    const today = new Date().toISOString().split("T")[0];
    
    // Set today's date but preserve other filters
    setFromDate(today);
    setToDate(today);
    setSelectedStatus("All Status");
    setCurrentPage(1);

    const filters = {
      from_date: today,
      to_date: today,
    };

    // Preserve other filters
    if (selectedCemetery.id !== "all") filters.cemetery = selectedCemetery.id;
    
    if (selectedCategory && selectedCategory !== "All Categories") {
      const categoryId =
        typeof selectedCategory === "object"
          ? selectedCategory.id
          : categoriesList.find((cat) => cat.type_name === selectedCategory)
              ?.id || selectedCategory;
      params.category = categoryId;
    }

    console.log("Available today filters:", filters);
    fetchData(filters);
  };

  // Handle booked today card click - FIXED: Preserve other filters
  const handleBookedTodayClick = () => {
    const today = new Date().toISOString().split("T")[0];
    
    // Set today's date but preserve other filters
    setFromDate(today);
    setToDate(today);
    setSelectedStatus("All Status");
    setCurrentPage(1);

    const filters = {
      from_date: today,
      to_date: today,
    };

    // Preserve other filters
    if (selectedCemetery.id !== "all") filters.cemetery = selectedCemetery.id;
    
    if (selectedCategory && selectedCategory !== "All Categories") {
      const categoryId =
        typeof selectedCategory === "object"
          ? selectedCategory.id
          : categoriesList.find((cat) => cat.type_name === selectedCategory)
              ?.id || selectedCategory;
      params.category = categoryId;
    }

    console.log("Booked today filters:", filters);
    fetchData(filters);
  };

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = bookingList.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );
  const totalPages = Math.ceil(bookingList.length / recordsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleRecordsChange = (value) => {
    setRecordsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handleDownloadExcel = () => {
    if (bookingList.length === 0) {
      alert("No bookings available to download!");
      return;
    }

    const worksheetData = bookingList.map((b) => ({
      "Booking ID": b.booking_id || "N/A",
      "Cremation Person": b.cremation_person_name || "N/A",
      "Booking Person": b.booking_person_name || "N/A",
      "Crematorium Location": b.crematorium_location || "N/A",
      Category: b.category || "N/A",
      "Slot Number": b.slot_number || "N/A",
      Booker: `${b.booking_user_first_name || "N/A"} ${
        b.booking_user_last_name || "N/A"
      }`,
      "Booking Time": b.booking_time || "N/A",
      "Booking Date": b.booking_date || "N/A",
      "Release Person": `${b.releaser_first_name || "N/A"} ${
        b.releaser_last_name || "N/A"
      }`,
      "Release Time": b.release_time || "N/A",
      "Release Date": b.release_date || "N/A",
      Status: b.status || "N/A",
    }));

    const ws = XLSX.utils.json_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bookings");

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "Booking_Report.xlsx");
  };

  const cemeteryOptions = [
    { id: "all", name: "All Cemeteries" },
    ...cemetryList.map((c) => ({
      id: c.id || c.cemetery_id || "N/A",
      name: c.title || c.name || "N/A",
    })),
  ];

  if (isLoading) {
    return (
      <div className="p-6 text-center text-gray-500">
        <Loader size="w-8 h-8" color="border-t-blue-900" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 min-h-screen space-y-6 bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow rounded-md p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <Heading
          title="Recent Bookings"
          description="View and manage all bookings"
          icon={<FaCalendarAlt />}
          bgColor="bg-green-100"
          textColor="text-green-600"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="flex flex-col">
          <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
            <FaCalendarDays className="text-blue-600 text-lg" /> From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="outline-none w-full border rounded-md px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col">
          <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
            <FaCalendarDays className="text-blue-600 text-lg" /> To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="outline-none w-full border rounded-md px-3 py-2 text-sm"
          />
        </div>

        {/* Cemeteries Dropdown */}
        <div className="flex flex-col">
          <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
            <FaLocationDot className="text-green-600 text-lg" /> Select
            Cremation Ground
          </label>
          <CemeteryDropdown
            selected={selectedCemetery}
            setSelected={setSelectedCemetery}
            options={cemeteryOptions}
          />
        </div>

        {/* Categories Dropdown */}
        <div className="flex flex-col">
          <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
            <FaFilter className="text-purple-600 text-lg" /> Category
          </label>
          <CategoryDropdown
            selected={selectedCategory}
            setSelected={setSelectedCategory}
            options={categoriesList}
          />
        </div>

        <div className="flex flex-col">
          <label className="flex items-center gap-1 text-sm sm:text-md text-gray-700 font-medium mb-1">
            <FaCircleInfo className="text-orange-600 text-lg" /> Status
          </label>
          <Dropdown
            selected={selectedStatus}
            setSelected={setSelectedStatus}
            options={statuses}
          />
        </div>

        <div className="flex items-end justify-start sm:justify-end lg:col-span-5 gap-2">
          <button
            onClick={applyFilters}
            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 h-[38px]"
          >
            Apply Filters
          </button>
          <button
            onClick={resetFilters}
            className="w-full sm:w-auto px-4 py-2 bg-gray-500 text-white rounded-md text-sm hover:bg-gray-600 h-[38px]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Stats Cards - Now Clickable with preserved date filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Bookings"
          value={stats.total_bookings || 0}
          icon={<FiCalendar />}
          color="text-blue-600"
          backgroundColor="bg-blue-100"
          onClick={() => resetFilters()}
          clickable={true}
        />
        <StatCard
          title="Completed"
          value={stats.completed || 0}
          icon={<FiCheckCircle />}
          color="text-orange-600"
          backgroundColor="bg-orange-100"
          onClick={() => handleCardFilter("completed")}
          clickable={true}
        />
        <StatCard
          title="Incorrect Booking"
          value={stats.incorrect_booking_count || 0}
          icon={<FiAlertTriangle />}
          color="text-red-600"
          backgroundColor="bg-red-100"
          onClick={() => handleCardFilter("incorrect_booking")}
          clickable={true}
        />
        <StatCard
          title="Change in Plan"
          value={stats.change_in_plan_count || 0}
          icon={<FiRefreshCw />}
          color="text-yellow-600"
          backgroundColor="bg-yellow-100"
          onClick={() => handleCardFilter("change_in_plan")}
          clickable={true}
        />
        <StatCard
          title="Other"
          value={stats.other_count || 0}
          icon={<FiLayers />}
          color="text-purple-600"
          backgroundColor="bg-purple-100"
          onClick={() => handleCardFilter("other")}
          clickable={true}
        />
        <StatCard 
          title="Available Today"
          value={stats.available_today || 0}
          icon={<FiClock />}
          color="text-green-600"
          backgroundColor="bg-green-100" 
          onClick={handleAvailableTodayClick}
          clickable={true}
        />
        <StatCard
          title="Booked Today"
          value={stats.already_booked || 0}
          icon={<FiXCircle />}
          color="text-red-600"
          backgroundColor="bg-red-100" 
          onClick={handleBookedTodayClick}
          clickable={true}
        />
      </div>

      {/* Table Section */}
      <div className="bg-white shadow-md border overflow-hidden rounded-lg">
        <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-2 px-4 py-3 border-b">
          <div className="flex gap-4">
            <button
              onClick={handleDownloadExcel}
              className="bg-green-600 text-white px-4 py-2 rounded flex justify-center items-center gap-2 hover:bg-green-700 text-sm"
            >
              Export Excel
              <MdOutlineFileDownload size={20} />
            </button>
            <RecordsPerPageDropdown
              selected={recordsPerPage.toString()}
              setSelected={handleRecordsChange}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600 min-w-[900px] border border-gray-300">
            <thead className="bg-gray-100 text-gray-700 text-xs uppercase border-b border-gray-300">
              <tr className="text-[13px] sm:text-[14px]">
                <th className="px-4 py-3 border border-gray-300">Booking ID</th>
                <th className="px-4 py-3 border border-gray-300">
                  Cremation Person
                </th>
                <th className="px-4 py-3 border border-gray-300">
                  Booking Person
                </th>
                <th className="px-4 py-3 border border-gray-300">
                  Crematorium Location
                </th>
                <th className="px-4 py-3 border border-gray-300">Category</th>
                <th className="px-4 py-3 border border-gray-300">Slot</th>
                <th className="px-4 py-3 border border-gray-300">Booker</th>
                <th className="px-4 py-3 border border-gray-300">
                  Booking Time & Date
                </th>
                <th className="px-4 py-3 border border-gray-300">
                  Release Person
                </th>
                <th className="px-4 py-3 border border-gray-300">
                  Release Time & Date
                </th>
                <th className="px-4 py-3 border border-gray-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.length > 0 ? (
                currentRecords.map((items, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-gray-50 border-t border-gray-300"
                  >
                    <td className="px-4 py-3 border border-gray-300 text-blue-600 font-medium">
                      {items.booking_id || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.cremation_person_name || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.booking_person_name || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.crematorium_location || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.category || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.slot_number || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.booking_user_first_name || "N/A"}{" "}
                      {items.booking_user_last_name || ""}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      <span className="font-semibold">Time: </span>
                      {items.booking_time || "N/A"} <br />
                      <span className="font-semibold">Date: </span>
                      {items.booking_date || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      {items.releaser_first_name || "N/A"}{" "}
                      {items.releaser_last_name || ""}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      <span className="font-semibold">Time: </span>
                      {items.release_time || "N/A"} <br />
                      <span className="font-semibold">Date: </span>
                      {items.release_date || "N/A"}
                    </td>
                    <td className="px-4 py-3 border border-gray-300">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          items.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : items.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {items.status || "N/A"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="11"
                    className="text-center py-6 text-gray-500 italic border border-gray-300"
                  >
                    No bookings available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {bookingList.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-t bg-gray-50 text-sm gap-3">
            <span className="text-gray-600">
              Page <b>{currentPage}</b> of <b>{totalPages}</b> | Showing{" "}
              <b>{currentRecords.length}</b> of <b>{bookingList.length}</b>{" "}
              records
            </span>

            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={handlePrev}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === 1
                    ? "text-gray-400 border-gray-300 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Prev
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={handleNext}
                className={`px-3 py-1 rounded-md border ${
                  currentPage === totalPages
                    ? "text-gray-400 border-gray-300 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}