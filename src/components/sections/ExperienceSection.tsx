import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { experience } from "../../data/experience";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function ExperienceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="experience-title"
      className="section section--experience"
      id="experience"
    >
      <Container>
        <SectionHeading
          description="Backend support, functional testing, and data validation in a B2B travel product environment."
          eyebrow="03 / Experience"
          id="experience-title"
          title="Learning by contributing."
        />
        <div className="experience-list">
          {experience.map((entry, index) => (
            <motion.article
              aria-labelledby={`experience-entry-${index + 1}`}
              className="experience-card"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              key={`${entry.company}-${entry.role}`}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }
              }
              viewport={{ once: true, amount: 0.18 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div aria-hidden="true" className="experience-rail">
                <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="timeline-dot" />
                <motion.span
                  className="timeline-line"
                  initial={reduceMotion ? false : { scaleY: 0, opacity: 0.35 }}
                  style={{ transformOrigin: "top center" }}
                  transition={
                    reduceMotion ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                />
              </div>

              <div className="experience-main">
                <header className="experience-heading-row">
                  <div className="experience-heading-copy">
                    <p className="experience-period mono-label">{entry.period}</p>
                    <h3 id={`experience-entry-${index + 1}`}>{entry.role}</h3>
                    <p className="experience-company">{entry.company}</p>
                  </div>
                  <span className="experience-type">
                    <BriefcaseBusiness aria-hidden="true" size={15} />
                    {entry.employmentType}
                  </span>
                </header>

                <div className="experience-project">
                  <span className="mono-label">PROJECT CONTEXT</span>
                  <span>{entry.project}</span>
                </div>
                <p className="experience-location">
                  <MapPin aria-hidden="true" size={15} /> {entry.location}
                </p>

                <div className="experience-responsibilities-heading">
                  <span>Responsibilities</span>
                  <span className="mono-label">
                    {String(entry.highlights.length).padStart(2, "0")}
                  </span>
                </div>
                <ul
                  aria-label={`${entry.company} internship responsibilities`}
                  className="experience-highlights"
                >
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
