"use client";
import styles from "./DashboardPreview.module.css";

const portfolioItems = [
  { name: "DHA Lahore Tower", units: 45, value: "₨ 202,500", gain: "+₨ 28,350", pct: "+16.3%", color: "#f5a623" },
  { name: "Bahria Orchard Heights", units: 120, value: "₨ 336,000", gain: "+₨ 38,080", pct: "+12.8%", color: "#00c896" },
  { name: "Gulberg Galleria", units: 18, value: "₨ 216,000", gain: "+₨ 52,400", pct: "+32.0%", color: "#7b61ff" },
];

const recentTx = [
  { type: "BUY", property: "DHA Tower", units: 10, amount: "₨ 45,000", time: "2h ago", icon: "⬇️" },
  { type: "INCOME", property: "Bahria Orchard", units: 0, amount: "+₨ 3,200", time: "Yesterday", icon: "💰" },
  { type: "BUY", property: "Gulberg Galleria", units: 5, amount: "₨ 60,000", time: "3d ago", icon: "⬇️" },
  { type: "SELL", property: "Park View Units", units: 20, amount: "+₨ 52,000", time: "1w ago", icon: "⬆️" },
];

export default function DashboardPreview() {
  return (
    <section className={styles.section} id="dashboard">
      <div className="container">
        <div className={styles.layout}>
          {/* Left: Info */}
          <div className={styles.leftPanel}>
            <div className="section-label"><span>📱</span> Investor Dashboard</div>
            <h2 className="section-title">
              Your Portfolio.<br />
              <span className="text-gradient-gold">Always In Control.</span>
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 32 }}>
              A world-class dashboard that makes managing your real estate portfolio as easy as
              checking your bank account.
            </p>
            <ul className={styles.featureList}>
              {[
                { icon: "📈", text: "Real-time portfolio value tracking" },
                { icon: "💸", text: "Monthly rental income statements" },
                { icon: "🔔", text: "Smart investment alerts & notifications" },
                { icon: "📊", text: "AI-powered performance analytics" },
                { icon: "🔄", text: "One-tap buy / sell ownership units" },
                { icon: "📋", text: "Digital property documents vault" },
              ].map((f, i) => (
                <li key={i} className={styles.featureItem}>
                  <span className={styles.featureItemIcon}>{f.icon}</span>
                  {f.text}
                </li>
              ))}
            </ul>
            <div className={styles.ctaRow}>
              <button className="btn btn-gold btn-lg" id="dashboard-cta-primary">Open Your Dashboard</button>
              <button className="btn btn-glass btn-lg" id="dashboard-cta-secondary">Watch Demo</button>
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div className={styles.dashMockup}>
            {/* Top cards */}
            <div className={styles.topCards}>
              <div className={`${styles.topCard} ${styles.topCardMain}`}>
                <div className={styles.topCardLabel}>Total Portfolio Value</div>
                <div className={styles.topCardValue}>₨ 754,500</div>
                <div className={styles.topCardChange}>
                  <span className={styles.upText}>↑ +₨ 118,830</span>
                  <span className={styles.upPct}>(+18.7%)</span>
                </div>
                <div className={styles.miniChart}>
                  {[30, 42, 38, 55, 50, 65, 62, 78, 75, 88, 85, 95].map((h, i) => (
                    <div
                      key={i}
                      className={styles.miniBar}
                      style={{ height: `${h}%`, background: i === 11 ? "#f5a623" : "rgba(245,166,35,0.35)" }}
                    />
                  ))}
                </div>
              </div>
              <div className={styles.topCardSmall}>
                <div className={styles.topCardLabel}>Monthly Income</div>
                <div className={`${styles.topCardValue} ${styles.topCardValueSm}`}>₨ 8,450</div>
                <div className={`${styles.topCardChange} text-emerald`}>↑ +12.4%</div>
              </div>
              <div className={styles.topCardSmall}>
                <div className={styles.topCardLabel}>Active Properties</div>
                <div className={`${styles.topCardValue} ${styles.topCardValueSm}`}>3</div>
                <div className={styles.topCardChange} style={{ color: "var(--brand-purple-2)" }}>183 units</div>
              </div>
            </div>

            {/* Portfolio list */}
            <div className={styles.portfolioCard}>
              <div className={styles.portfolioHeader}>
                <span className={styles.portfolioTitle}>My Portfolio</span>
                <span className={styles.portfolioAction}>Manage →</span>
              </div>
              {portfolioItems.map((item, i) => (
                <div key={i} className={styles.portfolioItem}>
                  <div className={styles.portfolioColorDot} style={{ background: item.color, boxShadow: `0 0 8px ${item.color}60` }} />
                  <div className={styles.portfolioInfo}>
                    <div className={styles.portfolioName}>{item.name}</div>
                    <div className={styles.portfolioUnits}>{item.units} units</div>
                  </div>
                  <div className={styles.portfolioRight}>
                    <div className={styles.portfolioValue}>{item.value}</div>
                    <div className={`${styles.portfolioGain} text-emerald`}>{item.pct}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent transactions */}
            <div className={styles.txCard}>
              <div className={styles.txHeader}>Recent Transactions</div>
              {recentTx.map((tx, i) => (
                <div key={i} className={styles.txItem}>
                  <div className={`${styles.txIcon} ${tx.type === "INCOME" || tx.type === "SELL" ? styles.txIconGreen : styles.txIconGold}`}>
                    {tx.icon}
                  </div>
                  <div className={styles.txInfo}>
                    <div className={styles.txName}>{tx.property}</div>
                    <div className={styles.txMeta}>
                      <span className={`${styles.txType} ${tx.type === "BUY" ? styles.txTypeBuy : tx.type === "SELL" ? styles.txTypeSell : styles.txTypeIncome}`}>
                        {tx.type}
                      </span>
                      {tx.units > 0 && <span className={styles.txUnits}>{tx.units} units</span>}
                    </div>
                  </div>
                  <div className={styles.txRight}>
                    <div className={`${styles.txAmount} ${tx.type !== "BUY" ? "text-emerald" : ""}`}>{tx.amount}</div>
                    <div className={styles.txTime}>{tx.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
