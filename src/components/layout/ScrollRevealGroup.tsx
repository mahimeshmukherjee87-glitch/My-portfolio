import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

interface ScrollRevealGroupProps {
  children: ReactNode;
}

export function ScrollRevealGroup({ children }: ScrollRevealGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const group = groupRef.current;
    if (reduceMotion || !group || !("IntersectionObserver" in window)) return;

    const sections = [...group.querySelectorAll<HTMLElement>(":scope > .section")];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.scrollReveal = "visible";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
    );

    for (const section of sections) {
      section.dataset.scrollReveal = "pending";
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      for (const section of sections) delete section.dataset.scrollReveal;
    };
  }, [reduceMotion]);

  return (
    <div className="scroll-reveal-group" ref={groupRef}>
      {children}
    </div>
  );
}
