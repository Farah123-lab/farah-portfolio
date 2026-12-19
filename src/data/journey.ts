/* ------------------------------------------------------------------
   YOUR STORY
   Edit the text freely. Steps are shown in order, top to bottom.
   TODO: confirm each step is accurate before publishing.
------------------------------------------------------------------- */

export const about = {
  statement:
    "I'm a Computer Science graduate from Somalia who wants to build technology that people can feel in their daily lives. I care less about writing code for its own sake and more about what it changes for the person on the other side of the screen.",
  paragraphs: [
    "My interest is where software engineering meets artificial intelligence, and where both meet real problems. In Somalia, many of those problems start on the farm: prices nobody can verify, crop diseases nobody can name in time, and advice that rarely arrives in Somali.",
    "So that's where I'm starting. I learn by building, I take on projects bigger than what I already know, and I try to keep each one honest, simple and useful.",
  ],
  facts: [
    { label: "Based in", value: "Somalia" },
    { label: "Degree", value: "Computer Science graduate" },
    { label: "Focus", value: "Software engineering & AI" },
    { label: "University", value: "Somali National University" as string | null },
  ],
  principles: [
    {
      title: "Start with the real problem",
      text: "Understand the people and the problem first, then choose the technology.",
    },
    {
      title: "Build for the user",
      text: "Clear language, simple screens and support for Somali where it matters.",
    },
    {
      title: "Learn by shipping",
      text: "Every project teaches something new, and I share the progress openly.",
    },
  ],
};

export type JourneyStep = {
  phase: string;
  title: string;
  text: string;
  current?: boolean;
};

export const journey: JourneyStep[] = [
  {
    phase: "Foundation",
    title: "Computer Science degree",
    text: "Graduated in Computer Science with a foundation in programming, data structures and how software systems fit together.",
  },
  {
    phase: "Practice",
    title: "Learning Python by building",
    text: "Working through a structured Python course, one small project at a time.",
  },
  {
    phase: "Building",
    title: "Sicirka Suuqa",
    text: "Turned what I learned into a real, live system: a market-price information system for Somali farmers.",
  },
  {
    phase: "Building",
    title: "Crop Doctor AI",
    text: "Built and launched an AI assistant that helps farmers spot crop diseases and get answers in Somali.",
    current: true,
  },
];

export const motivation = {
  drives:
    "Seeing technology solve a problem that people actually have. A farmer who gets a fair price, or catches a disease early, is the kind of result I want my work to produce.",
  problems: [
    "Access to reliable market information",
    "Crop disease detection for small farms",
    "Technology that works in the Somali language",
  ],
  ambition:
    "To grow into a software engineer and AI developer who builds reliable, useful products, and to help prove that world-class technology can be built in and for Somalia.",
};
