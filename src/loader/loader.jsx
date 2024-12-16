import React, { useEffect, useRef } from "react";
import Lottie from "lottie-web";
import loaderData from "./loader.json";

const Loading = ({ loader, width }) => {
  const loaderContainerRef = useRef(null);

  useEffect(() => {
    if (loaderContainerRef.current) {
      Lottie.loadAnimation({
        container: loaderContainerRef.current,
        renderer: "svg",
        animationData: loaderData,
      });
    }
  }, [loader]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "20vh",
      }}
    >
      <div ref={loaderContainerRef} style={{ width: width }}></div>
    </div>
  );
};

export default Loading;
