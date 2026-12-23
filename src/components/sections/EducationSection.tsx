import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certifications } from "../../data/certifications";
import { education } from "../../data/education";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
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
          description="An engineering foundation and a focused Java certification."
          eyebrow="05 / Education & certification"
          id="education-title"
          title="A foundation for the work."
        />
        <div className="education-grid">
          <div className="education-column">
            <h3 className="column-label">
              <GraduationCap aria-hidden="true" size={17} /> Education
            </h3>
            <div className="education-list">
              {education.map((entry) => (
                <article className="education-card" key={entry.program}>
                  <span aria-hidden="true" className="education-marker" />
                  <p className="education-period mono-label">{entry.period}</p>
                  <h4>{entry.program}</h4>
                  <p>{entry.institution}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="education-column">
            <h3 className="column-label">
              <Award aria-hidden="true" size={17} /> Certification
            </h3>
            <div className="certification-list">
              {certifications.map((certification) => (
                <article
                  className="certification-card"
                  key={`${certification.name}-${certification.provider}`}
                >
                  <span className="certification-icon">
                    <Award aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <p className="mono-label">{certification.provider}</p>
                    <h4>{certification.name}</h4>
                  </div>
                  {certification.certificateUrl ? (
                    <Button
                      aria-label={`View ${certification.name} certificate`}
                      href={certification.certificateUrl}
                      rel="noreferrer"
                      target="_blank"
                      variant="quiet"
                    >
                      View <ArrowUpRight aria-hidden="true" size={15} />
                    </Button>
                  ) : null}
                </article>
              ))}
              <div className="education-note">
                <span className="mono-label">NEXT UP</span>
                <p>Continuing to grow through practical projects and hands-on learning.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
