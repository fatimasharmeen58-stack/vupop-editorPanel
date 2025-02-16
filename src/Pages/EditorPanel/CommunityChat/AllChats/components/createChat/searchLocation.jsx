import React, { useState } from 'react';
import PlacesAutocomplete, { geocodeByAddress, getLatLng } from 'react-places-autocomplete';

const SearchLocation = ({ coordinates, setCoordinates }) => {
  const [address, setAddress] = useState('');

  const handleChange = (newAddress) => {
    setAddress(newAddress);
  };

  const handleSelect = (address) => {
    setAddress(address);
    geocodeByAddress(address)
      .then((results) => getLatLng(results[0]))
      .then((latLng) => {
        console.log('Coordinates:', latLng);
        setCoordinates(latLng);
      })
      .catch((error) => console.error('Error fetching location:', error));
  };

  return (
    <div className="flex flex-col items-center justify-center bg-[#1B1B1C] w-full text-white">
      <PlacesAutocomplete value={address} onChange={handleChange} onSelect={handleSelect}>
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <div className="w-full">
            <input
              {...getInputProps({
                placeholder: 'Enter a location',
                className: 'border p-2 rounded w-full bg-[#1B1B1C] outline-none focus:outline-none',
              })}
            />
            <div className="mt-2 border rounded shadow-lg w-full">
              {loading && <div className="p-2">Loading...</div>}
              {suggestions.slice(0, 3).map((suggestion) => {
                const className = suggestion.active
                  ? 'p-2 bg-[#1B1B1C] cursor-pointer'
                  : 'p-2 bg-[#1B1B1C] cursor-pointer';

                return (
                  <div
                    {...getSuggestionItemProps(suggestion, { className })}
                    key={suggestion.placeId}
                  >
                    {suggestion.description}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </PlacesAutocomplete>
    </div>
  );
};

export default SearchLocation;
