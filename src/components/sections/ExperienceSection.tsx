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
          {experience.map((entry) => (
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              key={`${entry.company}-${entry.role}`}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }
              }
              viewport={{ once: true, amount: 0.18 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="experience-card"
            >
              <div className="experience-rail">
                <span aria-hidden="true" className="timeline-dot" />
                <span aria-hidden="true" className="timeline-line" />
              </div>
              <div className="experience-main">
                <div className="experience-heading-row">
                  <div className="experience-heading-copy">
                    <p className="experience-period mono-label">{entry.period}</p>
                    <h3>{entry.role}</h3>
                    <p className="experience-company">{entry.company}</p>
                  </div>
                  <span className="experience-type">
                    <BriefcaseBusiness aria-hidden="true" size={15} />
                    {entry.employmentType}
                  </span>
                </div>
                <p className="experience-project">
                  <span className="mono-label">PROJECT</span>
                  <span>{entry.project}</span>
                </p>
                <p className="experience-location">
                  <MapPin aria-hidden="true" size={15} /> {entry.location}
                </p>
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
