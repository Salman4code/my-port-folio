interface ExperienceItem {
  title: string;
  duration: string;
  desc: string;
}
interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "Engineer Technology - Iris Software Pvt. Ltd., Noida",
    duration: "Sep 2021 – Present",
    desc: "Led development of REMS Web Application using ReactJS, Material Design and AG Grid. Managed multiple projects, provided team leadership, and implemented CI/CD pipelines. Worked directly with US/UK clients like Marketaxess on trade-related applications.",
  },
  {
    title: "Software Engineer - Myglamm, Mumbai",
    duration: "Jan 2018 – Sep 2021",
    desc: "Developed Myglamm E-commerce Website from scratch. Migrated from Angular to ReactJs/NextJs, implemented server-side rendering, payment gateways, and led frontend team. Optimized performance and implemented various analytics tools.",
  },
  {
    title: "Product Trainee Engineer - BridgeLabz Solution LLP, Mumbai",
    duration: "Feb 2017 – Dec 2017",
    desc: "Training program focused on software development fundamentals and practical experience.",
  }
];



const education: EducationItem[] = [
  {
    degree: "B.E/B.Tech. (Computer Science)",
    institution: "Pillai's HOC College of Engineering and Technology, Mumbai University",
    duration: "2013 - 2016",
    details: "Bachelor's degree in Computer Science and Engineering"
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Abdul Razzak kalsekar Polytechnic, Mumbai",
    duration: "2010 - 2013",
    details: "Three-year diploma program in Computer Engineering"
  }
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
      <h2>Education</h2>
      <div className="timeline">
        {education.map((edu) => (
          <div className="timeline-item" key={edu.degree}>
            <h3>{edu.degree}</h3>
            <span>{edu.institution}</span>
            <span>{edu.duration}</span>
            <p>{edu.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
