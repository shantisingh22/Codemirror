import React from 'react';
function InputBox({ input, onChange }) {
  return (
    <div>
      <label className="label">Input:</label>
      <textarea
        className="textbox"
        rows="4"
        value={input}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter input here"
      />
    </div>
  );
}
export default InputBox;
