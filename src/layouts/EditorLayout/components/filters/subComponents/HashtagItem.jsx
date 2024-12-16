/* eslint-disable react/prop-types */
import { LuHash as HashtagIcon } from "react-icons/lu";

const HashtagItem = ({ item, handleHashtag }) => {
  return (
    <>
      <div>
        <div
          onClick={() => handleHashtag(item)}
          className="flex items-center justify-between gap-3 w-full h-full font-League_Spartan text-[#B0B0B0] hover:bg-primary px-4 py-1 hover:text-backgroundColor hover:font-bold cursor-pointer"
        >
          <HashtagIcon className="w-4 h-4" />
          <p className="flex-1 text-sm pt-1">{item}</p>
        </div>
      </div>
    </>
  );
};

export default HashtagItem;
