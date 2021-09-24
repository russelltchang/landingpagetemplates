import betalist from "/client/public/betalist.png";

const Landing = (props) => {
  return (
    <div id="landing">
      <div id="hero">
        <div id="left">
          <div id="heroText">
            <h1>Landing page templates for startups</h1>
            <h2>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h2>
          </div>
        </div>
        <div id="right">Hero Image</div>
      </div>
      <div id="featured">
        <div id="betalist" className="featuredLogo">
          BetaList
        </div>
        <div className="featuredLogo">ProductHunt</div>
        <div className="featuredLogo">Webflow</div>
      </div>

      <div id="features">
        <div className="feature">
          <div id="left">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
          <div id="right" className="featureImage">
            Right
          </div>
        </div>
        <div className="feature">
          <div id="left" className="featureImage">
            Left
          </div>
          <div id="right">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
        </div>
        <div className="feature">
          <div id="left">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
          <div id="right" className="featureImage">
            Right
          </div>
        </div>
      </div>

      <div id="testimonials">Testimonials</div>
      <div id="footer">Footer</div>
    </div>
  );
};

export default Landing;
