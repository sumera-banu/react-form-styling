import React from "react";

function InputBox({ label, name, type="text", value, onChange, error }) {
  return (
    <div className="field">
      <label>{label}</label>

      <input
        className={`text-input ${error ? "error-input" : ""}`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
      />

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default InputBox;
