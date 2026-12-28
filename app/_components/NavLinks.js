import LinkButton from "./LinkButton";

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const NavLinks = ({ className = "", onClickLink }) => {
  return (
    <ul className={`text-sm font-medium ${className}`}>
      {NAV_ITEMS.map(({ href, label }) => (
        <LinkButton key={href} href={href} onClickLink={onClickLink}>
          {label}
        </LinkButton>
      ))}
    </ul>
  );
};

export default NavLinks;
