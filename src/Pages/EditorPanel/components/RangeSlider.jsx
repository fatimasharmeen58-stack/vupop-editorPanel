/* eslint-disable react/prop-types */
// src/components/CustomSlider.js

import React from "react";
import Slider from "@mui/material/Slider";
import { styled } from "@mui/system";

const PrettoSlider = styled(Slider)({
  color: "#FFF528",
  height: 4,
  "& .MuiSlider-track": {
    border: "none",
  },
  "& .MuiSlider-thumb": {
    height: 12,
    width: 12,
    backgroundColor: "#000",
    border: "2px solid #fff",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "inherit",
    },
    "&::before": {
      display: "none",
    },
  },
});

const RangeSlider = ({ value, onChange }) => {
  return (
    <div className="w-full flex">
      <PrettoSlider
        aria-label="pretto slider"
        value={value}
        onChange={onChange}
        step={5}
        min={0}
        max={100}
      />
    </div>
  );
};

export default RangeSlider;
