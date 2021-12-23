import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import blog1 from "/client/public/sweet/blog1.png";
import blog2 from "/client/public/sweet/blog2.png";
import blog3 from "/client/public/sweet/blog3.png";

const SweetEntries = () => {
  let [sidenav, setSidenav] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  return (
    <div id="sweet">
      <div id="title-section">
        <div id="title-container">
          <h1>Anatomy of Art</h1>
          <h2>Taking you on a journey to a land far away.</h2>
        </div>
      </div>

      <div id="nav-section">
        <div id="nav-container">
          <i
            className="fa fa-bars fa-lg"
            id="hamburger"
            aria-hidden="true"
            onClick={handleNavClick}
          ></i>

          <div id="nav-items">
            <div>
              <Link to="/sweet">Home</Link>
            </div>
            <div>
              <Link to="/sweet/about">About</Link>
            </div>
            <div>
              <Link to="/sweet/entries">Blog</Link>
            </div>
            <div>
              <Link to="/sweet/books">Books</Link>
            </div>
            <div>
              <Link to="/sweet/contact">Contact</Link>
            </div>
            <div>
              <i className="fa fa-instagram"></i>
              <i className="fa fa-pinterest"></i>
              <i className="fa fa-facebook"></i>
              <i className="fa fa-youtube"></i>
              <i className="fa fa-rss"></i>
            </div>
          </div>

          {sidenav ? (
            <div id="sidenav">
              <div id="closeButtonContainer">
                <i className="fa fa-times fa-2x" onClick={handleNavClick}></i>
              </div>
              <a>Login</a>
              <a>Sign Up</a>
              <a>Contact</a>
            </div>
          ) : null}
        </div>
      </div>

      <div id="entries-section">
        <div className="entries-row">
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog1} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog2} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog3} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog1} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog2} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog3} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
        <div className="entries-row">
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog1} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
          <div className="blog-entry">
            <Link to="/sweet/entry">
              <img src={blog2} loading="lazy" />
            </Link>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
            <Link to="/sweet/entry">
              <span>Read More</span>{" "}
              <i className="fa fa-angle-double-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>

      <div id="footer-section">
        <div id="footer-container">
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
        </div>
      </div>
    </div>
  );
};

export default SweetEntries;
