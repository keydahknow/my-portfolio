import { AnimateOnScroll } from "./AnimateOnScroll";
import { about } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="About Me"
            title="I am an aspiring Electrical and Computer Engineer from UWI St. Augustine."
            subtitle="I am constantly seeking practical experience by doing competitions and projects. I have gained experience in electrical circuit design, electronics, programming, control systems, microcontrollers and more. I am a competant, curious and excited to develop and create new things with collegues and professionals. We young people are the problem solvers of the future; let's be ready for the future challenges."
          />
        </AnimateOnScroll>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <AnimateOnScroll delay={100}>
            <div className="space-y-5 text-base leading-relaxed text-text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </AnimateOnScroll>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {about.highlights.map((item, index) => (
              <AnimateOnScroll key={item.label} delay={150 + index * 100}>
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <p className="text-3xl font-bold text-text">{item.value}</p>
                  <p className="mt-1 text-sm text-text-muted">{item.label}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        <AnimateOnScroll delay={200}>
          <div className="mt-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-text uppercase">
              Technologies
            </h3>
            <ul className="flex flex-wrap gap-2">
              {about.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm text-text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
