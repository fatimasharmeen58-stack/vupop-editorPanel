/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  exportCodecs,
  exportTypes,
  scanType,
} from "../../../../utils/jsonData";
import copy from "copy-text-to-clipboard";
import Tooltip from "../../components/Tooltip";
import axios from "../../../../axios";
import { saveAs } from "file-saver";
import { useEditors } from "../../../../Context/EditorContext";
import toast from "react-hot-toast";

const ExportSettings = ({
  item,
  intervall,
  videoo,
  keyy,
  itemId,
  setIsHD,
  videoRatio,
}) => {
  const [id] = useState(localStorage.getItem("editorId"));
  const tier = localStorage.getItem("tier");
  const managerName = localStorage.getItem("managerName");
  const [selectedCode, setSelectedCode] = useState(exportCodecs[0]);
  const [selectedScanType, setSelectedScanType] = useState(scanType[0]);
  const [progress, setProgress] = useState(0);
  //   const [link, setLink] = useState(videoUrl);
  const [copied, setCopied] = useState(false);
  const [type, setType] = useState("PAL50HZ");
  const [originalVideo, setOriginalVideo] = useState(null);
  const [video, setVideo] = useState(null);
  const [link, setLink] = useState("");
  const [exportedTypes, setExportedTypes] = useState([]);
  const [selectedFormat, setSelectedFormat] = useState(exportedTypes[0]);
  const [loading, setLoading] = useState(false);
  const [disableExportButton, setDisableExportButton] = useState(false);
  const disabledCodecsForMXF = ["HeVC", "AV1"];
  const disableCodecForInterlaced = ["AV1"];
  const [watermark, setWatermark] = useState(false);
  const [isUHD, setIsUHD] = useState(false);
  const [bitrate, setBitrate] = useState("");

  // console.log(isUHD, bitrate);
  // console.log(videoRatio);
  // console.log(intervall);

  useEffect(() => {
    if (selectedFormat === "Avd Dnx" && isUHD) {
      setIsUHD(false);
    }
  }, [selectedFormat, isUHD]);

  const toggleSwitch = () => {
    setIsUHD((prev) => !prev);
  };

  // console.log(managerName);

  useEffect(() => {
    tier === "Social Tier"
      ? setExportedTypes(["Mp4"])
      : setExportedTypes(exportTypes);
    setIsHD(isUHD);
  }, [tier, isUHD]);

  const generateLink = () => {
    setLink(video);
  };
  const handleCopy = () => {
    copy(link);
    setCopied(true);
  };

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
          // console.log(res.data);

          setType(res?.data?.data?.exportSettings?.format || "PAL50HZ");
          setSelectedFormat(res?.data?.data?.exportSettings?.type || "Mp4");
          setSelectedCode(res?.data?.data?.exportSettings?.codec || "AV1");
          setSelectedScanType(
            res?.data?.data?.exportSettings?.scanType || "Progressive"
          );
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

  const selectCodec = async (link) => {
    if (!bitrate) return toast.error("Bitrate not Selected!");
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
    // console.log(loading);

    // console.log("codec", codec, "format", format);
    setVideo("");
    setLink("");
    setProgress(1);
    let start = intervall.start;
    // let durationn = intervall.end.toFixed(1);
    let end = intervall.end;
    let interval = 3000;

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
    // console.log("file", videoo, "keyy is", keyy);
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
      videoRatio === "default"
        ? "1920x1080"
        : videoRatio === "landscape"
        ? isUHD
          ? "3840x2160"
          : "1920x1080"
        : videoRatio === "portrait"
        ? isUHD
          ? "2160x3840"
          : "1080x1920"
        : "1920x1080";

    await axios
      .put(`/clip/transcoding`, {
        start,
        end,
        file: keyy,
        codec,
        scanType: selectedScanType,
        format,
        editor: id,
        post: itemId,
        ...(tier === "Enterprise Tier" && { addUsername: watermark }),
        filename: filename,
        ratio: ratio,
        bitrate,
      })
      .then(async (res) => {
        // setProgress(75);
        // downloadFile(res?.data?.data)
        // console.log("data...", res.data.data);
        downloadFile(res?.data?.data, format);
        // exportVideo(res?.data?.data, end, format);
        setOriginalVideo(res?.data?.data);
        setVideo(await getPreSignedVideo(res?.data?.data));
      })
      .catch((err) => {
        console.log("transcoding err is", err);
        // setLoader(false);
        setProgress(0);
        clearInterval(intervalId);
        setLoading(false);
        setDisableExportButton(false);

        toast.error("Error occured while transcoding video");
        toast.error(err?.response?.data?.error);
      });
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
      return false;
    }
  };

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

  const downloadFile = async (link, format, maxRetries = 150) => {
    // console.log("link is.", link);
    if (!link) {
      toast.error("Link is not defined");
      return;
    }

    let attempt = 0;
    let fileExists = false;
    const datee = new Date();

    const formattedDate = datee.toLocaleDateString("en-GB").replace(/\//g, "");
    const formattedTime = datee
      .toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(":", "");

    const filename = `${formattedDate}${formattedTime}${managerName}.${format}`;
    const intervalIdd = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress < 100) {
          return prevProgress + 1;
        } else {
          clearInterval(intervalIdd);
          return prevProgress;
        }
      });
    }, 6000);
    const intervalId = setInterval(async () => {
      attempt += 1;
      if (attempt > maxRetries) {
        clearInterval(intervalIdd);
        clearInterval(intervalId);
        toast.error(
          "File not available after multiple attempts. Please try again later."
        );
        setProgress(0);
        return;
      }
      const presignedData = await getPreSignedVideo(link);
      // console.log(presignedData);

      fileExists = await checkFileExists(presignedData);

      if (fileExists) {
        // console.log("in file exists", presignedData);
        // exportVideo(link);
        clearInterval(intervalIdd);
        clearInterval(intervalId);

        // console.log("in file exists 200", presignedData);

        if (format === "mov") {
          const linkk = document.createElement("a");
          linkk.href = presignedData;
          linkk.download = filename;
          document.body.appendChild(linkk);
          linkk.click();
          document.body.removeChild(linkk);
        } else {
          // console.log("in else");

          if (
            typeof presignedData === "string" &&
            presignedData.startsWith("http")
          ) {
            const response = await fetch(presignedData);

            const blob = await response.blob();
            await saveAs(blob, filename);
          } else {
            const blob = new Blob([presignedData], {
              type: "application/octet-stream",
            });
            await saveAs(blob, filename);
          }
        }

        setProgress(100);
        setLoading(false);
        setDisableExportButton(false);
        toast.success("File downloaded successfully");
        return;
      }
    }, 5000);
  };

  const handleBitrateChange = (e) => {
    setBitrate(Number(e.target.value));
  };

  // console.log(selectedFormat);
  // console.log(selectedCode);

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
            {exportedTypes?.map((format, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedFormat(format);
                  if (format == "MXF") {
                    setSelectedCode(exportCodecs[0]);
                  }
                  setBitrate("");
                }}
                className={`${
                  selectedFormat === format
                    ? "bg-primary text-[#313136]"
                    : "text-primary"
                } rounded-md px-4 p-1 cursor-pointer font-semibold whitespace-nowrap`}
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
                (selectedFormat === "MXF" &&
                  disabledCodecsForMXF.includes(code)) ||
                (selectedScanType === "Interlaced" &&
                  disableCodecForInterlaced.includes(code));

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
                onClick={() => {
                  setSelectedScanType(scan);
                  if (scan === "Interlaced") setSelectedCode("H.264");
                }}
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
                watermark ? "bg-primary" : "bg-[#313136]"
              }`}
            >
              <div
                className={`absolute w-5 h-5 ${
                  watermark ? "bg-[#313136]" : "bg-white"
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
          <div className="text-sm flex flex-row gap-2 items-center">
            <p>{progress}%</p>
            <p>completed</p>
          </div>
        </div>
      </div>

      <div className=" flex flex-row gap-3 mt-3">
        <button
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
        </button>
        {/* <button
          color="primary"
          className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
          onClick={() => {
            if (originalVideo) {
              downloadFile(originalVideo);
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
          className="bg-primary flex-1 font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer flex justify-center items-center"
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
      <div className="flex flex-row gap-3 mt-3">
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
      </div>
      {/* )} */}
    </div>
  );
};

export default ExportSettings;
