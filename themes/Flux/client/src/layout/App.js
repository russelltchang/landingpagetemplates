import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Flux from "./Flux";

const App = () => {
  return (
    <Router>
      <main id="container">
        <Routes>
          <Route path="/" element={<Flux />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
