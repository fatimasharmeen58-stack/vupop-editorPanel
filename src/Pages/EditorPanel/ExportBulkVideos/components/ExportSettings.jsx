/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  exportCodecs,
  exportTypes,
  scanType,
} from "../../../../utils/jsonData";
import copy from "copy-text-to-clipboard";
import { useParams } from "react-router-dom";
import Tooltip from "../../components/Tooltip";
import axios from "../../../../axios";
import { TiMediaPause } from "react-icons/ti";
import { set } from "date-fns";
import { saveAs } from "file-saver";
import { useEditors } from "../../../../Context/EditorContext";
import toast from "react-hot-toast";
import { linkClasses } from "@mui/material";

const ExportSettings = ({
  item,
  intervall,
  videoo,
  keys,
  itemIds,
  setIsHD,
  videoRatios,
}) => {
  const [id] = useState(localStorage.getItem("editorId"));
  const [selectedFormat, setSelectedFormat] = useState(exportTypes[0]);
  const [selectedCode, setSelectedCode] = useState(exportCodecs[0]);
  const [selectedScanType, setSelectedScanType] = useState(scanType[0]);
  const [progress, setProgress] = useState(0);
  //   const [link, setLink] = useState(videoUrl);
  const [copied, setCopied] = useState(false);
  const [type, setType] = useState("PAL50HZ");
  const [files, setFiles] = useState();
  const [video, setVideo] = useState(null);
  const [link, setLink] = useState("");
  const tier = localStorage.getItem("tier");
  const managerName = localStorage.getItem("managerName");
  const [loading, setLoading] = useState(false);
  const [disableExportButton, setDisableExportButton] = useState(false);
  const disabledCodecsForMXF = ["HeVC", "AV1"];
  const [exportedTypes, setExportedTypes] = useState([]);
  const [watermark, setWatermark] = useState(false);
  const [isUHD, setIsUHD] = useState(false);
  const [bitrate, setBitrate] = useState("");

  // console.log(isUHD, bitrate);
  // console.log(videoRatios);

  const toggleSwitch = () => {
    setIsUHD((prev) => !prev);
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

  const handleBitrateChange = (e) => {
    setBitrate(e.target.value);
  };

  // console.log(managerName);\
  useEffect(() => {
    tier === "Social Tier"
      ? setExportedTypes(["Mp4"])
      : setExportedTypes(exportTypes);
    setIsHD(isUHD);
  }, [tier, isUHD]);

  useEffect(() => {
    const newFiles = keys.map((key, index) => ({
      file: key,
      start: intervall[index].start,
      end: intervall[index].end,
    }));
    setFiles(newFiles);
  }, [keys, intervall]);

  // console.log(intervall);
  // console.log(keys);
  // console.log(files);
  // console.log(itemIds);

  const generateLink = () => {
    setLink(video);
  };
  const handleCopy = () => {
    copy(link);
    setCopied(true);
  };
  // console.log(keys);

  // const { galleryId } = useParams();

  useEffect(() => {
    const getVideoData = async () => {
      await axios
        .get(`/exportSettings/getDefault/`, {
          params: {
            editor: id,
          },
        })
        .then((res) => {
          setType(res?.data?.data?.exportSettings?.format);
          setSelectedFormat(res?.data?.data?.exportSettings?.type);
          setSelectedCode(res?.data?.data?.exportSettings?.codec);
          setSelectedScanType(res?.data?.data?.exportSettings?.scanType);
        })
        .catch((err) => {
          console.log("err is", err);
          // toast.error(err?.response?.data?.error);
        });
    };
    if (item && item._id) {
      getVideoData();
    }
  }, [item]);

  const selectCodec = async (link) => {
    setLoading(true);
    setDisableExportButton(true);
    let codec,
      format = "";

    // checking codec
    if (selectedCode == "H.264") {
      codec = "h_264";
    } else if (selectedCode == "HeVC") {
      codec = "h_265";
    } else if (selectedCode == "AV1") {
      codec = "AV1";
    }

    if (selectedFormat == "Mp4") {
      format = "mp4";
    } else if (selectedFormat == "MXF") {
      format = "mxf";
    } else if (selectedFormat == "ProRes") {
      format = "mov";
      codec = "prores";
    } else if (selectedFormat == "Avd Dnx") {
      format = "mov";
      codec = "dnxhd";
    }

    if (codec != "") {
      await transcoding(codec, format);
    }
  };

  const transcoding = async (codec, format) => {
    // console.log("codec", codec, "format", format);
    setVideo("");
    setLink("");
    setProgress(1);
    // let start = intervall.start;
    // let durationn = intervall.end.toFixed(1);
    // let end = durationn - start;
    let interval = 3000;
    const datee = new Date();
    const formattedDate = datee.toLocaleDateString("en-GB").replace(/\//g, ""); // Format as DDMMYYYY
    const formattedTime = datee
      .toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(":", "");
    const filename = `${formattedDate}${formattedTime}${managerName}`;
    const ratio =
      videoRatios[0] === "default"
        ? "1920x1080"
        : videoRatios[0] === "landscape"
        ? isUHD
          ? "3840x2160"
          : "1920x1080"
        : videoRatios[0] === "portrait"
        ? isUHD
          ? "2160x3840"
          : "1080x1920"
        : "1920x1080";

    const intervalId = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress < 75) {
          return prevProgress + 1;
        } else {
          clearInterval(intervalId);
          return prevProgress;
        }
      });
    }, interval); // 3 seconds interval

    await axios
      .put(`/clip/bulkTranscoding`, {
        files,
        codec,
        scanType: selectedScanType,
        format,
        editor: id,
        posts: itemIds,
        ...(tier === "Enterprise Tier" && { addUsername: watermark }),
        // filename: filename,
        ratio: ratio,
        bitrate,
      })
      .then((res) => {
        // setProgress(75);
        // downloadFile(res?.data?.data)
        // console.log("data...", res.data.data);
        // exportVideo(res?.data?.data, end, format);
        downloadFile(res?.data?.data, format);
        setVideo(res?.data?.data);
      })
      .catch((err) => {
        console.log("transcoding err is", err);
        // setLoader(false);
        setProgress(0);
        setLoading(false);
        setDisableExportButton(false);
        clearInterval(intervalId);

        toast.error("Error occured while transcoding video");
        toast.error(err?.response?.data?.error);
      });
  };

  const exportVideo = async (link, end, format) => {
    console.log("export video codec", "format", format);
    const intervalId = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress < 85) {
          return prevProgress + 1;
        } else {
          clearInterval(intervalId);
          return prevProgress;
        }
      });
    }, 3000); // 3 seconds interval
    await axios
      .post(`/export/`, {
        exportedFile: link,
        post: item._id,
        exportedBy: id,
        duration: end,
      })
      .then((res) => {
        // setProgress(100);
        downloadFile(link, format);
      })
      .catch((err) => {
        console.log("err is", err);
        setProgress(0);
        clearInterval(intervalId);
        // setLoader(false)
        //   setError(err.response.data.data.error);

        toast.error("error occured while exporting");
      });
  };

  // Function to check if the file exists using a HEAD request
  const checkFileExists = async (link) => {
    try {
      // console.log("Link in fetch file is:", link);
      const response = await fetch(link, { method: "GET" });
      // console.log("Response in file exists:", {
      //   status: response.status,
      //   statusText: response.statusText,
      // });
      return response.status === 200;
    } catch (error) {
      console.error("Error checking file existence:", error);
      return false; // Return false if there is any error
    }
  };

  const getPreSignedVideo = async (item) => {
    // console.log("presigned item is", item);
    const data = {
      key: item,
    };

    try {
      // console.log("in use", item?.video);

      const response = await axios.put("/post/presignedUrl", data);
      // console.log("response is", response.data);
      return response?.data?.data;
      // console.log(response);
      // downloadFile(response?.data?.url, format);
      // setPreSignedVideo(response?.data?.url);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadFile = async (keys, format, maxRetries = 150) => {
    if (!Array.isArray(keys) || keys.length === 0) {
      toast.error("No files to download.");
      return;
    }
    setLoading(true); // Set loading to true
    setProgress(0);

    const datee = new Date();
    const day = String(datee.getDate()).padStart(2, "0");
    const month = String(datee.getMonth() + 1).padStart(2, "0");
    const year = datee.getFullYear();
    const hours = String(datee.getHours()).padStart(2, "0");
    const minutes = String(datee.getMinutes()).padStart(2, "0");

    const totalFiles = keys.length;
    let downloadedFiles = 0;

    // Set up progress animation
    const intervalIdd = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress < 90) {
          return prevProgress + 1;
        } else {
          clearInterval(intervalIdd);
          return prevProgress;
        }
      });
    }, 6000 / 90);
    console.log(keys);

    await Promise.all(
      keys.map(async (key, index) => {
        let attempt = 0;
        const fileName = `${day}${month}${year}${hours}${minutes}${managerName}_${
          index + 1
        }`;

        // Get presigned URL for the current file
        const presignedUrl = await getPreSignedVideo(key);
        console.log("presigned url is", presignedUrl);
        if (!presignedUrl) {
          toast.error(`Failed to get presigned URL for file ${index + 1}`);
          return;
        }

        // Check file existence and download
        return new Promise((resolve) => {
          const intervalId = setInterval(async () => {
            attempt += 1;
            if (attempt > maxRetries) {
              clearInterval(intervalId);
              toast.error(
                `File ${
                  index + 1
                } not available after multiple attempts. Please try again later.`
              );
              resolve(); // Resolve the promise to avoid hanging
              return;
            }
            const fileExists = await checkFileExists(presignedUrl);

            if (fileExists) {
              clearInterval(intervalId);

              // Proceed with file download
              if (format === "mov" || format === "mp4") {
                // For 'mov' and 'mp4' formats, fetch data and create blob
                const response = await fetch(presignedUrl);
                const blob = await response.blob(); // Create blob from fetched data
                const downloadLink = document.createElement("a");
                downloadLink.href = URL.createObjectURL(blob);
                downloadLink.download = `${fileName}.${format}`;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                downloadLink.remove();
                toast.success(`File ${index + 1} downloaded successfully`);
                downloadedFiles++;
                setProgress((downloadedFiles / totalFiles) * 100);

                resolve();
              } else {
                // console.log("in else for other formats");
                const response = await fetch(presignedUrl);
                const blob = await response.blob();
                await saveAs(blob, `${fileName}.${format}`);
                toast.success(`File ${index + 1} downloaded successfully`);
                downloadedFiles++;
                setProgress((downloadedFiles / totalFiles) * 100);
                resolve();
              }
            }
          }, 5000);
        });
      })
    );

    clearInterval(intervalIdd); // Stop progress animation

    if (downloadedFiles === totalFiles) {
      setProgress(100);
      toast.success("All files downloaded successfully!");
    } else {
      toast.warn("Some files could not be downloaded.");
    }

    setLoading(false); // Ensure loading is false
    setDisableExportButton(false); // Enable export button
    setProgress(0);
  };

  return (
    <div className="p-4 font-League_Spartan text-white">
      <div className="flex flex-col items-center">
        <p className="font-Norwester tracking-wider text-2xl text-center">
          Export Settings
        </p>
      </div>
      {/* <div className="mt-7 flex flex-row items-center gap-2">
        <p>File Duration:</p>
        <p className="text-primary text-4xl font-semibold">5 sec</p>
      </div> */}

      <div className="mt-5 grid grid-cols-2 gap-5">
        <div className="font-League_Spartan space-y-1">
          <p className="font-semibold">Format</p>
          <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
            {/* {exportTypes.map((format, index) => ( */}
            <div
              // onClick={() => handleFormat(format)}
              className={`${
                // selectedFormat === format
                // ?
                "bg-primary text-[#313136]"
                // : "text-primary"
              } rounded-md px-4 p-1 cursor-pointer font-semibold`}
            >
              {type}
            </div>
            {/* ))} */}
          </div>
        </div>

        <div className="font-League_Spartan space-y-1">
          <p className="font-semibold">Type</p>
          <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
            {exportTypes.map((format, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedFormat(format);
                  if (format == "MXF") {
                    setSelectedCode(exportCodecs[0]);
                  }
                }}
                className={`${
                  selectedFormat === format
                    ? "bg-primary text-[#313136]"
                    : "text-primary"
                } rounded-md px-4 p-1 cursor-pointer font-semibold`}
              >
                {format}
              </div>
            ))}
          </div>
        </div>
        <div className="font-League_Spartan space-y-1">
          <p className="font-semibold">Codec</p>
          <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
            {exportCodecs.map((code, index) => {
              const isDisabled =
                selectedFormat === "MXF" && disabledCodecsForMXF.includes(code);
              return (
                <div
                  key={index}
                  onClick={() => {
                    if (!isDisabled) setSelectedCode(code);
                  }}
                  className={`${
                    isDisabled
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : selectedCode === code
                      ? "bg-primary text-[#313136]"
                      : "text-primary"
                  } rounded-md px-4 p-1 cursor-pointer font-semibold`}
                  style={{ pointerEvents: isDisabled ? "none" : "auto" }}
                >
                  {code}
                </div>
              );
            })}
          </div>
        </div>

        <div className="font-League_Spartan space-y-1">
          <p className="font-semibold">Scan Type</p>
          <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
            {scanType.map((scan, index) => (
              <div
                key={index}
                onClick={() => setSelectedScanType(scan)}
                className={`${
                  selectedScanType === scan
                    ? "bg-primary text-[#313136]"
                    : "text-primary"
                } rounded-md px-4 p-1 cursor-pointer font-semibold`}
              >
                {scan}
              </div>
            ))}
          </div>
        </div>
        {tier === "Enterprise Tier" && (
          <div className="font-League_Spartan space-y-2 flex items-center space-x-4 mt-4">
            <p className="font-semibold mt-2">Add Watermark</p>
            <div
              onClick={() => setWatermark((prev) => !prev)}
              className={`relative w-12 h-6 flex items-center rounded-full cursor-pointer ${
                watermark ? "bg-primary" : "bg-secondary"
              }`}
            >
              <div
                className={`absolute w-5 h-5 ${
                  watermark ? "bg-black" : "bg-white"
                } rounded-full shadow-md transform transition-transform ${
                  watermark ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </div>
          </div>
        )}
        {tier === "Enterprise Tier" && selectedFormat != "Avd Dnx" && (
          <div className="font-League_Spartan flex items-center space-x-4 mt-6">
            <label className={`font-bold text-white transition-colors`}>
              HD
            </label>
            <div className="relative" onClick={toggleSwitch}>
              <span className="toggle-label bg-primary w-12 h-6 rounded-full flex items-center p-0.5 cursor-pointer transition-all">
                <span
                  className={`bg-[#313136] w-5 h-5 rounded-full shadow-md transform transition-transform ${
                    isUHD ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </span>
            </div>
            <label className={`font-bold text-white transition-colors`}>
              UHD
            </label>
          </div>
        )}

        <div className="font-League_Spartan flex items-center space-x-4 mt-6">
          <label className="font-semibold mt-2">Bitrate</label>
          <select
            value={bitrate}
            onChange={handleBitrateChange}
            className="w-1/2 p-2 border border-[#313136] rounded-md bg-[#313136] text-white"
          >
            <option value="" disabled>
              Select Bitrate
            </option>
            {getBitrateOptions().map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progressbar */}
      <div className="flex flex-col items-end gap-1 mt-20">
        <div className="w-full rounded-full h-1.5 bg-gray-800">
          <div
            className="bg-primary h-1.5 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div>
          <p className="text-sm flex flex-row gap-2 items-center">
            <p>{progress}%</p>
            <p>completed</p>
          </p>
        </div>
      </div>

      <div className=" flex flex-row gap-3 mt-3">
        {/* <button
          color="primary"
          className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
          //   onClick={handleGenerateLink}
          onClick={() => {
            if (video) {
              generateLink(video);
            } else {
              toast.error("please export the video to generate link");
            }
          }}
        >
          Generate Link
        </button> */}
        {/* <button
          color="primary"
          className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
          onClick={() => {
            if (video) {
              downloadFile(video);
            } else {
              toast.error("please export the video to save");
            }
          }}
          // onClick={sendExportNotification}
        >
          Save
        </button> */}
        <button
          color="primary"
          className="bg-primary flex-1 font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
          onClick={() => selectCodec()}
          disabled={disableExportButton}
        >
          {loading ? (
            <div className="flex justify-center items-center">
              <svg
                className="w-5 h-5 animate-spin"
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
          ) : (
            "Export"
          )}
        </button>
      </div>

      {/* {generatedLink && ( */}
      {/* <div className="flex flex-row gap-3 mt-3">
        <input
          type="text"
          value={link}
          disabled
          className="flex-1 outline-none rounded-md bg-transparent border-primary border-2 px-3 text-white text-sm"
        />
        <Tooltip content={`${copied ? "copied" : "copy to clipboard"}`}>
          <button
            type="button"
            onClick={handleCopy}
            onMouseLeave={() => setCopied(false)}
            className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
          >
            Copy
          </button>
        </Tooltip>
      </div> */}
      {/* )} */}
    </div>
  );
};

export default ExportSettings;
