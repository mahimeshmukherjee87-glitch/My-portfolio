import { ArrowUpRight, BriefcaseBusiness, CodeXml } from "lucide-react";
import { profile } from "../../data/profile";
import { Container } from "../common/Container";

interface FooterProps {
  isCaseStudyPage?: boolean;
}

export function Footer({ isCaseStudyPage = false }: FooterProps) {
  return (
    <footer className="site-footer">
      <Container className="footer-content">
        <a
          aria-label="Back to top"
          className="footer-brand"
          href={isCaseStudyPage ? "/#home" : "#home"}
        >
          <span className="brand-mark" aria-hidden="true">
            M.
          </span>
          <span>{profile.name}</span>
        </a>
        <p>Thoughtful software, built one clear decision at a time.</p>
        <div className="footer-links">
          <a aria-label="GitHub" href={profile.githubUrl} rel="noreferrer" target="_blank">
            <CodeXml aria-hidden="true" size={17} />
          </a>
          <a
            aria-label="LinkedIn"
            href={profile.linkedInUrl}
            rel="noreferrer"
            target="_blank"
          >
            <BriefcaseBusiness aria-hidden="true" size={17} />
          </a>
          <a aria-label="Email Mahimesh" href={`mailto:${profile.email}`}>
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Mahimesh Mukherjee</small>
      </Container>
    </footer>
  );
}
