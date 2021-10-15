import { BrowserRouter as Router, Route, Link } from "react-router-dom";
import ThemeFire from "./ThemeFire";
import Navbar from "./Navbar";

const App = () => {
  return (
    <Router>
      <Route exact path="/" component={Navbar} />
      <main id="container">
        <Route exact path="/" render={() => <ThemeFire />} />
      </main>
    </Router>
  );
};

export default App;
