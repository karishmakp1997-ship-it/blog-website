import React, { useState } from "react";

export default function Navbar({ scrollToSection, homeRef, aboutRef, blogRef, contactRef }) {
  const [theme, setTheme] = useState('dark');
  
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  return (
    <nav className="navbar" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="logo">BLOG<span>-Markdown CMS</span></div>
      <ul className="nav-links">
        <li onClick={() => scrollToSection(homeRef)}>Home</li>
        <li onClick={() => scrollToSection(aboutRef)}>About</li>
        <li onClick={() => scrollToSection(blogRef)}>Blog</li>
        <li onClick={() => scrollToSection(contactRef)}>Contact</li>
      </ul>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  );
}
