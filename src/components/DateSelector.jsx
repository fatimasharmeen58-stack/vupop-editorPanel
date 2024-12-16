import React, { useRef, useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import DatePicker from "tailwind-datepicker-react";

const options = {
  title: "Select Date",
  autoHide: true,
  todayBtn: true,
  clearBtn: true,
  clearBtnText: "Clear",
  maxDate: new Date(),
  theme: {
    background: "dark:bg-secondary",
    todayBtn: "dark:bg-primary dark:text-[#000]",
    clearBtn: "dark:bg-transparent",
    icons:
      "dark:bg-transparent dark:hover:bg-transparent dark:active:border-none",
    text: "",
    disabledText: "dark:text-gray-500",
    input:
      " dark:bg-transparent dark:border-none text-xs dark:text-primary cursor-pointer disabled",
    inputIcon: "dark:text-primary",
    selected: "dark:bg-primary dark:text-[#000]",
  },
  icons: {
    // () => ReactElement | JSX.Element
    prev: () => <span>{"<"}</span>,
    next: () => <span>{">"}</span>,
  },
  datepickerClassNames: "mt-20 pt-0 border-2 rounded-md dark:border-primary",
  language: "en",
  weekDays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  inputNameProp: "date",
  inputIdProp: "date",
  inputPlaceholderProp: "Select Date",
  inputDateFormatProp: {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  },
};

const DateSelector = ({ setDate }) => {
  const [show, setShow] = useState(false);
  const handleChange = (selectedDate) => {
    setDate(selectedDate);
  };
  const handleClose = (state) => {
    setShow(state);
  };
  return (
    <div>
      <DatePicker
        options={options}
        onChange={handleChange}
        show={show}
        setShow={handleClose}
      />
    </div>
  );
};

export default DateSelector;
