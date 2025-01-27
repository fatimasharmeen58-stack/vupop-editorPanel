/* eslint-disable react/prop-types */

import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import { IoIosArrowUp as ArrowUp } from "react-icons/io";
import { RxCross2 as DeleteIcon } from "react-icons/rx";
import CustomDateTimePicker from "./subComponents/CustomDateTimePicker";

const TimeRange = ({
  isOpen,
  toggleDropdown,
  state,
  removeTimeRange,
  updateDateRange,
  updateTimeRange,
}) => {
  return (
    <div className="relative inline-block text-left font-League_Spartanfont-bold min-h-full">
      <button
        onClick={toggleDropdown}
        className={`flex items-center w-full justify-between gap-2 px-4 py-2 rounded-md text-primary h-full  ${
          (state.date[0] !== "") & (state.date[1] !== "")
            ? "bg-primary text-backgroundColor"
            : "bg-backgroundColor text-primary hover:bg-secondary"
        }`}
      >
        {(state.date[0] !== "") & (state.date[1] !== "") ? (
          <>
            <span>
              <div className="flex flex-row items-center max-w-40 overflow-auto scrollbar-hide gap-1 h-full text-backgroundColor font-bold whitespace-nowrap">
                {`From ${state.date[0]} To ${state.date[1]}`}
              </div>
            </span>
            <div
              onClick={(e) => {
                e.stopPropagation();
                removeTimeRange();
              }}
              className="text-backgroundColor"
            >
              <DeleteIcon />
            </div>
          </>
        ) : (
          <>
            <span className="text-primary">TimeRange</span>
            {isOpen ? (
              <ArrowUp className="w-5 h-5" />
            ) : (
              <ArrowDown className="w-5 h-5" />
            )}
          </>
        )}
      </button>
      {isOpen && (
        <div
          style={{ boxShadow: "0px 4px 30px 0px rgba(0,0,0,0.32)" }}
          className="absolute mt-1 bg-secondary text-primary rounded z-50 w-96 border border-[rgba(255,255,255,0.20)] overflow-auto"
        >
          <CustomDateTimePicker
            state={state}
            updateDateRange={updateDateRange}
            updateTimeRange={updateTimeRange}
          />
        </div>
      )}
    </div>
  );
};

export default TimeRange;
