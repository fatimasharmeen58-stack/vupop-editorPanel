/* eslint-disable react/prop-types */
import { useRef, useState, useEffect } from "react";
import { FaArrowLeft as ArrowLeft } from "react-icons/fa6";
import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import StackVideos from "./StackVideos";
import Loading from "../../../../loader/loader";

const Scroller = ({
  items,
  zoomLevel,
  loading,
  bulkDownloadMode,
  handleVideoSelection,
  selectedVideos,
  pages,
  setPages,
  totalPages,
  observerRef,
}) => {
  const containerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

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

  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  // console.log(items);

  return (
    <div className="flex flex-row gap-4 font-League_Spartan">
      {showLeftArrow && (
        <div className="flex justify-center items-center cursor-pointer">
          <ArrowLeft
            className="bg-primary p-2 z-10 rounded-full text-backgroundColor h-8 w-8"
            onClick={scrollLeft}
          />
        </div>
      )}
      <div
        className="flex overflow-x-auto scrollbar-hide p-4 w-full"
        ref={containerRef}
      >
        {items?.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-60 video-card"
            data-id={index}
            ref={index === items.length - 1 ? observerRef : null}
          >
            <div className="flex flex-grow w-full">
              {index % 2 === 0 ? (
                <div>
                  <StackVideos
                    item={item}
                    index={index}
                    zoomLevel={zoomLevel}
                    bulkDownloadMode={bulkDownloadMode}
                    handleVideoSelection={handleVideoSelection}
                    selectedVideos={selectedVideos}
                  />
                </div>
              ) : (
                <div className="opacity-0">
                  <StackVideos
                    item={item}
                    index={index}
                    zoomLevel={zoomLevel}
                    bulkDownloadMode={bulkDownloadMode}
                    handleVideoSelection={handleVideoSelection}
                    selectedVideos={selectedVideos}
                  />
                </div>
              )}
            </div>
            <div className="bg-primary my-4 py-5 relative flex flex-row z-10">
              <div className="bg-backgroundColor text-sm flex flex-row gap-3 items-center justify-center py-1 px-2 z-20">
                <div>{item.date}</div>
                <div>{item.time}</div>
              </div>
              <div className="border-2 border-backgroundColor w-full absolute top-2/4 z-0"></div>
            </div>

            <div>
              {index % 2 === 1 ? (
                <div>
                  <StackVideos
                    item={item}
                    index={index}
                    zoomLevel={zoomLevel}
                    bulkDownloadMode={bulkDownloadMode}
                    handleVideoSelection={handleVideoSelection}
                    selectedVideos={selectedVideos}
                  />
                </div>
              ) : (
                <div className="opacity-0">
                  <StackVideos
                    item={item}
                    index={index}
                    zoomLevel={zoomLevel}
                    bulkDownloadMode={bulkDownloadMode}
                    handleVideoSelection={handleVideoSelection}
                    selectedVideos={selectedVideos}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {loading && pages > 1 && (
        <div className=" h-[100vh]">
          <Loading width="70%" />
        </div>
      )}

      {showRightArrow && (
        <div className="flex justify-center items-center cursor-pointer">
          <ArrowRight
            className="bg-primary p-2 z-10 rounded-full text-backgroundColor h-8 w-8"
            onClick={scrollRight}
          />
        </div>
      )}
    </div>
  );
};

export default Scroller;
