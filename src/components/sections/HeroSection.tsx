import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  UserRound,
} from "lucide-react";
import { profile } from "../../data/profile";
import { Button } from "../common/Button";
import { Container } from "../common/Container";

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [primaryTitle, specialtyTitle] = profile.title.split(" | ");

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <Container className="hero-layout">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">
            <span>{primaryTitle}</span>
            <span aria-hidden="true" className="hero-role-separator">
              |
            </span>
            <span>{specialtyTitle}</span>
          </p>
          <p className="hero-summary">
            Building secure, scalable and user-focused web applications. I’m a B.Tech
            Computer Science and Engineering graduate with internship experience across
            backend support, functional testing, and data validation.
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
              The CV is waiting for public-distribution approval.
            </span>
            <Button href={`mailto:${profile.email}`} variant="quiet">
              <Mail aria-hidden="true" size={16} /> Contact Me
            </Button>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
          </div>
          <div aria-label="Professional profiles" className="hero-socials">
            <a href={profile.githubUrl} rel="noreferrer" target="_blank">
              <CodeXml aria-hidden="true" size={17} /> GitHub
            </a>
            <a href={profile.linkedInUrl} rel="noreferrer" target="_blank">
              <BriefcaseBusiness aria-hidden="true" size={17} /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-portrait-card"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          transition={{ delay: 0.12, duration: 0.6, ease: "easeOut" }}
        >
          {profile.photoUrl ? (
            <img
              alt={`${profile.name}, profile photograph`}
              className="hero-portrait"
              decoding="async"
              fetchPriority="high"
              height={899}
              loading="eager"
              src={profile.photoUrl}
              width={1200}
            />
          ) : (
            <div
              aria-label="Profile photo placeholder; add an approved photograph to show the portrait"
              className="hero-photo-placeholder"
              role="img"
            >
              <div aria-hidden="true" className="portrait-monogram">
                {profile.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <UserRound aria-hidden="true" className="portrait-icon" size={28} />
              <span>Profile photo</span>
              <small>Awaiting supplied photograph</small>
            </div>
          )}
          <div className="portrait-caption">
            <span className="mono-label">BASED IN</span>
            <strong>Howrah, West Bengal</strong>
            <span aria-hidden="true" className="status-dot" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
