import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { ReactLenis } from '@studio-freight/react-lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import FeaturedRoom from './components/FeaturedRoom';
import DesignProcess from './components/DesignProcess';
import WhyChooseUs from './components/WhyChooseUs';
import Products from './components/Products';
import Blog from './components/Blog';
import Footer from './components/Footer';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ReactLenis root>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`p-4 md:p-6 transition-all duration-300 ${isOpen ? 'blur-sm' : ''}`}>
        <Hero />
        <Stats />
        <About />
        <Products />
        <FeaturedRoom />
        <DesignProcess />
        <WhyChooseUs />
        <Blog />
        <Footer />
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#333333',
            color: '#ffffff',
          },
        }}
      />
    </ReactLenis>
  );
}

export default App;