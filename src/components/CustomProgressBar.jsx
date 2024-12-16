/* eslint-disable react/prop-types */
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";

const CustomProgressBar = ({ percentage }) => {
  return (
    <>
      <CircularProgressbar
        styles={buildStyles({
          pathTransitionDuration: 0.5,
          pathColor: `#F8FD24`,
          trailColor: "#8B8B8B",
        })}
        value={percentage}
        minValue={0}
        maxValue={100}
      />
    </>
  );
};

export default CustomProgressBar;
