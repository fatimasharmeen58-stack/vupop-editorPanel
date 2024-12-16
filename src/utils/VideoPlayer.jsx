import React, { useEffect, useRef } from "react";

const VideoPlayer = ({ src }) => {
  const playerRef = useRef(null);

  useEffect(() => {
    if (window.jwplayer && playerRef.current) {
      window.jwplayer(playerRef.current).setup({
        file: src,
        width: "100%",
        height: "100%",
        title: "My Video",
      });
    }
  }, [src]);

  return <div ref={playerRef} id="my-video"></div>;
};

export default VideoPlayer;
