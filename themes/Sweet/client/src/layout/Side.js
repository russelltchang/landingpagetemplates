import React from "react";
//images
import person from "/client/public/person.png";
import book1 from "/client/public/book1.png";
import book2 from "/client/public/book2.png";
import instagram1 from "/client/public/instagram1.png";
import instagram2 from "/client/public/instagram2.png";
import instagram3 from "/client/public/instagram3.png";
import instagram4 from "/client/public/instagram4.png";
import instagram5 from "/client/public/instagram5.png";
import instagram6 from "/client/public/instagram6.png";
import instagram7 from "/client/public/instagram7.png";
import instagram8 from "/client/public/instagram8.png";

const Side = () => {
  return (
    <div id="side-section">
      <div id="side-container">
        <section>
          <h2>Welcome!</h2>
          <img src={person} loading="lazy" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi.
          </p>
        </section>
        <section>
          <h2>Subscribe</h2>
          <form>
            <p>
              Never miss a post! Receive new blog posts directly to your inbox.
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
  );
};

export default Side;
