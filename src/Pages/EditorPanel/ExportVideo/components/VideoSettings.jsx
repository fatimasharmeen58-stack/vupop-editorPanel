/* eslint-disable react/prop-types */
import { useLocation, useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowDown as ArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp as ArrowUp } from "react-icons/md";
import ReactPlayer from "react-player";
import { useEffect, useRef, useState } from "react";
import { MdOutlineArrowBackIos as ArrowBack } from "react-icons/md";
import { MdOutlineArrowForwardIos as ArrowForward } from "react-icons/md";
import { IoMdStar as StarIcon } from "react-icons/io";
import { IoMdPlay as PlayIcon } from "react-icons/io";
import RangeSlider from "../../components/RangeSlider";
import Trimmer from "../../components/Trimmer";
import TimeLineSlider from "../../components/TimeLineSlider";
import axios from "../../../../axios";

const VideoSettings = ({
  item,
  video,
  setVideoRatio,
  interval,
  setInterval,
  setRotaion,
}) => {
  const navigate = useNavigate();
  const [activeOperation, setActiveOperation] = useState(null);
  const playerRef = useRef(null);
  const [volume, setVolume] = useState(50);
  const [zoom, setZoom] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [cropVideo, setCropVideo] = useState(null);
  const [data, setData] = useState(null);
  let [rating, setRating] = useState(0);
  const [mention, setMention] = useState([]);
  const [views, setViews] = useState(0);

  // console.log(interval);

  useEffect(() => {
    const getVideoData = async () => {
      await axios
        .get(`/post/postWithUserData/${item._id}`)
        .then((res) => {
          console.log(res.data);

          setData(res?.data?.data?.posts);
          res?.data?.data?.posts?.views &&
            setViews(res?.data?.data?.posts?.views.length);
          setRating(res?.data?.data?.rating);
          setMention(res?.data?.data?.mention);
        })
        .catch((err) => {
          console.log("err is", err);
        });
    };
    if (item && item._id) {
      getVideoData();
    }
  }, [item]);

  useEffect(() => {
    setIsPlaying(true);
  }, []);

  const handleBack = () => {
    navigate(-1, { replace: true });
  };

  const handleTimeSelect = (time) => {
    setCurrentTime(time);
    if (playerRef.current) {
      playerRef.current.getInternalPlayer().currentTime = time;
    }
  };

  const getBitrateOptions = () => {
    if (selectedFormat === "Mp4" || selectedFormat === "MXF") {
      return isUHD
        ? Array.from({ length: 16 }, (_, i) => i + 15)
        : Array.from({ length: 6 }, (_, i) => i + 5);
    } else if (selectedFormat === "Avd Dnx" && !isUHD) {
      return [115, 120, 145, 175, 185, 220, 240, 290, 365, 440];
    } else if (selectedFormat === "ProRes" && !isUHD) {
      return [45, 102, 147, 220, 330, 500];
    } else if (selectedFormat === "ProRes" && isUHD) {
      return [170, 360, 540, 730, 1300, 2100];
    }
    return [];
  };

  const handleVolumeChange = (event) => {
    setVolume(event.target.value);
  };

  const handleZoomChange = (event) => {
    setZoom(event.target.value);
  };

  // console.log(video);

  return (
    <>
      <div className="flex flex-row items-center w-full">
        <div className="flex flex-col w-full">
          <div className="grid grid-cols-2 h-96 border-2 border-primary rounded-md overflow-hidden">
            <div className="h-full relative overflow-hidden">
              <ReactPlayer
                url={video}
                ref={playerRef}
                width={"100%"}
                height={"100%"}
                controls={false}
                // light={item.thumbnail}
                playIcon={<PlayIcon className="h-20 w-20 text-primary" />}
                volume={volume / 100}
                playing={isPlaying}
                // muted={true}
                onClick={() => setIsPlaying((prev) => !prev)}
                onEnded={() => setIsPlaying(false)}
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
            <div className="flex flex-col justify-between h-full px-4 py-4">
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-row items-center gap-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img
                      className="object-cover w-full h-full"
                      src={
                        data && data.userId.image
                          ? data.userId.image
                          : "/dummyImages/profileImage.jpg"
                      }
                      alt=""
                    />
                  </div>
                  <p className="text-white text-sm">
                    {data ? data.userId.name : "No username"}
                  </p>
                </div>
                <div className="flex flex-row gap-2 justify-between items-center">
                  <p className="font-Norwester text-sm text-[rgba(255,255,255,0.50)]">
                    Views
                  </p>
                  <p className="text-primary">{views}</p>
                </div>
              </div>

              {/* <div className="space-y-1">
                <p className="font-Norwester text-[rgba(255,255,255,0.50)] text-sm">
                  Title
                </p>
                <p className="text-primary text-sm">Barcelona VS Real Madrid</p>
              </div> */}

              <div className="space-y-1">
                <p className="font-Norwester text-[rgba(255,255,255,0.50)] text-sm">
                  Rating
                </p>
                <div className="flex flex-row gap-1">
                  {rating ? (
                    <>
                      {Array.from(
                        { length: rating ? rating : 0 },
                        (_, index) => (
                          <StarIcon
                            key={index}
                            className="h-6 w-6 text-primary"
                          />
                        )
                      )}
                    </>
                  ) : (
                    <>
                      <p className="text-primary">Nill</p>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-Norwester text-[rgba(255,255,255,0.50)]">
                  Tags
                </p>
                <div className="flex flex-row gap-x-5 gap-y-1 flex-wrap">
                  {data && data?.tags ? (
                    data?.tags.map((item, index) => (
                      <p key={index} className="text-primary">
                        {item}
                      </p>
                    ))
                  ) : (
                    <>
                      <p className="text-primary">Nill</p>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-Norwester text-[rgba(255,255,255,0.50)]">
                  Mentions
                </p>
                <div className="flex flex-row gap-x-5 gap-y-1 flex-wrap">
                  {mention.length > 0 ? (
                    mention?.map((item, index) => (
                      <p key={index} className="text-primary">
                        {item.name}
                      </p>
                    ))
                  ) : (
                    <>
                      <p className="text-primary">Nill</p>
                    </>
                  )}
                </div>
                {/* <p className="text-primary text-sm">Nil</p> */}
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="py-5 flex flex-row items-center justify-evenly flex-1">
              {activeOperation === null ? (
                <>
                  <div className="cursor-pointer">
                    <img
                      src="/icons/portrait.svg"
                      alt="portrait"
                      onClick={() => setVideoRatio("portrait")}
                    />
                  </div>
                  {/* <div className="cursor-pointer">
                    <img
                      src="/icons/default.svg"
                      alt="default"
                      onClick={() => setVideoRatio("default")}
                    />
                  </div> */}
                  <div className="cursor-pointer">
                    <img
                      src="/icons/landscape.svg"
                      alt="landscape"
                      onClick={() => setVideoRatio("landscape")}
                    />
                  </div>

                  {/* rotation */}
                  {/* <div className="cursor-pointer">
                    <img
                      src="/icons/split-right.svg"
                      alt="split-right"
                      onClick={() => {
                        setVideoRatio("rotation")
                        setRotaion((prev) => {
                          if(prev != 3){
                            return prev + 1
                          }else {
                            return 0
                          }
                        })
                        }
                        }
                    />
                  </div> */}
                  {/* <div className="cursor-pointer">
                    <img src="/icons/delete.svg" alt="delete" />
                  </div> */}
                  <div
                    className="cursor-pointer"
                    onClick={() => setActiveOperation("speaker")}
                  >
                    <img src="/icons/speaker.svg" alt="speaker" />
                  </div>
                  {/* <div
                    className="cursor-pointer"
                    onClick={() => setActiveOperation("zoom")}
                  >
                    <img src="/icons/zoom.svg" alt="zoom" />
                  </div> */}
                </>
              ) : activeOperation === "speaker" ? (
                <div className="flex flex-row items-center gap-3">
                  {<p className="font-Norwester">Volume</p>}
                  <div className="bg-primary p-2 rounded-md">
                    <img className="" src="/icons/activeSpeaker.svg" alt="" />
                  </div>
                  <div className="flex flex-row items-center gap-3">
                    <div className="max-w-96 min-w-24">
                      <RangeSlider
                        value={volume}
                        onChange={handleVolumeChange}
                      />
                    </div>
                    <div className="flex flex-row gap-2">
                      <div className="text-sm px-3 py-1 bg-secondary rounded-sm text-center text-white">
                        {volume}%
                      </div>
                      <div className="bg-secondary flex flex-col px-1 items-center justify-center rounded-sm">
                        <ArrowUp
                          className="h-3 w-3 text-primary cursor-pointer"
                          onClick={() =>
                            setVolume((prev) => (prev < 100 ? prev + 5 : prev))
                          }
                        />
                        <ArrowDown
                          className="h-3 w-3 text-primary cursor-pointer"
                          onClick={() =>
                            setVolume((prev) => (prev > 0 ? prev - 5 : prev))
                          }
                        />
                      </div>
                    </div>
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

          {duration !== 0 && (
            <div className="mb-4">
              <div className=" text-white flex flex-row justify-end gap-1 pe-5">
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
              </div>
              <TimeLineSlider
                duration={duration}
                onTimeSelect={handleTimeSelect}
                currentTime={currentTime}
              />
            </div>
          )}

          <div className="w-full my-5">
            <Trimmer duration={duration} setInterval={setInterval} />
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoSettings;
