const About = () => {
  const startYear = 2017;
  const experience = new Date().getFullYear() - startYear;
  return (
    <section id="about" className="about">
      {/* <h2>About Me</h2>
      <p>
        I'm a creative and detail-oriented UI developer with a strong background in JavaScript, React, and Angular.
        I love crafting user-friendly and visually appealing interfaces that make a difference.
      </p> */}

      <div className="container">
        <h2 id="about-heading">About Me</h2>

        <p className="lead">
          Front‑end developer focused on building accessible, performant web
          experiences. I enjoy turning ideas into production‑ready UIs.
        </p>

        <p>
          I have {experience}+ years of professional experience building with
          React, TypeScript, and modern web tooling. I work end‑to‑end on
          interfaces: design collaboration, component architecture, testing,
          and performance optimization.
        </p>

        {/* <h3>Skills</h3>
        <ul className="skills" aria-label="Primary skills">
          <li>React · TypeScript</li>
          <li>CSS / Tailwind / CSS Modules</li>
          <li>Vite / Webpack · Testing Library · Jest</li>
          <li>Accessibility (a11y) · Performance</li>
        </ul> */}

        <div className="cta">
          {/* <a href="/resume.pdf" className="btn" aria-label="Download resume">
            Download Resume
          </a> */}
          <a href="/document/SalmanCVFull.pdf" className="btn" aria-label="Download resume">
            Download Resume
          </a>
          <a href="#projects" className="btn btn-outline" aria-label="View projects">
            View Projects
          </a>
        </div>
      </div>
    </section>
    );
};

export default About;