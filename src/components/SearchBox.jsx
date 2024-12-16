/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import SearchFieldWithIcon from "./SearchFieldWithIcon";
import SuggestedItem from "./SuggestedItem";
import HistoryItem from "./HistoryItem";
import { broadcasters } from "../utils/DummyData/broadcasters";

const SearchBox = ({ handleSelect, metadata }) => {
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState(metadata);
  const [historyItems, setHistoryItems] = useState(metadata);

  useEffect(() => {
    
    localStorage.setItem("broadcastersList", JSON.stringify(metadata));
    const storedBroadcasters = JSON.parse(
      localStorage.getItem("broadcastersList") || "[]"
    );
    setHistoryItems(storedBroadcasters);
  }, [metadata]);

  useEffect(() => {
    if (searchValue) {
      const filteredBroadcasters = broadcasters.filter((broadcaster) =>
        broadcaster.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setSuggestions(filteredBroadcasters);
    } else {
      setSuggestions([]);
    }
  }, [searchValue]);

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handleSuggestion = (item) => {
    handleSelect(item);
    setSearchValue("");
    if (!historyItems.some((historyItem) => historyItem.id === item.id)) {
      const updatedHistory = [item, ...historyItems];
      setHistoryItems(updatedHistory);
      localStorage.setItem("broadcastersList", JSON.stringify(updatedHistory));
    }
  };

  const handleRemove = (item) => {
    const newHistoryItems = metadata.filter(
      (historyItem) => historyItem.id !== item.id
    );
    setHistoryItems(newHistoryItems);
    localStorage.setItem("broadcastersList", JSON.stringify(newHistoryItems));
  };

  return (
    <div
      style={{ boxShadow: "0px 4px 30px 0px rgba(0,0,0,0.32)" }}
      className="bg-secondary text-primary rounded w-80 border border-[rgba(255,255,255,0.20)] z-50"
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
            historyItems
              .slice(0, 10)
              .map((item, id) => (
                <HistoryItem
                  key={id}
                  item={item}
                  handleRemove={handleRemove}
                  handleChange={handleSuggestion}
                />
              ))}
          {searchValue &&
            suggestions.map((item, id) => (
              <SuggestedItem
                key={id}
                item={item}
                handleChange={handleSuggestion}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
