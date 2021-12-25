import React from "react";
//images
import book1 from "/client/public/book1.png";
import book2 from "/client/public/book2.png";
//components
import Title from "./Title";
import Nav from "./Nav";
import Footer from "./Footer";

const Books = () => {
  return (
    <div id="sweet">
      <Title />
      <Nav />
      <div id="books-section">
        <div className="books-row">
          <div className="book">
            <img src={book1} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
          <div className="book">
            <img src={book2} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
        </div>
        <div className="books-row">
          <div className="book">
            <img src={book1} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
          <div className="book">
            <img src={book2} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Books;
