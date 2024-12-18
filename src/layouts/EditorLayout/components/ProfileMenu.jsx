import { useState, useEffect, useRef } from "react";
import SupportPopup from "../../../Pages/EditorPanel/components/SupportPopup";
import { fastMemo } from "@mui/x-data-grid/internals";
import { useNavigate } from "react-router-dom";

const ProfileMenu = ({ managerLogo, id, logo }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [showSupportPopup, setShowSupportPopup] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  const handleSupportClick = () => {
    setIsOpen(false);
    setShowSupportPopup(true);
  };
  const handleLibraryClick = () => {
    setIsOpen(false);
    navigate(`/editor/${id}/myContentLibrary`);
  };

  const closeSupportPopup = () => {
    setShowSupportPopup(false);
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <div
        className="border border-primary rounded-md overflow-hidden cursor-pointer"
        onClick={toggleDropdown}
      >
        {managerLogo || logo ? (
          <img
            className="w-8 h-8 object-cover"
            src={managerLogo || logo}
            alt="Editor"
          />
        ) : (
          <>
            <div className="flex justify-center items-center w-8 h-8 bg-primary">
              <svg
                className="w-5 h-5 animate-spin"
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
            </div>
          </>
        )}
      </div>

      {/* DropDown */}
      {isOpen && (
        <div className="z-50 absolute right-0 mt-2 bg-primary text-black rounded-lg shadow w-48 font-League_Spartan">
          <div className="relative">
            <div className="absolute -top-1 right-3 transform rotate-45 bg-primary w-4 h-5"></div>
          </div>
          <ul
            className="pt-5 text-sm text-black"
            aria-labelledby="dropdownMenuIconButton"
          >
            <li>
              <button
                className="w-full block px-4 py-2 hover:bg-secondary hover:text-primary font-semibold text-md"
                onClick={handleLibraryClick}
              >
                My Content Library
              </button>
            </li>

            <div
              style={{ borderWidth: 0.25 }}
              className="w-full border border-gray-300 my-2"
            ></div>
            <li>
              <button
                onClick={handleSupportClick}
                className=" w-full block px-4 py-2 hover:bg-secondary hover:text-primary font-semibold text-md"
              >
                Support
              </button>
            </li>
          </ul>
          {/* <div className="py-2 px-4">
            <a
              href="#"
              className="block px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              Log out
            </a>
          </div> */}
        </div>
      )}

      {showSupportPopup && (
        <SupportPopup closeSupportPopup={closeSupportPopup} />
      )}
    </div>
  );
};

export default ProfileMenu;
