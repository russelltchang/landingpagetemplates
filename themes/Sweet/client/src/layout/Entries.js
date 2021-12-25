import React from "react";
import { NavLink } from "react-router-dom";
//images
import blog1 from "/client/public/blog1.png";
import blog2 from "/client/public/blog2.png";
import blog3 from "/client/public/blog3.png";
//components
import Title from "./Title";
import Nav from "./Nav";
import Footer from "./Footer";

const Entries = () => {
  return (
    <div id="sweet">
      <Title />
      <Nav />
      <div id="entries-section">
        <div className="entries-row">
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog1} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog2} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog3} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog1} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog2} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog3} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog1} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
          <div className="blog-entry">
            <NavLink to="/entry">
              <img src={blog2} loading="lazy" />
            </NavLink>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <NavLink to="/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </NavLink>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Entries;
