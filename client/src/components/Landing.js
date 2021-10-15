import React from "react";
import { Link } from "react-router-dom";
import hero from "/client/public/hero.png";
import themeFire from "/client/public/themeFire.png";
import PaypalButton from "./PaypalButton";
import JSZip from "jszip";
import JSZipUtils from "jszip-utils";
import { saveAs } from "file-saver";
import fileSaver from "file-saver";
import b64ToBlob from "b64-to-blob";
//not working, needs "loader"
// import zip from "/themes/Fire.zip";

const Landing = () => {
  let handleClick = () => {
    fetch("http://localhost:3000/download").then((response) => {
      return response.text().then((zipAsBase64) => {
        const blob = b64ToBlob(zipAsBase64, "application/zip");
        fileSaver.saveAs(blob, `Fire.zip`);
      });
    });
    // JSZipUtils.getBinaryContent(zip, function (err, data) {
    //   if (err) throw err;

    //   var zip = new JSZip();
    //   //add loaded files to zip file
    //   zip.file("file.png", data, { binary: true });
    //   //generate download file from that zip file
    //   zip.generateAsync({ type: "blob" }).then(function (blob) {
    //     saveAs(blob, "Download.zip");
    //   });
    // });
  };

  return (
    <div id="landing">
      <div id="hero">
        <div id="left">
          <div id="heroText">
            <h1>Landing page templates for startups</h1>
            <h2>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h2>
            <button id="heroButton">Get Started</button>
          </div>
        </div>
        <div id="right">
          <img id="heroImage" src={hero} loading="lazy"></img>
        </div>
      </div>
      <div onClick={handleClick}>asdfasdfasdf</div>
      <div id="themes">
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeLink">
              <Link to="/themefire" target="_blank">
                <img
                  className="themeImage"
                  src={themeFire}
                  loading="lazy"
                ></img>
              </Link>
            </div>

            <div>
              <PaypalButton />
            </div>
          </div>
          <div className="themeContainer">
            <div className="themeLink">
              <Link to="/themefire" target="_blank">
                <img
                  className="themeImage"
                  src={themeFire}
                  loading="lazy"
                ></img>
              </Link>
            </div>

            <div>
              <PaypalButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
