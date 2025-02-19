/* eslint-disable react/prop-types */
import { useState } from "react";
import ExportVideoPopup from "../../components/ExportVideoPopup";

const VideoItem = ({ item }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <div className="w-36 h-48 hover:h-56 cursor-pointer" onClick={openModal}>
        <img
          src={item?.thumbnail}
          alt={"video"}
          className="border-4 border-primary rounded-md overflow-hidden w-full h-full object-cover"
        />
      </div>

      {isModalOpen && <ExportVideoPopup closeModal={closeModal} item={item} />}
    </div>
  );
};

export default VideoItem;
