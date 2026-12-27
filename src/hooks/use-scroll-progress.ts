import { useEffect, useRef } from "react";

// Part of the scroll, at each end, where nothing moves.
const pause = 0.12;

/**
 * For a tall section with a stage inside that stays on the screen. Writes how
 * far the section has been scrolled, from 0 to 1, to --progress. It does not
 * use state, because that would draw the section again on every scroll step.
 */
export function useScrollProgress() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = section?.firstElementChild;
    if (!section || !stage) return;

    let frame = 0;
    let written = "";

    const update = () => {
      frame = 0;

      // The stage and not the window, whose height changes when the address bar
      // of the phone hides.
      const distance = section.offsetHeight - stage.clientHeight;
      if (distance <= 0) return;

      const scrolled = -section.getBoundingClientRect().top / distance;
      const moved = Math.min(
        1,
        Math.max(0, (scrolled - pause) / (1 - 2 * pause)),
      );
      // Starts and ends slowly.
      const progress = (moved * moved * (3 - 2 * moved)).toFixed(4);

      if (progress === written) return;
      written = progress;
      section.style.setProperty("--progress", progress);
    };

    const requestUpdate = () => {
      frame ||= requestAnimationFrame(update);
    };

    // The observer also calls once, as soon as it starts.
    const observer = new ResizeObserver(requestUpdate);
    observer.observe(stage);
    window.addEventListener("scroll", requestUpdate, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
    };
  }, []);

  return sectionRef;
}
