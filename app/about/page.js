import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "About Sameer Thapa, a frontend developer and UI/UX designer in Perth, Australia, who loves technology, web development and solving real-world problems.",
};

// Simple line icons (drawn with the accent colour via `stroke-accent`).
const ICONS = {
  technology: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </>
  ),
  web: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />,
  problems: (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z" />
  ),
};

const PASSIONS = [
  {
    icon: "technology",
    title: "Technology",
    text: "I'm endlessly curious about how things work and what technology makes possible. Learning new tools and ideas is something I genuinely enjoy every day.",
  },
  {
    icon: "web",
    title: "Web Development",
    text: "The web lets anything I build reach anyone, anywhere. I love crafting fast, responsive and accessible sites that feel great on every screen.",
  },
  {
    icon: "problems",
    title: "Solving Real Problems",
    text: "My favourite part is turning a messy, real-world challenge into a simple, intuitive experience that makes a genuine difference for people.",
  },
];

function LineIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-none stroke-accent"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export default function Page() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16 md:px-12 lg:gap-32 lg:py-24">
      {/* Intro */}
      <section className="flex flex-col-reverse items-center gap-14 lg:flex-row lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="font-mono text-sm text-accent">About me</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            I love turning ideas into technology that{" "}
            <span className="text-accent">helps people</span>.
          </h1>
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m Sameer, a frontend developer, UI/UX designer and computer
            engineering graduate. Technology isn&apos;t just my job, it&apos;s
            what I&apos;m genuinely excited about. Nothing beats the feeling of
            taking a real problem and building something on the web that solves
            it.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to new opportunities
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              Perth, Australia
            </span>
          </div>
        </div>

        {/* Photo with an offset accent frame */}
        <div className="relative w-full max-w-[280px] shrink-0 md:max-w-sm">
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border-2 border-accent"
            aria-hidden="true"
          />
          <Image
            src="/profilePhoto.jpg"
            alt="Sameer Thapa"
            width={400}
            height={400}
            priority
            className="relative h-auto w-full rounded-2xl border border-border object-cover"
          />
        </div>
      </section>

      {/* Story */}
      <section className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p className="font-mono text-sm text-accent">My story</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Curious by nature, builder by passion.
          </h2>
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-muted">
          <p>
            Technology has always fascinated me, not just how it works, but
            what it makes possible. That curiosity led me to study{" "}
            <span className="text-foreground">computer engineering</span>, and
            it&apos;s still what drives me every day. I love exploring new
            tools, learning how things work under the hood, and keeping up with
            where technology is heading.
          </p>
          <p>
            <span className="text-foreground">Web development</span> is where
            that passion really comes alive. There&apos;s something special
            about the web: anything I build can reach anyone, anywhere, on any
            device. I enjoy the whole craft, from shaping an idea into a clean
            design, to bringing it to life with code, to polishing every detail
            until it feels effortless to use.
          </p>
          <p>
            Most of all, I love{" "}
            <span className="text-foreground">solving real-world problems</span>.
            To me, a great website isn&apos;t only beautiful; it makes
            someone&apos;s day easier, helps a business grow, or makes
            information accessible to everyone. I like digging into a problem,
            understanding the people it affects, and building a solution that
            genuinely works for them.
          </p>
          <p>
            Originally from Nepal and now based in Perth, Australia, I bring a
            global perspective to everything I build, and I&apos;m excited to
            collaborate with teams who care about creating things that matter.
          </p>
        </div>
      </section>

      {/* What I love */}
      <section className="flex flex-col gap-10">
        <div>
          <p className="font-mono text-sm text-accent">What I love</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            The things that keep me excited.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PASSIONS.map(({ icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background transition-colors group-hover:border-accent">
                <LineIcon name={icon} />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Have a problem worth solving?
          </h2>
          <p className="mt-2 text-muted">
            I&apos;d love to hear about it. Let&apos;s build something great
            together.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Get in touch
          </Link>
          <Link
            href="/projects"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-muted"
          >
            View my work
          </Link>
        </div>
      </section>
    </div>
  );
}
