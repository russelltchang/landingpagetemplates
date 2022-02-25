import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//components
import ResultModal from "../components/Modal";
// import ScrollToTop from "../components/ScrollToTop";
//layout
import Navbar from "./Navbar";
import Landing from "./Landing";
import Privacy from "./Privacy";
import License from "./License";
import Refund from "./Refund";
import Documentation from "./Documentation";
//themes
import Ocean from "../themes/Ocean";
import Tundra from "../themes/Tundra";
import Flux from "../themes/Flux";
import Sweet from "../themes/Sweet";
//pages
import SweetAbout from "../pages/SweetAbout";
import SweetEntry from "../pages/SweetEntry";
import SweetEntries from "../pages/SweetEntries";
import SweetBooks from "../pages/SweetBooks";
import SweetContact from "../pages/SweetContact";

const App = () => {
  let [desktopMode, setDesktopMode] = useState(true);

  let handleResize = (device) => {
    if (device === "desktop") setDesktopMode(true);
    else setDesktopMode(false);
  };

  let [modalOpen, setModalOpen] = useState(false);
  let [paid, setPaid] = useState(false);
  let [error, setError] = useState(false);

  let handleOpen = () => {
    setModalOpen(true);
  };

  let handlePaid = () => {
    setPaid(true);
  };

  let handleError = () => {
    setError(true);
  };

  let handleClose = () => {
    setModalOpen(false);
    setPaid(false);
    setError(false);
  };

  return (
    <Router>
      {/* <ScrollToTop /> */}
      <Routes>
        <Route
          path="/"
          element={
            <Navbar
              handleOpen={handleOpen}
              handlePaid={handlePaid}
              handleError={handleError}
              handleClose={handleClose}
            />
          }
        />
      </Routes>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Landing
                handleOpen={handleOpen}
                handlePaid={handlePaid}
                handleError={handleError}
                handleClose={handleClose}
              />
            }
          />

          <Route
            path="/privacy"
            element={
              <>
                <Navbar
                  handleOpen={handleOpen}
                  handlePaid={handlePaid}
                  handleError={handleError}
                  handleClose={handleClose}
                />
                <Privacy />
              </>
            }
          />

          <Route
            path="/license"
            element={
              <>
                <Navbar
                  handleOpen={handleOpen}
                  handlePaid={handlePaid}
                  handleError={handleError}
                  handleClose={handleClose}
                />
                <License />
              </>
            }
          />

          <Route
            path="/refund"
            element={
              <>
                <Navbar
                  handleOpen={handleOpen}
                  handlePaid={handlePaid}
                  handleError={handleError}
                  handleClose={handleClose}
                />
                <Refund />
              </>
            }
          />

          <Route
            path="/documentation"
            element={
              <>
                <Navbar
                  handleOpen={handleOpen}
                  handlePaid={handlePaid}
                  handleError={handleError}
                  handleClose={handleClose}
                />
                <Documentation />
              </>
            }
          />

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

          <Route path="/flux" element={<Flux />} />
          <Route
            path="/demo/flux"
            element={
              <>
                <Navbar theme="flux" resizer={true} resize={handleResize} />
                <div id="iframe-bg"></div>
                <iframe
                  id="iframe"
                  className={desktopMode ? null : "mobile-iframe"}
                  src="/flux"
                  title="Flux Theme"
                />
              </>
            }
          />

          <Route path="/sweet" element={<Sweet />} />
          <Route path="/sweet/about" element={<SweetAbout />} />
          <Route path="/sweet/entry" element={<SweetEntry />} />
          <Route path="/sweet/entries" element={<SweetEntries />} />
          <Route path="/sweet/books" element={<SweetBooks />} />
          <Route path="/sweet/contact" element={<SweetContact />} />

          <Route
            path="/demo/sweet"
            element={
              <>
                <Navbar theme="sweet" resizer={true} resize={handleResize} />
                <div id="iframe-bg"></div>
                <iframe
                  id="iframe"
                  className={desktopMode ? null : "mobile-iframe"}
                  src="/sweet"
                  title="Sweet Theme"
                />
              </>
            }
          />
        </Routes>
      </main>
      <ResultModal
        open={modalOpen}
        paid={paid}
        error={error}
        close={handleClose}
      />
    </Router>
  );
};

export default App;
