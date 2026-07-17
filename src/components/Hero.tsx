import { siteConfig } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/20 via-purple-500/10 to-cyan-500/15" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-accent/25 blur-[100px]" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(9,9,11,0.4)_50%,var(--color-background)_100%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="animate-fade-in-up mb-6 text-sm font-medium tracking-wide text-accent uppercase opacity-0">
            Portfolio
          </p>

          <h1 className="animate-fade-in-up animation-delay-100 mb-6 text-4xl leading-[1.1] font-bold tracking-tight text-text opacity-0 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {siteConfig.name}
            <span className="block text-text-muted sm:inline">
              {" "}
              — {siteConfig.title}
            </span>
          </h1>

          <p className="animate-fade-in-up animation-delay-200 mb-10 max-w-2xl text-lg leading-relaxed text-text-muted opacity-0 lg:text-xl">
            {siteConfig.tagline}
          </p>

          <div className="animate-fade-in-up animation-delay-300 flex flex-wrap gap-4 opacity-0">
            <a
              href="#projects"
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              View Projects
            </a>
            <a
              href="#about"
              className="rounded-full border border-border bg-surface/80 px-7 py-3 text-sm font-semibold text-text backdrop-blur-sm transition-colors hover:border-text-muted hover:bg-surface-elevated"
            >
              About Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
