import Image from "next/image";
import type { Shot } from "@/content/projects";

/** A screenshot in a minimal browser window. `fill` stretches it to its box. */
export function BrowserFrame({
  shot,
  url,
  dark = false,
  fill = false,
  priority = false,
  sizes = "(min-width: 768px) 70vw, 100vw",
  className = "",
}: {
  shot: Shot;
  url: string;
  dark?: boolean;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)] ring-1 ${
        dark ? "bg-[#16181c] ring-white/10" : "bg-white ring-black/10"
      } ${fill ? "h-full" : ""} ${className}`}
    >
      <div className={`flex shrink-0 items-center gap-3 px-3 py-2 ${dark ? "text-white/40" : "text-black/40"}`}>
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span
          className={`mx-auto truncate rounded-md px-3 py-0.5 text-[11px] ${dark ? "bg-white/5" : "bg-black/[0.04]"}`}
        >
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      {fill ? (
        <div className="relative min-h-0 flex-1">
          <Image src={shot.src} alt={shot.alt} fill priority={priority} sizes={sizes} className="object-cover object-left-top" />
        </div>
      ) : (
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority={priority} sizes={sizes} className="block h-auto w-full" />
      )}
    </div>
  );
}

/**
 * A phone screenshot. Plain screen grabs get a bezel; App Store images that
 * already show a phone are only rounded.
 */
export function PhoneFrame({ shot, className = "", sizes = "320px" }: { shot: Shot; className?: string; sizes?: string }) {
  const framed = shot.w > 450; // marketing images already include the phone
  if (framed)
    return (
      <div className={`overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)] ${className}`}>
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes={sizes} className="block h-auto w-full scale-[1.015]" />
      </div>
    );
  return (
    <div className={`rounded-[2.6rem] bg-[#111] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] ${className}`}>
      <div className="relative overflow-hidden rounded-[2.1rem]">
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes={sizes} className="block h-auto w-full" />
      </div>
    </div>
  );
}
