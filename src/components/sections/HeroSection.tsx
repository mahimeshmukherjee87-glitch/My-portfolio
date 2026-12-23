import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Braces, Database, Layers3 } from "lucide-react";
import { profile } from "../../data/profile";
import { Button } from "../common/Button";
import { Container } from "../common/Container";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <Container className="hero-layout">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="hero-kicker">
            <span className="status-dot" />
            {profile.title}
          </p>
          <h1 id="hero-title">
            Building web products with <span className="text-accent">careful</span>{" "}
            thinking.
          </h1>
          <p className="hero-summary">
            I’m <strong>{profile.name}</strong>, a full stack and backend developer focused
            on dependable applications, useful interfaces, and the details that make
            software easier to trust.
          </p>
          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              View Projects <ArrowRight aria-hidden="true" size={16} />
            </Button>
            {profile.resumeUrl ? (
              <Button download href={profile.resumeUrl} variant="secondary">
                Download Resume <ArrowDownRight aria-hidden="true" size={16} />
              </Button>
            ) : (
              <Button aria-describedby="resume-unavailable" disabled variant="secondary">
                Download Resume <ArrowDownRight aria-hidden="true" size={16} />
              </Button>
            )}
            <span className="sr-only" id="resume-unavailable">
              A resume download will be added when the file is available.
            </span>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <span aria-hidden="true" className="meta-divider" />
            <span>Computer Science &amp; Engineering</span>
          </div>
        </motion.div>

        <div
          aria-label="A view of the way I build software"
          className="hero-visual"
          role="img"
        >
          <div className="visual-topline">
            <span className="mono-label">BUILD / THINK / REFINE</span>
            <span aria-hidden="true" className="window-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="visual-center">
            <div className="visual-orbit visual-orbit--outer" />
            <div className="visual-orbit visual-orbit--inner" />
            <div className="visual-core">
              <span>MM</span>
              <small>DEV / 01</small>
            </div>
            <span aria-hidden="true" className="orbit-node orbit-node--one">
              <Braces size={18} />
            </span>
            <span aria-hidden="true" className="orbit-node orbit-node--two">
              <Layers3 size={18} />
            </span>
            <span aria-hidden="true" className="orbit-node orbit-node--three">
              <Database size={18} />
            </span>
          </div>
          <div className="visual-caption">
            <div>
              <span className="mono-label">A FULL STACK MINDSET</span>
              <p>From the first request to the final detail.</p>
            </div>
            <ArrowDownRight aria-hidden="true" size={19} />
          </div>
          <div aria-hidden="true" className="visual-index">
            HOWRAH
            <br />
            WEST BENGAL
          </div>
        </div>
      </Container>
    </section>
  );
}
