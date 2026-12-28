"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./LinkButton.module.css";

const LinkButton = ({ href, children, onClickLink }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <li>
      <Link
        href={href}
        className={`${styles.hoverLink} ${isActive ? styles.active : ""}`}
        aria-current={isActive ? "page" : undefined}
        onClick={() => onClickLink?.(false)}
      >
        {children}
      </Link>
    </li>
  );
};

export default LinkButton;
