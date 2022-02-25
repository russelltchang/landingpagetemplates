import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Entry from "./Entry";
import Entries from "./Entries";
import Books from "./Books";
import Contact from "./Contact";

const App = () => {
  return (
    <Router>
      <main id="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/entry" element={<Entry />} />
          <Route path="/entries" element={<Entries />} />
          <Route path="/books" element={<Books />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
