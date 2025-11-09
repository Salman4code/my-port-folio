

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="text">
          <h1>
            Hi, I’m <span className="highlight">Salman Khan</span> 👋
          </h1>
          <h2>Full Stack Developer & UI Specialist</h2>  <p>
            I craft clean, scalable, and interactive web experiences using
            <strong> React</strong>, <strong>TypeScript</strong>, and modern
            design principles. I love transforming complex ideas into elegant
            and user-friendly solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              View My Work
            </a>
            <a href="#contact" className="btn secondary-btn">
              Let’s Connect
            </a>
          </div>
        </div>

        <div className="hero-image">
          {/* <img
            src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
            alt="Developer Illustration"
          /> */}
          <img
            src="/image/salman.jpeg"
            alt="Salman Khan"
            className="profile-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
