import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Ocean from "./Ocean";

const App = () => {
  return (
    <Router>
      <main id="container">
        <Routes>
          <Route path="/" element={<Ocean />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
