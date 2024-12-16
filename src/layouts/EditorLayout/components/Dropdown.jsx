/* eslint-disable react/prop-types */
import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import LocationSearchInput from './SearchLocation'

const Dropdown = ({ title, items, isOpen, toggleDropdown, value, setValue, area, setArea }) => {

  return (
    <div className="relative inline-block text-left font-League_Spartan">
      <button
        onClick={toggleDropdown}
        className={`flex items-center justify-between gap-2 px-4 py-2 rounded-md text-primary hover:bg-secondary ${
          isOpen && "bg-secondary"
        }`}
      >
        <span>{title}</span>
        <ArrowDown className="w-5 h-5" />
      </button>
     
      {isOpen && (
        <>
        {title == 'Location'? (<div className="absolute mt-1 bg-secondary text-primary rounded z-10 w-40">
        {/* for location */}
        {/* <input
        className="absolute mt-1 bg-secondary text-primary rounded z-10 w-40"
         /> */}
         <LocationSearchInput
              address={area}
              setAddress={setArea}
              // locationInputRef={locationInputRef}
              // setCenter={setCenter}
            />
      </div>):(<>
        <ul className="absolute mt-1 bg-secondary text-primary rounded z-10 w-40">
          {items?.map((item, index) => (
            <li
              key={index}
              className="cursor-pointer select-none p-2 hover:bg-primary hover:text-secondary"
              onClick={()=>{
                setValue(item)
                toggleDropdown()}}
            >
              {item}
            </li>
          ))}
        </ul>
        
      </>)}
      </>
      )}
    </div>
  );
};

export default Dropdown;
