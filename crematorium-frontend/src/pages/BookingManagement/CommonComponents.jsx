import React, { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { FiChevronDown } from "react-icons/fi";

/* ✅ StatCard Component */
export function StatCard({
  title,
  value,
  icon,
  color,
  backgroundColor,
  onClick,
  clickable = false,
}) {
  return (
    <div
      className={`bg-white p-6 sm:p-8 rounded-lg border flex items-center justify-between gap-3  ${clickable ? 'cursor-pointer hover:shadow-md transition-shadow duration-200' : ''}`}
      onClick={clickable ? onClick : undefined}
    >
      <div>
        <div className={`font-semibold ${color} text-2xl sm:text-4xl`}>
          {value}
        </div>
        <div className="text-gray-500 text-sm sm:text-lg">{title}</div>
      </div>
      <div
        className={`p-2 ${backgroundColor} rounded-lg ${color} text-2xl sm:text-3xl`}
      >
        {icon}
      </div>
    </div>
  );
}

/* ✅ Generic Dropdown */
export function Dropdown({ selected, setSelected, options, small = false }) {
  return (
    <div className={small ? "w-20" : "w-full"}>
      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button className="w-full border rounded-md px-3 py-2 bg-white cursor-pointer flex items-center justify-between text-sm">
            <span className="truncate">{selected}</span>
            <FiChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto z-10">
              {options.map((option, idx) => (
                <Listbox.Option
                  key={idx}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer select-none px-4 py-2 text-sm ${
                      active ? "bg-blue-100 text-blue-600" : "text-gray-700"
                    }`
                  }
                >
                  {option}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}

export function CemeteryDropdown({
  selected,
  setSelected,
  options,
  small = false,
}) {
  // ✅ Filter options to only include item with id = 27
  const filteredOptions = options.filter((option) => option.id == 27);

  return (
    <div className={small ? "w-20" : "w-full"}>
      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button className="w-full border rounded-md px-3 py-2 bg-white cursor-pointer flex items-center justify-between text-sm">
            <span className="truncate">{selected?.name || "Select"}</span>
            <FiChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </Listbox.Button>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto z-10">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <Listbox.Option
                    key={option.id}
                    value={option}
                    className={({ active }) =>
                      `cursor-pointer select-none px-4 py-2 text-sm ${
                        active ? "bg-blue-100 text-blue-600" : "text-gray-700"
                      }`
                    }
                  >
                    {option.name}
                  </Listbox.Option>
                ))
              ) : (
                <div className="px-4 py-2 text-gray-500 text-sm">
                  No data found
                </div>
              )}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}

/* ✅ Category Dropdown */
export function CategoryDropdown({
  selected,
  setSelected,
  options,
  small = false,
}) {
  return (
    <div className={small ? "w-20" : "w-full"}>
      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button className="w-full border rounded-md px-3 py-2 bg-white cursor-pointer flex items-center justify-between text-sm">
            <span className="truncate">
              {typeof selected === "object" ? selected.type_name : selected}
            </span>
            <FiChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto z-10">
              {options.map((option, idx) => (
                <Listbox.Option
                  key={idx}
                  value={typeof option === "object" ? option : option.type_name}
                  className={({ active }) =>
                    `cursor-pointer select-none px-4 py-2 text-sm ${
                      active ? "bg-blue-100 text-blue-600" : "text-gray-700"
                    }`
                  }
                >
                  {typeof option === "object" ? option.type_name : option}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}

/* ✅ Records Per Page Dropdown */
export function RecordsPerPageDropdown({ selected, setSelected }) {
  const options = ["10", "20", "50"];

  return (
    <div className="w-20">
      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button className="w-full border rounded-md px-3 py-2 bg-white cursor-pointer flex items-center justify-between text-sm">
            <span>{selected}</span>
            <FiChevronDown className="w-4 h-4 text-gray-400" />
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute mt-1 w-full bg-white border rounded-lg shadow-lg max-h-60 overflow-auto z-10">
              {options.map((option, idx) => (
                <Listbox.Option
                  key={idx}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer select-none px-4 py-2 text-sm ${
                      active ? "bg-blue-100 text-blue-600" : "text-gray-700"
                    }`
                  }
                >
                  {option}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}
