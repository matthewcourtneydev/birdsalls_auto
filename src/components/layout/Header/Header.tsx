"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Header.module.scss";
import Image from "next/image";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Auto Body Repair", href: "/auto-body-repair" },
  { label: "Paint Correction", href: "/paint-correction" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
<header className={`${styles.header} texture-dark`}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Birdsall's Auto Works home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/logos/logo.png"
            alt="Birdsall's Auto Works"
            width={200}
            height={80}
            className={styles.logoImage}
            priority
            unoptimized
          />
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${styles.navigation} ${menuOpen ? styles.open : ""}`}
        >
          <ul className={styles.links}>
            {navigation.map(({ label, href }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`${styles.link} ${
                      isActive ? styles.active : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/estimate"
            className={styles.cta}
            onClick={() => setMenuOpen(false)}
          >
            Get an Estimate
          </Link>
        </nav>
      </div>
    </header>
  );
}
