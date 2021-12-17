import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Tundra from "./Tundra";

const App = () => {
  return (
    <Router>
      <main id="container">
        <Routes>
          <Route path="/" element={<Tundra />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
