import { useState } from "react";
import { IoIosArrowDown as ArrowDown } from "react-icons/io";

const SortField = ({ setSortField }) => {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState("Sort");

  const toggle = () => setOpen(!open);
  // console.log(open);
  const chooseDuration = (sortBy) => {
    setSort(sortBy);
    
  };

  return (
    <div className="relative w-[14rem] font-League_Spartan">
      <button
        onClick={toggle}
        className="w-full flex flex-row items-center justify-between gap-2 bg-secondary px-4 py-2 rounded-md text-white"
      >
        <span>{sort}</span>
        <ArrowDown className="w-5 h-5" />
      </button>
      {open && (
        <div className="mt-1 bg-[#333333] rounded text-white">
            <li
            className="cursor-pointer select-none p-2 hover:bg-[#222]"
            onClick={() => chooseDuration("date")}
          >
            Date
          </li>
          <li
            className="cursor-pointer select-none p-2 hover:bg-[#222]"
            onClick={() => chooseDuration("endTime")}
          >
            End Date
          </li>
        </div>

      )}
    </div>
  );
};

export default SortField;