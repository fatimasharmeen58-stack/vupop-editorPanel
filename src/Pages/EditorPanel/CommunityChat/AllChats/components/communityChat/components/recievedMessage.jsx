import React from 'react';

const RecievedMessage = ({ data }) => {
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
      
        // Check if the date is today
        const isToday =
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear();
      
        // If the date is today, show only the time
        if (isToday) {
          return date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          });
        }
      
        // Otherwise, show the date and time
        return date.toLocaleDateString([], {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }) 
      };

  return (
    <div className="ml-3">
      <div className="flex gap-x-3 justify-start items-center">
        <img
          src={data.senderImage}
          alt="Sender"
          className="h-10 w-10 rounded-full border border-white"
        />
        <p>{data.senderName}</p>
        <p className="text-gray-500">{formatTime(data.date)}</p>
      </div>

      <div className="p-2 mb-2 ml-10 bg-[#1B1B1C] rounded-md inline-block max-w-[50%] break-words">
        <p style={{ fontFamily: "Arial, sans-serif", textTransform: "none" }}>{data.message}</p>
      </div>
    </div>
  );
};

export default RecievedMessage;
