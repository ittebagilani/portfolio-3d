"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/** Top-left link: the name on the home page, "All projects" on project pages. */
export default function HomeLink() {
  const onProject = usePathname().startsWith("/work/");
  return (
    <Link href={onProject ? "/#work" : "/"} className="whitespace-nowrap text-sm font-medium tracking-tight">
      {onProject ? "← All projects" : site.name}
    </Link>
  );
}
