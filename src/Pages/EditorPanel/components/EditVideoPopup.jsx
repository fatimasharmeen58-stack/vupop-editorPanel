/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { MdOutlineArrowBackIos as ArrowBack } from "react-icons/md";
import { MdOutlineArrowForwardIos as ArrowForward } from "react-icons/md";
import { IoMdStar as StarIcon } from "react-icons/io";
import ReactPlayer from "react-player";
import { IoMdPlay as PlayIcon } from "react-icons/io";
import RangeSlider from "./RangeSlider";
import { MdOutlineKeyboardArrowDown as ArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp as ArrowUp } from "react-icons/md";
import TimeLineSlider from "./TimeLineSlider";
import Trimmer from "./Trimmer";
import axios from "../../../axios";
import { useParams } from "react-router-dom";

import Loading from "../../../loader/loader";

const EditVideoPopup = ({
  closeEditModal,
  openExportModal,
  item,
  setVideoUrl,
  setFileDuration,
}) => {
  const [id] = useState(useParams());
  const [showInfo, setShowInfo] = useState(false);
  const [activeOperation, setActiveOperation] = useState(null);
  const [volume, setVolume] = useState(50);
  const [zoom, setZoom] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const videoSrc = "/videos/video1.mp4";
  const playerRef = useRef(null);
  const [loader, setLoader] = useState(false);
  const [interval, setInterval] = useState({
    start: 0,
    end: 0,
  });
  const [cropVideo, setCropVideo] = useState(null);

  const handleTimeSelect = (time) => {
    setCurrentTime(time);
    if (playerRef.current) {
      playerRef.current.getInternalPlayer().currentTime = time;
    }
  };

  const handleVolumeChange = (event) => {
    setVolume(event.target.value);
  };

  const handleZoomChange = (event) => {
    setZoom(event.target.value);
  };

  useEffect(() => {
    // Add no-scroll class to body when component mounts
    document.body.classList.add("no-scroll");
    // Remove no-scroll class from body when component unmounts
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);
  const handleExport = () => {
    let start = interval.start;
    let duration = interval.end.toFixed(1);
    // setFileDuration(duration)
    // console.log("start and duration are", start, " ", duration, "params", id);
    // console.log(item)
    getVideos(start, duration);
  };

  const getVideos = async (start, duration) => {
    setLoader(true);
    await axios
      .get(`/clip/trimmedVideo/${item._id}/${start}/${duration}`)
      .then((res) => {
        // console.log("data is", res?.data);
        // if(res.data){
        setVideoUrl(res?.data?.videoUrl);
        setFileDuration(res?.data?.duration);
        setLoader(false);
        // setVideos(res?.data?.data?.groups)
        openExportModal();
        // }
      })
      .catch((err) => {
        console.log("err is", err);
        setLoader(false);
        // setLoader(false)
        //   setError(err.response.data.data.error);
      });
  };

  return (
    <div
      tabIndex="-1"
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
    >
      <div className="p-4 w-full max-w-2xl max-h-full overflow-scroll scrollbar-hide">
        <div className="rounded-md shadow bg-[rgba(0,0,0,0.80)] border-2 border-[rgba(255,255,255,0.10)] relative">
          {!loader ? (
            <>
              <div className="absolute -top-4 -right-4">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="text-backgroundColor bg-primary rounded-full text-sm w-8 h-8 inline-flex justify-center items-center"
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
                      strokeWidth="3"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>

              <div className="p-6 pb-0 flex flex-col items-center">
                <div className="flex flex-row items-center">
                  <div className="flex flex-col">
                    <div className="flex flex-row items-center h-96 border-2 border-primary rounded-md overflow-hidden">
                      <div className="w-60 h-full relative overflow-hidden">
                        
                        <ReactPlayer
                          url={item.video}
                          ref={playerRef}
                          width={"100%"}
                          height={"100%"}
                          controls={false}
                          light={item?.thumbnail}
                          playIcon={
                            <PlayIcon className="h-20 w-20 text-primary" />
                          }
                          volume={volume / 100}
                          playing={isPlaying}
                          onClick={() => setIsPlaying((prev) => !prev)}
                          onDuration={(val) => {
                            setDuration(val);
                            setInterval({
                              start: 0,
                              end: val,
                            });
                          }}
                          onProgress={({ playedSeconds }) => {
                            setCurrentTime(playedSeconds);

                            const intervalStartTime = interval.start;
                            const intervalEndTime = interval.end;

                            // If the current time is outside the interval, pause the video
                            if (
                              playedSeconds < intervalStartTime ||
                              playedSeconds > intervalEndTime
                            ) {
                              setIsPlaying(false);
                              // Optionally, seek back to the start of the interval
                              playerRef.current.seekTo(intervalStartTime);
                            }
                          }}
                        />
                      </div>
                      {showInfo && (
                        <div className="flex flex-col justify-between w-80 h-full px-4 py-4">
                          <div className="flex flex-row justify-between items-center">
                            <div className="flex flex-row items-center gap-2">
                              <div className="w-10 h-10 rounded-full overflow-hidden">
                                <img
                                  className="object-cover w-full h-full"
                                  src="/dummyImages/profileImage.jpg"
                                  alt=""
                                />
                              </div>
                              <p className="text-white text-sm">Andy william</p>
                            </div>
                            <div className="flex flex-row gap-2 justify-between items-center">
                              <p className="font-Norwester text-sm text-[rgba(255,255,255,0.50)]">
                                Veiws
                              </p>
                              <p className="text-primary">700k</p>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="font-Norwester text-[rgba(255,255,255,0.50)] text-sm">
                              Title
                            </p>
                            <p className="text-primary text-sm">
                              Barcelona VS Real Madrid
                            </p>
                          </div>

                          <div className="space-y-1">
                            <p className="font-Norwester text-[rgba(255,255,255,0.50)] text-sm">
                              Rating
                            </p>
                            <div className="flex flex-row gap-1">
                              {[1, 2, 3, 4, 5].map((item, index) => (
                                <StarIcon
                                  key={index}
                                  className="h-6 w-6 text-primary"
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="font-Norwester text-[rgba(255,255,255,0.50)]">
                              Tags
                            </p>
                            <div className="flex flex-row gap-x-5 gap-y-1 flex-wrap">
                              {[
                                "#Football",
                                "#Barcelona",
                                "#RealMadrid",
                                "#Football",
                              ].map((item, index) => (
                                <p key={index} className="text-primary">
                                  {item}
                                </p>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="font-Norwester text-[rgba(255,255,255,0.50)] text-sm">
                              Mention
                            </p>
                            <p className="text-primary text-sm">Nil</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-row items-center justify-between">
                      <div className="py-5 flex flex-row items-center justify-evenly flex-1">
                        {activeOperation === null ? (
                          <>
                            <div className="cursor-pointer">
                              <img
                                src="/icons/split-left.svg"
                                alt="split-left"
                              />
                            </div>
                            <div className="cursor-pointer">
                              <img src="/icons/split.svg" alt="split" />
                            </div>
                            <div className="cursor-pointer">
                              <img
                                src="/icons/split-right.svg"
                                alt="split-right"
                              />
                            </div>
                            <div className="cursor-pointer">
                              <img src="/icons/delete.svg" alt="delete" />
                            </div>
                            <div
                              className="cursor-pointer"
                              onClick={() => setActiveOperation("speaker")}
                            >
                              <img src="/icons/speaker.svg" alt="speaker" />
                            </div>
                            <div
                              className="cursor-pointer"
                              onClick={() => setActiveOperation("zoom")}
                            >
                              <img src="/icons/zoom.svg" alt="zoom" />
                            </div>
                          </>
                        ) : activeOperation === "speaker" ? (
                          <div className="flex flex-row items-center gap-3">
                            {showInfo && (
                              <p className="font-Norwester">Volume</p>
                            )}
                            <div className="bg-primary p-2 rounded-md">
                              <img
                                className=""
                                src="/icons/activeSpeaker.svg"
                                alt=""
                              />
                            </div>
                            <div className="flex flex-row items-center gap-3">
                              <div className="max-w-96 min-w-24">
                                <RangeSlider
                                  value={volume}
                                  onChange={handleVolumeChange}
                                />
                              </div>
                              {showInfo && (
                                <div className="flex flex-row gap-2">
                                  <div className="text-sm px-3 py-1 bg-secondary rounded-sm text-center">
                                    {volume}%
                                  </div>
                                  <div className="bg-secondary flex flex-col px-1 items-center justify-center rounded-sm">
                                    <ArrowUp
                                      className="h-3 w-3 text-primary cursor-pointer"
                                      onClick={() =>
                                        setVolume((prev) =>
                                          prev < 100 ? prev + 5 : prev
                                        )
                                      }
                                    />
                                    <ArrowDown
                                      className="h-3 w-3 text-primary cursor-pointer"
                                      onClick={() =>
                                        setVolume((prev) =>
                                          prev > 0 ? prev - 5 : prev
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : activeOperation === "zoom" ? (
                          <div className="flex flex-row items-center gap-3">
                            {showInfo && <p className="font-Norwester">Zoom</p>}
                            <div className="bg-primary p-2 rounded-md">
                              <img
                                className=""
                                src="/icons/activeZoom.svg"
                                alt=""
                              />
                            </div>
                            <div className="flex flex-row items-center gap-3">
                              <div className="max-w-96 min-w-24">
                                <RangeSlider
                                  value={zoom}
                                  onChange={handleZoomChange}
                                />
                              </div>
                              {showInfo && (
                                <div className="flex flex-row gap-2">
                                  <div className="text-sm px-3 py-1 bg-secondary rounded-sm text-center">
                                    {zoom}%
                                  </div>
                                  <div className="bg-secondary flex flex-col px-1 items-center justify-center rounded-sm">
                                    <ArrowUp
                                      className="h-3 w-3 text-primary cursor-pointer"
                                      onClick={() =>
                                        setZoom((prev) =>
                                          prev < 100 ? prev + 5 : prev
                                        )
                                      }
                                    />
                                    <ArrowDown
                                      className="h-3 w-3 text-primary cursor-pointer"
                                      onClick={() =>
                                        setZoom((prev) =>
                                          prev > 0 ? prev - 5 : prev
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : null}
                      </div>
                      {activeOperation && (
                        <button
                          className="bg-primary text-secondary px-3 py-1 rounded text-sm font-semibold"
                          onClick={() => setActiveOperation(null)}
                        >
                          Done
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="text-backgroundColor bg-primary rounded-e-md px-2 py-1 cursor-pointer">
                    {showInfo ? (
                      <ArrowBack
                        className="h-6 w-6"
                        onClick={() => setShowInfo(false)}
                      />
                    ) : (
                      <ArrowForward
                        className="h-6 w-6"
                        onClick={() => setShowInfo(true)}
                      />
                    )}
                  </div>
                </div>
              </div>
              {duration !== 0 && (
                <div className="w-full mb-4">
                  <p className=" text-white flex flex-row justify-end gap-1 pe-5">
                    <p>
                      {Math.floor(currentTime / 60)}:
                      {Math.floor(currentTime % 60)
                        .toString()
                        .padStart(2, "0")}
                    </p>
                    <p>-</p>
                    <p>
                      {Math.floor(duration / 60)}:
                      {Math.floor(duration % 60)
                        .toString()
                        .padStart(2, "0")}
                    </p>
                  </p>
                  <TimeLineSlider
                    duration={duration}
                    onTimeSelect={handleTimeSelect}
                    currentTime={currentTime}
                  />
                </div>
              )}

              {/* {duration > 0 && ( */}
              <div>
                <div className="w-full my-5">
                  <Trimmer duration={duration} setInterval={setInterval} />
                </div>
                <div className="flex flex-row justify-end items-center p-3 pt-0">
                  <button
                    onClick={handleExport}
                    color="primary"
                    className="bg-primary font-medium rounded-md text-sm px-7 py-1.5 capitalize text-backgroundColor cursor-pointer"
                  >
                    Export
                  </button>
                </div>
              </div>
              {/* )} */}
            </>
          ) : (
            <div className="p-4 py-60">
              <Loading width="10%" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditVideoPopup;
