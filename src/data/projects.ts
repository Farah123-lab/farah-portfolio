/* ------------------------------------------------------------------
   YOUR PROJECTS
   Anything set to null or [] shows as "To be confirmed" on the site,
   so nothing untrue is ever published.
------------------------------------------------------------------- */

export type ProjectStatus = "Concept" | "In development" | "Live";

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  problem: string;
  solution: string;
  /** What YOU did on this project. null = not confirmed yet. */
  contribution: string | null;
  /** Only technologies you actually used. */
  tech: string[];
  github: string | null;
  demo: string | null;
  preview: "price-board" | "crop-scan";
  accent: "amber" | "field";
};

export const projects: Project[] = [
  {
    slug: "sicirka-suuqa",
    index: "01",
    name: "Sicirka Suuqa",
    tagline: "Reliable crop prices, shared with the farmers who need them.",
    status: "Live",
    problem:
      "Farmers in Somalia often sell without knowing the current market price of their crops. Price information is scattered, hard to verify and slow to reach the people who depend on it.",
    solution:
      "An agricultural market-price information system that collects crop prices, verifies them and shares them with farmers in a clear, trustworthy way.",
    contribution: "Designed and built the system on my own.",
    tech: ["Python", "Streamlit", "pandas", "Altair", "SQLite", "PostgreSQL (Supabase)"],
    github: null,
    demo: "https://sicirka-dalaga.streamlit.app/",
    preview: "price-board",
    accent: "amber",
  },
  {
    slug: "crop-doctor-ai",
    index: "02",
    name: "Crop Doctor AI",
    tagline: "An AI farming assistant that speaks Somali.",
    status: "Live",
    problem:
      "Crop diseases can destroy a harvest, and many Somali farmers have no quick way to identify them or to get farming advice in their own language.",
    solution:
      "An AI assistant that helps farmers identify crop diseases from photos, answers farming questions and gives help in the Somali language.",
    contribution: "Designed and built the system on my own.",
    tech: [],
    github: null,
    demo: "https://cropdoctor-so.streamlit.app/",
    preview: "crop-scan",
    accent: "field",
  },
];
