import React from "react";
import { BrowserRouter as Router, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Landing from "./Landing";
import ThemeFire from "./ThemeFire";
import ThemeSketch from "./ThemeSketch";

const App = () => {
  return (
    <Router>
      <Route exact path="/" component={Navbar} />
      <main id="container">
        <Route exact path="/" component={Landing} />
        <Route exact path="/fire" component={ThemeFire} />
        <Route exact path="/sketch" component={ThemeSketch} />
      </main>
    </Router>
  );
};

export default App;
