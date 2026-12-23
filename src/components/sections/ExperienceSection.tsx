import { ArrowUpRight, MapPin } from "lucide-react";
import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-title"
      className="section section--experience"
      id="experience"
    >
      <Container>
        <SectionHeading
          description="Experience supporting a B2B product through backend work, testing, and application support."
          eyebrow="03 / Experience"
          id="experience-title"
          title="Learning by contributing."
        />
        <div className="experience-list">
          {experience.map((entry) => (
            <article className="experience-card" key={`${entry.company}-${entry.role}`}>
              <div className="experience-rail">
                <span aria-hidden="true" className="timeline-dot" />
                <span aria-hidden="true" className="timeline-line" />
              </div>
              <div className="experience-main">
                <div className="experience-heading-row">
                  <div>
                    <p className="experience-period mono-label">{entry.period}</p>
                    <h3>{entry.role}</h3>
                    <p className="experience-company">{entry.company}</p>
                  </div>
                  <a
                    aria-label={`Contact Mahimesh about experience at ${entry.company}`}
                    className="circle-link"
                    href={`mailto:${profile.email}`}
                  >
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                </div>
                <p className="experience-location">
                  <MapPin aria-hidden="true" size={15} /> {entry.location}
                </p>
                <ul className="experience-highlights">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
