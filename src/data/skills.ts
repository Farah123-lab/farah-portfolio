/* ------------------------------------------------------------------
   YOUR SKILLS
   Only skills marked `confirmed: true` appear on the live site.
   Unconfirmed ones show (dashed) only while you run `npm run dev`,
   so you can see what is waiting for your confirmation.
------------------------------------------------------------------- */

export type Skill = { name: string; confirmed: boolean };

export type SkillGroup = {
  title: string;
  icon: "layout" | "server" | "brain" | "database" | "wrench";
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    icon: "layout",
    description: "Interfaces that are clear, fast and accessible.",
    skills: [
      { name: "HTML", confirmed: true },
      { name: "CSS", confirmed: true },
      { name: "JavaScript", confirmed: false },
      { name: "TypeScript", confirmed: false },
      { name: "React", confirmed: false },
      { name: "Next.js", confirmed: false },
      { name: "Tailwind CSS", confirmed: false },
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    description: "The logic and APIs behind the screen.",
    skills: [
      { name: "Python", confirmed: true },
      { name: "Node.js", confirmed: false },
      { name: "REST APIs", confirmed: false },
    ],
  },
  {
    title: "Artificial Intelligence",
    icon: "brain",
    description: "Models and tools that turn data into help.",
    skills: [
      { name: "Machine Learning basics", confirmed: false },
      { name: "Computer Vision", confirmed: false },
      { name: "LLM APIs", confirmed: false },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    description: "Storing information safely and reliably.",
    skills: [
      { name: "SQL", confirmed: false },
      { name: "SQLite", confirmed: false },
      { name: "PostgreSQL", confirmed: false },
    ],
  },
  {
    title: "Developer Tools",
    icon: "wrench",
    description: "The everyday toolkit.",
    skills: [
      { name: "Git", confirmed: true },
      { name: "GitHub", confirmed: true },
      { name: "VS Code", confirmed: true },
      { name: "Command line", confirmed: false },
    ],
  },
];
