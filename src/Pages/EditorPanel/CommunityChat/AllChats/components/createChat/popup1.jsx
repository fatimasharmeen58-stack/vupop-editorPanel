import React, { useState, useRef, useEffect } from "react";
import ChatDurationToggle from './chatDuration'
import Popup2 from './popup2'

const Popup1 = ({
    isOpen,
    onClose,
    locationPopup,
    error,
    banner,
    setBanner,
    title,
    setTitle,
    description,
    setDescription,
    setChatDuration,


}) => {
    const inputFieldRef = useRef(null);
    const [isLoading, setIsLoading] = useState(false);
    const [assetFile, setAssetFile] = useState(null);


    const handleFileChange = (event) => {
        const uploadedFile = event.target.files[0];
        if (uploadedFile) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBanner(uploadedFile);
            };
            reader.readAsDataURL(uploadedFile);
        }
    };

    const handleOpen = () => {
        inputFieldRef.current.click();
    };

    

    const closeModal = () => {
        setBanner(null);
        setAssetFile(null);
        setTitle("");
        onClose();
    };

    const onCancel = () => {
        setBanner(null)
        setTitle('')
        setDescription('')
        onClose()
    }

    if (!isOpen) return null;

    const imageUrl = banner
        ? URL.createObjectURL(banner)
        : assetFile
            ? assetFile
            : "";

    return (
        <>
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
                    <p className="tracking-wider mb-2 text-white">Banner</p>
                    <div
                        className={`w-full h-24 ${banner
                            ? " rounded-xl mb-6 p-2"
                            : "border-2 border-dashed border-primary rounded-xl mb-4 p-2"
                            } flex items-center justify-center cursor-pointer`}
                        onClick={handleOpen}
                    >
                        <input
                            type="file"
                            id="banner-upload"
                            ref={inputFieldRef}
                            onChange={handleFileChange}
                            className="hidden"
                        />
                        <div className="relative h-full w-full flex items-center justify-center">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt="Uploaded Asset"
                                    className="absolute inset-0 w-full h-full object-cover rounded-lg"
                                />
                            ) : (
                                <span className="text-gray-500">Upload</span>
                            )}
                        </div>
                    </div>
                    <p className="tracking-wider mb-2 text-white">Title</p>
                    <input
                        type="text"
                        placeholder="Title here"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-2 mb-6 outline outline-1 bg-transparent outline-gray-500 rounded-sm text-white px-3 font-League_Spartan text-sm placeholder:text-text-gray-500"
                    />

                    <p className="tracking-wider mb-2 text-white">Description</p>
                    <textarea
                        placeholder="Description here"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full h-32 p-3 mb-6 outline outline-1 bg-transparent outline-gray-500 rounded-sm text-white font-League_Spartan text-sm placeholder:text-text-gray-500 resize-none"
                    />

                    {/* time */}
                    <p className="tracking-wider mb-2 text-white">Chat Duration</p>
                    <ChatDurationToggle setChatDuration={setChatDuration} />
                    

                    {error !== '' && (<p className="text-primary m-2">{error}</p>)}

                    <div className="flex justify-center space-x-3">
                        <button
                            onClick={onCancel}
                            className="bg-gray-700 text-white px-4 py-2 rounded w-1/2 "
                        >
                            Cancel
                        </button>
                        <button
                            disabled={isLoading}
                            onClick={locationPopup}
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
                                "Next"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Popup1;