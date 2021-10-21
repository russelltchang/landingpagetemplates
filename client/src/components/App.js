import React from "react";
import { BrowserRouter as Router, Route, Link } from "react-router-dom";
import ThemeFire from "./ThemeFire";
import ThemeSketch from "./ThemeSketch";
import Landing from "./Landing";
import Navbar from "./Navbar";

const App = () => {
  return (
    <Router>
      <Route exact path="/" component={Navbar} />
      <main id="container">
        <Route exact path="/fire" render={() => <ThemeFire />} />
        <Route exact path="/sketch" render={() => <ThemeSketch />} />
        <Route exact path="/" component={Landing} />
      </main>
    </Router>
  );
};

export default App;
