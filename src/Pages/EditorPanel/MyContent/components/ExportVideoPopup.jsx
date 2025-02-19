/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import ReactPlayer from "react-player";
import { IoMdPlay as PlayIcon } from "react-icons/io";

import { saveAs } from "file-saver";

const ExportVideoPopup = ({ closeModal, item }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoSrc = item.video;
  const link = item.video;
  const playerRef = useRef(null);

  const getPreSignedVideo = async (item) => {
    // console.log("presigned item is", item);
    const data = {
      key: item,
    };

    try {
      // console.log("in use", item?.video);

      const response = await axios.put("/post/presignedUrl", data);
      // console.log("response is", response.data);
      return response?.data?.url;
      // console.log(response);
      // downloadFile(response?.data?.url, format);
      // setPreSignedVideo(response?.data?.url);
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const handleDownload = () => {
    // console.log("Download video");
    downloadFile();
  };

  const downloadFile = async () => {
    // console.log("in download file");

    let data = JSON.parse(localStorage.getItem("broadcasterData"));
    try {
      if (!link) {
        throw new Error("Link is not defined");
      }

      // Get current date and time components
      const datee = new Date();
      const day = String(datee.getDate()).padStart(2, "0");
      const month = String(datee.getMonth() + 1).padStart(2, "0");
      const year = datee.getFullYear();
      const hours = String(datee.getHours()).padStart(2, "0");
      const minutes = String(datee.getMinutes()).padStart(2, "0");
      const formattedDate = `${day}${month}${year}${hours}${minutes}`;
      const broadcasterName = data?.name || "unknown";

      // Parse the URL to get the file extension
      const parsedUrl = new URL(link, window.location.origin);
      const pathname = parsedUrl.pathname;
      const filename = pathname.substring(pathname.lastIndexOf("/") + 1);
      const extension = filename.substring(filename.lastIndexOf(".") + 1);

      // Construct the new filename
      const newFilename = `${formattedDate}${broadcasterName}.${extension}`;

      const response = await fetch(link);

      if (!response.ok) {
        throw new Error(
          `Failed to download file: ${response.status} ${response.statusText}`
        );
      }

      const blob = await response.blob();
      saveAs(blob, newFilename); // Use the new filename here
    } catch (error) {
      console.error("Error downloading file:", error);
      // Handle errors here, e.g., show an error message to the user
    }
  };

  return (
    <div
      tabIndex="-1"
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
    >
      <div className="p-4 w-full max-w-2xl max-h-full overflow-scroll scrollbar-hide">
        <div className="rounded-md shadow bg-[rgba(0,0,0,0.80)] border-2 border-[rgba(255,255,255,0.10)] relative">
          <div className="absolute -top-4 -right-4">
            <button
              type="button"
              onClick={closeModal}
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

          <div className="p-6 pb-0 flex flex-col items-center">
            <div className="flex flex-row items-center w-full h-96 border-2 border-primary rounded-md overflow-hidden">
              <ReactPlayer
                url={videoSrc}
                ref={playerRef}
                width={"100%"}
                height={"100%"}
                controls={true}
                light={item?.thumbnail}
                playIcon={<PlayIcon className="h-20 w-20 text-primary" />}
                playing={isPlaying}
                onClick={() => setIsPlaying((prev) => !prev)}
              />
            </div>

            <div className="w-full flex justify-end my-5">
              <button
                onClick={handleDownload}
                className="bg-primary text-secondary px-4 py-2 rounded-sm"
              >
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportVideoPopup;
