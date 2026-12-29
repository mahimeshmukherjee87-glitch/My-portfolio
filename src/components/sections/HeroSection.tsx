import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, Mail, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { DeveloperConstellation } from "../hero/DeveloperConstellation";

const heroTechnologies = ["JavaScript", "React", "Node.js", "MongoDB"];

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const role = profile.title.split(" | ")[0];

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <Container className="hero-layout">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="hero-context">
            <span className="hero-availability">
              <span aria-hidden="true" className="status-dot" />
              Open to Opportunities
            </span>
            <span className="hero-location">
              <MapPin aria-hidden="true" size={14} />
              {profile.location}
            </span>
          </div>

          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{role}</p>
          <p className="hero-tagline">
            <span>Thoughtful interfaces. Reliable APIs.</span>
            <span>Secure backend systems.</span>
          </p>
          <p className="hero-summary">{profile.summary}</p>

          <ul aria-label="Core technologies" className="hero-stack">
            {heroTechnologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              Explore My Work <ArrowRight aria-hidden="true" size={16} />
            </Button>
            {profile.resumeUrl && (
              <Button download href={profile.resumeUrl} variant="secondary">
                Download CV <ArrowDownToLine aria-hidden="true" size={16} />
              </Button>
            )}
            <Button href={`mailto:${profile.email}`} variant="quiet">
              <Mail aria-hidden="true" size={16} /> Contact
            </Button>
          </div>

          <div aria-label="Professional profiles" className="hero-socials">
            <a
              aria-label="GitHub profile"
              href={profile.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              GitHub
            </a>
            <a
              aria-label="LinkedIn profile"
              href={profile.linkedInUrl}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
        >
          <DeveloperConstellation />
        </motion.div>
      </Container>
    </section>
  );
}
