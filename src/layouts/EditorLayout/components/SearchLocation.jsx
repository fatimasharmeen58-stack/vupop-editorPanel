import React, { useState, useEffect } from "react";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";

const LocationSearchInput = ({ address, setAddress }) => {
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  });
  const [add, setAdd] = useState('')
  const [currentLocation, setCurrentLocation] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);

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

  const handleChange = (address) => {
    setAddress(prev => address);
    setAdd(pev => address)
    console.log("address is", address)
    setShowSuggestions(true);
  };

  const handleSelect = (address) => {
    geocodeByAddress(address)
      .then((results) => getLatLng(results[0]))
      .then((latLng) => {
        setCurrentLocation(address); // Update the address state with the selected address
        setCoordinates(latLng); // Optionally, update the coordinates state with the selected coordinates
        setAddress(address);
        setAdd(address); // Ensure the selected address is set
        setShowSuggestions(false); // Hide suggestions after selecting an address
      })
      .catch((error) => console.error("Error", error));
  };

  return (
    <PlacesAutocomplete
      value={add}
      onChange={handleChange}
      onSelect={handleSelect}
    >
      {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => {
        const enhancedSuggestions = currentLocation
          ? [{ description: currentLocation, placeId: "current-location" }, ...suggestions]
          : suggestions;

        return (
          <div>
            <input
              {...getInputProps({
                placeholder: "Search Places ...",
                className: "location-search-input",
              })}
              className="absolute mt-1 p-2 bg-secondary text-primary rounded z-10 w-40 placeholder-color-yellow focus:outline-none"
              placeholder="United Kingdom"
            />
            {showSuggestions && (
              <div className="absolute mt-12 bg-secondary text-primary rounded z-10 w-40">
                {loading && <div>Loading...</div>}

                {enhancedSuggestions.map((suggestion) => {
                  const className = suggestion.active
                    ? "suggestion-item--active"
                    : "suggestion-item";
                  // inline style for demonstration purpose
                  const style = suggestion.active
                    ? { backgroundColor: "#1B1B1C", cursor: "pointer", width: "40px" }
                    : { backgroundColor: "#1B1B1C", cursor: "pointer", width: "40px" };
                  return (
                    <div
                      {...getSuggestionItemProps(suggestion, {
                        className,
                        style,
                      })}
                      key={suggestion.placeId} // Ensure a unique key for each suggestion
                    >
                      <span>{suggestion.description}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }}
    </PlacesAutocomplete>
  );
};

export default LocationSearchInput;
