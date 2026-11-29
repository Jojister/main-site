import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';

import Nav from './components/Nav';
import Cart from './components/Cart';
import Home from './components/Home';
import Bands from './components/Bands';
import About from './components/About';
import Experience from './components/Experience';
import Project from './components/Project';
import StudioWall from './components/StudioWall';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToHash from './components/ScrollToHash';
import Shop from './pages/Shop';
import Success from './pages/Success';
import NotFound from './pages/NotFound';

import './style/base.css';

const MainPage = () => (
  <>
    <Home />
    <Bands />
    <About />
    <Experience />
    <Project />
    <StudioWall />
    <Contact />
  </>
);

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Router>
          <ScrollToHash />
          <div className="App">
            <Nav />
            <Cart />
            <main>
              <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/studio" element={<StudioWall standalone />} />
                <Route path="/portfolio" element={<StudioWall standalone />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/success" element={<Success />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
