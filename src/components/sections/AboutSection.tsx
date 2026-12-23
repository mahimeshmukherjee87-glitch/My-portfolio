import { ArrowUpRight, Check } from "lucide-react";
import { profile } from "../../data/profile";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

const principles = ["Secure foundations", "Maintainable code", "Thoughtful interfaces"];

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="section section--about" id="about">
      <Container>
        <SectionHeading
          description="The person behind the commits, with a focus on the parts of software that make products dependable."
          eyebrow="01 / A little context"
          id="about-title"
          title="Good software starts with clear thinking."
        />
        <div className="about-grid">
          <div className="about-copy">
            <p className="lead-copy">
              I’m a Computer Science and Engineering graduate with hands-on experience
              across backend development, application support, functional testing, and data
              validation.
            </p>
            <p>
              I enjoy working across the product: understanding how a feature should behave,
              shaping the API behind it, and making the interface feel straightforward to
              use. My goal is to build web applications that are secure, scalable, and
              maintainable.
            </p>
            <a className="text-link" href={`mailto:${profile.email}`}>
              Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <aside aria-label="Working principles" className="principles-card">
            <div className="principles-heading">
              <span className="mono-label">HOW I APPROACH THE WORK</span>
              <span aria-hidden="true" className="principles-mark">
                01—03
              </span>
            </div>
            <ul>
              {principles.map((principle, index) => (
                <li key={principle}>
                  <span className="principle-number">0{index + 1}</span>
                  <span>{principle}</span>
                  <Check aria-hidden="true" size={16} />
                </li>
              ))}
            </ul>
            <div className="principles-footer">
              <span>Clarity in the details</span>
              <span aria-hidden="true" className="signal-bars">
                <i />
                <i />
                <i />
              </span>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
