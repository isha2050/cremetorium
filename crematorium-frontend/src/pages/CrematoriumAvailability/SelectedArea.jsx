import React, { Fragment, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { FiChevronDown } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";

const SelectedArea = ({
  selectedFacility,
  setSelectedFacility,
  cemetryList,
  searchTerm,
  setSearchTerm,
  filteredFacilities,
  storedCemeteryId,
  filteredCemeteries,
  setSelectedArea,
  setSelectedCemeteryId,
}) => {
  return (
    <section className="w-full lg:pl-6">
      <h6 className="font-medium flex mb-2 gap-1">
        <FaLocationDot className="text-blue-600 text-xl" />
        {storedCemeteryId ? "Selecte Crematorium" : "Select Crematorium"}
      </h6>

      {storedCemeteryId && filteredCemeteries.length === 1 ? ( 
        <div className="border bg-white py-3 pl-4 pr-10 text-left shadow-sm">
          {filteredCemeteries[0].name}
        </div>
      ) : ( 
        <Listbox
          value={selectedFacility}
          onChange={(facility) => {
            setSelectedFacility(facility);
            setSelectedCemeteryId(facility.id);
            setSelectedArea(facility);
          }}
        >
          {/* <div className="relative">
            <Listbox.Button className="relative w-full cursor-pointer border bg-white py-3 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3E4095] sm:text-sm">
              <span className="block truncate">
                {selectedFacility ? selectedFacility.name : "Select Crematorium"}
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
                <div className="px-3 py-2">
                  <input
                    type="text"
                    placeholder="Search Crematorium..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E4095]"
                  />
                </div>

                {filteredFacilities.map((facility) => (
                  <Listbox.Option
                    key={facility.id}
                    value={facility}
                    className={({ active }) =>
                      `cursor-pointer select-none py-2 pl-4 pr-10 ${
                        active ? "bg-[#3E4095] text-white" : "text-gray-900"
                      }`
                    }
                  >
                    {
                      facility.id == "27" && (facility.name)
                    }
                  </Listbox.Option>
                ))}

                {filteredFacilities.length === 0 && (
                  <div className="px-4 py-2 text-gray-500 text-sm">
                    No results found
                  </div>
                )}
              </Listbox.Options>
            </Transition>
          </div> */}

          <div className="relative">
            <Listbox.Button className="relative w-full cursor-pointer border bg-white py-3 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3E4095] sm:text-sm">
              <span className="block truncate">
                {selectedFacility ? selectedFacility.name : "Select Crematorium"}
              </span>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              </span>
            </Listbox.Button>
            <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
              <Listbox.Options className="absolute mt-1 max-h-64 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-10">
                <div className="px-3 py-2">
                  <input
                    type="text"
                    placeholder="Search Crematorium..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E4095]"
                  />
                </div>
                {/* REFACTORED: Filtering is applied before mapping to only render one option */}
                {filteredFacilities
                  .filter(facility => facility.id === "27")
                  .map((facility) => (
                    <Listbox.Option key={facility.id} value={facility} className={({ active }) => `cursor-pointer select-none py-2 pl-4 pr-10 ${ active ? "bg-[#3E4095] text-white" : "text-gray-900" }`}>
                      <span className="block truncate">{facility.name}</span>
                    </Listbox.Option>
                  ))}
                {filteredFacilities.length === 0 && (
                  <div className="px-4 py-2 text-gray-500 text-sm">
                    No results found
                  </div>
                )}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      )}

      {storedCemeteryId && (
        <div className="flex gap-6 items-center mt-2">
          <div className="flex items-center gap-2">
            <div className="bg-greenGradient h-4 w-4 rounded"></div>
            <span className="text-sm text-gray-700">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-redGradient h-4 w-4 rounded"></div>
            <span className="text-sm text-gray-700">Booked</span>
          </div>
          {/* <div className="flex items-center gap-2">
            <div className="bg-[#3e3f957c] h-4 w-4 rounded"></div>
            <span className="text-sm text-gray-700">Slot Locked</span>
          </div> */}
        </div>
      )}
    </section>
  );
};

export default SelectedArea;
