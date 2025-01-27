import { Calendar, DateObject } from "react-multi-date-picker";
import "/src/styles/CalendarStyles.css";
import { useState, useEffect } from "react";
import Clock from "./Clock";

const CustomDateTimePicker = ({ updateDateRange, updateTimeRange, state }) => {
  const [value, setValue] = useState([
    new DateObject().subtract(8, "days"),
    new DateObject().subtract(4, "days"),
  ]);

  const [time, setTime] = useState(["00:00", "00:00"]);

  const handleDateChange = () => {
    if (value[0] instanceof DateObject && value[1] instanceof DateObject) {
      const formattedDateRange = value.map((date) => date.format("YYYY-MM-DD"));
      updateDateRange(formattedDateRange);
    }
  };

  const handleTimeChange = () => {
    if (time[0] && time[1]) {
      updateTimeRange(time);
    }

    // console.log("Time Range: ", time);
  };

  return (
    <div className="flex flex-col items-center">
      <Calendar
        style={{
          backgroundColor: "#1B1B1C",
          color: "#fff",
          border: "none",
          boxShadow: "0px 0px 0px 0px rgba(0,0,0,0)",
          fontFamily: "League Spartan",
        }}
        showOtherDays
        maxDate={new Date()}
        // minDate={value[0]?.toDate()}
        range
        value={
          state.date[0] && state.date[1]
            ? state.date.map((date) => new DateObject(date))
            : value
        }
        onChange={(dates) => {
          const formattedDates = dates.map((date) => new DateObject(date));
          setValue(formattedDates); // Update component state
          if (formattedDates.length === 2) {
            const formattedDateRange = formattedDates.map((date) =>
              date.format("YYYY-MM-DD")
            );
            // updateDateRange(formattedDateRange); // Update parent state
          }
        }}
        rangeHover
        format="DD/MM/YYYY"
        highlightToday={false}
        className="custom-calendar"
      />

      <div className="my-5 flex flex-row gap-2 mx-10">
        <div className="relative border w-24 font-League_Spartan border-[#8B8B8B] rounded-sm">
          <input
            type="text"
            id="from_date"
            className="block px-2 pb-1 pt-2.5 text-center w-full text-xs text-primary bg-transparent rounded-lg border-1 border-primary appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            value={value[0]?.format("DD/MM/YYYY")}
            readOnly
            autoFocus
          />
          <label
            htmlFor="from_date"
            className="absolute text-sm text-[#fff] bg-secondary duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#fff] peer-focus:bg-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-read-only:bg-secondary peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4  start-2"
          >
            From
          </label>
        </div>

        <div className="relative border w-24 font-League_Spartan border-[#8B8B8B] rounded-sm">
          <input
            type="text"
            id="from_date"
            className="block px-2 pb-1 pt-2.5 text-center w-full text-xs text-primary bg-transparent rounded-lg border-1 border-primary appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            value={value[1]?.format("DD/MM/YYYY")}
            readOnly
            autoFocus
          />
          <label
            htmlFor="from_date"
            className="absolute text-sm text-[#fff] bg-secondary duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#fff] peer-focus:bg-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-read-only:bg-secondary peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4  start-2"
          >
            To
          </label>
        </div>

        <button
          onClick={handleDateChange}
          className="text-sm bg-primary text-secondary whitespace-nowrap p-2 rounded-sm font-semibold"
        >
          Set Date
        </button>
      </div>

      <div className="mt-5 mb-4 flex flex-col items-center">
        <p className="text-lg tracking-wider">Time</p>
        <div className="mt-3 flex flex-row gap-2 items-center">
          <div className="relative border w-24 font-League_Spartan border-[#8B8B8B] rounded-sm">
            <input
              type="time"
              id="from_time"
              className="block px-2 pb-1 pt-2.5 text-center w-full text-xs text-primary bg-transparent rounded-lg border-1 border-primary appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
              value={time[0]}
              onChange={(e) => {
                setTime([e.target.value, time[1]]);
              }}
              autoFocus
            />
            <label
              htmlFor="from_time"
              className="absolute text-sm text-[#fff] bg-secondary duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#fff] peer-focus:bg-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-valid:bg-secondary peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4  start-2"
            >
              From
            </label>
          </div>

          <div className="relative border w-24 font-League_Spartan border-[#8B8B8B] rounded-sm">
            <input
              type="time"
              id="from_time"
              className="block px-2 pb-1 pt-2.5 text-center w-full text-xs text-primary bg-transparent rounded-lg border-1 border-primary appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
              value={time[1]}
              onChange={(e) => {
                setTime([time[0], e.target.value]);
              }}
              autoFocus
            />
            <label
              htmlFor="from_time"
              className="absolute text-sm text-[#fff] bg-secondary duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#fff] peer-focus:bg-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-valid:bg-secondary peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4  start-2"
            >
              To
            </label>
          </div>
          <button
            onClick={handleTimeChange}
            className="text-sm bg-primary text-secondary whitespace-nowrap p-2 rounded-sm font-semibold"
          >
            Set Time
          </button>
        </div>
        {/* 
        <div className="mt-5">
          <Clock />
        </div> */}
      </div>
    </div>
  );
};

export default CustomDateTimePicker;
