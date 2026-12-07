"use client";

/** Fired on window when the preloader curtain has lifted. */
export const INTRO_DONE = "intro:done";

export const introIsDone = () =>
  typeof document !== "undefined" &&
  document.documentElement.dataset.intro === "done";

export const onIntroDone = (cb: () => void) => {
  if (introIsDone()) {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_DONE, cb, { once: true });
  return () => window.removeEventListener(INTRO_DONE, cb);
};

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
