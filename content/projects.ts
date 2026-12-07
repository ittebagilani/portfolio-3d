// Images are placeholders from picsum.photos (Unsplash photos) until real
// screenshots are ready. Swap `cover` and `gallery` for files in /public/images.
const ph = (seed: string, w = 1600, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  stack: string[];
  dates: string;
  year: string;
  link: { label: string; href: string };
  featured: boolean;
  color: string; // card / accent color for the featured stack
  cover: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "ringly",
    name: "Ringly",
    summary: "Missed-call recovery and booking for busy service businesses.",
    description:
      "An AI agent that turns missed calls into booked jobs for home service businesses. When a call goes unanswered, Ringly texts back, qualifies the job, checks real availability and drops a confirmed appointment into Google Calendar.",
    stack: ["Next.js", "TypeScript", "Supabase", "Twilio", "Claude API"],
    dates: "Apr 2026 to present",
    year: "2026",
    link: { label: "getringly.app", href: "https://getringly.app/" },
    featured: true,
    color: "#d9ff3f",
    cover: ph("ringly"),
    gallery: [ph("ringly-1"), ph("ringly-2"), ph("ringly-3")],
  },
  {
    slug: "clothesline",
    name: "Clothesline",
    summary: "Declutter your photo library, one swipe at a time.",
    description:
      "An iPhone app that helps you clean up a crowded photo library by sorting photos one at a time. Swipe to keep or discard, and nothing is removed until you review the discard pile and confirm.",
    stack: ["Swift", "Expo"],
    dates: "2026",
    year: "2026",
    link: {
      label: "App Store",
      href: "https://apps.apple.com/ca/app/clothesline-photo-cleaner/id6825605676",
    },
    featured: true,
    color: "#7cc6ff",
    cover: ph("clothesline"),
    gallery: [ph("clothesline-1"), ph("clothesline-2"), ph("clothesline-3")],
  },
  {
    slug: "neolearn",
    name: "NeoLearn",
    summary: "Active recall study practice built around the Feynman technique.",
    description:
      "An AI-powered study platform. Upload your notes and teach each concept back to an AI tutor that evaluates your answers, finds gaps in real time and asks follow-up questions until it sticks.",
    stack: ["Next.js", "TypeScript", "Claude API"],
    dates: "Feb to Apr 2026",
    year: "2026",
    link: { label: "learnwithneo.app", href: "https://www.learnwithneo.app/" },
    featured: true,
    color: "#ff8a5c",
    cover: ph("neolearn"),
    gallery: [ph("neolearn-1"), ph("neolearn-2"), ph("neolearn-3")],
  },
  {
    slug: "taylord",
    name: "Taylord",
    summary: "Job descriptions become tailored LaTeX resumes.",
    description:
      "Paste a job description and get a tailored resume PDF in seconds. Taylord reads every requirement, matches it against your experience database, rewrites your bullets for the role and compiles a clean LaTeX PDF.",
    stack: ["Next.js", "TypeScript", "Railway", "Claude API"],
    dates: "Jan to Mar 2026",
    year: "2026",
    link: { label: "taylord.app", href: "https://www.taylord.app/" },
    featured: true,
    color: "#c7a6ff",
    cover: ph("taylord"),
    gallery: [ph("taylord-1"), ph("taylord-2"), ph("taylord-3")],
  },
  {
    slug: "dsa-quest",
    name: "DSA Quest",
    summary: "A gamified path through data structures and algorithms.",
    description:
      "The DSA curriculum mapped onto a game world. Each data structure is a sector, each concept a level, with XP, hints and a clear progression that gives learners a reason to come back tomorrow.",
    stack: ["React", "TypeScript", "Supabase", "Lovable"],
    dates: "Dec 2025 to Feb 2026",
    year: "2025",
    link: { label: "dsaquest.com", href: "https://dsaquest.com/" },
    featured: false,
    color: "#5cffb1",
    cover: ph("dsaquest"),
    gallery: [ph("dsaquest-1"), ph("dsaquest-2")],
  },
  {
    slug: "dsa-a-day",
    name: "DSA a Day",
    summary: "A daily coding challenge with the cadence of Wordle.",
    description:
      "One curated problem every day, the same for everyone. A lightweight daily ritual for practising DSA, built on the shared, come-back-tomorrow loop that made Wordle work.",
    stack: ["React"],
    dates: "Jan 2025",
    year: "2025",
    link: { label: "dsaaday.com", href: "https://dsaaday.com/" },
    featured: false,
    color: "#ffd84d",
    cover: ph("dsaaday"),
    gallery: [ph("dsaaday-1"), ph("dsaaday-2")],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
