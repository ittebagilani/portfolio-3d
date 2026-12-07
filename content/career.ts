export type Role = {
  dates: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
};

export const career: Role[] = [
  {
    dates: "Jun 2026 to Sep 2026",
    role: "Software Developer Intern",
    company: "GlassHouse Systems",
    location: "North York, ON",
    highlights: [
      "Built a Next.js managed-services portal with role-based access for admin and client views.",
      "Synced support tickets with ServiceNow in real time; P1 labeling cut critical triage time by 30%.",
      "Automated a three-stage remote-work approval flow in Power Apps, cutting processing time by 40%.",
    ],
  },
  {
    dates: "Jan 2025 to Aug 2025",
    role: "Admin Developer Intern",
    company: "StackTeck Systems",
    location: "Brampton, ON",
    highlights: [
      "Siemens NX automation in C# cut repetitive CAD work by 35%.",
      "Refactored legacy Visual Basic macros into maintainable C# tooling.",
      "Shipped Raspberry Pi production displays with auto-updating data.",
    ],
  },
  {
    dates: "Jan 2024 to Apr 2024",
    role: "C++ Teaching Assistant",
    company: "McMaster University",
    location: "Hamilton, ON",
    highlights: [
      "Led OOP lab sessions and office hours for 120+ students.",
      "Wrote supplemental C++ exercises to replace outdated material.",
    ],
  },
];
