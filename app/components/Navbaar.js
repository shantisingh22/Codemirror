import React, { useState, useEffect } from "react";

const Navbaar = ({darkTheme, setDarkTheme}) => {

  useEffect(() => {
    if (darkTheme) {
      document.body.style.backgroundColor = "#000000";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
    }
  }, [darkTheme]);

  return (
    <div className={`header1 ${darkTheme ? "darkHeader" : ""}`}>
      <div className="left">
        <button
          className="iconButton"
          onClick={() => window.history.back()}
        >
          ⬅
        </button>

        {/* Theme toggle button */}
        <button
          className={`iconButton ${darkTheme ? "darkButton" : ""}`}
          onClick={() => setDarkTheme(!darkTheme)}
        >
          {darkTheme ? "🌞" : "🌙"}
        </button>
      </div>
    </div>
  );
};

export default Navbaar;
