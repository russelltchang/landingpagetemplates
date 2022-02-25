import React, { useState } from "react";

const Video = () => {
  let [overlay, setOverlay] = useState(false);

  let handleOverlay = () => {
    let video = document.querySelector("iframe");
    if (overlay) {
      let iframeSrc = video.src;
      video.src = iframeSrc;
    }
    setOverlay((overlay) => !overlay);
  };

  return (
    <div id="video-section">
      <div id="videoTextContainer">
        <h1>A video is worth a thousand pictures</h1>
        <h2>View a demo of how our products works</h2>
      </div>
      <div id="videoContainer">
        <div
          id="overlay"
          onClick={handleOverlay}
          style={{ display: overlay ? "block" : "none" }}
        >
          <iframe
            src="https://www.youtube.com/embed/mkggXE5e2yk?mute=1"
            loading="lazy"
          ></iframe>
        </div>
        <div id="circle" onClick={handleOverlay}>
          <i className="fa fa-play fa-lg" aria-hidden="true"></i>
        </div>
      </div>
    </div>
  );
};

export default Video;
