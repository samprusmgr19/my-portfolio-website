import "./globals.css";
import NavBar from "./_components/NavBar";
import { inter, jetbrainsMono } from "./fonts";

export const metadata = {
  title: {
    default: "Sameer Thapa – Frontend Developer",
    template: "%s | Sameer Thapa",
  },
  description:
    "Portfolio of Sameer Thapa, a frontend developer and UI/UX designer based in Perth, Australia.",
};

export const viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-background text-foreground min-h-screen flex flex-col">
        <NavBar />

        <main className="flex-1">{children}</main>

        <footer className="bg-surface border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-muted md:flex-row md:px-12">
            <p>© {new Date().getFullYear()} Sameer Thapa. All rights reserved.</p>
            <p className="font-mono text-xs">Built with Next.js &amp; Tailwind CSS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
