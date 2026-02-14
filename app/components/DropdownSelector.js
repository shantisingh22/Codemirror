import React from 'react';
function DropdownSelector({ language, onChange, onFullScreen }) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div  className="dropdown-container">
      <div className="dropdownBox">
        <h3>Select Language:</h3>
        <select value={language} onChange={handleChange}>
          <option value="Python3">Python3</option>
          <option value="C++">C++</option>
          <option value="Java">Java</option>
           <option value="JavaScript">JavaScript</option>
        </select>
      </div>

      <div className="FullScreen"
        onClick={onFullScreen}
        title="Toggle Full Screen"
      >
        ⤢
      </div>
    </div>
  );
}
export default DropdownSelector;


