export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-content">
          <h2>About MiniBlog</h2>
          <p>Fastest React + Markdown blogging platform built with modern tools. Write once, publish everywhere.</p>
        </div>
        <div className="features">
          <div className="feature">
            <h3>⚡ Vite Powered</h3>
            <p>Lightning fast builds and hot reload during development</p>
          </div>
          <div className="feature">
            <h3>✨ Theme Switcher</h3>
            <p>Dark/Light mode with CSS custom properties</p>
          </div>
          <div className="feature">
            <h3>🔍 Smart Search</h3>
            <p>Instant post filtering with real-time results</p>
          </div>
        </div>
      </div>
    </section>
  );
}
