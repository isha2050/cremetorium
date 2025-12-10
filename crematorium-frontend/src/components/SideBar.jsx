export default function Layout({
  children,
  isSidebarOpen,
  selectedArea,
  setSelectedArea,
  filteredFacilities,
  searchTerm,
  setSearchTerm,
  userRole,
  setSelectedFacility,
}) {
  console.log(filteredFacilities, "setSearchTerm");
  return (
    <div className="flex bg-gray-100">
      {userRole == 1 && (
        <div
          className={`fixed top-0 left-0 h-screen flex-col bg-[#3E4095] text-gray-200 transition-all duration-300 ease-in-out
            hidden md:flex
            w-0 ${isSidebarOpen ? "md:w-64" : "md:w-16"}
            md:mt-20 mt-24`}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <span
              className={`text-lg font-bold whitespace-nowrap overflow-hidden transition-all duration-300
                ${
                  isSidebarOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4"
                }`}
            >
              Select Crematorium
            </span>
          </div>

          {/* Cemetery Selection */}
          <div className="flex-1 px-2 space-y-4 overflow-y-auto">
            {/* Search Box */}
            <div className="sticky top-0 z-10"> 
              <input
                type="text"
                placeholder="Search Crematorium..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-600 rounded px-3 py-2 text-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Cemetery List */}
            <ul className="space-y-1">
              {/* {filteredFacilities && filteredFacilities.length > 0 ? (
                filteredFacilities.map((cemetery) => (
                  <li
                    key={cemetery.id}
                    onClick={() => {
                      setSelectedArea(cemetery);
                      setSelectedFacility(cemetery);
                    }}
                    className={`cursor-pointer px-3 py-2 rounded-md text-sm transition ${
                      selectedArea?.id === cemetery.id
                        ? "bg-blue-800 text-white"
                        : "hover:bg-gray-800 text-gray-200"
                    }`}
                  >
                    {cemetery.title || cemetery.name}
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-gray-400 text-sm">
                  No results found
                </li>
              )} */}

              {filteredFacilities && filteredFacilities.length > 0 ? (
                // REFACTORED: We filter the list to only include the item with ID "27"
                filteredFacilities
                  .filter((cemetery) => cemetery.id === "27")
                  .map((cemetery) => (
                    <li
                      key={cemetery.id}
                      onClick={() => {
                        setSelectedArea(cemetery);
                        setSelectedFacility(cemetery);
                      }}
                      className={`cursor-pointer px-3 py-2 rounded-md text-sm transition ${
                        selectedArea?.id === cemetery.id
                          ? "bg-blue-800 text-white"
                          : "hover:bg-gray-800 text-gray-200"
                      }`}
                    >
                      {cemetery.title || cemetery.name}
                    </li>
                  ))
              ) : (
                <li className="px-3 py-2 text-gray-400 text-sm">
                  No results found
                </li>
              )}
            </ul>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-700">
            <span
              className={`text-sm text-gray-400 transition-all duration-300 ${
                isSidebarOpen
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              }`}
            >
              © 2025
            </span>
          </div>
        </div>
      )}

      <main
        className={`flex-1 overflow-y-auto transition-all duration-300
          ml-0 ${
            userRole == 1 ? (isSidebarOpen ? "md:ml-64" : "md:ml-16") : ""
          }`}
      >
        {children}
      </main>
    </div>
  );
}
