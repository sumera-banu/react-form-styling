import React from "react";
import '@fontsource/poppins';
function RadioButton({ label, type="radio",name, options, value, onChange, error }) {
  return (
    <div className="field">
      <label className="radio-label">{label}</label>
      <div className="radio-field">
      {options.map((opt) => (
        <label key={opt}>
          <input type={type} name={name} value={opt} checked={value === opt} onChange={onChange}/> {opt}
          
          {/* <span className="checkmark">::after</span> */}
        </label>
      ))}
</div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default RadioButton;
