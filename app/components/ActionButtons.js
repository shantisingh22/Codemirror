function ActionButtons({ onRun, onSubmit }) {
  return (
    <div className="submitbuttonDiv">
      <button className="runbutton" onClick={onRun}>Run</button>
      {/* <button className="submitbutton" onClick={onSubmit}>Submit</button> */}
    </div>
  );
}

export default ActionButtons;
