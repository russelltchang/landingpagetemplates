import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Landing from "./Landing";
import Ocean from "./themes/Ocean";
import Tundra from "./themes/Tundra";

const App = () => {
  let [desktopMode, setDesktopMode] = useState(true);

  let handleResize = (device) => {
    if (device === "desktop") setDesktopMode(true);
    else setDesktopMode(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navbar />} />
      </Routes>
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/ocean" element={<Ocean />} />
          <Route
            path="/demo/ocean"
            element={
              <>
                <Navbar theme="ocean" resizer={true} resize={handleResize} />
                <div id="iframe-bg"></div>
                <iframe
                  id="iframe"
                  className={desktopMode ? null : "mobile-iframe"}
                  src="/ocean"
                  title="Ocean Theme"
                />
              </>
            }
          />

          <Route path="/tundra" element={<Tundra />} />
          <Route
            path="/demo/tundra"
            element={
              <>
                <Navbar theme="tundra" resizer={true} resize={handleResize} />
                <div id="iframe-bg"></div>
                <iframe
                  id="iframe"
                  className={desktopMode ? null : "mobile-iframe"}
                  src="/tundra"
                  title="Tundra Theme"
                />
              </>
            }
          />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
