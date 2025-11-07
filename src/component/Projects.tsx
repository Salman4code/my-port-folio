const projects = [
  {
    title: "Regulatory Execution Management System (REMS)",
    company: "Iris Software",
    description: `Developed a web-based REMS to streamline trade reporting, compliance monitoring, and order execution for financial markets. Ensures adherence to global regulations (MiFID II, SEC, FINRA) by enabling real-time trade execution, automated compliance validation, exception handling, integration with market data sources, FIX protocol and external trading platforms. Provides secure role-based access control and a regulatory compliance dashboard with audit trail functionality.`,
    tech: ["ReactJS", "Redux", "JavaScript", "Node.js", "Java", "Oracle SQL"],
    link: "#",
  },
  {
    title: "Oneview Portal",
    company: "Iris Software",
    description: `Dealer Admin portal where clients can approve, deny, and deactivate products for specific groups and regions. Allows adding primary sales coverage and comments.`,
    tech: [
      "React",
      "Redux",
      "HTML",
      "CSS",
      "Marketaxess Shared Library (Material Design)",
      "AG Grid",
    ],
    link: "#",
  },
  {
    title: "Linx AccountMaster",
    company: "Iris Software",
    description: `Portal for managing countries, clients, dealers, products and their relationships. Responsibilities included maintaining features and updating the portal per client requests.`,
    tech: ["Angular", "JavaScript", "HTML", "CSS", "Java", "Oracle SQL"],
    link: "#",
  },
  {
    title: "Instrument Admin Portal",
    company: "Iris Software",
    description: `Trading platform enabling users to trade instruments like loans, cash, and bonds. Responsible for maintenance and feature updates.`,
    tech: ["Angular", "JavaScript", "HTML", "CSS", "Java", "Oracle SQL"],
    link: "#",
  },
  {
    title: "Dealer Admin Portal",
    company: "Iris Software",
    description: `Dealer Admin portal allowing clients to approve, deny, or deactivate products for specific groups and regions, and add primary sales coverage and comments.`,
    tech: ["SmartClient", "JavaScript", "HTML", "CSS", "Java", "Oracle SQL"],
    link: "#",
  },
  {
    title: "MyGlamm Mobile Website V2",
    company: "Good Glamm Group",
    description: `Mobile website for MyGlamm developed and maintained; migrated from Angular Universal to React. Also contributed to website analytics and tracking.`,
    tech: [
      "React",
      "Next.js",
      "Redux",
      "SSR",
      "Socket.io",
      "HTML",
      "CSS",
      "Analytics",
    ],
    link: "#",
  },
  {
    title: "POPxo (E-commerce Website)",
    company: "Good Glamm Group",
    description: `E-commerce site combining content and commerce for a large online community. Worked on frontend features and analytics.`,
    tech: ["React", "Redux", "SSR", "HTML", "CSS", "Analytics", "AMP"],
    link: "#",
  },
  {
    title: "E-Commerce Mobile Website (Angular)",
    company: "Good Glamm Group",
    description: `Mobile website built with Angular Universal; responsible for development, maintenance and analytics contributions.`,
    tech: [
      "Angular (4-8)",
      "Angular Universal SSR",
      "Bootstrap",
      "HTML",
      "CSS",
    ],
    link: "#",
  },
  {
    title: "QRCode Verifier",
    company: "MyGlamm",
    description: `Module to verify authenticity of MyGlamm products.`,
    tech: ["React"],
    link: "#",
  },
  {
    title: "L'OCCITANE Mobile Website",
    company: "MyGlamm",
    description: `Mobile website for L'OCCITANE AU BRESIL built and maintained as part of MyGlamm's client portfolio.`,
    tech: [
      "Angular (4-6)",
      "Angular Universal SSR",
      "i18n",
      "Bootstrap",
      "HTML",
      "CSS",
    ],
    link: "#",
  },
  {
    title: "E-Commerce Admin V2 (CMS)",
    company: "MyGlamm",
    description: `Admin panel for product and customer support teams to manage products, customers, discounts, orders and other content. Built with Angular 10.`,
    tech: ["Angular 10", "Bootstrap", "HTML", "CSS", "Socket.io"],
    link: "#",
  },
  {
    title: "E-Commerce Admin (CMS) (legacy)",
    company: "MyGlamm",
    description: `Content management system built from scratch for product and customer support teams.`,
    tech: ["Angular 2", "jQuery", "Bootstrap", "HTML", "CSS"],
    link: "#",
  },
  {
    title: "E-commerce Backend",
    company: "MyGlamm",
    description: `Worked on backend (Loopback) focusing on mail and SMS templates to notify consumers.`,
    tech: ["Node.js", "MongoDB", "Loopback"],
    link: "#",
  },
  {
    title: "Artist Rating (Backend)",
    company: "MyGlamm",
    description: `API to collect and store customer feedback on artists providing services.`,
    tech: ["Node.js", "Express", "MongoDB", "MySQL"],
    link: "#",
  },
  {
    title: "Unity Dashboard",
    company: "MyGlamm",
    description: `Dashboard to manage artists, clients, orders, appointments, availability and invoices for beauty services.`,
    tech: ["AngularJS", "jQuery", "Bootstrap", "HTML", "CSS", "Node.js", "SQL"],
    link: "#",
  },
  {
    title: "SMS Portal",
    company: "MyGlamm",
    description: `Module enabling bulk SMS sending by uploading consumer details from Excel. Built using Angular variants and common frontend stacks.`,
    tech: ["AngularJS/2", "jQuery", "Bootstrap", "HTML", "CSS"],
    link: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p className="description">{project.description}</p>
            <p className="company">{project.company}</p>
            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <a href={project.link} className="project-link">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
