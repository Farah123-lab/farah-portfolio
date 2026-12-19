import { Brain, Database, LayoutTemplate, Server, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<SkillGroup["icon"], React.ElementType> = {
  layout: LayoutTemplate,
  server: Server,
  brain: Brain,
  database: Database,
  wrench: Wrench,
};

// Unconfirmed skills are visible (dashed) only while developing locally.
const isDev = process.env.NODE_ENV === "development";

// Groups with no skills to show are left out (on the live site: no confirmed skills yet)
const groups = skillGroups.filter((g) => g.skills.some((s) => s.confirmed || isDev));

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          id="skills-title"
          number="03"
          label="Technical skills"
          title={
            <>
              The <Accent>toolkit</Accent> I build with.
            </>
          }
          intro="A focused set of tools, growing with every project."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, i) => {
            const Icon = icons[group.icon];
            const visible = group.skills.filter((s) => s.confirmed || isDev);
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-ink-2/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-ink-2">
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 size-40 rounded-full bg-amber/0 blur-3xl transition-colors duration-700 group-hover:bg-amber/15"
                  />
                  <div className="relative">
                    <span className="grid size-11 place-items-center rounded-xl border border-line-strong text-amber transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">{group.title}</h3>
                    <p className="mt-2 text-sm text-muted">{group.description}</p>

                    {visible.length > 0 ? (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {visible.map((s) => (
                          <li
                            key={s.name}
                            title={s.confirmed ? undefined : "Not confirmed: hidden on the live site"}
                            className={`rounded-full px-3 py-1.5 text-xs ${
                              s.confirmed
                                ? "border border-line-strong bg-white/[0.03] text-text"
                                : "border border-dashed border-line-strong text-muted"
                            }`}
                          >
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-6 font-mono text-xs text-muted">Coming soon</p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {isDev && (
          <p className="mt-6 font-mono text-xs text-muted">
            Dev note: dashed skills are unconfirmed and hidden on the live site. Set{" "}
            <code className="text-amber">confirmed: true</code> in src/data/skills.ts.
          </p>
        )}
      </Container>
    </section>
  );
}
