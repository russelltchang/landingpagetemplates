import React, { useEffect, useState } from "react";
import Nav from "./Nav";
import Hero from "./Hero";
import Logos from "./Logos";
import Team from "./Team";
import Benefits from "./Benefits";
import Features from "./Features";
import Testimonials from "./Testimonials";
import Pricing from "./Pricing";
import Footer from "./Footer";

const Tundra = () => {
  let [scroll, setScroll] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  let handleScroll = () => {
    if (window.scrollY > 1) {
      setScroll(true);
    } else {
      setScroll(false);
    }
  };

  return (
    <div id="tundra">
      <Nav scroll={scroll} />
      <Hero />
      <Benefits />
      <Features />
      <Team />
      <Testimonials />
      <Pricing />
      <Logos />
      <Footer />
    </div>
  );
};

export default Tundra;
