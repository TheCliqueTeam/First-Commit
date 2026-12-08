interface AboutSectionProps {
  summary: string;
}

export function AboutSection({ summary }: AboutSectionProps) {
  return (
    <section className="about-me">
      <h2>About Me</h2>
      <p>{summary}</p>
    </section>
  );
}
