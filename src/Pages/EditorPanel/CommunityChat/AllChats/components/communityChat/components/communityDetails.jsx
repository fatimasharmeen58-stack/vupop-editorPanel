import React, { useEffect, useState } from "react";

const CommunityDetails = ({ data, messageCount }) => {

    const [durationRemaining, setDurationRemaining] = useState("");
    const [formattedDate, setFormattedDate] = useState("");
  
    useEffect(() => {
      const formatDate = (dateString) => {
        const date = new Date(dateString);
        // Format date as "2 Aug, 2024"
        return date.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      };
  
      setFormattedDate(formatDate(data.date));
    }, [data.date]);

  useEffect(() => {
    const calculateDuration = () => {
      const now = new Date();
      const endTime = new Date(data.endTime);

      // Calculate the difference in milliseconds
      const diffInMs = endTime - now;

      if (diffInMs > 0) {
        // Convert milliseconds to hours and minutes
        const hours = Math.floor(diffInMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));

        setDurationRemaining(`${hours} hours ${minutes} minutes`);
      } else {
        setDurationRemaining("Event Ended");
      }
    };

    calculateDuration();
  }, [data.endTime]);
    useEffect(() => {
        console.log("data", data);
    }, [data]);



    return (
        <div className="flex flex-col justify-between items-center h-full bg-[#1B1B1C] text-white rounded-lg border border-gray-500">
            <div>
            {/* Header Image */}
            <div className="w-full h-28 overflow-hidden rounded-t-lg">
                <img
                    src={data.image}
                    alt="Community"
                    className="w-full h-full object-cover"
                />
            </div>


            {/* Community Details */}
            <div className="p-4">
                <div className="flex flex-col justify-center items-center mt-4">
                    <h2 className="text-2xl font-bold mb-2 text-primary">{data.name}</h2>
                    <p className="text-gray-400 text-sm mb-4 mt-2 text-center w-88">{data.description}</p>
                </div>

                {/* buttons */}
                <div className="flex justify-center gap-x-4">
                    <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center p-2 rounded-full shadow-xl m-2 px-4 ">
                            <img
                                src='/icons/User.svg'
                                alt="User"
                                className="w-5 h-5 object-cover"
                            />
                            <span className="ml-2 text-white font-bold">{data.members.length}</span>
                        </div>

                        <div className="flex items-center p-2 rounded-full shadow-xl m-2 px-4 ">
                            <img
                                src='/icons/Flash.svg'
                                alt="Flash"
                                className="w-5 h-5 object-cover"
                            />
                            <span className="ml-2 text-white font-bold">{data.messageCount}</span>
                        </div>
                    </div>

                </div>

                {/* Duration and Other Info */}
                <div className="pt-2">
                    <p className="flex justify-between border-b border-gray-600 py-4">
                        <span>Duration Remaining</span>
                        <span className="text-primary font-bold">{durationRemaining}</span>
                    </p>
                    <p className="flex justify-between border-b border-gray-600 py-4">
                        <span>Chat Started on</span>
                        <span>{formattedDate}</span>
                    </p>
                    <p className="flex justify-between border-b border-gray-600 py-4">
                        <span>Total Users Joined</span>
                        <span>{data.members.length}</span>
                    </p>
                    <p className="flex justify-between border-b border-gray-600 py-4">
                        <span>Total Messages</span>
                        <span>{messageCount}</span>
                    </p>
                </div>
                </div>
                </div>

                {/* Delete Chat Button */}
                <button className="w-5/6 border border-white text-white p-2 rounded-md m-4">
                <div className="flex justify-center items-center gap-x-4">
                    <span>Delete Chat </span>
                    <img src="/icons/BinWhite.svg" className="w-4 h-4 " />
                    </div>
                </button>
        </div>
    );
};

export default CommunityDetails;
