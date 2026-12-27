import { ArrowUpRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();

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
              I’m a B.Tech Computer Science and Engineering graduate with internship
              experience in backend application support, functional testing, and data
              validation.
            </p>
            <p>
              I’ve built MERN stack projects with JavaScript, React.js, Node.js, Express.js,
              and MongoDB, including REST APIs and authentication. I’m interested in making
              secure, maintainable, and user-focused web applications.
            </p>
            <ul aria-label="Areas of experience and interest" className="about-strengths">
              {strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
            <a className="text-link" href={`mailto:${profile.email}`}>
              Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <motion.aside
            animate={{ opacity: 1, y: 0 }}
            aria-label="Working principles"
            className="principles-card"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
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
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
