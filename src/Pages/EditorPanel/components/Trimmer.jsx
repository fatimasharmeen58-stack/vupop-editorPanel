/* eslint-disable react/prop-types */
import * as React from "react";
import Slider from "@mui/material/Slider";

export default function Trimmer({ duration, setInterval }) {
  const [value, setValue] = React.useState([0, duration]);
  const minGap = 1;
  React.useEffect(() => {
    setValue([0, duration]);
  }, [duration]);

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleChange = (event, newValue) => {
    if (newValue[1] - newValue[0] >= minGap) {
      setValue(newValue);
    }
  };

  return (
    <div className="flex flex-row justify-center items-center">
      <div className="w-full">
        <Slider
          value={value}
          onChange={handleChange}
          min={0}
          max={duration}
          step={1}
          onChangeCommitted={(event, newValue) => {
            setInterval({ start: newValue[0], end: newValue[1] });
          }}
          getAriaLabel={() => "Temperature range"}
          valueLabelDisplay="auto"
          getAriaValueText={(value) => formatTime(value)}
          valueLabelFormat={(value) => formatTime(value)}
          sx={{
            color: "#FFF528",
            height: 8,
            "& .MuiSlider-track": {
              border: "none",
            },
            "& .MuiSlider-thumb": {
              height: 24,
              width: 24,
              backgroundColor: "#000",
              border: "3px solid #FFF528",
              "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
                boxShadow: "inherit",
              },
              "&::before": {
                display: "none",
              },
            },
            "& .MuiSlider-valueLabel": {
              lineHeight: 1.2,
              fontSize: 12,
              background: "unset",
              padding: 0,
              width: 32,
              height: 32,
              borderRadius: "50% 50% 50% 0",
              backgroundColor: "#FFF528",
              color: "#000",
              transformOrigin: "bottom left",
              transform: "translate(50%, -100%) rotate(-45deg) scale(0)",
              "&::before": { display: "none" },
              "&.MuiSlider-valueLabelOpen": {
                transform: "translate(50%, -100%) rotate(-45deg) scale(1)",
              },
              "& > *": {
                transform: "rotate(45deg)",
              },
            },
          }}
        />
      </div>
    </div>
  );
}
