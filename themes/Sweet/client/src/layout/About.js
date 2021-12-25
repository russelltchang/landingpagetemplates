import React from "react";
//images
import person from "/client/public/person.png";
//components
import Title from "./Title";
import Nav from "./Nav";
import Footer from "./Footer";

const About = () => {
  return (
    <div id="sweet">
      <Title />
      <Nav />
      <div id="about-section">
        <div>
          <img src={person} loading="lazy" />
        </div>
        <h2>Hi! Welcome to the blog.</h2>
        <p>
          At the intersection of lorem and ipsum. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi.
        </p>
        <i>— Sally Doe</i>
      </div>
      <Footer />
    </div>
  );
};

export default About;
