import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
//images
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="testimonials-section">
      <div id="testimonials-container">
        <h1 id="testimonialsHeader">Testimonials</h1>
        <h2 id="testimonialsSubheader">See what our users have to say</h2>
        <div
          id="testimonials"
          ref={ref}
          className={inView ? "fadeUp" : "invisible"}
        >
          <div className="testimonial">
            <img
              className="testimonialImage"
              alt="Avatar"
              src={person1}
              loading="lazy"
            ></img>
            <div className="stars">
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
            </div>
            <h3 className="testimonialText">
              "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
              ullamco cillum dolor. Voluptate exercitation incididunt aliquip
              deserunt reprehenderit elit laborum. Elit aute irure tempor
              cupidatat incididunt sint deserunt ut voluptate aute id deserunt
              ipsum lorem incidunt nisi."
            </h3>
            <div className="testimonialName">
              <p>Tarah Jordan</p>
              <p className="company">Founder @ Lorem</p>
            </div>
          </div>
          <div className="testimonial">
            <img
              className="testimonialImage"
              alt="Avatar"
              src={person2}
              loading="lazy"
            ></img>
            <div className="stars">
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
            </div>
            <h3 className="testimonialText">
              "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
              ullamco cillum dolor. Voluptate exercitation incididunt aliquip
              deserunt reprehenderit elit laborum. Elit aute irure tempor
              cupidatat incididunt sint deserunt ut voluptate aute id deserunt
              ipsum lorem incidunt nisi."
            </h3>
            <div className="testimonialName">
              <p>Kenneth Gliddon</p>
              <p className="company">Designer @ Lorem</p>
            </div>
          </div>
          <div className="testimonial">
            <img
              className="testimonialImage"
              alt="Avatar"
              src={person3}
              loading="lazy"
            ></img>
            <div className="stars">
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
              <i className="fa fa-star" aria-hidden="true"></i>
            </div>
            <h3 className="testimonialText">
              "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
              ullamco cillum dolor. Voluptate exercitation incididunt aliquip
              deserunt reprehenderit elit laborum. Elit aute irure tempor
              cupidatat incididunt sint deserunt ut voluptate aute id deserunt
              ipsum lorem incidunt nisi."
            </h3>
            <div className="testimonialName">
              <p>Joseph Eaton</p>
              <p className="company">Marketing @ Lorem</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
