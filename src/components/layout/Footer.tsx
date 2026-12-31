import { ArrowUp, ArrowUpRight, BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import { Container } from "../common/Container";

interface FooterProps {
  isCaseStudyPage?: boolean;
}

export function Footer({ isCaseStudyPage = false }: FooterProps) {
  const sectionHref = isCaseStudyPage ? "/#" : "#";

  return (
    <footer className="site-footer">
      <Container className="footer-content">
        <div className="footer-main">
          <div className="footer-intro">
            <a
              aria-label={`M. ${profile.name}`}
              className="footer-brand"
              href={sectionHref + "home"}
            >
              <span aria-hidden="true" className="brand-mark">
                M.
              </span>
              <span>{profile.name}</span>
            </a>
            <p>Thoughtful software, built one clear decision at a time.</p>
          </div>

          <nav aria-label="Footer navigation" className="footer-navigation">
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Skills", "skills"],
              ["Experience", "experience"],
              ["Projects", "projects"],
              ["Education", "education"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a href={sectionHref + id} key={id}>
                {label}
              </a>
            ))}
          </nav>

          <div aria-label="Social links" className="footer-socials" role="group">
            <a
              aria-label="GitHub profile"
              href={profile.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              <CodeXml aria-hidden="true" size={16} />
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="footer-social-arrow" size={13} />
            </a>
            <a
              aria-label="LinkedIn profile"
              href={profile.linkedInUrl}
              rel="noreferrer"
              target="_blank"
            >
              <BriefcaseBusiness aria-hidden="true" size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="footer-social-arrow" size={13} />
            </a>
            <a aria-label={`Email ${profile.email}`} href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={16} />
              <span>Email</span>
              <ArrowUpRight aria-hidden="true" className="footer-social-arrow" size={13} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
          <a className="footer-back-to-top" href={sectionHref + "home"}>
            Back to top <ArrowUp aria-hidden="true" size={15} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
