/* eslint-disable react/prop-types */
import { Slider } from "@mui/material";
import { useState } from "react";
import { IoCloseSharp as DeleteIcon } from "react-icons/io5";
import { MdOutlineKeyboardArrowDown as ArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp as ArrowUp } from "react-icons/md";

const ApplyFilter = ({
  setIsFilteredOpen,
  locationRange,
  setLocationRange,
}) => {
  const [range, setRange] = useState(locationRange);
  const updateLocationRange = () => {
    setLocationRange(range);
    setIsFilteredOpen(false);
  };

  return (
    <div className="h-96 flex flex-col py-4 justify-between">
      <div className="flex flex-row items-center justify-between px-4">
        <p className="text-lg tracking-widest">Filters</p>
        <button
          className="text-backgroundColor bg-primary rounded-sm"
          onClick={() => setIsFilteredOpen(false)}
        >
          <DeleteIcon className="w-7 h-7" style={{ fontWeight: "bolder" }} />
        </button>
      </div>

      <div className="px-4 font-League_Spartan space-y-8">
        <p className="text-base text-white">Set Proximity Range</p>
        <div className="flex flex-row items-center gap-4">
          <div className="flex-1 flex flex-col">
            <Slider
              aria-label="Default"
              valueLabelDisplay="auto"
              valueLabelFormat={(value) => `${value} km`}
              value={range}
              onChange={(event, newValue) => setRange(newValue)}
              min={0}
              max={10}
              step={1}
              sx={{
                color: "#FFF528",
                height: 5,
                "& .MuiSlider-track": {
                  border: "none",
                },
                "& .MuiSlider-thumb": {
                  height: 18,
                  width: 18,
                  backgroundColor: "#fff",
                  dropShadow: "0px 2px 4px 0px rgba(0,0,0,0.10)",
                  "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
                    boxShadow: "inherit",
                  },
                  "&::before": {
                    display: "none",
                  },
                },
                "& .MuiSlider-valueLabel": {
                  lineHeight: 1.2,
                  fontSize: 12,
                  fontWeight: "bold",
                  background: "unset",
                  padding: "5px 6px",
                  backgroundColor: "#FFF528",
                  color: "#000",
                },
              }}
            />

            <div className="flex flex-row  justify-between">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                <div
                  key={value}
                  className="flex flex-col items-center text-gray-400"
                >
                  <div
                    style={{ width: "1px" }}
                    className="h-1 bg-gray-400"
                  ></div>
                  {value % 2 === 0 && (
                    <div style={{ fontSize: "12px" }}>{value}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-row px-2 justify-center gap-1 items-center bg-[#2C2C2C] rounded-sm">
            <div className="text-xs w-8 py-1 text-center text-white">
              {range} km
            </div>
            <div className="flex flex-col items-center justify-center rounded-sm">
              <ArrowUp
                className="w-4 text-primary cursor-pointer hover:bg-secondary"
                onClick={() =>
                  setRange((prev) => (prev < 10 ? prev + 1 : prev))
                }
              />
              <ArrowDown
                className="w-4 -mt-1 text-primary cursor-pointer hover:bg-secondary"
                onClick={() => setRange((prev) => (prev > 0 ? prev - 1 : prev))}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="px-4">
        <button
          onClick={updateLocationRange}
          className="bg-primary text-backgroundColor w-full rounded-sm p-1 font-bold text-lg"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default ApplyFilter;
