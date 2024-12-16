/* eslint-disable react/prop-types */
import { PiImageSquare as ImageIcon } from "react-icons/pi";
import SearchBox from "./SearchBox";
import { useState, useEffect, useRef } from "react";
import axios from '../axios'

const SelectBroadcaster = ({ selectedBroadcaster, setSelectedBroadcaster }) => {
  const [isOpen, setIsOpen] = useState(false);
  const searchBoxRef = useRef(null);
  const inputFieldRef = useRef(null);
  const [metadata, setMetadata] = useState([])

  useEffect(() => {
    const getBroadcasters = async () => {
      console.log("in get broadcaster")
      await axios
        .get(`manager/getBroadCasters`)
        .then((res) => {
          // setInvoices(res.data.data.rooms);
          setMetadata(res?.data?.data?.manager)
          
        })
        .catch((err) => {
          console.log("err is", err);
        });
    };
    getBroadcasters();
  }, []);

  const handleClickOutside = (event) => {
    if (
      searchBoxRef.current &&
      !searchBoxRef.current.contains(event.target) &&
      inputFieldRef.current &&
      !inputFieldRef.current.contains(event.target)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (item) => {
    setSelectedBroadcaster(item);
    setIsOpen(false);
  };

  const handleOpen = () => {
    setSelectedBroadcaster(null);
    setIsOpen(true);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center gap-5">
        <div
          className={`w-40 h-40 ${
            selectedBroadcaster
              ? "border-2 border-primary rounded-xl mb-[10px] p-[10px]"
              : "custom-dashed-border"
          } flex flex-row items-center justify-center relative cursor-pointer`}
          onClick={handleOpen}
          ref={inputFieldRef}
        >
          <div className="relative h-full w-full text-primary text-4xl">
  {selectedBroadcaster ? (
    <img
      src={selectedBroadcaster.image}
      alt="Broadcaster"
      className="absolute inset-0 w-full h-full object-cover"
    />
  ) : (
    <ImageIcon />
  )}
</div>
        </div>
        <p className="font-League_Spartan text-primary text-xl font-light lowercase">
          {selectedBroadcaster
            ? selectedBroadcaster.name
            : "select broadcaster to update data below"}
        </p>
      </div>
      {isOpen && (
        <div className="relative flex flex-row justify-center md:justify-start -mt-16 md:mt-0">
          <div className="absolute" ref={searchBoxRef}>
            <SearchBox handleSelect={handleSelect} metadata={metadata} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectBroadcaster;
