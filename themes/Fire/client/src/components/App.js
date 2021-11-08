import { BrowserRouter as Router, Route, Link } from "react-router-dom";
import ThemeFire from "./ThemeFire";

const App = () => {
  return (
    <Router>
      <main id="container">
        <Route exact path="/" render={() => <ThemeFire />} />
      </main>
    </Router>
  );
};

export default App;
