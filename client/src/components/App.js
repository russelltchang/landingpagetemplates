import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route } from "react-router-dom";
import Landing from "./Landing";
import Navbar from "./Navbar";

const App = () => {
  return (
    <Router>
      <Navbar />
      <main id="container">
        <Route exact path="/" render={() => <Landing />} />
      </main>
    </Router>
  );
};

export default App;
