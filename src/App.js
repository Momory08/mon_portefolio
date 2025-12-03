import React, { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Blog from "./components/Blog";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <ThemeProvider>
      {!loaderComplete && (
        <Loader onComplete={() => setLoaderComplete(true)} />
      )}
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Blog />
      <Testimonials />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
