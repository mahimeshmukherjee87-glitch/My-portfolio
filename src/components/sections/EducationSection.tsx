import { Award, GraduationCap, MapPin } from "lucide-react";
import { certifications } from "../../data/certifications";
import { education } from "../../data/education";
import { Container } from "../common/Container";
import { CertificationCard } from "./CertificationCard";
import { SectionHeading } from "../ui/SectionHeading";

export function EducationSection() {
  return (
    <section
      aria-labelledby="education-title"
      className="section section--education"
      id="education"
    >
      <Container>
        <SectionHeading
          description="Computer science and civil engineering education, alongside a verified Core Java certificate."
          eyebrow="05 / Education & certification"
          id="education-title"
          title="A foundation for the work."
        />
        <div className="education-grid">
          <div className="education-column education-column--history">
            <h3 className="column-label">
              <GraduationCap aria-hidden="true" size={17} /> Education
            </h3>
            <div className="education-list">
              {education.map((entry, index) => (
                <article
                  className={`education-card${index === 0 ? " education-card--featured" : ""}`}
                  key={entry.program}
                >
                  <div className="education-card-top">
                    <span className="education-index mono-label">
                      EDUCATION / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="education-period mono-label">{entry.period}</span>
                  </div>
                  <div className="education-card-heading">
                    <h4>{entry.program}</h4>
                    <p className="education-grade">
                      <span className="mono-label">CGPA</span> {entry.cgpa}
                    </p>
                  </div>
                  <p className="education-institution">{entry.institution}</p>
                  <p className="education-location">
                    <MapPin aria-hidden="true" size={14} /> {entry.location}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="education-column education-column--certification">
            <h3 className="column-label">
              <Award aria-hidden="true" size={17} /> Certification
            </h3>
            <div aria-label="Certifications" className="certification-list">
              {certifications.map((certification) => (
                <CertificationCard
                  certification={certification}
                  key={`${certification.name}-${certification.provider}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
