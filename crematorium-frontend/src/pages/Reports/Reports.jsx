import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaLeaf, FaBolt, FaFire, FaCalendarAlt } from "react-icons/fa";
import { GiGasStove } from "react-icons/gi";
import { SlBookOpen } from "react-icons/sl";
import Loader from "../../common/Loader";
import Heading from "../../components/Heading";
import { getReport } from "../../utils/axios";

const TableWithLegend = () => {
  const [crematoriums, setCrematoriums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [reportData, setReportData] = useState([]);

  const headers = [
    "E2",
    "E3",
    "E4",
    "E5",
    "G1",
    "G2",
    "G3",
    "G4",
    "G5",
    "S1W1",
    "S1W2",
    "S1W3",
    "S1W4",
    "S1W5",
    "S1W6",
    "S1W7",
    "S2W1",
    "S2W2",
    "S2W3",
    "S2W4",
    "S2W5",
    "S2W6",
    "S3W1",
    "S3W2",
    "S3W3",
    "S3W4",
    "S3W5",
    "S3W6",
  ];

  // ✅ Fetch API
  useEffect(() => {
    const fetchReport = async () => {
      try {
        const data = await getReport();
        setReportData(data);
        setCrematoriums(data.report_data || []); // <-- store crematoriums list
      } catch (error) {
        console.error("Error fetching report:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading) {
    return <Loader size="w-8 h-8" color="border-t-blue-900" />;
  }

  // ✅ Group report data by cemetery_id
  const groupedData = crematoriums.reduce((acc, item) => {
    const cemeteryId = item.cemetery_id || "Unknown";
    if (!acc[cemeteryId]) acc[cemeteryId] = [];
    acc[cemeteryId].push(item);
    return acc;
  }, {});

  // ✅ Get Circle Color
  const getCircleColor = (status) => {
    if (status === 0) return "bg-emerald-400 border-emerald-500 shadow-sm"; // available
    if (status === 1) return "bg-rose-400 border-rose-500 shadow-sm"; // booked
    return "bg-slate-200 border-slate-300"; // not available
  };

  // ✅ Status Text
  const getStatusText = (status) => {
    if (status === 0) return "Available";
    if (status === 1) return "Booked";
    return "Not Available";
  };

  return (
    <main className="p-4">
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-white shadow rounded-md p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <Heading
            title="Report"
            description="View and manage all reports"
            icon={<SlBookOpen />}
            bgColor="bg-rose-100"
            textColor="text-rose-600"
          />
        </div>

        {/* Date Pickers (Hidden) */}
        <div className="flex flex-wrap items-center gap-6 mb-8 p-4 bg-white rounded-md shadow-sm border border-slate-200 mt-4 hidden">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              From Date
            </label>
            <DatePicker
              selected={fromDate}
              onChange={(date) => setFromDate(date)}
              selectsStart
              startDate={fromDate}
              endDate={toDate}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select from date"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              To Date
            </label>
            <DatePicker
              selected={toDate}
              onChange={(date) => setToDate(date)}
              selectsEnd
              startDate={fromDate}
              endDate={toDate}
              minDate={fromDate}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select to date"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  APC Wood Total
                </p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {reportData.wood_count}
                </p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <FaFire className="text-red-500 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Electric Total
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">
                  {reportData.electric_count}
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <FaBolt className="text-yellow-500 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Gas Total</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {reportData.gas_count}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <GiGasStove className="text-green-500 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Available Slots
                </p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">
                  {reportData.available_slots_count}
                </p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <FaLeaf className="text-emerald-500 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Booked Slots
                </p>
                <p className="text-2xl font-bold text-rose-600 mt-1">
                  {reportData.booked_slots_count}
                </p>
              </div>
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-rose-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-md border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Total Locations
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-1">
                  {reportData.total_location}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-6 mb-8 p-4 bg-white rounded-md shadow-sm border border-slate-200 mt-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div>
              <span className="font-medium text-slate-800">Available</span>
              <p className="text-xs text-slate-500">Slot is free</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-rose-100 border border-rose-200">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
            </div>
            <div>
              <span className="font-medium text-slate-800">Booked</span>
              <p className="text-xs text-slate-500">Slot is occupied</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 hidden">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 border border-slate-200">
              <div className="w-3 h-3 rounded-full bg-slate-400"></div>
            </div>
            <div>
              <span className="font-medium text-slate-800">Not Available</span>
              <p className="text-xs text-slate-500">Slot not operational</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-md shadow-md border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-slate-700 text-sm uppercase sticky left-0 bg-blue-50 z-20 min-w-[300px]">
                    Crematoriums
                    <span className="text-xs text-slate-500 bg-blue-100 px-2 py-1 rounded ms-4">
                      {reportData.length} locations
                    </span>
                  </th>

                  {/* ✅ Dynamic Headers based on report_data names */}
                  {crematoriums.map((item, i) => (
                    <th
                      key={i}
                      className="px-3 py-4 text-center font-semibold text-slate-600 text-xs uppercase border-l whitespace-nowrap"
                    >
                      {item.name}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {Object.entries(groupedData).map(([cemeteryId, items], i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-4 py-3 sticky left-0 bg-white border-r w-72">
                      <div className="font-medium text-slate-800 text-sm">
                         {items[0]?.cemetery_name}
                      </div>

                      <div className="text-xs text-slate-500">
                        {items.length} slots
                      </div>
                    </td>

                    {/* ✅ Show each cremation slot status circle */}
                    {items.map((slot, colIdx) => (
                      <td
                        key={colIdx}
                        className="px-3 py-3 text-center border-l"
                      >
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${getCircleColor(
                            slot.is_booked
                          )}`}
                          title={getStatusText(slot.is_booked)}
                        >
                          {slot.is_booked === 0 && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                          {slot.is_booked === 1 && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t flex justify-between text-sm text-slate-600">
            <span>
              Total Crematoriums: {Object.keys(groupedData).length} | Total
              Slots: {crematoriums.length}
            </span>
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TableWithLegend;
