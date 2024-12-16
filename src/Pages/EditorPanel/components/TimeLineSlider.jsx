/* eslint-disable react/prop-types */
const TimeLineSlider = ({ duration, onTimeSelect }) => {
  // Generate time markers
  const markers = [];
  for (let i = 0; i <= duration; i += 10) {
    markers.push(i);
  }

  return (
    <div className="w-full overflow-x-scroll scrollbar-hide py-4">
      <div className="flex flex-row">
        {markers.map((time, index) => (
          <div key={index} className="flex flex-row">
            <div
              className="w-20 border-t-2 h-4 px-1 border-s-2 text-xs cursor-pointer text-primary hover:text-primary"
              onClick={() => onTimeSelect(time)}
            >
              {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, "0")}
            </div>
            <div
              className="w-20 border-t-2 h-3 px-1 border-s-2 text-xs cursor-pointer"
              onClick={() => onTimeSelect(time+5)}
            ></div>
          </div>
        ))}
        <div
          className="w-5 h-4 px-1 border-s-2 text-xs cursor-pointer text-primary hover:text-primary"
          onClick={() => onTimeSelect(duration)}
        >
          {Math.floor(duration / 60)}:
          {Math.floor(duration % 60)
            .toString()
            .padStart(2, "0")}
        </div>
      </div>
    </div>
  );
};

export default TimeLineSlider;
