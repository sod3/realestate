"use client";
import styles from "./Footer.module.css";
import Link from "next/link";

const footerLinks = {
  Platform: ["Invest", "Buy Property", "Rent", "Marketplace", "AI Assistant", "Mobile App"],
  Investors: ["How It Works", "Fractional Ownership", "Risk Disclosure", "Returns Calculator", "Portfolio Builder"],
  Company: ["About Brickly", "Blog", "Press", "Careers", "Partners", "Contact Us"],
  Legal: ["Privacy Policy", "Terms of Service", "Investor Agreement", "Regulatory Info", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* CTA Banner */}
      <div className={styles.ctaBanner}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaLeft}>
              <div className={styles.ctaTitle}>
                Ready to Own Your First<br />
                <span className="text-gradient-gold">Real Estate Asset?</span>
              </div>
              <p className={styles.ctaDesc}>
                Start with as little as ₨ 10,000. Join 48,000+ investors building wealth through real estate.
              </p>
            </div>
            <div className={styles.ctaRight}>
              <button className="btn btn-gold btn-xl" id="footer-cta-primary">
                Start Investing Today →
              </button>
              <div className={styles.ctaMicro}>
                <span>✓ No lock-in period</span>
                <span>✓ SECP Regulated</span>
                <span>✓ Instant liquidity</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className={styles.footerMain}>
        <div className="container">
          <div className={styles.footerGrid}>
            {/* Brand */}
            <div className={styles.brandCol}>
              <div className={styles.footerLogo}>
                <div className={styles.footerLogoIcon}>
                  <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                    <path d="M11 2L2 8.5V20h6v-6h6v6h6V8.5L11 2z" fill="url(#fl1)" />
                    <defs>
                      <linearGradient id="fl1" x1="2" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F5A623" />
                        <stop offset="1" stopColor="#FF8C42" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className={styles.footerLogoText}>Brickly</span>
              </div>
              <p className={styles.brandDesc}>
                Pakistan&apos;s first AI-powered fractional real estate investment platform.
                Making property ownership accessible to everyone.
              </p>
              <div className={styles.socialRow}>
                {[
                  { label: "X", href: "#", icon: "𝕏" },
                  { label: "LinkedIn", href: "#", icon: "in" },
                  { label: "Instagram", href: "#", icon: "📸" },
                  { label: "YouTube", href: "#", icon: "▶" },
                  { label: "WhatsApp", href: "#", icon: "📱" },
                ].map((s) => (
                  <a key={s.label} href={s.href} className={styles.socialBtn} aria-label={s.label} id={`social-${s.label.toLowerCase()}`}>
                    {s.icon}
                  </a>
                ))}
              </div>
              {/* App badges */}
              <div className={styles.appBadges}>
                <div className={styles.appBadge} id="app-store-badge">
                  <span className={styles.appBadgeIcon}>🍎</span>
                  <div>
                    <div className={styles.appBadgeSmall}>Download on the</div>
                    <div className={styles.appBadgeBig}>App Store</div>
                  </div>
                </div>
                <div className={styles.appBadge} id="google-play-badge">
                  <span className={styles.appBadgeIcon}>▶</span>
                  <div>
                    <div className={styles.appBadgeSmall}>Get it on</div>
                    <div className={styles.appBadgeBig}>Google Play</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className={styles.linkCol}>
                <h4 className={styles.linkColTitle}>{category}</h4>
                <ul className={styles.linkList}>
                  {links.map((link) => (
                    <li key={link}>
                      <Link href="#" className={styles.footerLink}>{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.footerBottomLeft}>
              <p>© 2024 Brickly Technologies Pvt. Ltd. All rights reserved.</p>
              <p className={styles.footerDisclaimer}>
                Brickly is regulated by SECP. Investments involve risk. Past performance is not indicative of future results.
              </p>
            </div>
            <div className={styles.footerBottomRight}>
              <div className={styles.regulatoryBadges}>
                {["SECP Regulated", "AML Compliant", "KYC Verified", "ISO 27001"].map((b) => (
                  <span key={b} className={styles.regBadge}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
