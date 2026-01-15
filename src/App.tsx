import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Blog from './components/Blog';

function App() {
  return (
    <div className="min-h-screen bg-white">
      
       <Navbar/>
       <Header/>
       <About/>
       <Products/>
       <Testimonials />
       <Blog/>
       <Footer />
      
    </div>
  );
}

export default App;