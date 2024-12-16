/* eslint-disable react/prop-types */
import { useRef } from "react";
import { MdModeEditOutline as EditIcon } from "react-icons/md";

const ImageSelector = ({ imageSrc, onImageChange, setImage }) => {
  const fileInputRef = useRef(null);

  const handleEditClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setImage((prev) => ({ ...prev, image: file, isChanged: true }));
      
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <div className="relative inline-block">
        <img
          src={imageSrc}
          alt="Profile"
          className="rounded-lg w-28 h-28 object-cover"
        />
        <button
          onClick={handleEditClick}
          style={{ bottom: -13 }}
          className="absolute left-1/2 transform -translate-x-1/2 bg-primary rounded-full p-2 text-secondary"
        >
          <EditIcon size={20} />
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default ImageSelector;
