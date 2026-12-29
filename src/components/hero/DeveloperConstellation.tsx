import { useRef, type CSSProperties, type PointerEvent } from "react";
import { Atom, CodeXml, Database, GitBranch, Server } from "lucide-react";

const technologies = [
  { name: "React", Icon: Atom, orbit: "react", phase: "0deg" },
  { name: "Node.js / API", Icon: Server, orbit: "node", phase: "90deg" },
  { name: "MongoDB", Icon: Database, orbit: "mongo", phase: "180deg" },
  { name: "Git", Icon: GitBranch, orbit: "git", phase: "270deg" },
] as const;

export function DeveloperConstellation() {
  const constellationRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const element = constellationRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    const x = (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2);
    const y = (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2);
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));

    element.style.setProperty("--pointer-x", `${(clampedX * 14).toFixed(1)}px`);
    element.style.setProperty("--pointer-y", `${(clampedY * 14).toFixed(1)}px`);
    element.style.setProperty("--core-x", `${(clampedX * 4).toFixed(1)}px`);
    element.style.setProperty("--core-y", `${(clampedY * 4).toFixed(1)}px`);
  }

  function resetPointer() {
    const element = constellationRef.current;
    if (!element) return;
    element.style.setProperty("--pointer-x", "0px");
    element.style.setProperty("--pointer-y", "0px");
    element.style.setProperty("--core-x", "0px");
    element.style.setProperty("--core-y", "0px");
  }

  return (
    <div
      aria-label="Interactive coding constellation with React, Node.js and APIs, MongoDB, and Git orbiting a coding symbol"
      className="developer-constellation"
      onPointerCancel={resetPointer}
      onPointerLeave={resetPointer}
      onPointerMove={handlePointerMove}
      ref={constellationRef}
      role="img"
    >
      <div aria-hidden="true" className="constellation-glow" />
      <div aria-hidden="true" className="constellation-grid" />

      <svg
        aria-hidden="true"
        className="constellation-connections"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 480 480"
      >
        <path d="M240 240H92" />
        <path d="M240 240V92" />
        <path d="M240 240H388" />
        <path d="M240 240V388" />
      </svg>

      <span
        aria-hidden="true"
        className="constellation-particle constellation-particle--one"
      />
      <span
        aria-hidden="true"
        className="constellation-particle constellation-particle--two"
      />
      <span
        aria-hidden="true"
        className="constellation-particle constellation-particle--three"
      />

      {technologies.map(({ name, Icon, orbit, phase }) => (
        <div
          aria-hidden="true"
          className={`constellation-orbit constellation-orbit--${orbit}`}
          key={name}
          style={{ "--orbit-phase": phase } as CSSProperties}
        >
          <span className="constellation-label">
            <Icon size={16} strokeWidth={1.8} />
            {name}
          </span>
        </div>
      ))}

      <div aria-hidden="true" className="constellation-core">
        <span className="constellation-core__eyebrow">CODE / CREATE</span>
        <span className="constellation-core__icon">
          <CodeXml size={36} strokeWidth={1.5} />
        </span>
        <span className="constellation-core__caption">Ideas into systems</span>
      </div>

      <div aria-hidden="true" className="constellation-footer">
        <span>FULL-STACK / 01</span>
        <span className="constellation-footer__status">
          <span className="status-dot" /> READY TO BUILD
        </span>
      </div>
    </div>
  );
}
