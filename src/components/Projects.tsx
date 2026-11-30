import Section from "./Section";
import ProjectsGrid from "./ProjectsGrid";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 — Projects"
      title="Selected work."
      lead="Live websites I've shipped, plus software, SaaS and mobile app projects delivered through Digital X. Filter by type."
    >
      <ProjectsGrid />
    </Section>
  );
}
