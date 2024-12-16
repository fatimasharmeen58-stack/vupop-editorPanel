/* eslint-disable react/prop-types */
import { FiSearch as SearchIcon } from "react-icons/fi";

const SearchFieldWithIcon = ({ searchValue, handleSearchChange, hashtags }) => {
  return (
    <>
      <div className="border font-League_Spartan border-primary rounded-md overflow-hidden flex items-center px-2 py-1 gap-2">
        <div className="pointer-events-none">
          <SearchIcon className="w-5 h-5 text-[#B0B0B0]" />
        </div>

        <div className="flex-1 flex flex-row items-center overflow-auto gap-2">
          <div className="flex-1 min-w-16">
            <input
              type="search"
              id="default-search"
              className="w-full leading-none text-sm text-[#B0B0B0] border-none bg-secondary font-League_Spartan placeholder-[#B0B0B0] focus:outline-none"
              placeholder="Search"
              autoComplete="off"
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchFieldWithIcon;
