"use client";
import styles from "./TrustSection.module.css";

const trustFeatures = [
  {
    icon: "🔐",
    title: "Blockchain Verification",
    desc: "Every property deed, title, and ownership record is stored immutably on blockchain. Tamper-proof. Forever.",
    color: "#7b61ff",
  },
  {
    icon: "🏛️",
    title: "SECP Regulated",
    desc: "Brickly operates under full Securities & Exchange Commission of Pakistan (SECP) oversight and compliance.",
    color: "#f5a623",
  },
  {
    icon: "🛡️",
    title: "AI Fraud Detection",
    desc: "Our AI scans every listing in real-time against national registrars, FBR, and legal databases for fraud signals.",
    color: "#00c896",
  },
  {
    icon: "📋",
    title: "Document Verification",
    desc: "NOC, registry, completion certificate, and legal title deed are all independently verified before listing.",
    color: "#00a3ff",
  },
  {
    icon: "💼",
    title: "Escrow Protection",
    desc: "All investor funds are held in a regulated escrow account until conditions are met. Your money is always safe.",
    color: "#ff6b9d",
  },
  {
    icon: "🌍",
    title: "Global Compliance",
    desc: "AML, KYC, and FATF compliant. Built for overseas Pakistanis investing across borders.",
    color: "#ffa94d",
  },
];

const scores = [
  { label: "Legal Score", value: 98, color: "#00c896" },
  { label: "Fraud Risk", value: 3, color: "#ff4d6a", inverted: true },
  { label: "Document Score", value: 96, color: "#7b61ff" },
  { label: "Investment Score", value: 94, color: "#f5a623" },
];

const partners = ["SECP", "FBR", "NADRA", "SBFC", "HBL", "Meezan", "NBP", "SCB"];

export default function TrustSection() {
  return (
    <section className={styles.section} id="trust">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="section-label"><span>🛡️</span> Trust & Security</div>
          <h2 className="section-title">
            Built on Trust.<br />
            <span className="text-gradient-emerald">Backed by Regulation.</span>
          </h2>
          <p className="section-subtitle">
            Every property. Every transaction. Every ownership record — verified, secured, and protected.
          </p>
        </div>

        {/* Features grid */}
        <div className={styles.featuresGrid}>
          {trustFeatures.map((f, i) => (
            <div key={i} className={styles.featureCard} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={styles.featureIcon} style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                {f.icon}
              </div>
              <h3 className={styles.featureTitle} style={{ color: f.color }}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Score display */}
        <div className={styles.scoreSection}>
          <div className={styles.scoreCard}>
            <div className={styles.scoreCardHeader}>
              <div className={styles.sampleBadge}>
                <span>📊</span> Sample Property Trust Score
              </div>
              <div className={styles.sampleName}>DHA Phase 6 — Tower Block A</div>
            </div>

            <div className={styles.scoreGrid}>
              {scores.map((s, i) => (
                <div key={i} className={styles.scoreItem}>
                  <div className={styles.scoreLabel}>{s.label}</div>
                  <div className={styles.scoreBarWrap}>
                    <div className={styles.scoreBar}>
                      <div
                        className={styles.scoreFill}
                        style={{
                          width: `${s.inverted ? s.value : s.value}%`,
                          background: s.color,
                          boxShadow: `0 0 12px ${s.color}50`,
                        }}
                      />
                    </div>
                    <div className={styles.scoreNum} style={{ color: s.color }}>
                      {s.inverted ? `${s.value}% Risk` : `${s.value}/100`}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.overallScore}>
              <div className={styles.overallRing}>
                <svg viewBox="0 0 100 100" className={styles.ringSvg}>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="42"
                    fill="none"
                    stroke="#00c896"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 42 * 0.96} ${2 * Math.PI * 42 * 0.04}`}
                    strokeDashoffset={2 * Math.PI * 42 * 0.25}
                    strokeLinecap="round"
                  />
                </svg>
                <div className={styles.ringContent}>
                  <div className={styles.ringScore}>96</div>
                  <div className={styles.ringLabel}>Overall</div>
                </div>
              </div>
              <div>
                <div className={styles.overallTitle}>Verified & Safe</div>
                <div className={styles.overallDesc}>All documents verified. Ownership confirmed. No fraud signals detected.</div>
                <div className={styles.overallTags}>
                  {["NOC ✓", "Title Deed ✓", "Registry ✓", "No Encumbrance ✓"].map((t) => (
                    <span key={t} className={styles.overallTag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className={styles.partners}>
          <div className={styles.partnersLabel}>Verified & Regulated By</div>
          <div className={styles.partnerLogos}>
            {partners.map((p) => (
              <div key={p} className={styles.partnerLogo}>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
