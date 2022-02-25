import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";
import blog1 from "/client/public/blog1.png";
import blog2 from "/client/public/blog2.png";
import blog3 from "/client/public/blog3.png";

const Blog = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });

  return (
    <div id="blog-section">
      <div id="blog-container">
        <h1 id="blogHeader">Blog</h1>
        <h2 id="blogSubheader">Read new and previous articles</h2>
        <div id="blogs" ref={ref} className={inView ? "fadeUp" : "invisible"}>
          <div className="blog">
            <img src={blog1} className="blogImage" />
            <div className="blogInfo">
              <h2 className="blogTitle">Use this to increase conversions</h2>
              <p>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum lorem orem
              </p>
              <div className="blogFooter">
                <div className="blogAuthorContainer">
                  <img
                    className="testimonialImage"
                    alt="Avatar"
                    src={person1}
                    loading="lazy"
                  ></img>
                  <span className="blogAuthor">Tarah Jordan</span>
                </div>
                <p>Mar 24, 2022</p>
              </div>
            </div>
          </div>
          <div className="blog">
            <img src={blog2} className="blogImage" />
            <div className="blogInfo">
              <h2 className="blogTitle">Boost sales with these methods</h2>
              <p>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum lorem orem
              </p>
              <div className="blogFooter">
                <div className="blogAuthorContainer">
                  <img
                    className="testimonialImage"
                    alt="Avatar"
                    src={person2}
                    loading="lazy"
                  ></img>
                  <span className="blogAuthor">Tarah Jordan</span>
                </div>
                <p>Sep 3, 2023</p>
              </div>
            </div>
          </div>
          <div className="blog">
            <img src={blog3} className="blogImage" />
            <div className="blogInfo">
              <h2 className="blogTitle">
                Proven ways to boost monthly revenue
              </h2>
              <p>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum lorem orem
              </p>
              <div className="blogFooter">
                <div className="blogAuthorContainer">
                  <img
                    className="testimonialImage"
                    alt="Avatar"
                    src={person3}
                    loading="lazy"
                  ></img>
                  <span className="blogAuthor">Tarah Jordan</span>
                </div>
                <p>Aug 5, 2022</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
