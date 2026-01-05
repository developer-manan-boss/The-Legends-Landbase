import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Expertise from './pages/Expertise';
import Collection from './pages/Collection';
import Locations from './pages/Locations';
import Legacy from './pages/Legacy';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <Router>
      <div className="bg-obsidian min-h-screen text-text-primary selection:bg-gold selection:text-obsidian overflow-x-hidden font-sans">
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/expertise" element={<Expertise />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;