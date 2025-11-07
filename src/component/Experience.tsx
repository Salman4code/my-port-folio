interface ExperienceItem {
  title: string;
  duration: string;
  desc: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "UI Developer – JPMorgan Chase & Co.",
    duration: "2022 – Present",
    desc: "Developed reusable React components and improved performance for complex dashboards.",
  },
  {
    title: "Bachelor’s in Computer Science",
    duration: "2015 – 2019",
    desc: "XYZ University",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <h2>Experience & Education</h2>
      <div className="timeline">
        {experiences.map((exp) => (
          <div className="timeline-item" key={exp.title}>
            <h3>{exp.title}</h3>
            <span>{exp.duration}</span>
            <p>{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
