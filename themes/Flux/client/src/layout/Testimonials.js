import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";

const Testimonials = () => {
  let [inputClick, setInputClick] = useState(false);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });

  let handleInputClick = () => {
    setInputClick(true);
  };
  return (
    <div id="testimonials-section">
      <div id="testimonials-container">
        <h1 id="testimonialsHeader">Testimonials</h1>
        <h2 id="testimonialsSubheader">See what our users have to say</h2>
        <div
          id="carousel"
          ref={ref}
          className={inView ? "fadeUp" : "invisible"}
        >
          <>
            {inputClick ? (
              <input
                type="radio"
                name="slider"
                title="slide1"
                className="slider-nav"
                onClick={handleInputClick}
              />
            ) : (
              <input
                type="radio"
                name="slider"
                title="slide1"
                className="slider-nav"
                onClick={handleInputClick}
                checked
              />
            )}
          </>
          <input
            type="radio"
            name="slider"
            title="slide2"
            className="slider-nav"
            onClick={handleInputClick}
          />
          <input
            type="radio"
            name="slider"
            title="slide3"
            className="slider-nav"
            onClick={handleInputClick}
          />
          <div className="testimonials">
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
                src={person1}
                loading="lazy"
              ></img>
              <div className="testimonialText">
                <p>
                  Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                  ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                  Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                  mollit cupidatat irure. Laborum magna nulla duis ullamco
                  cillum dolor.
                </p>
                <p className="testimonialFooter">
                  <span>Engineer @ Blue</span>
                  <span>
                    <i className="fa fa-linkedin fa-lg" aria-hidden="true"></i>
                    <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
                  </span>
                </p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
                src={person2}
                loading="lazy"
              ></img>
              <div className="testimonialText">
                <p>
                  Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                  ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                  Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                  mollit cupidatat irure. Laborum magna nulla duis ullamco
                  cillum dolor.
                </p>
                <p className="testimonialFooter">
                  <span>Designer @ Green</span>
                  <span>
                    <i className="fa fa-linkedin fa-lg" aria-hidden="true"></i>
                    <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
                  </span>
                </p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
                src={person3}
                loading="lazy"
              ></img>
              <div className="testimonialText">
                <p>
                  Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                  ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                  Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                  mollit cupidatat irure. Laborum magna nulla duis ullamco
                  cillum dolor.
                </p>
                <p className="testimonialFooter">
                  <span>Founder @ Red</span>
                  <span>
                    <i className="fa fa-linkedin fa-lg" aria-hidden="true"></i>
                    <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
