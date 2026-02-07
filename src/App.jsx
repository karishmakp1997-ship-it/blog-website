import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import BlogPage from "./components/BlogPage";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import "./styles.css";

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const blogRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ 
        behavior: "smooth", 
        block: "start" 
      });
    }
  };

  return (
    <div className="app">
      <Navbar 
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        aboutRef={aboutRef}
        blogRef={blogRef}
        contactRef={contactRef}
      />
      
      <section ref={homeRef} id="home"><HomeSection /></section>
      <section ref={aboutRef} id="about"><AboutSection /></section>
      <section ref={blogRef} id="blog">
        <div className="blog-wrapper">
          <BlogPage />
        </div>
      </section>
      <section ref={contactRef} id="contact"><ContactSection /></section>
      
      <Footer />
    </div>
  );
}

export default App;
