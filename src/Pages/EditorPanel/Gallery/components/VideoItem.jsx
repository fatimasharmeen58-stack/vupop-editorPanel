/* eslint-disable react/prop-types */
// import { useState } from "react";
// import EditVideoPopup from "../../components/EditVideoPopup";

import { Link } from "react-router-dom";

// import ExportVideoPopup from "../../components/ExportVideoPopup";

const VideoItem = ({ item }) => {
  // const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  // const [videoUrl, setVideoUrl] = useState(false)
  // const [fileDuration, setFileDuration] = useState(0)

  // const openEditModal = () => {
  //   setIsEditModalOpen(true);
  // };

  // const closeEditModal = () => {
  //   setIsEditModalOpen(false);
  // };

  // const openExportModal = () => {
  //   setIsExportModalOpen(true);
  // };

  // const closeExportModal = () => {
  //   setIsExportModalOpen(false);
  // };
  const { thumbnail } = item;
  // console.log(item);

  return (
    <div>
      <Link state={{ item }} to={"exportVideo"}>
        <div
          className="w-36 h-48 hover:h-56 cursor-pointer"
          // onClick={openEditModal}
        >
          <img
            src={thumbnail}
            alt={"video"}
            className={`border-4  ${
              item?.isExported ? "border-sharpGreen" : "border-primary"
            } rounded-md overflow-hidden w-full h-full object-cover`}
          />
        </div>
      </Link>

      {/* {isEditModalOpen && (
        <EditVideoPopup
          openExportModal={openExportModal}
          closeEditModal={closeEditModal}
          item={item}
          setVideoUrl={setVideoUrl}
          setFileDuration ={setFileDuration}
        />
      )}

      {isExportModalOpen && (
        <ExportVideoPopup closeExportModal={closeExportModal} videoUrl={videoUrl} fileDuration={fileDuration} item={item}  />
      )} */}
    </div>
  );
};

export default VideoItem;
