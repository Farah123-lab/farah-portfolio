import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          id="work-title"
          number="02"
          label="Featured projects"
          title={
            <>
              Technology for the people who <Accent>feed a nation</Accent>.
            </>
          }
          intro="Two projects, one idea: turn scattered, uncertain information into clear signals that help Somali farmers make better decisions."
        />

        <div className="space-y-8 md:space-y-12">
          {projects.map((project, i) => (
            <Reveal key={project.slug} y={48}>
              <ProjectCard project={project} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
