import { IoMdArrowRoundBack } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";
import VideoSettings from "./components/VideoSettings";
import ExportSettings from "./components/ExportSettings";
import { useEffect, useState } from "react";
import axios from "../../../axios";
import toast from "react-hot-toast";
import { set } from "date-fns";

import Loading from "../../../loader/loader";

const ExportVideo = () => {
  const navigate = useNavigate();
  const locationState = useLocation().state;
  // item = item[0] || item;

  // Provide a default value if state is undefined
  let item = locationState?.item || null;

  // Handle item as an array or object
  if (Array.isArray(item)) {
    item = item[0];
  }

  const [video, setVideo] = useState(null);
  const [key, setKey] = useState("");
  const [portraitVideo, setPortraitVideo] = useState(null);
  const [landscapeVideo, setLandscapeVideo] = useState(null);
  const [videoRatio, setVideoRatio] = useState("portrait");
  const [interval, setInterval] = useState({
    start: 0,
    end: 0,
  });
  const [preSignedVideo, setPreSignedVideo] = useState();
  const [preSignedPortraitVideo, setPreSignedPortraitVideo] = useState();
  const [preSignedLandscapeVideo, setPreSignedLandscapeVideo] = useState();
  const [rotatedVideos, setRotatedVideos] = useState([preSignedVideo]);
  const [rotation, setRotaion] = useState(0);
  const POLLING_INTERVAL = 10000; // Poll every 5 seconds
  const [itemId, setItemId] = useState();
  const [isHD, setIsHD] = useState(false);

  useEffect(() => {
    console.log("item", item)
  },[])

  // console.log(interval);

  useEffect(() => {
    const getPreSignedVideo = async () => {
      const data = {
        key: item?.video,
      };
      const portraitData = {
        key: !isHD ? item?.portraitVideo : item?.portraitVideoUHD,
      };
      const landscapeData = {
        key: !isHD ? item?.landscapeVideo : item?.landscapeVideoUHD,
      };
      try {
        // console.log("in use", item?.video);

        const response = await axios.put("/post/presignedUrl", data);
        const resp = await axios.put("/post/presignedUrl", portraitData);
        const res = await axios.put("/post/presignedUrl", landscapeData);
        // console.log(response);
        setPreSignedVideo(response?.data?.data);
        setPreSignedPortraitVideo(resp?.data?.data);
        setPreSignedLandscapeVideo(res?.data?.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (item?.video) {
      getPreSignedVideo();
    }
  }, [item, isHD]);

  useEffect(() => {
    const changeRatio = async () => {
      // console.log("video ratio is", videoRatio);
      if (videoRatio == "default") {
        setVideo(preSignedVideo);
        // console.log("keyyy", preSignedVideo);
        setKey(item?.video);
      } else if (videoRatio == "portrait") {
        setVideo(portraitVideo);
        setKey(!isHD ? item?.portraitVideo : item?.portraitVideoUHD);
      } else if (videoRatio == "landscape") {
        setVideo(landscapeVideo);
        setKey(!isHD ? item?.landscapeVideo : item?.landscapeVideoUHD);
      } else if (videoRatio == "rotation") {
        let vid = rotatedVideos[rotation];
        // console.log("in rotation",rotatedVideos, vid, "rotation is", rotation)

        setVideo(vid);
      }
    };
    changeRatio();
  }, [videoRatio, rotation, isHD]);

  useEffect(() => {
    setVideo(preSignedPortraitVideo);
    setKey(item?.video);
    setItemId(item?._id);
  }, [preSignedVideo, item]);

  useEffect(() => {
    if (preSignedVideo && preSignedPortraitVideo) {
      setPortraitVideo(preSignedPortraitVideo);
    } else {
      setPortraitVideo(preSignedVideo);
    }
  }, [preSignedVideo]);

  useEffect(() => {
    if (preSignedVideo && preSignedLandscapeVideo) {
      setLandscapeVideo(preSignedLandscapeVideo);
    } else {
      setLandscapeVideo(preSignedVideo);
    }
  }, [preSignedVideo]);

  const handleBack = () => {
    navigate(-1, { replace: true });
  };

  // console.log(video);
  // console.log(isHD);

  return (
    <div className="flex flex-col gap-2 p-4">
      {preSignedLandscapeVideo && preSignedPortraitVideo ? (
        <>
          <div className="flex flex-row items-center justify-start">
            <button
              onClick={handleBack}
              className="text-white text-3xl hover:bg-secondary hover:bg-opacity-50 px-4 py-1 rounded-sm"
            >
              <IoMdArrowRoundBack />
            </button>
          </div>

          <div className="grid grid-cols-2 items-center gap-5 px-6">
            <VideoSettings
              item={item}
              video={video}
              setVideoRatio={setVideoRatio}
              interval={interval}
              setInterval={setInterval}
              setRotaion={setRotaion}
            />
            <ExportSettings
              videoRatio={videoRatio}
              item={item}
              videoo={video}
              intervall={interval}
              keyy={key}
              itemId={itemId}
              setIsHD={setIsHD}
            />
          </div>
        </>
      ) : (
        <div className="p-4 py-60">
          <Loading width="10%" />
        </div>
      )}
    </div>
  );
};

export default ExportVideo;
