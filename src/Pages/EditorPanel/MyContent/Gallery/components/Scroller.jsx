import React, { useRef, useState, useEffect } from "react";
import {
  FaArrowLeft as ArrowLeft,
  FaArrowRight as ArrowRight,
} from "react-icons/fa";
import VideoItem from "./VideoItem";
import { useParams } from "react-router-dom";
// import { videosItems } from "../../../../../utils/jsonData";

const Scroller = ({ data }) => {
  const containerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const labelContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const { galleryId } = useParams();
  const items = data;

  // console.log(items);

  useEffect(() => {
    const updateArrows = () => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 3);
      }
    };

    updateArrows();
    containerRef.current.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);

    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener("scroll", updateArrows);
      }
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  useEffect(() => {
    if (labelContainerRef.current) {
      labelContainerRef.current.style.left =
        scrollContainerRef.current.clientWidth / 2 -
        labelContainerRef.current.clientWidth / 2 +
        "px";

      // console.log(labelContainerRef.current.clientWidth);
    }
  });

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="relative font-League_Spartan">
      <div className="flex flex-row gap-4">
        {showLeftArrow && (
          <div className="flex justify-center items-center cursor-pointer">
            <ArrowLeft
              className="bg-primary p-2 z-10 rounded-full text-backgroundColor h-8 w-8"
              onClick={scrollLeft}
            />
          </div>
        )}
        <div className="flex overflow-x-auto scrollbar-hide" ref={containerRef}>
          <div className="flex-shrink-0 space-y-4" ref={scrollContainerRef}>
            <div className="flex flex-row gap-4 h-56 items-end">
              {items.posts.map(
                (item, index) =>
                  index % 2 === 0 && (
                    <div key={index}>
                      <VideoItem item={item} />
                    </div>
                  )
              )}
            </div>

            <div className="bg-primary w-full py-5">
              <div className="bg-backgroundColor py-5"></div>
            </div>

            <div className="flex flex-row gap-4 h-56 items-start">
              {items?.posts?.map(
                (item, index) =>
                  index % 2 === 1 && (
                    <div key={index}>
                      <VideoItem item={item} />
                    </div>
                  )
              )}
            </div>
          </div>
          <div
            ref={labelContainerRef}
            className="absolute top-1/2 transform -translate-y-1/2 flex space-x-3 text-lg font-semibold"
          >
            <p className="text-white">{items.date}</p>
            <p className="text-white">{items.time}</p>
          </div>
        </div>
        {showRightArrow && (
          <div className="flex justify-center items-center cursor-pointer">
            <ArrowRight
              className="bg-primary p-2 z-10 rounded-full text-backgroundColor h-8 w-8"
              onClick={scrollRight}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Scroller;
