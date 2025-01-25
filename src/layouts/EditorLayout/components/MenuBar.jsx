import { useEffect, useRef, useState, useCallback, useContext } from "react";

import { useParams } from "react-router-dom";
import FaceCam from "./filters/FaceCam";
import Rating from "./filters/Ratings";
import Locations from "./filters/Locations";
import Hashtags from "./filters/Hashtags";
import UserName from "./filters/UserName";
import Mentions from "./filters/Mentions";
import TimeRange from "./filters/TimeRange";
import axios from "../../../axios";

import { VideosContext } from "../../../Context/VideosContext";
const debounce = (func, delay) => {
  let timer;
  return (...args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

const MenuBar = ({
  setArea,
  setName,
  setTags,
  setTimeRange,
  setMention,
  setFaceCam,
  setProximity,
  setRating,
  vidLoading,
}) => {
  const [id] = useState(localStorage.getItem("editorId"));
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchLocationValue, setSearchLocationValue] = useState("");
  const [searchHashtagValue, setSearchHashtagValue] = useState("");
  const [searchUserNameValue, setSearchUserNameValue] = useState("");
  const [metadata, setmetadata] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const navRef = useRef(null);
  const [locationRange, setLocationRange] = useState(2);
  const [location, setLocation] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [latitude, setLat] = useState(null);
  const [longitude, setLng] = useState(null);
  const { setPages, setVideos, setFilterApplied } = useContext(VideosContext);
  const [filters, setFilters] = useState({
    faceCam: false,
    rating: 0,
    locations: [],
    hashTags: [],
    userName: "",
    mentions: false,
    timeRange: {
      date: ["", ""],
      time: ["", ""],
    },
  });

  const fetchSuggestions = (input) => {
    // console.log(input);
    const autocompleteService =
      new window.google.maps.places.AutocompleteService();
    autocompleteService.getPlacePredictions(
      { input },
      (predictions, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          // console.log(predictions);
          setSuggestions(predictions);
        } else {
          console.error("Error fetching autocomplete suggestions:", status);
        }
      }
    );
  };

  const debouncedFetchSuggestions = useCallback(
    debounce(fetchSuggestions, 500),
    []
  );

  const handleInputChange = (e) => {
    const input = e.target.value;
    setLocation(input);
    if (input.trim() === "") {
      setShowSuggestions(false);
    } else {
      setShowSuggestions(true);
      debouncedFetchSuggestions(input);
    }
  };

  useEffect(() => {
    locationRange ? setProximity(locationRange) : setProximity(2);
  }, [locationRange]);

  // Function to convert date and time strings to a Date object
  function convertToDateObject(dateStr) {
    // Split the date and time components
    const [day, month, year] = dateStr?.split("/").map(Number);
    // const [hours, minutes] = timeStr.split(":").map(Number);

    // Check if the date and time components are valid
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
      throw new Error("Invalid date or time component");
    }

    // Create a Date object with UTC time
    const date = new Date(Date.UTC(year, month - 1, day));

    return date;
  }

  const getDateTime = () => {
    let date = filters.timeRange.date;
    let time = filters.timeRange.time;
    // console.log(date);
    // console.log(time);

    // Ensure date and time arrays are defined and have valid elements
    if (date && time && date.length >= 2 && time.length >= 2) {
      let to = date[0];
      let from = date[1];

      let toTime = time[0];
      let fromTime = time[1];

      // Check for valid date strings
      if (
        to !== "undefined/undefined/undefined" &&
        from !== "undefined/undefined/undefined"
      ) {
        try {
          let date = to && from ? [to, from] : ["", ""];
          let time = toTime && fromTime ? [toTime, fromTime] : ["", ""];
          // console.log(date, time);

          return { date, time };
        } catch (error) {
          console.error("Error converting date:", error.message);
        }
      } else {
        console.error("Invalid date range provided");
      }
    } else {
      console.error("Date and/or time data is missing or incomplete");
    }

    return null;
  };

  // changing filters for api call
  useEffect(() => {
    let tags = Array.isArray(filters.hashTags) ? filters.hashTags : [];
    const hashtagString = tags.map((tag) => `${tag}`).join(", ");
    let timerange = getDateTime();

    let mention = filters.mentions;
    let facecam = filters.faceCam;
    let area = filters.locations;

    area.length != [] ? setArea(area) : setArea(false);
    facecam == true ? setFaceCam(facecam) : setFaceCam(false);
    mention == true ? setMention(id) : setMention(false);
    timerange != null
      ? setTimeRange(timerange)
      : setTimeRange({
          date: ["", ""],
          time: ["", ""],
        });
    filters.userName ? setName(filters.userName) : setName(false);
    hashtagString ? setTags(hashtagString) : setTags(false);
    setRating(filters.rating);
    // console.log("itemss are", hashtagString, " ............. ", filters)
  }, [filters]);

  //  General methods
  const handleClickOutside = (event) => {
    if (navRef.current && !navRef.current.contains(event.target)) {
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  // FaceCam methods
  const toggleFaceCam = () => {
    setFilters({ ...filters, faceCam: !filters.faceCam });
  };

  // Mentions methods
  const toggleMentions = () => {
    setFilterApplied(true);
    setFilters({ ...filters, mentions: !filters.mentions });
    setPages(1);
    setVideos([]);
  };

  // Rating methods
  const handleRating = (rating) => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({ ...filters, rating });
  };

  // Location methods
  const handleLocation = (location) => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({ ...filters, locations: [location, ...filters.locations] });
    setSearchLocationValue("");
  };

  const removeLocation = (location) => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({
      ...filters,
      locations: filters.locations.filter((loc) => loc !== location),
    });
  };

  const removeAllLocations = () => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({ ...filters, locations: [] });
  };

  // Hashtag methods
  const handleHashtag = (hashtag) => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({ ...filters, hashTags: [hashtag, ...filters.hashTags] });
    // setSearchHashtagValue("");
    setTags(false);
  };

  const removeHashTag = (hashtag) => {
    setFilterApplied(true);
    setPages(1);
    setVideos([]);
    setFilters({
      ...filters,
      hashTags: filters.hashTags.filter((tag) => tag !== hashtag),
    });
  };

  const removeAllHashTags = () => {
    setFilterApplied(true);
    setFilters({ ...filters, hashTags: [] });
    setPages(1);
    setVideos([]);
  };

  // UserName methods
  const handleUserName = (userName) => {
    setFilterApplied(true);
    setFilters({ ...filters, userName });
    setPages(1);
    setVideos([]);
  };

  const removeUserName = () => {
    setFilterApplied(true);
    setFilters({ ...filters, userName: "" });
    setPages(1);
    setVideos([]);
  };

  // TimeRange methods
  const removeTimeRange = () => {
    setFilterApplied(true);
    setFilters({ ...filters, timeRange: { date: ["", ""], time: ["", ""] } });
    setPages(1);
  };

  const updateDateRange = (date) => {
    setFilterApplied(true);
    setFilters({ ...filters, timeRange: { ...filters.timeRange, date } });
    setPages(1);
  };

  const updateTimeRange = (time) => {
    setFilterApplied(true);
    setFilters({ ...filters, timeRange: { ...filters.timeRange, time } });
    setPages(1);
  };

  useEffect(() => {
    const getmetadata = async () => {
      await axios
        .get(`post/getPostToSearch`)
        .then((res) => {
          // console.log("meta data is", res.data.data);
          setmetadata(res.data.data[0]);
        })
        .catch((err) => {
          console.log("err is", err);
          // setLoader(false)
          //   setError(err.response.data.data.error);
        });
    };
    getmetadata();
  }, []);
  return (
    <div className="relative">
      {/* Invisible Overlay */}
      {vidLoading && (
        <div
          className="absolute top-0 left-0 w-full h-full bg-transparent z-50"
          aria-hidden="true"
        />
      )}

      {/* Nav Bar */}
      <nav
        ref={navRef}
        className="bg-black p-4 flex flex-row items-stretch justify-center text-yellow-400 gap-1 -z-10"
      >
        <Locations
          isOpen={openDropdown === "Location"}
          toggleDropdown={() => toggleDropdown("Location")}
          state={filters.locations}
          handleLocation={handleLocation}
          removeLocation={removeLocation}
          removeAllLocations={removeAllLocations}
          searchValue={searchLocationValue}
          setSearchValue={setSearchLocationValue}
          locationRange={locationRange}
          setLocationRange={setLocationRange}
          metadata={metadata?.uniqueAreas}
          setProximity={setProximity}
          suggestion={suggestions}
          handleInputChange={handleInputChange}
          location={location}
          setSuggestion={setSuggestions}
          setLocation={setLocation}
          showSuggestions={showSuggestions}
          setShowSuggestions={setShowSuggestions}
        />
        <Rating
          handleRating={handleRating}
          isOpen={openDropdown === "Rating"}
          toggleDropdown={() => toggleDropdown("Rating")}
          state={filters.rating}
        />
        <Hashtags
          isOpen={openDropdown === "Hashtags"}
          toggleDropdown={() => toggleDropdown("Hashtags")}
          state={filters.hashTags}
          handleHashtag={handleHashtag}
          searchValue={searchHashtagValue}
          setSearchValue={setSearchHashtagValue}
          removeHashTag={removeHashTag}
          removeAllHashTags={removeAllHashTags}
          metadata={metadata?.uniqueTags}
        />
        <TimeRange
          isOpen={openDropdown === "TimeRange"}
          toggleDropdown={() => toggleDropdown("TimeRange")}
          state={filters.timeRange}
          removeTimeRange={removeTimeRange}
          updateDateRange={updateDateRange}
          updateTimeRange={updateTimeRange}
        />
        <UserName
          isOpen={openDropdown === "UserName"}
          toggleDropdown={() => toggleDropdown("UserName")}
          state={filters.userName}
          handleUserName={handleUserName}
          searchValue={searchUserNameValue}
          setSearchValue={setSearchUserNameValue}
          removeUserName={removeUserName}
          metadata={metadata?.usernames}
        />
        <Mentions toggle={toggleMentions} state={filters.mentions} />
      </nav>
    </div>
  );
};

export default MenuBar;
