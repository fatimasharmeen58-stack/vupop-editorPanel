/* eslint-disable react/prop-types */
import { useState } from "react";
import { LuHistory as HistoryIcon } from "react-icons/lu";
import { RxCross2 as DeleteIcon } from "react-icons/rx";

const HistoryItem = ({
  item,
  removeItem,
  handleChange,
  isSuggested = false,
}) => {
  const [hovered, setHovered] = useState(false);

  const handleDeleteItem = (e) => {
    e.stopPropagation();
    removeItem(item);
  };
  return (
    <>
      <div>
        <div
          onClick={() => handleChange(item)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="flex items-center justify-between gap-3 w-full h-full font-League_Spartan text-[#B0B0B0] hover:bg-primary px-4 py-1 hover:text-backgroundColor hover:font-bold cursor-pointer"
        >
          <HistoryIcon className="w-4 h-4" />
          <p className="flex-1 text-sm pt-1">{item}</p>
          {!isSuggested && (
            <button onClick={(e) => handleDeleteItem(e)}>
              <DeleteIcon
                className={`w-4 h-4 ${
                  hovered ? "text-backgroundColor" : "text-primary"
                }`}
              />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default HistoryItem;
