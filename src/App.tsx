import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowToBuy from './components/HowToBuy';
import Community from './components/Community';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gaster-darker">
      <Header />
      <Hero />
      <About />
      <Features />
      <HowToBuy />
      <Community />
      <Footer />
    </div>
  );
}

export default App;