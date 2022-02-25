import React from "react";
//components
import Title from "./Title";
import Nav from "./Nav";
import Footer from "./Footer";

const Contact = () => {
  return (
    <div id="sweet">
      <Title />
      <Nav />
      <div id="contact-section">
        <h1>Get in touch</h1>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="E-mail address" required />
          <textarea type="text" placeholder="Write message here" required />
          <input type="submit" value="Submit" />
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
