import { ArrowUpRight, Award } from "lucide-react";
import type { CertificationEntry } from "../../types/portfolio";
import { Button } from "../common/Button";

interface CertificationCardProps {
  certification: CertificationEntry;
}

export function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <article className="certification-card">
      <div className="certification-card-top">
        <span aria-hidden="true" className="certification-icon">
          <Award size={19} />
        </span>
        <span aria-hidden="true" className="certification-index mono-label">
          CERTIFICATE / 01
        </span>
      </div>
      <p className="certification-provider mono-label">{certification.provider}</p>
      <h4>{certification.name}</h4>
      <p className="certification-caption">
        Certificate details are available from the provider link.
      </p>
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
