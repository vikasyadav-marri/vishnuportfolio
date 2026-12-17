export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export type SkillName =
  | "C"
  | "Java"
  | "JavaScript"
  | "SQL"
  | "HTML5"
  | "CSS3"
  | "React"
  | "Node.js"
  | "Express.js"
  | "MongoDB"
  | "MySQL"
  | "Git"
  | "GitHub"
  | "Postman"
  | "VS Code";

export type JourneyStop = {
  period: string;
  title: string;
  place: string;
  detail: string;
  skills: readonly SkillName[];
};

export const profile = {
  name: "Vishnu Janumula",
  email: "janumulavishnu@gmail.com",
};

export const portrait = {
  src: "/images/vishnu/vishnu-seated.webp",
  alt: "Vishnu Janumula sitting in a black office chair, playing with a yo-yo",
  width: 855,
  height: 1024,
};

export const projects: readonly Project[] = [
  {
    id: "smart-timetable",
    name: "AI Powered Smart TimeTable Management System for Colleges",
    category: "React · Node.js · Express.js · MongoDB",
    color: "blue",
    description: "Generates timetables using faculty availability, classrooms, subjects and constraints; prevents faculty, room and section clashes; manages academic data.",
    image: {
      src: "/images/projects/smart-timetable.webp",
      alt: "Placeholder preview for AI Powered Smart TimeTable Management System for Colleges",
      width: 960,
      height: 600,
    },
    links: [],
  },
  {
    id: "college-promotion",
    name: "College Promotion Website",
    category: "HTML5 · CSS3 · JavaScript",
    color: "yellow",
    description: "Responsive site presenting the institution, programs and facilities, with intuitive navigation and interactive elements.",
    image: {
      src: "/images/projects/college-promotion.webp",
      alt: "Placeholder preview for College Promotion Website",
      width: 960,
      height: 600,
    },
    links: [],
  },
];

export const experience: readonly JourneyStop[] = [
  {
    period: "2023 – 2027",
    title: "B.Tech in CSE",
    place: "JNTUH University College of Engineering, Manthani",
    detail: "Peddapalle, India",
    skills: [
      "C",
      "Java",
      "JavaScript",
      "SQL",
      "HTML5",
      "CSS3",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
    ],
  },
  {
    period: "2026",
    title: "Code Unnati",
    place: "Edunet Foundation",
    detail: "Certification",
    skills: [],
  },
  {
    period: "2026",
    title: "Internal Hackathon",
    place: "JNTUCEM",
    detail: "Certification",
    skills: [],
  },
];
