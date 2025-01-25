import { IoMdArrowRoundBack } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";
import VideoSettings from "./components/VideoSettings";
import ExportSettings from "./components/ExportSettings";
import { useEffect, useState } from "react";
import axios from "../../../axios";
import toast from "react-hot-toast";
import { set } from "date-fns";
import Loading from "../../../loader/loader";

const ExportBulkVideos = () => {
  const navigate = useNavigate();
  const { items } = useLocation().state;
  const [videos, setVideos] = useState([]);
  const [portraitVideos, setPortraitVideos] = useState([]);
  const [keys, setKeys] = useState([]);
  const [landscapeVideos, setLandscapeVideos] = useState([]);
  const [videoRatios, setVideoRatios] = useState(
    Array(items.length).fill("portrait")
  );
  const [intervals, setIntervals] = useState(
    Array(items.length).fill({ start: 0, end: 0 })
  );
  const [rotations, setRotations] = useState(Array(items.length).fill(0));
  const [preSignedVideos, setPreSignedVideos] = useState([]);
  const [preSignedPortraitVideos, setPreSignedPortraitVideos] = useState([]);
  const [preSignedLandscapeVideos, setPreSignedLandscapeVideos] = useState([]);
  const [rotatedVideos, setRotatedVideos] = useState(preSignedVideos);
  const [itemIds, setItemIds] = useState();
  const POLLING_INTERVAL = 10000;
  const [isHD, setIsHD] = useState(false);

  // console.log(items);

  useEffect(() => {
    const getPreSignedVideos = async () => {
      const promises = items.map(async (item, index) => {
        const data = { key: item.video };
        const portraitData = {
          key: !isHD ? item.portraitVideo : item?.portraitVideoUHD,
        };
        const landscapeData = {
          key: !isHD ? item.landscapeVideo : item?.landscapeVideoUHD,
        };

        try {
          const [response, resp, res] = await Promise.all([
            axios.put("/post/presignedUrl", data),
            axios.put("/post/presignedUrl", portraitData),
            axios.put("/post/presignedUrl", landscapeData),
          ]);

          setPreSignedVideos((prev) => {
            const newVideos = [...prev];
            newVideos[index] = response.data.data;
            return newVideos;
          });
          setPreSignedPortraitVideos((prev) => {
            const newPortraits = [...prev];
            newPortraits[index] = resp.data.data;
            return newPortraits;
          });
          setPreSignedLandscapeVideos((prev) => {
            const newLandscapes = [...prev];
            newLandscapes[index] = res.data.data;
            return newLandscapes;
          });
        } catch (err) {
          console.error(
            `Error fetching pre-signed URLs for item ${index}`,
            err
          );
        }
      });
      await Promise.all(promises);
    };
    if (items) {
      getPreSignedVideos();
    }
  }, [items, isHD]);

  useEffect(() => {
    const updatedVideosAndKeys = items.map((item, index) => {
      let video;
      let key;

      if (videoRatios[index] === "default") {
        video = preSignedVideos[index];
        key = item?.video;
      } else if (videoRatios[index] === "portrait") {
        video = preSignedPortraitVideos[index] || preSignedVideos[index];
        key = !isHD ? item.portraitVideo : item?.portraitVideoUHD;
      } else if (videoRatios[index] === "landscape") {
        video = preSignedLandscapeVideos[index] || preSignedVideos[index];
        key = !isHD ? item.landscapeVideo : item?.landscapeVideoUHD;
      } else if (videoRatios[index] === "rotation") {
        video = rotatedVideos[index] || preSignedVideos[index];
        key = item?.video;
      } else {
        video = preSignedVideos[index];
        key = item?.video;
      }

      return { video, key };
    });

    const updatedVideos = updatedVideosAndKeys.map(({ video }) => video);
    const updatedKeys = updatedVideosAndKeys.map(({ key }) => key);

    setVideos(updatedVideos);
    setKeys(updatedKeys);
  }, [
    videoRatios,
    preSignedVideos,
    preSignedPortraitVideos,
    preSignedLandscapeVideos,
    rotatedVideos,
    items,
  ]);

  useEffect(() => {
    setVideos(preSignedPortraitVideos);
    setKeys(items?.map((item) => item.video));
    setItemIds(items?.map((item) => item._id));
  }, [items, preSignedVideos]);

  useEffect(() => {
    setPortraitVideos(preSignedPortraitVideos);
  }, [preSignedPortraitVideos]);

  // useEffect(() => {
  //   const rotateVideo = async (video, rotation) => {
  //     try {
  //       const res = await axios.put(`/format/rotateVideo`, { file: video, rotation });
  //       console.log("Rotated video is", res.data);
  //       setRotatedVideos(prev => [...prev, res.data.data]);
  //       setVideoRatio("rotation");
  //     } catch (err) {
  //       toast.error("Error occurred in rotating video");
  //       console.error('Error:', err); // Log the error for debugging
  //     }
  //   };

  //   const processRotation = async () => {
  //     if (item && item.video) {
  //       for (let rotation = 90; rotation <= 270; rotation += 90) {
  //         await rotateVideo(item.video, rotation);
  //       }
  //     }
  //   };
  //   if(item && item.video){
  //     setRotatedVideos([item.video])
  //   processRotation();
  //   }
  // }, [item]);

  // useEffect(() => {
  //   // const Portrait = async (video) => {
  //   //   try {
  //   //     const res = await axios.put(`format/changeToPortrait`, { file: video });
  //   //     console.log("portrait video is", res.data)
  //   //       setPortraitVideo(res.data.data);
  //   //   } catch (err) {
  //   //     toast.error("Error occurred in converting video to landscape");
  //   //     setPortraitVideo(res.data.videoUrl);
  //   //   }
  //   // };

  //   if (item.video && item.portraitVideo) {
  //     setPortraitVideo(item.portraitVideo);
  //   } else {
  //     setPortraitVideo(item.video);
  //   }
  // }, [item.video]);

  // useEffect(() => {
  //   // const Landscape = async (video) => {
  //   //   try {
  //   //     const res = await axios.put(`format/changeToLandscape`, {
  //   //       file: video,
  //   //     });

  //   //     console.log("landscpe video is", res.data)
  //   //       setLandscapeVideo(res.data.data);

  //   //   } catch (err) {
  //   //     toast.error("Error occurred in converting video to landscape");
  //   //     setLandscapeVideo(video);
  //   //   }
  //   // };

  //   if (item.video && item.landscapeVideo) {
  //     setLandscapeVideo(item.landscapeVideo);
  //   } else {
  //     setLandscapeVideo(item.video);
  //   }
  // }, [item.video]);

  useEffect(() => {
    setLandscapeVideos(preSignedLandscapeVideos);
  }, [preSignedLandscapeVideos]);

  const handleBack = () => {
    navigate(-1, { replace: true });
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      {preSignedLandscapeVideos.length && preSignedPortraitVideos.length ? (
        <>
          <div className="flex flex-row items-center justify-start">
            <button
              onClick={handleBack}
              className="text-white text-3xl hover:bg-secondary hover:bg-opacity-50 px-4 py-1 rounded-sm"
            >
              <IoMdArrowRoundBack />
            </button>
          </div>

          <div className="grid grid-cols-2 items-start gap-16 px-6">
            {items.map((item, index) => (
              <VideoSettings
                key={item._id}
                item={item}
                video={videos[index]}
                setVideoRatio={(ratio) => {
                  setVideoRatios((prev) => {
                    const newRatios = [...prev];
                    newRatios[index] = ratio;
                    return newRatios;
                  });
                }}
                interval={intervals[index]}
                setInterval={(interval) => {
                  setIntervals((prev) => {
                    const newIntervals = [...prev];
                    newIntervals[index] = interval;
                    return newIntervals;
                  });
                }}
                setRotaion={(rotation) => {
                  setRotations((prev) => {
                    const newRotations = [...prev];
                    newRotations[index] = rotation;
                    return newRotations;
                  });
                }}
              />
            ))}
          </div>

          {/* Single ExportSettings component for all items */}
          <div className="mt-4">
            <ExportSettings
              items={items}
              videoo={videos}
              intervall={intervals}
              keys={keys}
              itemIds={itemIds}
              setIsHD={setIsHD}
              videoRatios={videoRatios}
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

export default ExportBulkVideos;
