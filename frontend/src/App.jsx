import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Uploadform from "./components/Uploadform";
import Chatkhana from "./pages/Chatkhana";
const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/uploadForm" element={<Uploadform />} />
          <Route path="/Chatkhana" element={<Chatkhana />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
