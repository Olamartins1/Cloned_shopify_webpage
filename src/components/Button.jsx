import React from "react";

const Button = (props) => {
  return (
    <button
      style={{
        width: props.width,
        height: props.height,
        backgroundColor: props.backgroundColor,
        color: props.color,
        border: props.border,
        fontSize: "18px",
        cursor: "pointer",
        borderRadius: "25px",
      }}
    >
      {props.text}
    </button>
  );
};

export default Button;
