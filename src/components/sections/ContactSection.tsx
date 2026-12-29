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
  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <Container>
        <div className="contact-layout">
          <div className="contact-copy">
            <SectionHeading
              description="I’m happy to talk about software engineering opportunities, projects, and ways to build useful products."
              eyebrow="06 / Let’s connect"
              id="contact-title"
              title="Have a good problem to solve?"
            />

            <div className="contact-details">
              <p className="mono-label">CONTACT DETAILS</p>
              <p className="contact-name">{profile.name}</p>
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
                <span>LinkedIn profile</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a
                className="contact-detail"
                href={profile.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                <CodeXml aria-hidden="true" size={17} />
                <span>GitHub profile</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <div className="contact-location">
                <MapPin aria-hidden="true" size={17} />
                <span>{profile.location}</span>
              </div>
            </div>

            {profile.resumeUrl ? (
              <div className="contact-actions">
                <Button download href={profile.resumeUrl} variant="secondary">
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
