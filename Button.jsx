import React from "react";

function Button({ text, type = "submit" }) {
  return (
    <button type={type} className="btn">
      {text}
    </button>
  );
}

export default Button;
