import { useEffect } from "react";

/** Marks each element with data-reveal once, when it enters the screen. */
export function useReveal() {
  useEffect(() => {
    const markAsSeen = (element: Element) => {
      element.setAttribute("data-seen", "");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          markAsSeen(target);
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        markAsSeen(element);
      } else {
        observer.observe(element);
      }
    }

    // The starting states depend on this class. It comes last, so what is
    // already on the screen never disappears.
    document.documentElement.classList.add("js");

    return () => observer.disconnect();
  }, []);
}
