import { Link, useNavigate } from "react-router-dom";
import { useMemo } from "react";
/* eslint-disable react/prop-types */
const StackVideos = ({ item, index }) => {
  const { id, posts } = item;
  const videoListLength = posts.length;
  const navigate = useNavigate();
  const linkPage = () => {
    navigate(`gallery/${index + 1}`, { state: { item } });
  };

  // console.log(posts);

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
              <div className="absolute top-0 left-0 w-36 h-48 border-4 border-primary rounded-lg overflow-hidden z-40">
                <img
                  className="object-cover w-full h-full"
                  src={posts[0]?.thumbnail}
                  alt={"video"}
                />
              </div>
              <div
                className={`w-5 h-16 bg-primary absolute rotate-45 rounded-sm ${
                  index % 2 === 0 ? "-bottom-4 left-12" : "-top-4 left-6"
                }`}
              ></div>
            </div>
            <div className="absolute top-0 left-6 w-36 h-48 border-4 border-primary rounded-lg overflow-hidden z-30">
              <img
                className="object-cover w-full h-full"
                src={posts[1]?.thumbnail}
                alt={"video"}
              />
            </div>
            {videoListLength >= 3 && (
              <div className="absolute top-0 left-10 w-36 h-48 border-4 border-primary rounded-lg overflow-hidden z-20">
                <img
                  className="object-cover w-full h-full"
                  src={posts[2]?.thumbnail}
                  alt={"video"}
                />
              </div>
            )}
            {videoListLength >= 4 && (
              <div className="absolute top-0 left-14 flex flex-row items-center">
                <div className="relative w-36 h-48 rounded-lg overflow-hidden border-4 border-primary">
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
          className="relative z-30 w-36 h-48 cursor-pointer"
          onClick={linkPage}
        >
          <div className="absolute top-0 left-0 w-36 h-48 border-4 border-primary rounded-lg overflow-hidden z-20">
            <img
              className="object-cover w-full h-full"
              src={posts[0]?.thumbnail}
              alt={"video"}
            />
          </div>
          <div
            className={`w-5 h-16 bg-primary absolute rotate-45 rounded-sm ${
              index % 2 === 0 ? "-bottom-4 left-12" : "-top-4 left-6"
            }`}
          ></div>
        </div>
      )}
    </>
  );
};

export default StackVideos;
