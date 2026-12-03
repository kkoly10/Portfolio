import { experience, earlierExperience, education } from "@/lib/data";
import { Section } from "./ui/Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Professional background" title="Experience" subtitle="IT operations, business systems, and hands-on software engineering.">
      <div className="grid gap-5 lg:grid-cols-2">
        {experience.map((role) => (
          <article key={role.company} className="card p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-accent-soft">{role.period}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{role.title}</h3>
            <p className="mt-1 text-sm font-medium text-ink/75">{role.company} · {role.location}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{role.description}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/70">
              {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-lg font-semibold">Earlier experience</h3>
          <div className="mt-4 divide-y divide-line">
            {earlierExperience.map((role) => (
              <article key={role.company} className="py-4 first:pt-0 last:pb-0">
                <h4 className="text-sm font-semibold">{role.title}</h4>
                <p className="mt-1 text-xs text-accent-soft">{role.company} · {role.period}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{role.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-lg font-semibold">Education &amp; training</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/70">
            {education.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}
