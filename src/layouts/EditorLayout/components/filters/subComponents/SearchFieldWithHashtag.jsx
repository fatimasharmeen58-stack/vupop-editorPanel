/* eslint-disable react/prop-types */
import { LuHash as HashtagIcon } from "react-icons/lu";
import { RxCross2 as DeleteIcon } from "react-icons/rx";

const SearchFieldWithHashtag = ({
  searchValue,
  handleSearchChange,
  hashtags,
  removeHashTag,
}) => {
  return (
    <>
      <div className="border font-League_Spartan border-primary rounded-md overflow-hidden flex items-center px-2 py-1 gap-2">
        <div className="pointer-events-none">
          <HashtagIcon className="w-5 h-5 text-[#B0B0B0]" />
        </div>

        <div className="flex-1 flex flex-row items-center overflow-auto gap-2">
          <div className=" overflow-auto scrollbar-hide">
            {hashtags.length > 0 && (
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {hashtags.map((hashtag, id) => (
                    <div
                      key={id}
                      className="bg-primary text-backgroundColor px-2 py-1  rounded flex flex-row items-center gap-1"
                    >
                      <p className="text-sm whitespace-nowrap">{hashtag}</p>
                      <button>
                        <DeleteIcon
                          onClick={() => removeHashTag(hashtag)}
                          className="w-4 h-4"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-16">
            <input
              type="search"
              id="default-search"
              className="w-full leading-none text-sm text-[#B0B0B0] border-none bg-secondary font-League_Spartan placeholder-[#B0B0B0] focus:outline-none"
              placeholder="Search"
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchFieldWithHashtag;
