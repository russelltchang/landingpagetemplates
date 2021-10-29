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
        <Route
          exact
          path="/fire"
          render={() => <ThemeFire title="Fire Demo" />}
        />
        <Route
          exact
          path="/sketch"
          render={() => <ThemeSketch title="Sketch Demo" />}
        />
      </main>
    </Router>
  );
};

export default App;
