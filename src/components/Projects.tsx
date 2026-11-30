import Section from "./Section";
import ProjectsGrid from "./ProjectsGrid";

export default function Projects() {
  return (
    <Section
      id="work"
      eyebrow="03 — Selected work"
      title="Products I've shipped and systems I've built."
      lead="Live websites in production, plus the software, SaaS and mobile app projects delivered through Digital X. Filter by type."
      split
    >
      <ProjectsGrid />
    </Section>
  );
}
