import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { education } from "../../data/education";
import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

const principles = ["Secure foundations", "Maintainable code", "Thoughtful interfaces"];
const strengths = [
  "MERN Stack development",
  "Backend development",
  "REST API development",
  "Application support",
  "Functional testing",
  "Data validation",
  "Problem-solving",
  "Continuous learning",
];

export function AboutSection() {
  const degree = education[0];
  const internship = experience[0];

  return (
    <section aria-labelledby="about-title" className="section section--about" id="about">
      <Container>
        <SectionHeading
          description="A concise introduction to my education, experience, and approach to full-stack development."
          eyebrow="01 / A little context"
          id="about-title"
          title="Good software starts with clear thinking."
        />

        <div className="about-bento-grid">
          <article
            aria-labelledby="about-profile-title"
            className="about-bento-card about-bento-card--profile"
          >
            <div className="about-card-kicker">
              <span>PROFILE / 01</span>
              <span aria-hidden="true" className="about-card-signal" />
            </div>
            <h3 id="about-profile-title">Full-stack development</h3>
            <p className="about-profile-summary">
              B.Tech Computer Science and Engineering graduate focused on secure,
              maintainable MERN applications. Internship experience includes backend
              support, functional testing, and data validation.
            </p>
            <a className="text-link" href={`mailto:${profile.email}`}>
              Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </article>

          <article
            aria-labelledby="about-education-title"
            className="about-bento-card about-bento-card--education"
          >
            <div className="about-card-kicker">
              <span>EDUCATION / 02</span>
              <GraduationCap aria-hidden="true" size={18} />
            </div>
            <h3 id="about-education-title">{degree?.program}</h3>
            <p className="about-card-organization">{degree?.institution}</p>
            <div className="about-card-details">
              <span>{degree?.period}</span>
              <span>CGPA {degree?.cgpa}</span>
              <span>{degree?.location}</span>
            </div>
          </article>

          <article
            aria-labelledby="about-experience-title"
            className="about-bento-card about-bento-card--experience"
          >
            <div className="about-card-kicker">
              <span>INTERNSHIP / 03</span>
              <BriefcaseBusiness aria-hidden="true" size={17} />
            </div>
            <h3 id="about-experience-title">{internship?.role}</h3>
            <p className="about-card-organization">{internship?.company}</p>
            <div className="about-card-details">
              <span>{internship?.period}</span>
              <span>{internship?.location}</span>
            </div>
            <p className="about-experience-summary">{internship?.project}</p>
          </article>

          <article
            aria-labelledby="about-focus-title"
            className="about-bento-card about-bento-card--focus"
          >
            <div className="about-card-kicker">
              <span>DEVELOPMENT FOCUS / 04</span>
              <ShieldCheck aria-hidden="true" size={17} />
            </div>
            <h3 id="about-focus-title">Security, maintainability, and clear interfaces.</h3>
            <ul aria-label="Development principles" className="about-principles">
              {principles.map((principle) => (
                <li key={principle}>
                  <Check aria-hidden="true" size={14} />
                  {principle}
                </li>
              ))}
            </ul>
            <ul aria-label="Areas of experience and interest" className="about-strengths">
              {strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
