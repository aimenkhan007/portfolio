import Section from "./Section";
import Showcase from "./Showcase";
import ProjectsGrid from "./ProjectsGrid";

export default function Projects() {
  return (
    <Section
      id="work"
      index="03"
      label="Selected work"
      title="Products and systems I've helped build and ship."
      lead="Three live products first, then the software, SaaS and mobile app platforms delivered through Digital X."
      flush
    >
      <Showcase />
      <div className="border-t border-line px-5 pt-14 pb-20 sm:px-8 lg:pb-28">
        <ProjectsGrid />
      </div>
    </Section>
  );
}
