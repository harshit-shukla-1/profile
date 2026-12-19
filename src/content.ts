/**
 * All the words on the site live here, so they are easy to edit.
 *
 * Anything left as an empty string ("") shows up on the preview as a dashed
 * "Add ..." placeholder, so nothing invented ever goes live. Fill these in:
 *   - photo (a path in /public, e.g. "/harshit.jpg")
 */

export const site = {
  name: "Harshit Shukla",
  firstName: "Harshit",
  role: "Data Engineer",
  location: "Bengaluru, India",
  url: "https://harshitshukla.in",
  photo: "", // e.g. "/harshit.jpg" (put the file in /public)
};

export const contact = {
  email: "shuklaharshit0101@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshitshukla6174/",
  github: "https://github.com/harshit-shukla-1",
  resume: "/harshit-shukla-resume.pdf",
  medium: "https://medium.com/@starkjarvis1997",
};

export const hero = {
  eyebrow: ["Data engineer", "Builder", "Student of history"],
  intro:
    "Data engineer with 4+ years of building scalable pipelines on PySpark, Databricks and Azure. I turn data into decisions, and read history to understand where we are headed.",
};

export const stats = [
  { value: "4+", label: "Years in data engineering" },
  { value: "TBs", label: "Of data handled by pipelines I optimized" },
  { value: "3", label: "Languages: English, Hindi, German" },
];

export const about = {
  statement: "Engineering, with a sense of history.",
  paragraphs: [
    "I'm Harshit, a data engineer at Capgemini in Bengaluru. For over four years I've designed and built data solutions on PySpark, Databricks and Microsoft Azure, including a flagship programme for a leading German automotive company, where I helped modernize its data pipelines and analytics infrastructure.",
    "My work is distributed pipelines on Databricks, workflows orchestrated with Azure Data Factory, data lakes on Azure Data Lake Storage, and ETL/ELT processes that handle terabytes of data reliably. On the other end, I build Power BI dashboards that turn complex data into clear answers for the people who need them.",
    "I never stop learning. Right now I'm going deeper into data structures and algorithms, system design, and AI and machine learning.",
    "I'm drawn to defense technology, and I read a lot of history, because understanding how the past unfolded is the best preparation for engineering what comes next.",
  ],
};

export const focus = [
  {
    title: "Data Engineering",
    body: "Distributed pipelines on PySpark and Databricks, orchestrated with Azure Data Factory and tuned to move terabytes reliably, ending in dashboards people actually use.",
    tags: ["PySpark", "Databricks", "Azure", "Power BI"],
  },
  {
    title: "Defense Innovation",
    body: "Applying modern data methods to defense challenges. Designing secure, resilient systems that keep mission-critical information clear in complex environments.",
    tags: ["Security", "Resilience", "Logistics", "Analytics"],
  },
  {
    title: "History",
    body: "Fascinated by where historical events and technology meet. The patterns of the past are the best guide to building resilient systems for the future.",
    tags: ["Past & present", "Technology", "Strategy"],
  },
];

export const toolkit = {
  works: [
    "PySpark",
    "Databricks",
    "Delta Lake",
    "Azure Data Factory",
    "ADLS Gen2",
    "SQL",
    "Power BI",
    "Data modeling",
  ],
  learning: ["Data structures & algorithms", "System design", "AI & machine learning"],
};

export type ExperienceItem = {
  company: string;
  period: string;
  roles: { title: string; period: string; location: string }[];
  points?: string[];
};

// From the LinkedIn profile.
export const experience: ExperienceItem[] = [
  {
    company: "Capgemini",
    period: "2021 – Present",
    roles: [
      { title: "Senior Consultant", period: "Apr 2026 – Present", location: "Bengaluru" },
      { title: "Consultant", period: "Nov 2024 – Mar 2026", location: "Bengaluru" },
      { title: "Associate Consultant", period: "Oct 2022 – Nov 2024", location: "Mumbai" },
      { title: "Senior Analyst", period: "Jul 2021 – Oct 2022", location: "Mumbai" },
      { title: "Senior Analyst Intern", period: "Jan 2021 – Apr 2021", location: "Pune" },
    ],
    points: [
      "Key role in a flagship programme for a leading German automotive company, modernizing its data processing pipelines and analytics infrastructure.",
      "Built distributed pipelines with PySpark on Databricks (Delta Lake, Auto Loader), orchestrated with Azure Data Factory on Azure Data Lake Storage Gen2.",
      "Developed and optimized ETL/ELT processes handling terabytes of data, and delivered Power BI dashboards for key stakeholders.",
    ],
  },
  {
    company: "Dragcon",
    period: "2018 – 2021",
    roles: [{ title: "Co-Chief Executive Officer", period: "Dec 2018 – Jul 2021", location: "Punjab" }],
  },
];

export const education = {
  school: "Lovely Professional University",
  degree: "B.Tech, Computer Science Engineering",
  period: "2017 – 2021",
};

export const certifications = [
  "Continuous Delivery & DevOps",
  "Deploying Apps on Kubernetes with Zero Downtime",
  "Docker Essentials & Building a Containerized Web Application",
  "Introduction to Docker: The Basics",
  "Logging with Spring Boot AOP",
];

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
  { name: "German", level: "Limited working" },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    name: "Notebook",
    kind: "Web app",
    description: "My notebook on the web.",
    href: "https://notebook.harshitshukla.in",
    linkLabel: "notebook.harshitshukla.in",
  },
  {
    name: "Shayari",
    kind: "Writing",
    description: "A home for shayari.",
    href: "https://shayari.harshitshukla.in",
    linkLabel: "shayari.harshitshukla.in",
  },
  {
    name: "More on GitHub",
    kind: "Open source",
    description: "Data projects, practice apps and experiments, from Spark notebooks to small tools.",
    href: "https://github.com/harshit-shukla-1",
    linkLabel: "github.com/harshit-shukla-1",
  },
];

export const marquee = [
  "Data pipelines",
  "PySpark",
  "Databricks",
  "Azure",
  "SQL",
  "Power BI",
  "System design",
  "Machine learning",
  "Defense technology",
  "History",
  "Strategy",
];
