import React, { useState, useRef, useEffect } from "react";
import Map from "./map"

import Locations from "./searchLocation"


const LocationModal = ({
    isOpen,
    isBack,
    onClose,
    coordinates,
    setCoordinates,
    proximity,
    setProximity,
    onSubmit,
}) => {

    const [searchValue, setSearchValue] = useState('')
    const [isLoading, setIsLoading] = useState(false);


    const closeModal = () => {
        onClose();
    };

    if (!isOpen) return null;


    return (
        <div className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50">
            <div className="rounded-lg shadow bg-secondary border border-gray-400 w-1/3 relative p-6">
                <h2 className=" text-2xl text-center tracking-wider mb-4 text-white">
                    New Community Chat
                </h2>

                <button
                    type="button"
                    onClick={closeModal}
                    className="absolute top-2 right-2 tracking-widest bg-transparent text-white hover:text-primary rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
                >
                    <svg
                        className="w-3 h-3"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 14 14"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                        />
                    </svg>
                    <span className="sr-only">Close modal</span>
                </button>


                {/* location */}
                <p className="tracking-wider mb-2 text-white">Search Location</p>

                <Locations searchValue={searchValue} setSearchValue={setSearchValue} coordinates={coordinates} setCoordinates={setCoordinates} />

                <Map coordinates={coordinates} setCoordinates={setCoordinates} proximity={proximity} setProximity={setProximity} />



                <div className="flex justify-center space-x-3">
                    <button
                        onClick={isBack}
                        className="bg-gray-700 text-white px-4 py-2 rounded w-1/2 "
                    >
                        Back
                    </button>
                    <button
                        disabled={isLoading}
                        onClick={onSubmit}
                        className={`bg-primary text-black font-semibold rounded text-sm px-5 py-1.5 capitalize w-1/2
                            ${isLoading ? "cursor-not-allowed" : ""}`}
                    >
                        {isLoading ? (
                            <svg
                                className="w-5 h-5 mr-2 ml-16 animate-spin"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6v6l4 2m-8 2v-6l-4-2m6 6l6-6m0 0L6 6"
                                />
                            </svg>
                        ) : (
                            "Create"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LocationModal;