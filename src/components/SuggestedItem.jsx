/* eslint-disable react/prop-types */
import { FiSearch as SearchIcon } from "react-icons/fi";

const SuggestedItem = ({ item, handleChange }) => {
  return (
    <div>
      <div
        onClick={() => handleChange(item)}
        className="flex items-center justify-between gap-3 w-full h-full font-League_Spartan text-[#B0B0B0] hover:bg-primary px-4 py-1 hover:text-backgroundColor hover:font-bold cursor-pointer"
      >
        <SearchIcon className="w-4 h-4" />
        <p className="flex-1 text-sm pt-1">{item.name}</p>
      </div>
    </div>
  );
};

export default SuggestedItem;
