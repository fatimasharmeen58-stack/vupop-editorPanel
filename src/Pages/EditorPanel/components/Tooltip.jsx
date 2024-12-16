/* eslint-disable react/prop-types */
import { useState } from "react";

const Tooltip = ({ content, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <div
        className={`absolute z-10 inline-block px-3 py-2 text-sm font-medium text-secondary transition-opacity duration-300 bg-white rounded-lg border-white shadow-sm ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          bottom: "100%",
          left: "50%",
          transform: "translateX(-50%)",
          marginBottom: "0.5rem",
        }}
      >
        {content}
        <div
          className="tooltip-arrow"
          style={{
            width: "0",
            height: "0",
            borderLeft: "0.5rem solid transparent",
            borderRight: "0.5rem solid transparent",
            borderTop: "0.5rem solid #fff",
            position: "absolute",
            bottom: "-0.5rem",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default Tooltip;
