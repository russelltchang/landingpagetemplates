import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const SweetContact = () => {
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

      <div id="contact-section">
        <h1>Get in touch</h1>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="E-mail address" required />
          <textarea type="text" placeholder="Write message here" required />
          <input type="submit" value="Submit" />
        </form>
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

export default SweetContact;
