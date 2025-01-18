/* eslint-disable react/prop-types */
import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import { IoIosArrowUp as ArrowUp } from "react-icons/io";
import SearchFieldWithFilter from "./subComponents/SearchFieldWithFilter";
import HistoryItem from "./subComponents/HistoryItem";
import { useEffect, useState } from "react";
import SuggestedItem from "./subComponents/SuggestedItem";
import { RxCross2 as DeleteIcon } from "react-icons/rx";
import ApplyFilter from "./subComponents/ApplyFilter";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";
import Map from "./Map";

const selectItems = ["Afghanistan", "Albania", "Algeria", "Andorra"];

const Locations = ({
  isOpen,
  toggleDropdown,
  state,
  handleLocation,
  removeLocation,
  removeAllLocations,
  searchValue,
  setSearchValue,
  locationRange,
  setLocationRange,
  metadata,
  location,
  suggestion,
  handleInputChange,
  setSuggestion,
  setLocation,
  setShowSuggestions,
  showSuggestions,
}) => {
  const [historyItems, setHistoryItems] = useState(metadata);
  const [suggestions, setSuggestions] = useState([]);
  const [isFilteredOpen, setIsFilteredOpen] = useState(false);
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  });
  const [isMapPopupOpen, setIsMapPopupOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("");

  // console.log(metadata);

  // Fetch user's current location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getAddressFromCoordinates(latitude, longitude);
        },
        (error) => {
          console.error("Error fetching location", error);
          setCurrentLocation("Error fetching location");
        },
        {
          enableHighAccuracy: true,
        }
      );
    } else {
      setCurrentLocation("Geolocation is not supported by this browser.");
    }
  }, []);

  // Convert coordinates to a human-readable address
  const getAddressFromCoordinates = (lat, lng) => {
    const geocoder = new window.google.maps.Geocoder();
    const latlng = { lat, lng };

    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === "OK") {
        if (results[0]) {
          setCurrentLocation(results[0].formatted_address);
        } else {
          setCurrentLocation("No results found");
        }
      } else {
        console.error("Geocoder failed due to: " + status);
        setCurrentLocation("Error fetching address");
      }
    });
  };

  // Handle address input changes
  const handleChange = (address) => {
    setSearchValue(address);
    setShowSuggestions(true);
  };

  // Handle address selection from suggestions
  const handleSelect = (address) => {
    geocodeByAddress(address)
      .then((results) => getLatLng(results[0]))
      .then((latLng) => {
        setCurrentLocation(address);
        setCoordinates(latLng);
        setLocation("");
        setShowSuggestions(false);
        addLocationToHistory(address);
      })
      .catch((error) => console.error("Error", error));
  };

  // Add a location to local storage history
  const addLocationToHistory = (location) => {
    const updatedHistory = [
      location,
      ...historyItems?.filter((item) => item !== location),
    ];
    setHistoryItems(updatedHistory);
    localStorage.setItem(
      "editorLocationsHistory",
      JSON.stringify(updatedHistory)
    );
    handleLocation(location);
  };

  // Load history items from local storage
  useEffect(() => {
    const storedLocations = JSON.parse(
      localStorage.getItem("editorLocationsHistory") || "[]"
    );
    setHistoryItems(storedLocations.length > 0 ? storedLocations : metadata);
  }, [metadata]);

  // Remove a location from history
  const removeHistoryItem = (item) => {
    const newHistoryItems = historyItems.filter((i) => i !== item);
    setHistoryItems(newHistoryItems);
    localStorage.setItem(
      "editorLocationsHistory",
      JSON.stringify(newHistoryItems)
    );
  };

  // Get suggestions for the current search value
  const getSuggestions = (value) => {
    const inputValue = value.trim().toLowerCase();
    const inputLength = inputValue.length;

    const suggestedValues =
      inputLength === 0
        ? []
        : metadata.filter(
            (item) => item.toLowerCase()?.slice(0, inputLength) === inputValue
          );

    setSuggestions(suggestedValues);
  };

  // Handle search input changes
  const handleSearchChange = (event) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
    getSuggestions(newValue);
  };

  // Handle location click
  const handleClick = (location) => {
    // setLocation(location);
    setSuggestion([]);
    if (!historyItems.includes(location)) {
      addLocationToHistory(location);
    }
    handleLocation(location);
  };

  const toggleMapPopup = () => {
    setIsMapPopupOpen((prev) => !prev);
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
              <div className="flex flex-row items-center gap-1 max-w-52 overflow-auto scrollbar-hide h-full text-backgroundColor font-bold whitespace-nowrap">
                {/* {state.map((location, id) => (
                  <span key={id}>
                    {location}
                    {id !== state.length - 1 && ","}
                  </span>
                ))} */}
                {state[0]}
              </div>
            </span>
            <div
              onClick={(e) => {
                e.stopPropagation();
                removeAllLocations();
              }}
              className="text-backgroundColor"
            >
              <DeleteIcon />
            </div>
          </>
        ) : (
          <>
            <span className="text-primary">Location</span>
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
          className="absolute mt-1 bg-secondary text-primary rounded w-80 border border-[rgba(255,255,255,0.20)] z-50"
        >
          {isFilteredOpen ? (
            <ApplyFilter
              setIsFilteredOpen={setIsFilteredOpen}
              locationRange={locationRange}
              setLocationRange={setLocationRange}
            />
          ) : (
            <>
              <div className="h-96 flex flex-col">
                <div className="p-4 pb-0">
                  <SearchFieldWithFilter
                    searchValue={searchValue}
                    handleSearchChange={handleSearchChange}
                    locations={state}
                    removeLocation={removeLocation}
                    setIsFilteredOpen={setIsFilteredOpen}
                    suggestion={suggestion}
                    handleInputChange={handleInputChange}
                    location={location}
                  />
                </div>

                <div>
                  <p
                    className="text-primary font-League_Spartan pt-4 px-4 underline cursor-pointer"
                    onClick={toggleMapPopup}
                  >
                    Select with map
                  </p>
                </div>
                {/* Suggestions and history */}
                <div className="my-4 sflex flex-col gap-2 overflow-scroll scrollbar-hide">
                  <PlacesAutocomplete
                    value={searchValue}
                    onChange={handleChange}
                    onSelect={handleSelect}
                  >
                    {({
                      getInputProps,
                      suggestions,
                      getSuggestionItemProps,
                      loading,
                    }) => {
                      const enhancedSuggestions =
                        location.trim() === ""
                          ? [
                              {
                                description: currentLocation,
                                placeId: "current-location",
                              },
                              ...suggestion,
                            ]
                          : suggestion;

                      return (
                        <div>
                          {showSuggestions && (
                            <div>
                              {loading && <div>Loading...</div>}

                              {enhancedSuggestions?.map((suggestion) => {
                                const className = suggestion.active
                                  ? "suggestion-item--active"
                                  : "suggestion-item";
                                const style = suggestion.active
                                  ? {
                                      backgroundColor: "#1B1B1C",
                                      cursor: "pointer",
                                    }
                                  : {
                                      backgroundColor: "#1B1B1C",
                                      cursor: "pointer",
                                    };
                                return (
                                  <div
                                    {...getSuggestionItemProps(suggestion, {
                                      className,
                                      style,
                                    })}
                                    key={suggestion.description}
                                  >
                                    <HistoryItem
                                      key={suggestion.description}
                                      item={suggestion.description}
                                      handleChange={() =>
                                        console.log(suggestion.description)
                                      }
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }}
                  </PlacesAutocomplete>

                  {/* Display history items when no search value is present */}
                  {!location &&
                    historyItems
                      ?.slice(0, 10)
                      .map((item, id) => (
                        <HistoryItem
                          key={id}
                          item={item}
                          removeItem={removeHistoryItem}
                          handleChange={handleClick}
                        />
                      ))}

                  {location &&
                    suggestions
                      ?.slice(0, 10)
                      .map((item, id) => (
                        <SuggestedItem
                          key={id}
                          item={item}
                          handleChange={handleClick}
                        />
                      ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {isMapPopupOpen && (
        <Map
          toggleMapPopup={toggleMapPopup}
          metadata={metadata}
          handleLocation={handleLocation}
          searchValue={searchValue}
          state={state}
          removeLocation={removeLocation}
          suggestion={suggestion}
          handleInputChange={handleInputChange}
          location={location}
          setShowSuggestions={setShowSuggestions}
          setSearchValue={setSearchValue}
          showSuggestions={showSuggestions}
          setSuggestion={setSuggestion}
          setLocation={setLocation}
        />
      )}
    </div>
  );
};

export default Locations;
