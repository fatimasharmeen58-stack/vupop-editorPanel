import React, { createContext, useState } from "react";

export const VideosContext = createContext();

export const VideosProvider = ({ children }) => {
  const [postItems, setPostItems] = useState([]);
  const [pageNum, setPageNum] = useState();
  const [zoom, setZoom] = useState();

  return (
    <VideosContext.Provider
      value={{ postItems, setPostItems, pageNum, setPageNum, zoom, setZoom }}
    >
      {children}
    </VideosContext.Provider>
  );
};
