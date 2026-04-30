import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Process from './components/Process';
import Features from './components/Features';
import Examples from './components/Examples';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Privacy from './pages/Privacy';
import Imprint from './pages/Imprint';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="pt-32">
            <Navbar />
            <Hero />
            <Process />
            <Features />
            <Examples />
            <Contact />
            <FAQ />
            <Footer />
          </div>
        } />
        <Route path="/datenschutz" element={<Privacy />} />
        <Route path="/impressum" element={<Imprint />} />
      </Routes>
    </Router>
  );
}

export default App;