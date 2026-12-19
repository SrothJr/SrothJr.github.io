import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, ExternalLink, Github, MapPin, Trophy } from "lucide-react";
import { SectionLabel } from "@/components/section-label";
import { site, projects, skills } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Md Nazim Hossain — Software Development Engineer" },
      {
        name: "description",
        content:
          "Full-stack MERN & AI/NLP engineer, CSE graduate from Brac University. Portfolio, research thesis, and software projects.",
      },
      { property: "og:title", content: "Md Nazim Hossain — Software Engineer" },
      {
        property: "og:description",
        content:
          "Portfolio, projects, and photography from Md Nazim Hossain — Dhaka-based software engineer.",
      },
      { property: "og:image", content: `${site.url}/og-portrait.jpg` },
      { name: "twitter:image", content: `${site.url}/og-portrait.jpg` },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div aria-hidden className="hero-glow absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-24">
          <div className="reveal max-w-3xl">
            <SectionLabel>hello_world.tsx</SectionLabel>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {site.name}
              <span className="block text-primary">{site.role}.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.pitch}
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {site.location} · {site.tagline}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={site.resumeUrl}
                download="Md-Nazim-Hossain_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
              <a
                href={site.cvUrl}
                download="Md-Nazim-Hossain_CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download className="h-3.5 w-3.5" /> Full CV
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Currently */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <SectionLabel>currently</SectionLabel>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Freelance &amp; open to roles</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground">
              Building and maintaining the official Bangla-first campaign website for{" "}
              <a
                href="https://voteforkomol.srjr.workers.dev"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
              >
                Vote for Komol
              </a>{" "}
              as a freelance full-stack developer, with an on-device AI poster maker, a moderated
              supporter wall and role-based admin panels. Recently graduated from Brac University
              (CGPA 3.78) and open to software engineering and AI internships and roles.
            </p>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              Next.js · TypeScript · Cloudflare Workers · Dhaka, BD
            </p>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <SectionLabel>featured_projects</SectionLabel>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Selected work</h2>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <li
              key={p.name}
              className="group relative flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <p className="font-mono text-xs text-muted-foreground">project</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 flex-1 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tools.slice(0, 4).map((t) => (
                  <li
                    key={t}
                    className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-1 border-t border-border pt-3">
                {p.award && (
                  <a
                    href={p.award.link}
                    target="_blank"
                    rel="noreferrer"
                    title={p.award.title}
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[10px] text-amber-500 transition-colors hover:bg-secondary hover:text-amber-400"
                  >
                    <Trophy className="h-3 w-3" />
                    <span>award ↗</span>
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    title="Live Demo"
                    className="rounded-md px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
                  >
                    {p.demoLabel ?? "demo"} ↗
                  </a>
                )}
                <a
                  href={p.link ?? site.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  aria-label={`Open ${p.name} on GitHub`}
                  className="ml-auto rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills snapshot */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionLabel>skills</SectionLabel>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">What I work with</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <li key={s.title} className="rounded-lg border border-border bg-card p-5">
              <p className="font-mono text-xs text-primary">{`0${skills.indexOf(s) + 1}`}</p>
              <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
