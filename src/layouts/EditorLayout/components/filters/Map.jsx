import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";
import SearchFieldWithFilter from "./subComponents/SearchFieldWithFilter";
import HistoryItem from "./subComponents/HistoryItem";
import SuggestedItem from "./subComponents/SuggestedItem";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";

const LocationPopup = ({
  toggleMapPopup,
  metadata,
  handleLocation,
  searchValue,
  state,
  removeLocation,
  suggestion,
  handleInputChange,
  location,
  setShowSuggestions,
  setSearchValue,
  showSuggestions,
  setSuggestion,
  setLocation,
}) => {
  const obj = {
    toggleMapPopup,
    metadata,
    handleLocation,
    searchValue,
    state,
    removeLocation,
    suggestion,
    handleInputChange,
    location,
    setShowSuggestions,
    setSearchValue,
    showSuggestions,
    setSuggestion,
    setLocation,
  };
  console.log(obj);

  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  //const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [historyItems, setHistoryItems] = useState([]);
  const [currentLocation, setCurrentLocation] = useState("");
  //const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [isFilteredOpen, setIsFilteredOpen] = useState(false);
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  });

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API,
  });

  // Load history items from localStorage or metadata
  useEffect(() => {
    const storedLocations = JSON.parse(
      localStorage.getItem("locationHistory") || "[]"
    );
    setHistoryItems(storedLocations.length > 0 ? storedLocations : metadata);
  }, [metadata]);
  const defaultCenter = { lat: 33.43, lng: 73.04 };

  // Fetch user's current location on mount
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (err) => {
        if (err.code === 1) {
          setError(
            "Permission denied. Please enable location access in your browser settings."
          );
        } else if (err.code === 2) {
          setError(
            "Position unavailable. Check your device's location settings."
          );
        } else if (err.code === 3) {
          setError("Location request timed out. Please try again.");
        } else {
          setError("An unknown error occurred.");
        }
        setCoordinates(defaultCenter);
      },
      { enableHighAccuracy: true }
    );
  }, []);

  // Fetch address from coordinates
  const fetchAddressFromCoordinates = (lat, lng) => {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === "OK" && results[0]) {
        setCurrentLocation(results[0].formatted_address);
      } else {
        setCurrentLocation("Error fetching address");
      }
    });
  };

  const removeHistoryItem = (item) => {
    const newHistoryItems = historyItems.filter((i) => i !== item);
    setHistoryItems(newHistoryItems);
    localStorage.setItem(
      "editorLocationsHistory",
      JSON.stringify(newHistoryItems)
    );
  };

  // Update suggestions based on search input
  const getSuggestions = (value) => {
    const inputValue = value.trim().toLowerCase();
    const filteredSuggestions =
      inputValue.length === 0
        ? []
        : historyItems.filter((item) =>
            item.toLowerCase().includes(inputValue)
          );
    setSuggestions(filteredSuggestions);
  };

  const handleSearchChange = (event) => {
    const newValue = event.target.value;
    setSearchValue(newValue);
    getSuggestions(newValue);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchInput(suggestion);
    fetchCoordinates(suggestion);
    setSuggestions([]);
    addLocationToHistory(suggestion);
  };

  const handleSelect = (address) => {
    console.log(address);

    geocodeByAddress(address)
      .then((results) => getLatLng(results[0]))
      .then((latLng) => {
        setCoordinates(latLng);
        setCurrentLocation(address);
        setLocation("");
        setShowSuggestions(false);
        addLocationToHistory(address);
        console.log(coordinates);
      })
      .catch((error) => console.error("Error", error));
  };

  useEffect(() => {
    if (state.length > 0) {
      geocodeByAddress(state[0])
        .then((results) => getLatLng(results[0]))
        .then((latLng) => {
          setCoordinates(latLng);
          //setCurrentLocation(address);
          setLocation("");
          setShowSuggestions(false);
          addLocationToHistory(address);
          console.log(coordinates);
        })
        .catch((error) => console.error("Error", error));
    }
  }, []);

  // Add location to localStorage history
  const addLocationToHistory = (location) => {
    const updatedHistory = [
      location,
      ...historyItems.filter((item) => item !== location),
    ];
    setHistoryItems(updatedHistory);
    localStorage.setItem("locationHistory", JSON.stringify(updatedHistory));
    handleLocation(location); // Notify parent of selected location
  };

  // Fetch coordinates for a location
  const fetchCoordinates = async (location) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${location}&key=${
          import.meta.env.VITE_GOOGLE_MAPS_API
        }`
      );
      const res = await response.json();
      if (res.results.length > 0) {
        const { lat, lng } = res.results[0].geometry.location;
        setLocation({ latitude: lat, longitude: lng });
        setCurrentLocation(location);
      }
    } catch (err) {
      console.error("Error fetching coordinates:", err);
    }
  };

  const handleChange = (address) => {
    setSearchValue(address);
    setShowSuggestions(true);
  };

  // Handle location click
  const handleClick = (location) => {
    // setLocation(location);
    setSuggestion([]);
    if (!historyItems.includes(location)) {
      addLocationToHistory(location);
    }
    handleLocation(location);
    handleSelect(location);
  };

  // Map container and center setup
  const mapContainerStyle = {
    width: "100%",
    height: "300px",
  };
  const center =
    location.latitude && location.longitude
      ? { lat: location.latitude, lng: location.longitude }
      : { lat: 0, lng: 0 };

  if (!isLoaded) {
    return <p>Loading...</p>;
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      {/* Popup Container */}
      <div className="bg-black border border-primary rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <button
          className="absolute top-2 right-2 text-5xl text-gray-600 hover:text-gray-900"
          aria-label="Close"
          onClick={toggleMapPopup}
        >
          &times;
        </button>

        <h1 className="text-2xl font-semibold mb-4">Search Location</h1>

        <div className="relative">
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

          <div className="my-4 sflex flex-col gap-2 scrollbar-hide max-h-40 overflow-auto">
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
                  location === ""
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
          {suggestions.length > 0 && (
            <ul className="absolute bg-white border rounded-md w-full mt-1 max-h-48 overflow-y-auto z-10">
              {suggestions.map((suggestion, index) => (
                <li
                  key={index}
                  className="p-2 hover:bg-gray-200 cursor-pointer"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={coordinates || defaultCenter}
            zoom={coordinates ? 15 : 2}
          >
            {coordinates && <Marker position={coordinates} />}
          </GoogleMap>
          {error && <div className="text-red-500">Error: {error}</div>}
        </div>

        {/* New Done Button */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => {
              if (currentLocation) {
                handleLocation(currentLocation);
                toggleMapPopup();
              }
            }}
            className="bg-primary text-black px-6 py-2 rounded-lg hover:bg-opacity-80 transition-colors"
            disabled={!currentLocation}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
