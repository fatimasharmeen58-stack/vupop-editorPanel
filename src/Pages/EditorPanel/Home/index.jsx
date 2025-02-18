import { useEffect, useState, useRef, useCallback, useContext } from "react";
import Scroller from "./components/Scroller";
import axios from "../../../axios";
import { useOutletContext } from "react-router-dom";
import Zoomer from "../../../components/Zoomer";
import { FaDownload } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEditors } from "../../../Context/EditorContext";
import Loading from "../../../loader/loader";
import { VideosContext } from "../../../Context/VideosContext";
import CommunityChat from "/icons/community-chat.svg"

function Home() {
  const [
    area,
    username,
    mention,
    tags,
    timeRange,
    faceCam,
    proximity,
    rating,
    vidLoading,
    setVidLoading,
  ] = useOutletContext();
  const {
    postItems,
    setPostItems,
    pageNum,
    setPageNum,
    zoom,
    setZoom,
    pages,
    setPages,
    videos,
    setVideos,
    filterApplied,
    setFilterApplied,
  } = useContext(VideosContext);
  const {
    managerName,
    setManagerName,
    managerLogo,
    setManagerLogo,
    tier,
    setTier,
  } = useEditors();
  const editorId = localStorage.getItem("editorId");
  const [zoomLevel, setZoomLevel] = useState(1.75);
  const [loading, setLoading] = useState(false);
  const [bulkDownloadMode, setBulkDownloadMode] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [showDownloads, setShowDownloads] = useState(false);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState();
  const [showCommunityChat, setShowCommunityChat] = useState(false)
  const navigate = useNavigate();
  const observerRef = useRef(null);
  const zoomLevelRef = useRef(zoomLevel);
  const filterStateRef = useRef({});
  const queryStringRef = useRef("");
  const isFirstRender = useRef(true);
  const isNavigatedBack = useRef(false);
  

  const toggleCommunityChat = () => {
    setShowCommunityChat(true)
  }

  const toggleBulkDownload = () => {
    setShowDownloads(true);
    setBulkDownloadMode(true);
  };

  const handleVideoSelection = (video) => {
    setSelectedVideos((prevSelected) => {
      const isAlreadySelected = prevSelected.some(
        (item) => item._id === video._id
      );
      if (isAlreadySelected) {
        return prevSelected.filter((item) => item._id !== video._id);
      } else {
        return [...prevSelected, video];
      }
    });
  };

  useEffect(() => {
    if(showCommunityChat == true){
    navigate(`communityChat`);
    }
  }, [showCommunityChat])

  const downloadSelectedVideos = () => {
    if (selectedVideos?.length == 0) {
      toast.error("Please select atleast 1 video to download");
    } else if (selectedVideos?.length == 1) {
      navigate(`gallery/1/exportVideo`, {
        state: { item: selectedVideos },
      });
    } else if (selectedVideos?.length > 4) {
      toast.error(
        "Alert! Maximum 4 videos in bulk can be downloaded at a time"
      );
    } else {
      navigate(`exportBulkVideos`, {
        state: { items: selectedVideos },
      });
    }
  };

  useEffect(() => {
    const getMyTier = async () => {
      try {
        const response = await axios.get(
          `/subscriptionPlan/getMyTier?editor=${editorId}`
        );
        // console.log(response);
        setTier(response?.data?.data?.subscriptionPlan?.name);
        localStorage.setItem(
          "tier",
          response?.data?.data?.subscriptionPlan?.name
        );
      } catch (err) {
        console.log(err);
      }
    };
    getMyTier();
  }, [editorId]);

  const getZoomLevelParams = (zoomLevel) => {
    // console.log("zoom level", zoomLevel);

    if (zoomLevel === 1.75) {
      // console.log("adil");
      setLimit(5);
      return { day: true };
    } else if (zoomLevel < 1.75 && zoomLevel >= 1.5) {
      // console.log("adil1");
      setLimit(5);
      return { week: true };
    } else if (zoomLevel < 1.5 && zoomLevel >= 1.25) {
      // console.log("adil2");
      setLimit(5);

      return { month: true };
    } else if (zoomLevel < 1.25 && zoomLevel >= 1) {
      // console.log("adil3");
      setLimit(5);

      return { year: true };
    } else if (zoomLevel > 1.75 && zoomLevel <= 2) {
      // console.log("adil5");
      setLimit(5);

      return { halfhour: true };
    } else if (zoomLevel > 2 && zoomLevel <= 2.25) {
      // console.log("adil6");
      setLimit(5);

      return { min5: true };
    } else if (zoomLevel > 2.25) {
      // console.log("adil6");
      setLimit(4);

      return { sec: true };
    }
  };

  const getFilteredVideo = async (params) => {
    if (vidLoading) return;
    setVidLoading(true);
    const queryString = new URLSearchParams(params).toString();
    const newArea = area[0] || false;
    const timeValue = timeRange?.time || false;
    const dateValue = timeRange?.date || false;
    const hasZoomLevelChanged = zoomLevelRef.current !== zoomLevel;
    const hasQueryStringChanged = queryStringRef.current !== queryString;
    if (
      hasZoomLevelChanged ||
      hasQueryStringChanged ||
      isNavigatedBack.current
    ) {
      setVideos([]);
      zoomLevelRef.current = zoomLevel;
      queryStringRef.current = queryString;
      isNavigatedBack.current = false;
    }

    try {
      setFilterApplied(false);
      const res = await axios.get(
        `/post/searchPostt/?editor=${editorId}&${queryString}&username=${username}&date[0]=${dateValue ? dateValue[0] : ""
        }&date[1]=${dateValue ? dateValue[1] : ""}&time[0]=${timeValue ? timeValue[0] : ""
        }&time[1]=${timeValue ? timeValue[1] : ""}&tags=${encodeURIComponent(
          tags
        )}&mention=${mention}&rating=${rating}&area[0]=${newArea}&proximity=${proximity}&limit=${limit}&page=${pages}`
      );
      // console.log(res?.data);

      const newVideos =
        res.data.data.posts.map((post) => ({
          ...post,
          page: pages,
        })) || [];

      setVideos((prevVideos) =>
        hasZoomLevelChanged || hasQueryStringChanged
          ? newVideos
          : [...prevVideos, ...newVideos]
      );
      setManagerName(res?.data?.data?.managerDetails?.name);
      setManagerLogo(res?.data?.data?.managerDetails?.logo);
      localStorage.setItem(
        "managerLogo",
        res?.data?.data?.managerDetails?.logo
      );
      localStorage.setItem(
        "managerName",
        res?.data?.data?.managerDetails?.name
      );
      setTotalPages(res?.data?.data?.totalPages);
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setVidLoading(false);
    }
  };

  const handleZoomChange = () => {
    const params = getZoomLevelParams(zoomLevel);
    // console.log(params, pages);
    getFilteredVideo(params);
  };

  const handleIntersection = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !vidLoading && pages < totalPages) {
        const lastVisibleIndex = Number(entry.target.dataset.id);
        // console.log("Intersected index:", lastVisibleIndex);
        if (lastVisibleIndex >= videos.length - 5) {
          setPages((prevPage) => prevPage + 1);
        }
      }
    },
    [vidLoading, pages, totalPages, videos]
  );

  useEffect(() => {
    if (observerRef.current instanceof IntersectionObserver) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    });

    observerRef.current = observer;

    const lastVideoElement = document.querySelector(".video-card:last-child");
    if (lastVideoElement) {
      observer.observe(lastVideoElement);
    }

    return () => {
      if (observerRef.current instanceof IntersectionObserver) {
        observerRef.current.disconnect();
      }
    };
  }, [videos, handleIntersection]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const hasZoomLevelChanged = zoomLevelRef.current !== zoomLevel;
    const filters = {
      username,
      mention,
      tags,
      timeRange,
      faceCam,
      rating,
      area,
      proximity,
    };

    const filtersChanged = Object.entries(filters).some(
      ([key, value]) => filterStateRef.current[key] !== value
    );

    const allFiltersCleared = Object.values(filters).every((value) => {
      if (Array.isArray(value)) return value.length === 0;
      return !value;
    });

    if (allFiltersCleared) {
      setVideos([]);
      setPages(1);
      filterStateRef.current = filters;
      handleZoomChange();
      return;
    }

    if (filtersChanged || hasZoomLevelChanged) {
      setPages(1);
      setVideos([]);
      filterStateRef.current = filters;
      zoomLevelRef.current = zoomLevel;
      handleZoomChange();
    }

    // handleZoomChange();
  }, [
    username,
    mention,
    tags,
    timeRange,
    faceCam,
    rating,
    zoomLevel,
    area,
    proximity,
    pages,
  ]);

  useEffect(() => {
    if (!isFirstRender.current && pages > 1) {
      handleZoomChange();
    }
  }, [pages]);

  useEffect(() => {
    return () => {
      setPages(1);
      isNavigatedBack.current = true;
    };
  }, []);

  const handleCancelClick = () => {
    setSelectedVideos([]);
    setBulkDownloadMode(false);
    setShowDownloads(false);
  };

  // console.log(videos);
  // console.log(pages);
  // console.log(videos);

  // useEffect(() => {console.log("pages", pages  , "totalpages", totalPages)}, [pages])

  //overflow-y-auto scrollbar-hide
  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-start mb-6">
          <div className="space-y-2 md:pl-8">
            <p className="text-[12px] text-gray-400">Working on</p>
            <div className="flex flex-row items-center space-x-2">
              {!vidLoading ? (
                <img
                  src={managerLogo}
                  className="w-12 h-12 object-cover rounded-full"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-primary flex justify-center items-center">
                  <svg
                    className="w-5 h-5 animate-spin text-black"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6l4 2m-8 2v-6l-4-2m6 6l6-6m0 0L6 6"
                    />
                  </svg>
                </div>
              )}
              <p className="text-lg">{managerName}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end mb-6 space-x-4">
        {/* <button
              onClick={()=>setPages(totalPages)}
              // disabled={vidLoading}
              className="items-center flex p-2 rounded-lg font-semibold border border-primary text-primary hover:bg-primary hover:text-black"
            >
              
              Scroll To End
            </button> */}
          {tier !== "Social Tier" && (
            <button
              onClick={toggleBulkDownload}
              disabled={vidLoading}
              className="items-center flex p-2 rounded-lg font-semibold border border-primary text-primary hover:bg-primary hover:text-black"
            >
              <FaDownload className="mr-2" />
              Bulk Download
            </button>
          )}
          <div className="p-6">
            <Zoomer
              zoomLevel={zoomLevel}
              setZoomLevel={setZoomLevel}
              setPages={setPages}
              loading={vidLoading}
            />
          </div>
        </div>
      </div>
      {/* community chats */}
      <div className="flex justify-end pr-8">
        <button
          onClick={toggleCommunityChat}
          disabled={vidLoading}
          className="items-center flex p-2 rounded-lg font-semibold border border-primary text-black bg-primary hover:bg-black hover:text-primary"
        >
          Community
          <img src="/icons/community-chat.svg" className="w-5 ml-2" alt="" />
        </button>
      </div>

      {vidLoading && pages === 1 ? (
        <div className="w-full h-[80vh]">
          <Loading width="10%" />
        </div>
      ) : (
        <div className="w-full">
          <header className="px-4 w-full md:pt-10">
            {videos?.length === 0 && !vidLoading ? (
              !filterApplied && (
                <p className="text-red-600 text-center font-bold">
                  No Posts Found
                </p>
              )
            ) : (
              <Scroller
                zoomLevel={zoomLevel}
                items={videos}
                loading={vidLoading}
                bulkDownloadMode={bulkDownloadMode}
                handleVideoSelection={handleVideoSelection}
                selectedVideos={selectedVideos}
                pages={pages}
                setPages={setPages}
                totalPages={totalPages}
                observerRef={observerRef}
              />
            )}
          </header>
          {selectedVideos.length >= 0 && showDownloads && (
            <div className="fixed bottom-0 left-0 w-full py-4 flex justify-center z-40">
              <div className="bg-secondary p-4 rounded-lg w-72 border-2 space-y-4 border-gray-400 flex items-center flex-col space-x-4">
                <p className="text-white">
                  {selectedVideos.length} Clips Selected
                </p>
                <div className="flex items-center justify-between space-x-4 w-full">
                  <button
                    onClick={handleCancelClick}
                    className="bg-gray-700 text-white p-2 rounded-lg w-1/3"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={downloadSelectedVideos}
                    className="bg-primary p-2 rounded-lg text-black font-semibold w-3/5"
                  >
                    Download Selected
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;