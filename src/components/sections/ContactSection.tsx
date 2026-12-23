import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "../../data/profile";
import { Button } from "../common/Button";
import { Container } from "../common/Container";

export function ContactSection() {
  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <Container>
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="eyebrow">06 / Let’s connect</p>
            <h2 id="contact-title">
              Have a good problem <span className="text-accent">to solve?</span>
            </h2>
            <p>
              I’m happy to talk about software engineering opportunities, projects, and ways
              to build useful products.
            </p>
            <div className="contact-actions">
              <Button href={`mailto:${profile.email}`} variant="primary">
                <Mail aria-hidden="true" size={16} /> Contact Me
              </Button>
              {profile.resumeUrl ? (
                <Button download href={profile.resumeUrl} variant="secondary">
                  Download Resume <ArrowDownRight aria-hidden="true" size={16} />
                </Button>
              ) : null}
            </div>
          </div>
          <div className="contact-details">
            <p className="mono-label">CONTACT DETAILS</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={17} />
              <span>{profile.email}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              className="contact-detail"
              href={profile.linkedInUrl}
              rel="noreferrer"
              target="_blank"
            >
              <BriefcaseBusiness aria-hidden="true" size={17} />
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              className="contact-detail"
              href={profile.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              <CodeXml aria-hidden="true" size={17} />
              <span>GitHub repositories</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <div className="contact-location">
              <MapPin aria-hidden="true" size={17} />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
