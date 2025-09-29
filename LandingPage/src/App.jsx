import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Book from './Book';
import Team from './Team';
import Contact from './Contact';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <footer className="bg-dark text-white text-center py-3 mt-5">
        &copy; 2025 BookShop. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;