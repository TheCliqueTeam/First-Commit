import type { Certificate } from "../../types/resume-types";
import { formatDateRange } from "../../lib/formatDate";

interface CertificatesSectionProps {
  certificates: Certificate[];
}

export function CertificatesSection({
  certificates,
}: CertificatesSectionProps) {
  if (!certificates.length) return null;

  return (
    <section className="certificates-section">
      <h2>Certifications</h2>

      <ul className="certificates-list">
        {certificates.map((certificate, index) => (
          <li
            className="certificate-item"
            key={`${certificate.title}-${index}`}
          >
            <div>
              <h3>{certificate.title}</h3>
              <p>{certificate.institute}</p>

              {certificate.topics?.length ? (
                <p className="certificate-topics">
                  {certificate.topics.join(", ")}
                </p>
              ) : null}
            </div>

            <time>
              {certificate.date ||
                formatDateRange(certificate.startDate, certificate.endDate)}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
