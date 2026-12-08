import type { ReactNode } from "react";

interface InfoCardProps {
  variant: "email" | "chat";
  label: string;
  labelId: string;
  icon: ReactNode;
  children: ReactNode;
}

export default function InfoCard({
  variant,
  label,
  labelId,
  icon,
  children,
}: InfoCardProps) {
  return (
    <section
      className={`info-card info-card--${variant}`}
      aria-labelledby={labelId}
    >
      <div className="info-card__top">
        <span className="info-card__label" id={labelId}>
          {label}
        </span>
        {icon}
      </div>
      {children}
    </section>
  );
}
