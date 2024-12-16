/* eslint-disable react/prop-types */
import { FiSearch as SearchIcon } from "react-icons/fi";
import { IoFilterSharp as FilterIcon } from "react-icons/io5";
import { RxCross2 as DeleteIcon } from "react-icons/rx";

const SearchFieldWithFilter = ({
  searchValue,
  handleSearchChange,
  locations,
  removeLocation,
  setIsFilteredOpen,
  location,
  suggestion,
  handleInputChange,
  handleSuggestionClick,
}) => {
  return (
    <>
      <div className="border font-League_Spartan border-primary rounded-md overflow-hidden flex items-center px-2 py-1 gap-2">
        <div className="pointer-events-none">
          <SearchIcon className="w-5 h-5 text-[#B0B0B0]" />
        </div>

        <div className="flex-1 flex flex-row items-center overflow-auto gap-2">
          <div className=" overflow-auto scrollbar-hide">
            {locations.length > 0 && (
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {locations.map((location) => (
                    <div
                      key={location}
                      className="bg-primary text-backgroundColor px-2 py-1  rounded flex flex-row items-center gap-1"
                    >
                      <p className="text-sm whitespace-nowrap">{location}</p>
                      <button>
                        <DeleteIcon
                          onClick={() => removeLocation(location)}
                          className="w-4 h-4"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-16">
            <input
              type="search"
              id="default-search"
              className="w-full leading-none text-sm text-[#B0B0B0] border-none bg-secondary font-League_Spartan placeholder-[#B0B0B0] focus:outline-none"
              placeholder="Search"
              value={location}
              onChange={handleInputChange}
              autoComplete="off"
            />
          </div>
        </div>
        <div className="cursor-pointer" onClick={() => setIsFilteredOpen(true)}>
          <FilterIcon className="w-5 h-5 text-primary" />
        </div>
      </div>
    </>
  );
};

export default SearchFieldWithFilter;
