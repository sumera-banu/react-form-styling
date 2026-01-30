import React from "react";

function CheckBox({ label, name, checked, onChange }) {
  return (
    <div className="field">
      <label>
    <input type="checkbox" name={name} checked={checked} onChange={onChange}/>{label}
      </label>
    </div>
  );
}

export default CheckBox;
