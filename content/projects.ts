// Screenshots in /public/shots were taken from each live product (Dec 2026).
// Clothesline's come from its App Store listing.

export type Shot = { src: string; w: number; h: number; alt: string };

export type Feature = { title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string; // one line, used on the project page header
  summary: string;
  description: string;
  platform: string;
  stack: string[];
  dates: string;
  year: string;
  link: { label: string; href: string };
  featured: boolean;
  color: string; // card / accent colour (text on it picks dark or light by contrast)
  dark?: boolean; // the product's own look is dark (frames use a dark bezel)
  cover: Shot | null; // desktop hero screenshot; null for phone-only apps
  phones: Shot[]; // phone screenshots
  gallery: Shot[]; // more desktop screenshots
  problem: string;
  features: Feature[];
  build: string[];
};

const desk = (src: string, alt: string, h = 868): Shot => ({ src: `/shots/${src}`, w: 1389, h, alt });
const phone = (src: string, alt: string, w = 390, h = 844): Shot => ({ src: `/shots/${src}`, w, h, alt });

export const projects: Project[] = [
  {
    slug: "ringly",
    name: "Ringly",
    tagline: "Turn missed calls into booked jobs.",
    summary: "Missed-call recovery and booking for busy service businesses.",
    description:
      "An AI agent that turns missed calls into booked jobs for home service businesses. When a call goes unanswered, Ringly texts back, qualifies the job, checks real availability and drops a confirmed appointment into Google Calendar.",
    platform: "SaaS",
    stack: ["Next.js", "TypeScript", "Supabase", "Twilio", "Claude API"],
    dates: "Apr 2026 to present",
    year: "2026",
    link: { label: "getringly.app", href: "https://getringly.app/" },
    featured: true,
    color: "#cce8b5",
    cover: desk("ringly-hero.jpg", "Ringly landing page with a text conversation booking a plumbing job"),
    phones: [phone("ringly-mobile.jpg", "Ringly on a phone")],
    gallery: [desk("ringly-dashboard.jpg", "Ringly owner dashboard with booked jobs and recent conversations", 804)],
    problem:
      "Plumbers, HVAC techs, therapists and salon owners can't pick up while they're on a job or with a client. Every missed call is a customer who will probably call the next business on the list.",
    features: [
      { title: "Texts back in seconds", body: "Every missed caller gets a text from the business within a minute, so the lead never goes cold." },
      { title: "Qualifies the job", body: "The agent asks what's needed and where, the way a good receptionist would." },
      { title: "Books real availability", body: "It reads the owner's Google Calendar before offering times, then drops the confirmed job in." },
      { title: "Keeps the owner in the loop", body: "Owners and workers get a text the moment something is booked, and conversations escalate to a human on request." },
      { title: "Two ways to set up", body: "Use a new Ringly number, or keep the existing business number and forward missed calls." },
      { title: "A dashboard that shows the money", body: "Conversations, booked jobs, booking rate and anything that needs attention, in one view." },
    ],
    build: [
      "Twilio handles the numbers, call forwarding and two-way SMS.",
      "A Claude-powered agent runs each conversation: qualify, offer open slots, confirm.",
      "Google Calendar sync checks real availability first, so nothing is double booked.",
      "Supabase stores businesses, conversations and bookings behind the owner dashboard.",
      "Every message names the business and includes STOP opt-out language for Canada's CASL rules.",
    ],
  },
  {
    slug: "clothesline",
    name: "Clothesline",
    tagline: "A calmer camera roll, one photo at a time.",
    summary: "Declutter your photo library, one swipe at a time.",
    description:
      "An iPhone app that turns a crowded camera roll into a quiet, manageable task. Photos hang on a line in an illustrated landscape: pull one down to keep it, flick it up to toss it, and nothing is removed until you review the pile and confirm.",
    platform: "iPhone app",
    stack: ["Swift", "Expo"],
    dates: "2026",
    year: "2026",
    link: {
      label: "App Store",
      href: "https://apps.apple.com/ca/app/clothesline-photo-cleaner/id6825605676",
    },
    featured: true,
    color: "#d9cafe",
    cover: null,
    phones: [
      phone("clothesline-1.jpg", "Sorting a photo on the clothesline", 527, 1134),
      phone("clothesline-2.jpg", "Filing a keeper into an album", 523, 1134),
      phone("clothesline-3.jpg", "Browsing the library one month at a time", 526, 1134),
      phone("clothesline-4.jpg", "Comparing similar photos side by side", 523, 1134),
    ],
    gallery: [],
    problem:
      "Camera rolls grow into thousands of photos. Cleaning them up feels endless, and bulk deleting feels risky, so most people never start.",
    features: [
      { title: "Keep or toss, one at a time", body: "Pull a photo down to keep it, flick it up to toss it. Every decision is small and yours." },
      { title: "One month at a time", body: "Browse the library by month and pick up exactly where you left off." },
      { title: "Find the better shot", body: "Duplicates and similar photos sit side by side, with on-device hints for blurry shots, near copies and old screenshots." },
      { title: "Give memories a home", body: "Choose an album while you sort, and keepers are filed straight into Photos." },
      { title: "Nothing is deleted by surprise", body: "Tossed photos wait in a pile you can review. Removals happen only when you confirm." },
      { title: "A place to slow down", body: "Painted hills, rain, moonlight or the sea, with optional sounds and haptics." },
    ],
    build: [
      "Built with Swift and Expo, working directly with the iPhone photo library.",
      "Similar-photo, blur and screenshot detection run on the phone. Nothing is uploaded and no account is needed.",
      "A freemium model: the first 200 photos are free, and Premium unlocks unlimited sorting, video and extra scenes.",
      "Shipped to the App Store in 2026.",
    ],
  },
  {
    slug: "neolearn",
    name: "NeoLearn",
    tagline: "Crush your exams with the Feynman technique.",
    summary: "Active recall study practice built around the Feynman technique.",
    description:
      "An AI-powered study platform. Upload your notes and teach each concept back to an AI tutor that evaluates your answers, finds gaps in real time and asks follow-up questions until it sticks.",
    platform: "Web app",
    stack: ["Next.js", "TypeScript", "Claude API"],
    dates: "Feb to Apr 2026",
    year: "2026",
    link: { label: "learnwithneo.app", href: "https://www.learnwithneo.app/" },
    featured: true,
    color: "#ff8a5c",
    cover: desk("neolearn-hero.jpg", "NeoLearn landing page with a Feynman chat about mitosis"),
    phones: [phone("neolearn-mobile.jpg", "NeoLearn on a phone")],
    gallery: [desk("neolearn-feature.jpg", "NeoLearn Feynman chat and flashcards features")],
    problem:
      "Re-reading notes feels productive but hides what you don't actually understand. You only find the gaps in the exam room.",
    features: [
      { title: "Feynman chat", body: "Explain each concept from your notes in your own words to an AI tutor." },
      { title: "Socratic follow-ups", body: "The tutor keeps asking why until it finds exactly where your understanding breaks down." },
      { title: "Mastery per concept", body: "Every concept gets a mastery score, so you know what to study next." },
      { title: "Auto-generated flashcards", body: "Definitions, explanations, cause and effect and comparisons, made from your own documents." },
      { title: "AI-graded quizzes", body: "Multiple choice and short answer, with feedback on exactly what you got right or wrong." },
    ],
    build: [
      "Next.js and TypeScript, from upload to study session.",
      "Notes are broken into concepts that drive the chat, flashcards and quizzes.",
      "An LLM tutor evaluates free-text explanations and generates follow-up questions in real time.",
      "Short answers are graded with written feedback, not just right or wrong.",
    ],
  },
  {
    slug: "taylord",
    name: "Taylord",
    tagline: "Apply to 10 jobs in 10 minutes.",
    summary: "Job descriptions become tailored LaTeX resumes.",
    description:
      "Paste a job description and get a tailored resume PDF in seconds. Taylord reads every requirement, matches it against your experience database, rewrites your bullets for the role and compiles a clean LaTeX PDF.",
    platform: "Web app",
    stack: ["Next.js", "TypeScript", "Railway", "Claude API"],
    dates: "Jan to Mar 2026",
    year: "2026",
    link: { label: "taylord.app", href: "https://www.taylord.app/" },
    featured: true,
    color: "#f4a4c0",
    cover: desk("taylord-hero.jpg", "Taylord landing page next to a generated LaTeX resume"),
    phones: [phone("taylord-mobile.jpg", "Taylord on a phone")],
    gallery: [desk("taylord-feature.jpg", "Taylord's experience database and job description steps")],
    problem:
      "Tailoring a resume for every application takes an hour, and applicant tracking systems quietly filter out generic ones before a person ever reads them.",
    features: [
      { title: "Your career in one place", body: "Add every job, project and skill once. Taylord picks the most relevant ones for each role." },
      { title: "Paste the posting", body: "It reads every requirement and pulls out the keywords an ATS is scanning for." },
      { title: "A live match score", body: "See matched and missing keywords before you apply, so you can fix the gaps." },
      { title: "Bullets rewritten for the role", body: "Your real experience, reworded to speak to what this job asks for." },
      { title: "A clean LaTeX PDF", body: "Compiled in about 30 seconds, in the classic one-page format recruiters expect." },
    ],
    build: [
      "Next.js and TypeScript app with a structured experience database per user.",
      "Claude parses the job description, scores the match and rewrites bullets.",
      "A LaTeX compile service on Railway turns the result into a PDF.",
      "Free tier of 3 resumes, no credit card needed.",
    ],
  },
  {
    slug: "dsa-quest",
    name: "DSA Quest",
    tagline: "Learn data structures by playing.",
    summary: "A gamified path through data structures and algorithms.",
    description:
      "The DSA curriculum mapped onto a game world. Each data structure is a sector, each concept a level, with XP, hints and a clear progression that gives learners a reason to come back tomorrow.",
    platform: "Web game",
    stack: ["React", "TypeScript", "Supabase", "Lovable"],
    dates: "Dec 2025 to Feb 2026",
    year: "2025",
    link: { label: "dsaquest.com", href: "https://dsaquest.com/" },
    featured: true,
    color: "#caf0fe",
    dark: true,
    cover: desk("dsa-quest-hero.jpg", "DSA Quest main menu with an animated binary search tree"),
    phones: [phone("dsa-quest-mobile.jpg", "DSA Quest on a phone")],
    gallery: [
      desk("dsa-quest-feature.jpg", "DSA Quest sector select showing the Memory Plains arrays levels"),
    ],
    problem:
      "DSA prep is usually a grind through disconnected problems with no sense of progress, so most people stop after a week.",
    features: [
      { title: "A world of sectors", body: "Memory Plains for arrays, Linked List Lagoon, Forest of Trees, Iron Metro for graphs, Dream Library for DP, and more." },
      { title: "Levels that build", body: "Each sector is a run of short levels, from allocating memory to sorting the chaos." },
      { title: "XP and progression", body: "Points, a quest pass and progress per sector give a reason to come back." },
      { title: "Plays like a game", body: "A keyboard-driven menu, boot sequence and animated structures, not a list of problems." },
    ],
    build: [
      "React and TypeScript, built with Lovable.",
      "Supabase for accounts and saved progress, with guest play before signing up.",
      "Animated visualisations of each structure, like the binary search tree traversal on the menu.",
    ],
  },
  {
    slug: "dsa-a-day",
    name: "DSA a Day",
    tagline: "One bug to fix, every day.",
    summary: "A daily coding challenge with the cadence of Wordle.",
    description:
      "One curated challenge every day, the same for everyone: a piece of code that is almost right, and one bug to find. A small daily ritual for practising DSA, built on the come-back-tomorrow loop that made Wordle work.",
    platform: "Web app",
    stack: ["React"],
    dates: "Jan 2025",
    year: "2025",
    link: { label: "dsaaday.com", href: "https://dsaaday.com/" },
    featured: true,
    color: "#e0edd4",
    dark: true,
    cover: desk("dsa-a-day-hero.jpg", "Today's DSA a Day challenge: longest subarray with sum K"),
    phones: [phone("dsa-a-day-mobile.jpg", "DSA a Day on a phone")],
    gallery: [desk("dsa-a-day-feature.jpg", "DSA a Day welcome screen explaining three attempts per challenge")],
    problem:
      "Grinding problem sets is hard to keep up. A single, shared challenge a day is small enough to actually do.",
    features: [
      { title: "One challenge a day", body: "Everyone gets the same bug-fix problem, so there's something to talk about." },
      { title: "Three attempts", body: "Edit the code directly and submit your fix. You get three tries." },
      { title: "Timer and hints", body: "The clock starts when you begin, and hints are there if you're stuck." },
      { title: "Learn as you go", body: "Each problem links to the concept behind it, with an explanation once you're done." },
    ],
    build: [
      "A React app with an in-browser code editor, so you fix the bug right on the page.",
      "One problem per date, the same for every player.",
      "Attempts, timer and hints are tracked per challenge.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
