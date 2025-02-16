import { useState } from "react";

const SearchField = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    onSearch(value);
  };

  return (
    <>
      <div className="relative flex items-center border border-primary rounded-md bg-secondary h-10">
        <div className="flex items-center px-3">
          <svg
            className="w-5 h-5 text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <input
          type="search"
          id="default-search"
          className="w-full px-2 py-2 text-sm text-white bg-secondary font-League_Spartan placeholder-white focus:outline-none rounded-r-md"
          placeholder="Search for..."
          value={inputValue}
          onChange={handleChange}
          required
        />
      </div>
    </>
  );
};

export default SearchField;
