import React from "react";
import { NavLink } from "react-router-dom";
//images
import blog1 from "/client/public/blog1.png";
import blog2 from "/client/public/blog2.png";
import blog3 from "/client/public/blog3.png";

const Blog = () => {
  return (
    <div id="blog-section">
      <div id="blog-container">
        <div className="blog-entry">
          <NavLink to="/entry">
            <h2 className="blog-title">Blog Title Here</h2>
          </NavLink>
          <NavLink to="/entry">
            <img className="blog-image" src={blog1} loading="lazy" />
          </NavLink>

          <p className="blog-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
          <div className="blog-footer">
            <div>
              <NavLink to="/entry">
                <span>Read More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
            <div>
              <i className="fa fa-comment" aria-hidden="true"></i>
              <span>6 comments</span>
            </div>
          </div>
        </div>
        <div className="blog-entry">
          <NavLink to="/entry">
            <h2 className="blog-title">Blog Title Here</h2>
          </NavLink>
          <NavLink to="/entry">
            <img className="blog-image" src={blog2} loading="lazy" />
          </NavLink>

          <p className="blog-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
          <div className="blog-footer">
            <div>
              <NavLink to="/entry">
                <span>Read More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
            <div>
              <i className="fa fa-comment" aria-hidden="true"></i>
              <span>7 comments</span>
            </div>
          </div>
        </div>
        <div className="blog-entry">
          <NavLink to="/entry">
            <h2 className="blog-title">Blog Title Here</h2>
          </NavLink>
          <NavLink to="/entry">
            <img className="blog-image" src={blog3} loading="lazy" />
          </NavLink>

          <p className="blog-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
          <div className="blog-footer">
            <div>
              <NavLink to="/entry">
                <span>Read More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
            <div>
              <i className="fa fa-comment" aria-hidden="true"></i>
              <span>9 comments</span>
            </div>
          </div>
        </div>
        <div className="blog-entry">
          <NavLink to="/entry">
            <h2 className="blog-title">Blog Title Here</h2>
          </NavLink>
          <NavLink to="/entry">
            <img className="blog-image" src={blog1} loading="lazy" />
          </NavLink>

          <p className="blog-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
          <div className="blog-footer">
            <div>
              <NavLink to="/entry">
                <span>Read More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
            <div>
              <i className="fa fa-comment" aria-hidden="true"></i>
              <span>6 comments</span>
            </div>
          </div>
        </div>
        <div className="blog-entry">
          <NavLink to="/entry">
            <h2 className="blog-title">Blog Title Here</h2>
          </NavLink>
          <NavLink to="/entry">
            <img className="blog-image" src={blog2} loading="lazy" />
          </NavLink>

          <p className="blog-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
          <div className="blog-footer">
            <div>
              <NavLink to="/entry">
                <span>Read More</span>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
              </NavLink>
            </div>
            <div>
              <i className="fa fa-comment" aria-hidden="true"></i>
              <span>7 comments</span>
            </div>
          </div>
        </div>

        <div id="button-container">
          <NavLink to="/entries">
            <span>See More</span>
            <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Blog;
