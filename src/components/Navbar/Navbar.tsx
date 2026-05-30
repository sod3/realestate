"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
      <div className={`container ${styles.navInner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 2L2 8.5V20h6v-6h6v6h6V8.5L11 2z" fill="url(#lg1)" />
              <defs>
                <linearGradient id="lg1" x1="2" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F5A623" />
                  <stop offset="1" stopColor="#FF8C42" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className={styles.logoText}>Brickly</span>
        </Link>

        {/* Nav Links */}
        <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}>
          <Link href="#invest" className={styles.navLink} onClick={() => setMenuOpen(false)}>Invest</Link>
          <Link href="#properties" className={styles.navLink} onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link href="#marketplace" className={styles.navLink} onClick={() => setMenuOpen(false)}>Marketplace</Link>
          <Link href="#dashboard" className={styles.navLink} onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link href="#agents" className={styles.navLink} onClick={() => setMenuOpen(false)}>For Agents</Link>
        </div>

        {/* CTA */}
        <div className={styles.navCta}>
          <Link href="#" className="btn btn-glass btn-sm">Sign In</Link>
          <Link href="#" className="btn btn-gold btn-sm">Get Started</Link>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            <span className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen1 : ""}`} />
            <span className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen2 : ""}`} />
            <span className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen3 : ""}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}
