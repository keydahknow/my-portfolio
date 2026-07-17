import { ContactForm } from "./ContactForm";
import { AnimateOnScroll } from "./AnimateOnScroll";
import { SocialIcons } from "./SocialIcons";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border/60 px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Contact"
            title="Let's work together."
            subtitle="Open to collaborations, competitions, internships, and interesting projects. Send me a message using the form below."
            centered
          />
        </AnimateOnScroll>

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
          <AnimateOnScroll delay={100}>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="mb-2 text-lg font-semibold text-text">Get in touch</h3>
              <p className="mb-4 text-sm text-text-muted">
                Prefer email? Reach me directly at:
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-base font-semibold text-accent transition-colors hover:text-accent-hover sm:text-lg"
              >
                {siteConfig.email}
              </a>

              <div className="mt-8">
                <p className="mb-3 text-sm text-text-muted">Connect with me</p>
                <SocialIcons />
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <ContactForm />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
