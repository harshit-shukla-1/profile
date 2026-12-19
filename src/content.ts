/**
 * All the words on the site live here, so they are easy to edit.
 *
 * Anything left as an empty string ("") shows up on the preview as a dashed
 * "Add ..." placeholder, so nothing invented ever goes live. Fill these in:
 *   - contact.resume
 *   - photo (a path in /public, e.g. "/harshit.jpg")
 *   - experience (role, company, period, summary)
 */

export const site = {
  name: "Harshit Shukla",
  firstName: "Harshit",
  role: "Data Engineer",
  url: "https://harshitshukla.in",
  photo: "", // e.g. "/harshit.jpg" (put the file in /public)
};

export const contact = {
  email: "shuklaharshit0101@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshitshukla6174/",
  github: "https://github.com/harshit-shukla-1",
  resume: "", // e.g. "/harshit-shukla-resume.pdf"
};

export const hero = {
  eyebrow: ["Data engineer", "Builder", "Student of history"],
  intro:
    "I design reliable data systems, explore defense technology, and read history to understand where we are headed.",
};

export const about = {
  statement: "Engineering, with a sense of history.",
  paragraphs: [
    "I'm Harshit, a data engineer. I build pipelines and platforms that turn raw, messy data into something teams can trust and act on.",
    "I never stop learning. Right now I'm going deeper into data structures and algorithms, system design, and AI and machine learning.",
    "I'm drawn to defense technology, and I read a lot of history, because understanding how the past unfolded is the best preparation for engineering what comes next.",
  ],
};

export const focus = [
  {
    title: "Data Engineering",
    body: "Architecting scalable data infrastructure and robust pipelines that turn raw, chaotic data into structured, dependable insight.",
    tags: ["Python", "SQL", "Spark", "Airflow"],
  },
  {
    title: "Defense Innovation",
    body: "Applying modern data methods to defense challenges. Designing secure, resilient systems that keep mission-critical information clear in complex environments.",
    tags: ["Security", "Resilience", "Logistics", "Analytics"],
  },
  {
    title: "History",
    body: "Fascinated by where historical events and technology meet. The patterns of the past are the best guide to building resilient systems for the future.",
    tags: ["Military history", "Strategy", "Civilisations"],
  },
];

export const toolkit = {
  works: ["Python", "SQL", "Apache Spark", "Airflow", "React", "TypeScript"],
  learning: ["Data structures & algorithms", "System design", "AI & machine learning"],
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

// Leave empty strings until the real details are in. Each blank shows as a placeholder.
export const experience: ExperienceItem[] = [
  { role: "", company: "", period: "", summary: "" },
  { role: "", company: "", period: "", summary: "" },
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
  "Apache Spark",
  "Airflow",
  "SQL",
  "System design",
  "Machine learning",
  "Defense technology",
  "Military history",
  "Strategy",
];
