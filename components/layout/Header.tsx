import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import HomeLink from "./HomeLink";

// Phase 2 replaces the "Menu" link with the full-screen curved menu.
export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10">
      <HomeLink />
      <nav className="flex items-center gap-6 text-sm">
        <Link href="/#work" className="hidden hover:opacity-60 md:inline">
          Work
        </Link>
        <Link href="/#contact" className="hidden hover:opacity-60 md:inline">
          Contact
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
