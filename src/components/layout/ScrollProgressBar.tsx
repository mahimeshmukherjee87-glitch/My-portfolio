import { useEffect, useRef } from "react";

export function ScrollProgressBar() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame: number | null = null;

    function updateProgress() {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        frame = null;
        const scrollableDistance =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableDistance > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableDistance))
            : 0;

        progressRef.current?.style.setProperty("--scroll-progress", String(progress));
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="scroll-progress-track">
      <span className="scroll-progress-fill" ref={progressRef} />
    </div>
  );
}
