import React, { useState, useEffect } from "react";
import dayjs from "dayjs";

const ChatDurationToggle = ({setChatDuration}) => {
  const [selectedDuration, setSelectedDuration] = useState("12Hours");
  const durations = [
    { label: "12Hours", hours: 12 },
    { label: "24Hours", hours: 24 },
    { label: "48Hours", hours: 48 },
  ];

  // Function to calculate the end time from now
  const calculateEndTime = (durationLabel) => {
    const duration = durations.find((d) => d.label === durationLabel);
    if (duration) {
      return dayjs().add(duration.hours, "hour").format("YYYY-MM-DD HH:mm:ss");
    }
    return "";
  };

  // Update end time whenever selected duration changes
  useEffect(() => {
    try {
      const calculatedTime = calculateEndTime(selectedDuration);
      setChatDuration(calculatedTime)
    } catch (error) {
      console.error("Error calculating end time:", error);
    }
  }, [selectedDuration]);

  // Handle selection change
  const handleChange = (duration) => {
    setSelectedDuration(duration);
  };

  return (
    <div className="p-2 bg-[#313136] text-white rounded-lg my-2 mb-5 w-80">
      <div className="flex">
        {durations.map((duration) => (
          <button
            key={duration.label}
            onClick={() => handleChange(duration.label)}
            className={`px-4 py-2 text-lg font-bold rounded-md cursor-pointer ${
              selectedDuration === duration.label
                ? "bg-primary text-black"
                : "bg-[#313136] text-white"
            }`}
          >
            {duration.label}
          </button>
        ))}
      </div>
      
    </div>
  );
};

export default ChatDurationToggle;
