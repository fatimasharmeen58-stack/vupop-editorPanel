import React, { useEffect, useState } from 'react';
import { GoogleMap, Marker, Circle } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '400px',
  position: 'relative', // Ensures child elements can be absolutely positioned
};

const defaultCenter = {
  lat: 37.7749, // Replace with your desired default location (e.g., San Francisco)
  lng: -122.4194,
};

const milesToMeters = (miles) => miles * 1609.34;

const sliderStyle = (proximity) => ({
    width: '100%',
    appearance: 'none',
    height: '8px',
    borderRadius: '5px',
    background: `linear-gradient(to right, #FFF528 0%, #FFF528 ${proximity * 10}%, #cccccc ${proximity * 10}%, #cccccc 100%)`, // Filled and unfilled colors
    outline: 'none',
    opacity: '0.8',
    transition: 'background 0.2s',
  });
  

const sliderContainerStyle = {
  position: 'absolute',
  bottom: '20px', // Position it at the bottom of the map
  left: '10%',
  right: '10%',
  padding: '10px',
  backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background for visibility
  borderRadius: '10px',
  color: '#fff',
  textAlign: 'center',
};

const MapComponent = ({ coordinates, setCoordinates, proximity, setProximity }) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapCenter, setMapCenter] = useState(defaultCenter);

  useEffect(() => {
    if (window.google && window.google.maps) {
      setMapLoaded(true);
    }
  }, []);

  useEffect(() => {
    setMapCenter(coordinates.lat && coordinates.lng ? coordinates : defaultCenter);
  }, [coordinates]);

  if (!mapLoaded) return <div>Loading Map...</div>;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#1a1a1a', color: '#fff' }}>
      <div style={mapContainerStyle}>
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={13}
          center={mapCenter}
          onClick={(event) =>
            setCoordinates({
              lat: event.latLng.lat(),
              lng: event.latLng.lng(),
            })
          }
        >
          {coordinates.lat && coordinates.lng && (
            <>
              <Marker position={coordinates} />
              <Circle
                center={coordinates}
                radius={milesToMeters(proximity)}
                options={{
                  fillColor: '#FFF528',
                  fillOpacity: 0.3,
                  strokeColor: '#F3F3F3',
                  strokeOpacity: 0.8,
                }}
              />
            </>
          )}
        </GoogleMap>

        {/* Proximity Slider */}
        <div style={sliderContainerStyle}>
          <label htmlFor="proximity-slider" style={{ marginBottom: '0.5rem', display: 'block' }}>
            Proximity: {proximity}
          </label>
          <input
  id="proximity-slider"
  type="range"
  min="1"
  max="10"
  step="0.5"
  value={proximity}
  onChange={(e) => setProximity(Number(e.target.value))}
  style={sliderStyle(proximity)}
/>

        </div>
      </div>
    </div>
  );
};

export default MapComponent;
