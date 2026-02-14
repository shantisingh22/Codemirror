// import React, { useState } from 'react';
// import DropdownSelector from './DropdownSelector';
// import CodeEditor from './CodeEditor';
// import SubmitHandler from './SubmitHandler';
// import Navbaar from './Navbaar';
// import ProblemTabs from './ProblemTabs';
// import { useFullScreen } from './Fullscreen';

// function Homepage({ id }) {
//   const [language, setLanguage] = useState('Python');
//   const [code, setCode] = useState('');
//   const [output, setOutput] = useState('');
//   const [darkTheme, setDarkTheme] = useState(false);

//   const { targetRef: leftPanelRef, toggleFullScreen: toggleLeftFullScreen } = useFullScreen();
//   const { targetRef: rightPanelRef, toggleFullScreen: toggleRightFullScreen } = useFullScreen();

//   const handleRun = () => {
//     try {
//       let outputData = '';
//       const originalConsoleLog = console.log;
//       console.log = (...args) => { outputData += args.join(' ') + '\n'; };

//       if (language.toLowerCase().includes('python')) {
//         const func = new Function(code);
//         func();
//       } else if (language.toLowerCase().includes('javascript')) {
//         eval(code);
//       } else {
//         setOutput('▶️ Run not supported for this language.');
//       }

//       setOutput(outputData || '✅ No console output');
//       console.log = originalConsoleLog;
//     } catch (err) {
//       setOutput('Error: ' + err.message);
//     }
//   };

//   return (
//     <div className={darkTheme ? "dark" : ""}>
//       <Navbaar darkTheme={darkTheme} setDarkTheme={setDarkTheme} />

//       <div className={`maincontent ${darkTheme ? "dark" : ""}`}>
//         {/* Left Panel */}
//         <div className="left-panel" ref={leftPanelRef}>
//           <ProblemTabs problemId={id} onFullScreen={toggleLeftFullScreen} />
//         </div>

//         {/* Right Panel */}
//         <div className="right-panel" ref={rightPanelRef}>
//           <div className="editor-header">
//             <DropdownSelector
//               language={language}
//               onChange={setLanguage}
//               onFullScreen={toggleRightFullScreen}
//             />
//           </div>

//           <div className="editor-box">
//             <CodeEditor selectedLanguage={language} onCodeChange={setCode} />
//           </div>

//           <div className="runbottonBox">
//             <SubmitHandler code={code} language={language} problemId={id} />
//           </div>
//         </div>
//       </div>
//     </div>

//   );
// }
// export default Homepage;





import React, { useState } from 'react';
import DropdownSelector from './DropdownSelector';
import CodeEditor from './CodeEditor';
import SubmitHandler from './SubmitHandler';
import Navbaar from './Navbaar';
import ProblemTabs from './ProblemTabs';
import { useFullScreen } from './Fullscreen';

function Homepage({ id }) {
  const [language, setLanguage] = useState('Python');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [darkTheme, setDarkTheme] = useState(false);
  const [leftWidth, setLeftWidth] = useState(400); 

  const { targetRef: leftPanelRef, toggleFullScreen: toggleLeftFullScreen } = useFullScreen();
  const { targetRef: rightPanelRef, toggleFullScreen: toggleRightFullScreen } = useFullScreen();

  const handleMouseDown = (e) => {
    const startX = e.clientX;
    const startWidth = leftWidth;

    const handleMouseMove = (e) => {
      const newWidth = startWidth + (e.clientX - startX);
      if (newWidth > 250 && newWidth < 800) {
        setLeftWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div className={darkTheme ? "dark" : ""}>
      <Navbaar darkTheme={darkTheme} setDarkTheme={setDarkTheme} />

      <div className={`maincontent ${darkTheme ? "dark" : ""}`}>
        <div className="left-panel" ref={leftPanelRef} style={{ width: leftWidth }}>
          <ProblemTabs problemId={id} onFullScreen={toggleLeftFullScreen} />
        </div>
        <div className="right-panel" ref={rightPanelRef}>
          <div className="editor-header">
            <DropdownSelector
              language={language}
              onChange={setLanguage}
              onFullScreen={toggleRightFullScreen}
            />
          </div>
          <div className="editor-box">
            <CodeEditor selectedLanguage={language} onCodeChange={setCode} />
          </div>

          <div className="runbottonBox">
            <SubmitHandler code={code} language={language} problemId={id} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Homepage;






