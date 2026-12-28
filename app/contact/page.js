export const metadata = {
  title: "Contact",
  description: "Get in touch with Sameer Thapa, frontend developer in Perth, Australia.",
};

const EMAIL = "sameerthapa961@gmail.com";

// Brand icons (from Simple Icons, CC0).
const ICONS = {
  linkedin: (
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  ),
  facebook: (
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  ),
};

// To add another profile, add an entry here (icon must be a key of ICONS).
const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    handle: "Sameer Thapa",
    href: "https://www.linkedin.com/in/sameer-thapa-292809217/",
  },
  {
    name: "Facebook",
    icon: "facebook",
    handle: "@samprus19",
    href: "https://www.facebook.com/samprus19/",
  },
];

export default function Page() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 md:px-12 lg:py-24">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-sm text-accent">Get in touch</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Contact</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          I&apos;m currently open to new opportunities in web development and
          design. Feel free to reach out or connect with me below.
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="group mt-4 inline-flex w-fit items-center gap-3 text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent sm:text-2xl md:text-3xl"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 shrink-0 fill-none stroke-accent md:h-8 md:w-8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span className="break-all">{EMAIL}</span>
          <span
            className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
            aria-hidden="true"
          >
            →
          </span>
        </a>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
        {SOCIAL_LINKS.map(({ name, icon, handle, href }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 shrink-0 fill-muted transition-colors group-hover:fill-accent"
                aria-hidden="true"
              >
                {ICONS[icon]}
              </svg>
              <span className="flex flex-col">
                <span className="font-semibold">{name}</span>
                <span className="text-sm text-muted">{handle}</span>
              </span>
              <span
                className="ml-auto text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              >
                →
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
