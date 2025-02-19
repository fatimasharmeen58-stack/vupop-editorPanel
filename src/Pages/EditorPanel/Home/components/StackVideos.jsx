/* eslint-disable react/prop-types */
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const generateRandomTime = () => {
  const minutes = Math.floor(Math.random() * 2);
  const seconds = Math.floor(Math.random() * 60);
  return `${minutes < 10 ? "0" + minutes : minutes}:${
    seconds < 10 ? "0" + seconds : seconds
  }`;
};

const Stackposts = ({
  item,
  index,
  zoomLevel,
  bulkDownloadMode,
  handleVideoSelection,
  selectedVideos,
}) => {
  const { id, posts } = item;
  const videoListLength = posts.length;
  const navigate = useNavigate();
  const singleItem = item?.posts[0];
  const [isLoaded, setIsLoaded] = useState(false);

  const handleCheckboxChange = (e) => {
    handleVideoSelection(posts[0]);
  };

  const linkPage = () => {
    navigate(`gallery/${index + 1}`, { state: { item } });
  };

  const singleItemNavigation = () => {
    navigate(`gallery/${index + 1}/exportVideo`, {
      state: { item: singleItem },
    });
  };

  const { width, thumbnailsToShow } = useMemo(() => {
    if (zoomLevel === 1 || zoomLevel === 1.75) {
      return { width: "w-36", thumbnailsToShow: 1 };
    } else if (zoomLevel === 2) {
      return { width: "w-[294px]", thumbnailsToShow: 2 };
    } else if (zoomLevel === 2.25) {
      return { width: "w-[425px]", thumbnailsToShow: 3 };
    } else if (zoomLevel > 2.25) {
      return { width: "w-[470px]", thumbnailsToShow: 4 };
    } else {
      return { width: "w-36" };
    }
  }, [zoomLevel]);
  // console.log(posts[0].thumbnail);

  return (
    <>
      {videoListLength !== 1 ? (
        <div
          className="cursor-pointer"
          onClick={() => {
            linkPage();
          }}
        >
          <div className="relative h-48">
            <div>
              <div
                className={`absolute top-0 left-0 w-36 h-48 border-4 ${
                  posts[0]?.isExported ? "border-sharpGreen" : "border-primary"
                } rounded-lg overflow-hidden z-40`}
              >
                <img
                  className="object-cover w-full h-full"
                  src={posts[0]?.thumbnail}
                  alt={"video"}
                />
              </div>
              <div
                className={`w-5 h-16 ${
                  posts[0]?.isExported ? "bg-sharpGreen" : "bg-primary"
                } absolute rotate-45 rounded-sm ${
                  index % 2 === 0 ? "-bottom-4 left-12" : "-top-4 left-6"
                }`}
              ></div>
            </div>
            <div
              className={`absolute top-0 left-6 w-36 h-48 border-4 ${
                posts[1]?.isExported ? "border-sharpGreen" : "border-primary"
              } rounded-lg overflow-hidden z-30`}
            >
              <img
                className="object-cover w-full h-full"
                src={posts[1]?.thumbnail}
                alt={"video"}
              />
            </div>
            {videoListLength >= 3 && (
              <div
                className={`absolute top-0 left-10 w-36 h-48 border-4  ${
                  posts[2]?.isExported ? "border-sharpGreen" : "border-primary"
                } rounded-lg overflow-hidden z-20`}
              >
                <img
                  className="object-cover w-full h-full"
                  src={posts[2]?.thumbnail}
                  alt={"video"}
                />
              </div>
            )}
            {videoListLength >= 4 && (
              <div className="absolute top-0 left-14 flex flex-row items-center">
                <div
                  className={`relative w-36 h-48 rounded-lg overflow-hidden border-4  ${
                    posts[3]?.isExported
                      ? "border-sharpGreen"
                      : "border-primary"
                  }`}
                >
                  <img
                    className="object-cover w-full h-full"
                    src={posts[3]?.thumbnail}
                    alt={"video"}
                  />
                </div>
                {videoListLength > 4 && (
                  <div className="text-backgroundColor bg-primary py-1 px-2 text-sm rounded-e-md">
                    +{videoListLength - 4}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className="relative z-30 h-48 cursor-pointer"
          onClick={() => {
            if (!bulkDownloadMode) {
              singleItemNavigation();
            }
          }}
        >
          <div
            className={`relative flex flex-row overflow-hidden top-0 left-0 ${
              width ? width : "w-36"
            } h-48 ${
              posts[0]?.isExported ? "border-sharpGreen" : "border-primary"
            } border-4 rounded-lg z-20`}
          >
            {Object.keys(posts[0])
              .filter((key) => key.startsWith("thumbnail"))
              .slice(0, thumbnailsToShow)
              .map((key, i) => (
                <div key={i} className="w-36 h-48 relative">
                  {!isLoaded && (
                    <div className="absolute inset-0 bg-black flex items-center justify-center"></div>
                  )}
                  <img
                    className={`w-full h-full object-cover transition-opacity duration-300 ${
                      isLoaded ? "opacity-100" : "opacity-0"
                    }`}
                    src={posts[0][key]}
                    alt="video"
                    onLoad={() => setIsLoaded(true)}
                    style={{ border: "none" }}
                  />
                </div>
              ))}
          </div>
          <div className="absolute bottom-2 left-2 z-50 flex items-center justify-center bg-secondary rounded-full w-8 h-8 text-white text-xs font-bold">
            {`${Number(posts[0]?.flagged_percentage).toLocaleString("en-GB", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}%` || "N/A"}
          </div>

          {bulkDownloadMode && (
            <div className="absolute top-2 left-2 z-50">
              <input
                type="checkbox"
                id={`checkbox-${posts[0]._id}`}
                className="w-5 h-5 appearance-none border-2 border-primary bg-black rounded-full cursor-pointer checked:bg-primary checked:border-primary"
                onChange={handleCheckboxChange}
                checked={selectedVideos.some(
                  (item) => item._id === posts[0]._id
                )}
              />
              <label
                htmlFor={`checkbox-${posts[0]._id}`}
                className="absolute w-full h-full -top-1 left-0 flex items-center justify-center text-black pointer-events-none"
              >
                {selectedVideos.some((item) => item._id === posts[0]._id) && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </label>
            </div>
          )}

          <div
            className={`w-6 h-7 ${
              posts[0]?.isExported ? "bg-sharpGreen" : "bg-primary"
            } absolute rotate-45 -z-40 rounded-sm ${
              index % 2 === 0 ? "-bottom-2 left-10" : "-top-2 left-6"
            }`}
          ></div>
        </div>
      )}
    </>
  );
};

export default Stackposts;
