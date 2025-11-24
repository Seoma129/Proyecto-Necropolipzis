import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import MyNavbar from './components/MyNavbar';
import Home from './components/Home';
import Personajes from './components/Personajes';
import Arcos from './components/Arcos';
import Mutaciones from './components/Mutaciones';

function App() {
  return (
    <Router>
      <MyNavbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personajes" element={<Personajes />} />
          <Route path="/arcos" element={<Arcos />} />
          <Route path="/mutaciones" element={<Mutaciones />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;