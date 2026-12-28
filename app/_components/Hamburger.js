"use client";

import { useState } from "react";
import styles from "./Hamburger.module.css";
import NavLinks from "./NavLinks";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        className={styles.hamburger}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <span className={`${styles.bar} ${isOpen ? styles.open : ""}`}></span>
        <span className={`${styles.bar} ${isOpen ? styles.open : ""}`}></span>
        <span className={`${styles.bar} ${isOpen ? styles.open : ""}`}></span>
      </button>

      <div id="mobile-menu" className={`${styles.menu} ${isOpen ? styles.open : ""}`}>
        <NavLinks className="flex flex-col gap-3" onClickLink={setIsOpen} />
      </div>
    </div>
  );
};

export default HamburgerMenu;
