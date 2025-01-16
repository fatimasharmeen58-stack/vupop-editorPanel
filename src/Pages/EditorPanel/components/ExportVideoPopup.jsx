/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { exportCodecs, exportFormats, scanType } from "../../../utils/jsonData";
import copy from "copy-text-to-clipboard";
import Tooltip from "./Tooltip";
import axios from "../../../axios";

import { saveAs } from "file-saver";
import { useParams } from "react-router-dom";
import Loading from "../../../loader/loader";

const ExportVideoPopup = ({
  closeExportModal,
  videoUrl,
  fileDuration,
  item,
}) => {
  const [id] = useState(useParams());
  const [selectedFormat, setSelectedFormat] = useState(exportFormats[0]);
  const [selectedCode, setSelectedCode] = useState(exportCodecs[0]);
  const [selectedScanType, setSelectedScanType] = useState(scanType[0]);
  const [progress, setProgress] = useState(45);
  const [link, setLink] = useState(videoUrl);
  const [copied, setCopied] = useState(false);
  const [generatedLink, setGeneratedLink] = useState(false);
  const [loader, setLoader] = useState(false);

  const exportVideo = async () => {
    await axios
      .post(`/export/`, {
        exportedFile: link,
        post: item._id,
        exportedBy: id.id,
        duration: fileDuration,
      })
      .then((res) => {
        // console.log("data is", res?.data);
        downloadFile();
      })
      .catch((err) => {
        console.log("err is", err);
        // setLoader(false)
        //   setError(err.response.data.data.error);
      });
  };

  const downloadFile = async () => {
    // console.log("in download file");
    try {
      if (!link) {
        throw new Error("Link is not defined");
      }
      const datee = new Date();
      const date = datee.toISOString().replace(/[-:.TZ]/g, "");
      const parsedUrl = new URL(link, window.location.origin);
      const pathname = parsedUrl.pathname;
      const filename = pathname.substring(pathname.lastIndexOf("/") + 1);
      const name = filename.split("%")[1];
      const extension = filename.substring(filename.lastIndexOf(".") + 1);

      // console.log("Attempting to fetch:", link);

      const response = await fetch(link);

      if (!response.ok) {
        throw new Error(
          `Failed to download file: ${response.status} ${response.statusText}`
        );
      }

      const blob = await response.blob();
      saveAs(blob, `${date}.${extension}`);
    } catch (error) {
      console.error("Error downloading file:", error);
      // Handle errors here, e.g., show an error message to the user
    }
  };

  useEffect(() => {
    // Add no-scroll class to body when component mounts
    document.body.classList.add("no-scroll");
    // Remove no-scroll class from body when component unmounts
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  useEffect(() => {
    setLink(videoUrl);
  }, [videoUrl]);

  const handleGenerateLink = () => {
    // Simulate progress
    setGeneratedLink(true);
  };

  const handleCopy = () => {
    copy(link);
    setCopied(true);
  };

  const handleCodec = (code) => {
    setLoader(true);
    // console.log(code);
    setSelectedCode(code);
    let codec = "";

    // checking codec
    if (code == "H.264") {
      codec = "h264";
    } else if (code == "HeVC") {
      codec = "hevc";
    } else if (code == "AV1") {
      codec = "av1";
    }

    if (codec != "") {
      changeCodec(codec);
    }
  };

  const handleFormat = (vformat) => {
    // console.log(vformat);
    setSelectedFormat(vformat);
    setLoader(true);

    let format = "";
    if (vformat == "Mp4") {
      format = "mp4";
    } else if (vformat == "MXF") {
      format = "mxf";
    } else if (vformat == "ProRes") {
      format = "mov";
    } else if (vformat == "Avd Dnx") {
      format = "mov";
    }
    if (format) {
      // console.log("in change", format);
      if (vformat == "Avd Dnx") {
        changeCodec("dnxhd");
      } else if (vformat == "ProRes") {
        changeCodec("prores");
      } else {
        changeFormat(format, vformat);
      }
    }
  };

  const changeCodec = async (codec) => {
    // console.log("in change codec", codec, selectedScanType);
    // setLoader(true)
    await axios
      .put(`format/changeCodec`, {
        file: link,
        codec,
        scanType: selectedScanType,
      })
      .then((res) => {
        setLoader(false);
        // console.log("data is", res?.data);
        // if(res.data){
        // console.log("changed format is", res.data);
        setLink(res?.data?.videoUrl);
        // setLoader(false)
        // }
      })
      .catch((err) => {
        console.log("err is", err);
        setLoader(false);
        setLoader(false);
        //   setError(err.response.data.data.error);
      });
  };

  const changeFormat = async (videoFormat, vformat) => {
    // console.log("in change format", videoFormat);
    // setLoader(true)
    await axios
      .put(`format/changeFormat`, {
        file: link,
        format: videoFormat,
        scanType: selectedScanType,
      })
      .then((res) => {
        // if(res.data){
        // console.log("changed format is", res.data);
        setLink(res?.data?.videoUrl);
        if (vformat == "Avd Dnx") {
          changeCodec("dnxhd");
        } else if (vformat == "ProRes") {
          changeCodec("prores");
        } else {
          setLoader(false);
        }
        // setLoader(false)
        // }
      })
      .catch((err) => {
        console.log("err is", err);
        setLoader(false);
        // setLoader(false)
        //   setError(err.response.data.data.error);
      });
  };

  return (
    <>
      {/* {!loader ? ( */}
      <div
        tabIndex="-1"
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
      >
        <div className="p-4 w-full max-w-md max-h-full overflow-scroll scrollbar-hide">
          <div className="rounded-md shadow bg-secondary border-2 border-[rgba(255,255,255,0.10)] relative">
            <div className="absolute -top-4 -right-4">
              <button
                type="button"
                onClick={closeExportModal}
                className="text-backgroundColor bg-primary rounded-full text-sm w-8 h-8 inline-flex justify-center items-center"
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeWidth="3"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>
            {!loader ? (
              <div className="p-4 font-League_Spartan">
                <div className="flex flex-col items-center">
                  <p className="font-Norwester tracking-wider text-xl text-center">
                    Export Settings
                  </p>
                  <div className="mt-7 flex flex-col items-center gap-2">
                    <p>File Duration</p>
                    <p className="text-primary text-6xl font-semibold">
                      {fileDuration} sec
                    </p>
                  </div>
                </div>

                <div className="mt-10 space-y-5">
                  <div className="font-League_Spartan space-y-1">
                    <p className="font-semibold">Format</p>
                    <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
                      {/* {exportFormats.map((format, index) => ( */}
                      <div
                        // onClick={() => handleFormat(format)}
                        className={`${
                          // selectedFormat === format
                          // ?
                          "bg-primary text-[#313136]"
                          // : "text-primary"
                        } rounded-md px-4 p-1 cursor-pointer font-semibold`}
                      >
                        PAL50HZ
                      </div>
                      {/* ))} */}
                    </div>
                  </div>

                  <div className="font-League_Spartan space-y-1">
                    <p className="font-semibold">Type</p>
                    <div className="bg-[#313136] inline-flex flex-row p-1 rounded-md gap-1">
                      {exportFormats.map((format, index) => (
                        <div
                          key={index}
                          onClick={() => handleFormat(format)}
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
                      {exportCodecs.map((code, index) => (
                        <div
                          key={index}
                          onClick={() => handleCodec(code)}
                          className={`${
                            selectedCode === code
                              ? "bg-primary text-[#313136]"
                              : "text-primary"
                          } rounded-md px-4 p-1 cursor-pointer font-semibold`}
                        >
                          {code}
                        </div>
                      ))}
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
                </div>

                {/* Progressbar */}
                <div className="flex flex-col items-end gap-1 mt-20">
                  {/* <div className="w-full rounded-full h-1.5 bg-gray-800">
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
                  </div> */}
                </div>

                <div className=" flex flex-row gap-3">
                  <button
                    color="primary"
                    className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
                    onClick={handleGenerateLink}
                  >
                    Generate Link
                  </button>
                  <button
                    color="primary"
                    className="bg-primary font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
                    onClick={() => downloadFile()}
                  >
                    Save
                  </button>
                  <button
                    color="primary"
                    className="bg-primary flex-1 font-bold rounded-md text-sm px-4 py-1.5 capitalize text-backgroundColor cursor-pointer"
                    onClick={() => exportVideo()}
                  >
                    Export
                  </button>
                </div>

                {generatedLink && (
                  <div className="flex flex-row gap-3 mt-3">
                    <input
                      type="text"
                      value={link}
                      disabled
                      className="flex-1 outline-none rounded-md bg-transparent border-primary border-2 px-3 text-white text-sm"
                    />
                    <Tooltip
                      content={`${copied ? "copied" : "copy to clipboard"}`}
                    >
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
                )}
              </div>
            ) : (
              <div className="p-4 py-40">
                <Loading width="10%" />
              </div>
            )}
          </div>
        </div>
      </div>
      {/* ) : (
        <>
        loading ....
        </>
      )} */}
    </>
  );
};

export default ExportVideoPopup;
