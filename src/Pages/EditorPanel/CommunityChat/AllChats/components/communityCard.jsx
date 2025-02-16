import React from "react";
import { useNavigate } from "react-router-dom";

const CommunityCard = ({ data, managerLogo }) => {
    const maxDescriptionLength = 100;
    const navigate = useNavigate();

    const truncateText = (text, maxLength) => {
        if (text.length > maxLength) {
            return `${text.substring(0, maxLength)}...`;
        }
        return text;
    };


    return (
        <div
            className="bg-[#333333] rounded-lg w-full h-64 border border-gray-700 overflow-hidden relative py-4 cursor-pointer"
            style={{
                backgroundImage: `url(${data?.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            onClick = {() => {
                console.log("in func")
                navigate(`chat`, {
                    state: { item: data },
                  })
            }}
           
        >
            {/* Manager Logo (Top-left rounded corner)
      <img
        src={managerLogo}
        alt="Manager Logo"
        className="w-12 h-12 object-cover rounded-tl-full absolute top-0 left-0 m-2"
      /> */}

            {/* Content Section */}
            <div className="absolute bottom-0 left-0 w-full rounded-lg text-primary bg-[#333333] p-4 h-48">
                {/* <div className="relative"> */}
                    <img
                        src={managerLogo}
                        alt="profile"
                        className="w-12 h-12 object-cover rounded-full border border-white absolute top-[-15px] left-0 ml-2"
                    />
                {/* </div> */}


                <h2 className="text-primary text-lg font-bold mt-8">{data?.name}</h2>
                {/* Truncated Description */}
                <p className="text-gray-300 text-sm mt-2">

                    {truncateText(data?.description, maxDescriptionLength)}
                    {data?.description?.length > maxDescriptionLength}
                </p>

                {/* Icons and Stats */}
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                            <img

                                src='/icons/User.svg'
                                alt="User icon"
                                className="w-5 h-5 object-cover my-2"
                            />
                            <span className="text-gray-200 ml-1">{data.members.length}</span>
                        </div>
                        <div className="flex items-center">
                            <img

                                src='/icons/Flash.svg'
                                alt="User icon"
                                className="w-5 h-5 object-cover my-2"
                            />
                            <span className="text-gray-200 ml-1">{data.messageCount}</span>
                        </div>
                    </div>

                    <button className="bg-primary text-black p-2 rounded">
                        <img

                            src='/icons/Bin.svg'
                            alt="User icon"
                            className="w-4 h-5 object-cover"
                        />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CommunityCard;
