import Link from "next/link";
import CircularLogo from "./CircularLogo";
import HamburgerMenu from "./Hamburger";
import NavLinks from "./NavLinks";

function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
        <Link
          href="/"
          className="flex items-center gap-3 text-base font-semibold tracking-tight text-foreground"
        >
          <CircularLogo src="/LogoBlackandRed.png" alt="" size={36} />
          Sameer Thapa
        </Link>

        {/* Inline links on larger screens */}
        <div className="hidden md:block">
          <NavLinks className="flex items-center gap-8" />
        </div>

        {/* Hamburger menu on small screens */}
        <div className="md:hidden">
          <HamburgerMenu />
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
