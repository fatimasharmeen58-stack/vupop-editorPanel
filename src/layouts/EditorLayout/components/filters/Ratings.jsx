/* eslint-disable react/prop-types */
import { useState } from "react";
import { IoIosArrowDown as ArrowDown } from "react-icons/io";
import { IoIosArrowUp as ArrowUp } from "react-icons/io";
import { IconContext } from "react-icons/lib";
import { PiStarFill as StarIconSelected } from "react-icons/pi";
import { PiStarThin as StarIcon } from "react-icons/pi";
import { RxCross2 as DeleteIcon } from "react-icons/rx";

const Rating = ({ isOpen, state, handleRating, toggleDropdown }) => {
  const [hovered, setHovered] = useState(state);
  return (
    <div className="relative inline-block text-left font-League_Spartanfont-bold max-w-36 min-h-full ">
      <button
        onClick={toggleDropdown}
        className={`flex items-center w-full justify-between gap-2 px-4 py-2 rounded-md text-primary h-full  ${
          state > 0
            ? "bg-primary text-backgroundColor"
            : "bg-backgroundColor text-primary hover:bg-secondary"
        }`}
      >
        {state > 0 ? (
          <>
            <span>
              <div className="flex flex-row items-center gap-1 h-full">
                <IconContext.Provider
                  value={{ size: "1em", className: "text-backgroundColor" }}
                >
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <div
                      key={rating}
                      onClick={() => {
                        handleRating(rating);
                        toggleDropdown();
                      }}
                      onMouseEnter={() => setHovered(rating)}
                    >
                      {hovered >= rating ? <StarIconSelected /> : <StarIcon />}
                    </div>
                  ))}
                </IconContext.Provider>
              </div>
            </span>
            <div
              onClick={(e) => {
                e.stopPropagation();
                handleRating(0);
              }}
              className="text-backgroundColor"
            >
              <DeleteIcon />
            </div>
          </>
        ) : (
          <>
            <span className="text-primary">Rating</span>
            {isOpen ? (
              <ArrowUp className="w-5 h-5" />
            ) : (
              <ArrowDown className="w-5 h-5" />
            )}
          </>
        )}
      </button>
      {isOpen && (
        <div className="absolute mt-1 bg-secondary text-primary rounded z-50 p-4 py-10 border-2 border-[rgba(255,255,255,0.20)]">
          <div
            onMouseLeave={() => setHovered(0)}
            className="flex flex-row items-center gap-1 cursor-pointer"
          >
            <IconContext.Provider
              value={{ size: "2em", className: "text-primary" }}
            >
              {[1, 2, 3, 4, 5].map((rating) => (
                <div
                  key={rating}
                  onClick={() => {
                    handleRating(rating);
                    toggleDropdown();
                  }}
                  onMouseEnter={() => setHovered(rating)}
                >
                  {hovered >= rating ? <StarIconSelected /> : <StarIcon />}
                </div>
              ))}
            </IconContext.Provider>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rating;
