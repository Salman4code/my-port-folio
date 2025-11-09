const skills = [
  { name: "React.js", level: "Advanced", icon: "/icon/react.png" },
  { name: "Angular", level: "Advanced", icon: "/icon/angular.png" },
  { name: "TypeScript", level: "Advanced", icon: "/icon/typescript.png" },
  { name: "JavaScript (ES6+)", level: "Advanced", icon: "/icon/javascript.png" },
  { name: "Next.js", level: "Advanced", icon: "/icon/nextjs.png" },
  { name: "Node.js", level: "Advanced", icon: "/icon/nodejs.png" },
  { name: "JAVA", level: "Advanced", icon: "/icon/java.png" },
  { name: "HTML5", level: "Advanced", icon: "/icon/html.svg" },
  { name: "CSS3 / Tailwind", level: "Advanced", icon: "/icon/css3.jpeg" },
  { name: "Git & GitHub", level: "Advanced", icon: "/icon/github.png" },
  { name: "Redux Store", level: "Advanced", icon: "/icon/redux.png" },
  { name: "MongoDB", level: "Advanced", icon: "/icon/mongodb.png" },
  { name: "SQL", level: "Intermediate", icon: "/icon/oracle.png" },
  { name: "Docker", level: "Intermediate", icon: "/icon/docker.png" },
  { name: "SEO", level: "Advanced", icon: "/icon/seo.png" },
  { name: "Material Design", level: "Advanced", icon: "/icon/material.png" },
  { name: "AG Grid", level: "Advanced", icon: "/icon/AGgridicon.png" },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Skills & Technologies</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card">
            <img src={skill.icon} alt={skill.name} className="icon" width={50} height={50} />
            <h2>{skill.name}</h2>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
