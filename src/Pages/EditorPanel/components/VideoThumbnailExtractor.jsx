import React, { useEffect, useRef, useState } from "react";

const VideoThumbnailExtractor = ({
  videoSrc,
  interval = 10,
  onThumbnailsExtracted,
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [thumbnails, setThumbnails] = useState([]);

  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      video.addEventListener("loadeddata", handleLoadedData);
      return () => {
        video.removeEventListener("loadeddata", handleLoadedData);
      };
    }
  }, [videoSrc]);

  const handleLoadedData = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const thumbnailsArray = [];

    for (let time = 0; time < video.duration; time += interval) {
      video.currentTime = time;
      await new Promise((resolve) => {
        video.onseeked = () => {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          thumbnailsArray.push(canvas.toDataURL());
          resolve();
        };
      });
    }

    setThumbnails(thumbnailsArray);
    if (onThumbnailsExtracted) {
      onThumbnailsExtracted(thumbnailsArray);
    }
  };

  return (
    <div>
      <video
        ref={videoRef}
        src={videoSrc}
        style={{ display: "none" }}
        preload="auto"
      />
      <canvas
        ref={canvasRef}
        style={{ display: "none" }}
        width="640"
        height="360"
      />
      
    </div>
  );
};

export default VideoThumbnailExtractor;
