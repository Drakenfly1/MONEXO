import { useLayoutEffect } from "react";

// Suspend decorative loops outside the viewport without interrupting navigation.
export function useSceneMotion(path: string) {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records)
          record.target.classList.toggle("paused", !record.isIntersecting);
      },
      { rootMargin: "80px" },
    );
    document
      .querySelectorAll(".stars,.flow,.banner,.hero .frame")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
}
