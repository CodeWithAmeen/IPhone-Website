import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Showcase from './components/Showcase';
import Display from './components/Display';
import Camera from './components/Camera';
import Performance from './components/Performance';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-poppins">
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Display />
      <Camera />
      <Performance />
      <Footer />
    </div>
  );
}

export default App;