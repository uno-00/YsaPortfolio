export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    id: "kma-business-solutions",
    title: "KMA Business Solutions OPC – Company Website",
    description:
      "Designed and built the company website to strengthen their online presence, presenting services clearly with a responsive, professional layout.",
    stack: ["Web Development", "Responsive Design", "UI Implementation"],
    image: "/projects/kma.png",
    live: "https://kmabusinessgroupph.com",
  },
  {
    id: "rekomendito",
    title: "Rekomendito – MSME Recommender System",
    description:
      "Find. Connect. Fix. A service-provider discovery experience with map-based browsing and clean UI flows tailored for MSMEs.",
    stack: ["UI/UX", "Research", "Prototyping", "Design System"],
    image: "/projects/rekomendito.png",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: "lapis",
    title: "LAPIS: Learners' Access and Placement Internship System",
    description:
      "Internship portal for students and partner companies with application tracking, dashboards, and streamlined placement workflows.",
    stack: ["Next.js", "TypeScript", "TailwindCSS", "MongoDB", "REST API"],
    image: "/projects/lapis.png",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: "agila",
    title: "AGILA: Adaptive Gamified Interactive Learning and Assessment System",
    description:
      "Gamified learning assessment platform featuring interactive challenges, progress tracking, rankings, and real-time competitive elements.",
    stack: ["Next.js", "TypeScript", "TailwindCSS", "MongoDB", "Socket.io"],
    image: "/projects/agila.png",
    github: "https://github.com",
    live: "https://example.com",
  },
];
