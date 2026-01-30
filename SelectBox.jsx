import React from "react";
import '@fontsource/poppins';
function SelectBox({ label, name, value, onChange, options, error }) {
  return (
    <div className="field">
      <label>{label}</label>

      <select
        className= "select-input" name={name} value={value} onChange={onChange}>
        <option value="">Choose option</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default SelectBox;
