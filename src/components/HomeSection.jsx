import React, { useState, useEffect } from "react";

const unsplashImages = [
  "https://images.unsplash.com/photo-1516321310764-9f3c9619d7d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1551650975-87deedd944b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
];

export default function HomeSection() {
  const [bgImage, setBgImage] = useState('');

  useEffect(() => {
    const randomImage = unsplashImages[Math.floor(Math.random() * unsplashImages.length)];
    setBgImage(randomImage);
  }, []);

  return (
    <section 
      className="hero-section" 
      style={{ 
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Welcome to MiniBlog</h1>
        <p>Write, share, and discover amazing stories with Markdown powered blogging.</p>
        <button className="cta-btn">Start Reading</button>
      </div>
    </section>
  );
}
