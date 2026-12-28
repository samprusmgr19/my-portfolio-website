import Link from "next/link";
import RainIcons from "./RainIcons";
import WavyLine from "./WavyLine";

function Home() {
  return (
    <section className="mx-auto max-w-6xl overflow-hidden px-6 md:px-12">
      <p className="font-mono text-sm text-accent text-center lg:text-left">
        Hi, I&apos;m Sameer Thapa
      </p>

      <WavyLine>
        <RainIcons>
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
            Frontend Developer
          </h1>
        </RainIcons>
      </WavyLine>

      <WavyLine>
        <p className="text-xl text-muted sm:text-2xl lg:text-3xl">
          UI/UX developer based in{" "}
          <span className="text-foreground">Perth, Australia</span>.
        </p>
      </WavyLine>

      <div className="relative z-10 flex flex-wrap justify-center gap-4 lg:justify-start">
        <Link
          href="/projects"
          className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          View my work
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-muted"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}

export default Home;
