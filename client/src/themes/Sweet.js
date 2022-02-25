import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
//images
import blog1 from "/client/public/sweet/blog1.png";
import blog2 from "/client/public/sweet/blog2.png";
import blog3 from "/client/public/sweet/blog3.png";
import person from "/client/public/sweet/person.png";
import book1 from "/client/public/sweet/book1.png";
import book2 from "/client/public/sweet/book2.png";
import instagram1 from "/client/public/sweet/instagram1.png";
import instagram2 from "/client/public/sweet/instagram2.png";
import instagram3 from "/client/public/sweet/instagram3.png";
import instagram4 from "/client/public/sweet/instagram4.png";
import instagram5 from "/client/public/sweet/instagram5.png";
import instagram6 from "/client/public/sweet/instagram6.png";
import instagram7 from "/client/public/sweet/instagram7.png";
import instagram8 from "/client/public/sweet/instagram8.png";

const Sweet = () => {
  let [sidenav, setSidenav] = useState(false);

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

      <div id="main-section">
        <div id="blog-section">
          <div id="blog-container">
            <div className="blog-entry">
              <NavLink to="/sweet/entry">
                <h2 className="blog-title">Blog Title Here</h2>
              </NavLink>
              <NavLink to="/sweet/entry">
                <img className="blog-image" src={blog1} loading="lazy" />
              </NavLink>

              <p className="blog-summary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
              <div className="blog-footer">
                <div>
                  <NavLink to="/sweet/entry">
                    <span>Read More</span>
                    <i
                      className="fa fa-angle-double-right"
                      aria-hidden="true"
                    ></i>
                  </NavLink>
                </div>
                <div>
                  <i className="fa fa-comment" aria-hidden="true"></i>
                  <span>6 comments</span>
                </div>
              </div>
            </div>
            <div className="blog-entry">
              <NavLink to="/sweet/entry">
                <h2 className="blog-title">Blog Title Here</h2>
              </NavLink>
              <NavLink to="/sweet/entry">
                <img className="blog-image" src={blog2} loading="lazy" />
              </NavLink>

              <p className="blog-summary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
              <div className="blog-footer">
                <div>
                  <NavLink to="/sweet/entry">
                    <span>Read More</span>
                    <i
                      className="fa fa-angle-double-right"
                      aria-hidden="true"
                    ></i>
                  </NavLink>
                </div>
                <div>
                  <i className="fa fa-comment" aria-hidden="true"></i>
                  <span>7 comments</span>
                </div>
              </div>
            </div>
            <div className="blog-entry">
              <NavLink to="/sweet/entry">
                <h2 className="blog-title">Blog Title Here</h2>
              </NavLink>
              <NavLink to="/sweet/entry">
                <img className="blog-image" src={blog3} loading="lazy" />
              </NavLink>

              <p className="blog-summary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
              <div className="blog-footer">
                <div>
                  <NavLink to="/sweet/entry">
                    <span>Read More</span>
                    <i
                      className="fa fa-angle-double-right"
                      aria-hidden="true"
                    ></i>
                  </NavLink>
                </div>
                <div>
                  <i className="fa fa-comment" aria-hidden="true"></i>
                  <span>9 comments</span>
                </div>
              </div>
            </div>
            <div className="blog-entry">
              <NavLink to="/sweet/entry">
                <h2 className="blog-title">Blog Title Here</h2>
              </NavLink>
              <NavLink to="/sweet/entry">
                <img className="blog-image" src={blog1} loading="lazy" />
              </NavLink>

              <p className="blog-summary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
              <div className="blog-footer">
                <div>
                  <NavLink to="/sweet/entry">
                    <span>Read More</span>
                    <i
                      className="fa fa-angle-double-right"
                      aria-hidden="true"
                    ></i>
                  </NavLink>
                </div>
                <div>
                  <i className="fa fa-comment" aria-hidden="true"></i>
                  <span>6 comments</span>
                </div>
              </div>
            </div>
            <div className="blog-entry">
              <NavLink to="/sweet/entry">
                <h2 className="blog-title">Blog Title Here</h2>
              </NavLink>
              <NavLink to="/sweet/entry">
                <img className="blog-image" src={blog2} loading="lazy" />
              </NavLink>

              <p className="blog-summary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
              <div className="blog-footer">
                <div>
                  <NavLink to="/sweet/entry">
                    <span>Read More</span>
                    <i
                      className="fa fa-angle-double-right"
                      aria-hidden="true"
                    ></i>
                  </NavLink>
                </div>
                <div>
                  <i className="fa fa-comment" aria-hidden="true"></i>
                  <span>7 comments</span>
                </div>
              </div>
            </div>

            <div id="button-container">
              <NavLink to="/sweet/entries">
                <span>See More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div id="side-section">
          <div id="side-container">
            <section>
              <h2>Welcome!</h2>
              <img src={person} loading="lazy" />
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Egestas purus viverra accumsan in nisl nisi.
              </p>
            </section>
            <section>
              <h2>Subscribe</h2>
              <form>
                <p>
                  Never miss a post! Receive new blog posts directly to your
                  inbox.
                </p>
                <input type="text" placeholder="First name" required />
                <input type="text" placeholder="Last name" required />
                <input type="email" placeholder="E-mail address" required />
                <input type="submit" value="Subscribe" />
              </form>
            </section>
            <section>
              <h2>New Books</h2>
              <div className="book">
                <img src={book1} loading="lazy" />
                <p>Available August 31, 2023</p>
              </div>
              <div className="book">
                <img src={book2} loading="lazy" />
                <p>Available September 15, 2023</p>
              </div>
            </section>
            <section>
              <h2>Instagram</h2>
              <div className="instagram-row">
                <img src={instagram1} loading="lazy" />
                <img src={instagram2} loading="lazy" />
              </div>
              <div className="instagram-row">
                <img src={instagram3} loading="lazy" />
                <img src={instagram4} loading="lazy" />
              </div>
              <div className="instagram-row">
                <img src={instagram5} loading="lazy" />
                <img src={instagram6} loading="lazy" />
              </div>
              <div className="instagram-row">
                <img src={instagram7} loading="lazy" />
                <img src={instagram8} loading="lazy" />
              </div>
              <div>
                <button>
                  <i className="fa fa-instagram"></i> <span>Follow</span>
                </button>
              </div>
            </section>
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

export default Sweet;
