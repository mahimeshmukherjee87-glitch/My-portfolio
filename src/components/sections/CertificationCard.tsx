import { ArrowUpRight, Award } from "lucide-react";
import type { CertificationEntry } from "../../types/portfolio";
import { Button } from "../common/Button";

interface CertificationCardProps {
  certification: CertificationEntry;
}

export function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <article className="certification-card">
      <span aria-hidden="true" className="certification-icon">
        <Award size={19} />
      </span>
      <div className="certification-details">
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
          View certificate <ArrowUpRight aria-hidden="true" size={15} />
        </Button>
      ) : null}
    </article>
  );
}
