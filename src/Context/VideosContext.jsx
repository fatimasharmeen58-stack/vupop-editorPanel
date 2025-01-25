import React, { createContext, useState } from "react";

export const VideosContext = createContext();

export const VideosProvider = ({ children }) => {
  const [postItems, setPostItems] = useState([]);
  const [pageNum, setPageNum] = useState();
  const [zoom, setZoom] = useState();
  const [queryParams, setQueryParams] = useState({});
  const [pages, setPages] = useState(1);
  const [videos, setVideos] = useState(null);

  return (
    <VideosContext.Provider
      value={{
        postItems,
        setPostItems,
        pageNum,
        setPageNum,
        zoom,
        setZoom,
        queryParams,
        setQueryParams,
        pages,
        setPages,
        videos,
        setVideos,
      }}
    >
      {children}
    </VideosContext.Provider>
  );
};
