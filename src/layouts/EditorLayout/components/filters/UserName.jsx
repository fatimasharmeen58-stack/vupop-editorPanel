/* eslint-disable react/prop-types */

import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import { IoIosArrowUp as ArrowUp } from "react-icons/io";
import { RxCross2 as DeleteIcon } from "react-icons/rx";
import { useEffect, useState } from "react";
import SearchFieldWithIcon from "./subComponents/SearchFieldWithIcon";
import HistoryItem from "./subComponents/HistoryItem";
import SuggestedItem from "./subComponents/SuggestedItem";
import { userNamesSuggestions } from "../../../../utils/DummyData/userNames";

const UserName = ({
  isOpen,
  toggleDropdown,
  state,
  handleUserName,
  searchValue,
  setSearchValue,
  removeUserName,
  metadata,
}) => {
  const [userNameItems, setUserNameItems] = useState(metadata);
  const [suggestions, setSuggestions] = useState(metadata);

  useEffect(() => {
    localStorage.setItem(
      "editorUserNameHistory",
      metadata ? JSON.stringify(metadata) : []
    );
  }, [metadata]);

  useEffect(() => {
    const storedUserNames = JSON.parse(
      localStorage.getItem("editorUserNameHistory") || "[]"
    );
    setUserNameItems(storedUserNames);
  }, [metadata]);

  const getSuggestions = (value) => {
    const inputValue = value.trim().toLowerCase();
    const inputLength = inputValue.length;

    let suggestedValues =
      inputLength === 0
        ? []
        : metadata?.filter(
            (item) => item.toLowerCase()?.slice(0, inputLength) === inputValue
          );

    setSuggestions(suggestedValues);
  };

  const removeHistoryUserName = (item) => {
    const updatedUserNameItems = userNameItems.filter((i) => i !== item);
    setUserNameItems(updatedUserNameItems);
    localStorage.setItem(
      "editorUserNameHistory",
      JSON.stringify(updatedUserNameItems)
    );
  };

  const handleSearchChange = (event) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
    getSuggestions(newValue);
  };

  const handleClickUserName = (item) => {
    setSearchValue("");
    handleUserName(item);
    const updatedUserNameItems = [
      item,
      ...userNameItems.filter((i) => i !== item),
    ];
    setUserNameItems(updatedUserNameItems);
    localStorage.setItem(
      "editorUserNameHistory",
      JSON.stringify(updatedUserNameItems)
    );
  };

  return (
    <div className="relative inline-block text-left font-League_Spartanfont-bold min-h-full ">
      <button
        onClick={toggleDropdown}
        className={`flex items-center w-full justify-between gap-2 px-4 py-2 rounded-md text-primary h-full  ${
          state !== ""
            ? "bg-primary text-backgroundColor"
            : "bg-backgroundColor text-primary hover:bg-secondary"
        }`}
      >
        {state !== "" ? (
          <>
            <span>
              <div className="flex flex-row items-center gap-1 h-full text-backgroundColor font-bold whitespace-nowrap">
                {state}
              </div>
            </span>
            <div
              onClick={(e) => {
                e.stopPropagation();
                removeUserName();
              }}
              className="text-backgroundColor"
            >
              <DeleteIcon />
            </div>
          </>
        ) : (
          <>
            <span className="text-primary">UserName</span>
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
          className="absolute mt-1 bg-secondary text-primary rounded z-50 w-80 border border-[rgba(255,255,255,0.20)]"
        >
          <div className="h-96 flex flex-col">
            <div className="p-4 pb-0">
              <SearchFieldWithIcon
                searchValue={searchValue}
                handleSearchChange={handleSearchChange}
                autocomplete="off"
              />
            </div>
            <div className="my-8 flex flex-col gap-2 overflow-scroll scrollbar-hide">
              {!searchValue &&
                userNameItems
                  ?.slice(0, 10)
                  ?.map((item, id) => (
                    <HistoryItem
                      key={id}
                      item={item}
                      handleChange={handleClickUserName}
                      removeItem={removeHistoryUserName}
                    />
                  ))}

              {searchValue &&
                suggestions
                  ?.slice(0, 10)
                  ?.map((item, id) => (
                    <SuggestedItem
                      key={id}
                      item={item}
                      handleChange={handleClickUserName}
                    />
                  ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserName;
