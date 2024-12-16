/* eslint-disable react/prop-types */

import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import { IoIosArrowUp as ArrowUp } from "react-icons/io";
import { RxCross2 as DeleteIcon } from "react-icons/rx";
import { useState, useEffect } from "react";
import SearchFieldWithHashtag from "./subComponents/SearchFieldWithHashtag";
import HashtagItem from "./subComponents/HashtagItem";
import hashtags from "../../../../utils/DummyData/hashtags";
import HistoryItem from "./subComponents/HistoryItem";

const Hashtags = ({
  isOpen,
  toggleDropdown,
  state,
  handleHashtag,
  searchValue,
  setSearchValue,
  removeHashTag,
  removeAllHashTags,
  metadata,
  // setTags,
  // tags
}) => {
  const [hashtagItems, setHashtagItems] = useState(metadata);
  const [suggestions, setSuggestions] = useState(metadata);

  // console.log("meta data is...", metadata)

  useEffect(() => {
    localStorage.setItem(
      "editorHashtagHistory",
      metadata ? JSON.stringify(metadata) : []
    );
  }, [metadata]);

  useEffect(() => {
    const storedHashtags = JSON.parse(
      localStorage.getItem("editorHashtagHistory") || "[]"
    );
    storedHashtags
      ? setHashtagItems(storedHashtags)
      : setHashtagItems(metadata);
    // setHashtagItems(storedHashtags);
  }, [metadata]);

  const getSuggestions = (value) => {
    const inputValue = value.trim().toLowerCase();
    const inputLength = inputValue.length;

    const suggestedValues =
      inputLength === 0
        ? []
        : metadata.filter(
            (item) => item?.toLowerCase()?.slice(0, inputLength) === inputValue
          );

    setSuggestions(suggestedValues);
  };

  const handleSearchChange = (event) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
    // setTags(newValue)
    getSuggestions(newValue);
  };

  const handleClickHashtag = (item) => {
    setSearchValue("");
    handleHashtag(item);
    const updatedHashtagItems = [
      item,
      ...hashtagItems.filter((i) => i !== item),
    ];
    setHashtagItems(updatedHashtagItems);
    localStorage.setItem(
      "editorHashtagHistory",
      JSON.stringify(updatedHashtagItems)
    );
  };

  const removeHistoryHashtag = (item) => {
    const updatedHashtagItems = hashtagItems.filter((i) => i !== item);
    setHashtagItems(updatedHashtagItems);
    localStorage.setItem(
      "editorHashtagHistory",
      JSON.stringify(updatedHashtagItems)
    );
  };

  return (
    <div className="relative inline-block text-left font-League_Spartanfont-bold min-h-full">
      <button
        onClick={toggleDropdown}
        className={`flex items-center w-full justify-between gap-2 px-4 py-2 rounded-md text-primary h-full  ${
          state.length > 0
            ? "bg-primary text-backgroundColor"
            : "bg-backgroundColor text-primary hover:bg-secondary"
        }`}
      >
        {state.length > 0 ? (
          <>
            <span>
              <div className="flex flex-row items-center gap-1 h-full max-w-28 overflow-auto scrollbar-hide text-backgroundColor font-bold whitespace-nowrap">
                {state.map((tag, id) => (
                  <span key={id}>
                    #{tag}
                    {id !== state.length - 1 && ","}
                  </span>
                ))}
              </div>
            </span>
            <div
              onClick={(e) => {
                e.stopPropagation();
                removeAllHashTags();
              }}
              className="text-backgroundColor"
            >
              <DeleteIcon />
            </div>
          </>
        ) : (
          <>
            <span className="text-primary">Hashtags</span>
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
              <SearchFieldWithHashtag
                searchValue={searchValue}
                handleSearchChange={handleSearchChange}
                hashtags={state}
                removeHashTag={removeHashTag}
              />
            </div>
            <div className="my-8 flex flex-col gap-2 overflow-scroll scrollbar-hide">
              {!searchValue &&
                hashtagItems
                  ?.slice(0, 10)
                  ?.map((item, id) => (
                    <HistoryItem
                      key={id}
                      item={item}
                      handleChange={handleClickHashtag}
                      removeItem={removeHistoryHashtag}
                    />
                  ))}

              {searchValue &&
                suggestions
                  ?.slice(0, 10)
                  ?.map((item, id) => (
                    <HashtagItem
                      key={id}
                      item={item}
                      handleHashtag={handleClickHashtag}
                    />
                  ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hashtags;
