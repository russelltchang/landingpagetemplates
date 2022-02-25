import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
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
              <NavLink
                to="/sweet"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
                end
              >
                Home
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/about"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                About
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/entries"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Blog
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/books"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Books
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/contact"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Contact
              </NavLink>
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
              <div>
                <NavLink
                  to="/sweet"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                  end
                >
                  Home
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/about"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  About
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/entries"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Blog
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/books"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Books
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/contact"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Contact
                </NavLink>
              </div>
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
          <div>Copyright &copy; 2023, Anatomy of Art</div>
          <div>
            <i className="fa fa-instagram"></i>
            <i className="fa fa-pinterest"></i>
            <i className="fa fa-facebook"></i>
            <i className="fa fa-youtube"></i>
            <i className="fa fa-rss"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SweetEntries;
