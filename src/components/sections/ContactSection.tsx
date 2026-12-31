import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  MapPin,
} from "lucide-react";
import { ContactForm } from "../contact/ContactForm";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { profile } from "../../data/profile";

export function ContactSection() {
  const contactPath = profile.resumeUrl;

  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <Container>
        <div className="contact-layout">
          <div className="contact-copy">
            <SectionHeading
              description="I’m open to conversations about full-stack opportunities, product work, and thoughtful technical collaboration."
              eyebrow="06 / GET IN TOUCH"
              id="contact-title"
              title="Let’s build something useful."
            />

            <div
              aria-label="Contact channels"
              className="contact-channel-list"
              role="group"
            >
              <a
                aria-label={`Email ${profile.email}`}
                className="contact-channel-card contact-channel-card--email"
                href={`mailto:${profile.email}`}
              >
                <span aria-hidden="true" className="contact-channel-icon">
                  <Mail size={18} />
                </span>
                <span className="contact-channel-copy">
                  <span className="contact-channel-label">Email</span>
                  <strong>{profile.email}</strong>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="contact-channel-arrow"
                  size={17}
                />
              </a>
              <a
                className="contact-channel-card"
                href={profile.linkedInUrl}
                rel="noreferrer"
                target="_blank"
              >
                <span aria-hidden="true" className="contact-channel-icon">
                  <BriefcaseBusiness size={18} />
                </span>
                <span className="contact-channel-copy">
                  <span className="contact-channel-label">LinkedIn</span>
                  <strong>Professional profile</strong>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="contact-channel-arrow"
                  size={17}
                />
              </a>
              <a
                className="contact-channel-card"
                href={profile.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                <span aria-hidden="true" className="contact-channel-icon">
                  <CodeXml size={18} />
                </span>
                <span className="contact-channel-copy">
                  <span className="contact-channel-label">GitHub</span>
                  <strong>Code and repositories</strong>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="contact-channel-arrow"
                  size={17}
                />
              </a>
            </div>

            <p className="contact-location">
              <MapPin aria-hidden="true" size={16} />
              <span>{profile.location}</span>
            </p>

            {contactPath ? (
              <div className="contact-actions">
                <Button download href={contactPath} variant="secondary">
                  Download Resume <ArrowDownRight aria-hidden="true" size={16} />
                </Button>
              </div>
            ) : null}
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
