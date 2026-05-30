"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import styles from "./dashboard.module.css";
import Link from "next/link";

// ── Data ──────────────────────────────────────────────────
const portfolio = [
  { id: "p1", name: "DHA Phase 6 — Luxury Tower", location: "Lahore", emoji: "🏢", units: 45, unitPrice: 4500, currentValue: 5292, gainPct: "+17.6%", gain: "+₨ 35,640", yield: "14.2%", color: "#f5a623", funded: 74 },
  { id: "p2", name: "Bahria Orchard Heights", location: "Rawalpindi", emoji: "🏠", units: 120, unitPrice: 2800, currentValue: 3158, gainPct: "+12.8%", gain: "+₨ 42,960", yield: "11.8%", color: "#00c896", funded: 91 },
  { id: "p3", name: "Gulberg Galleria Mall", location: "Islamabad", emoji: "🛍️", units: 18, unitPrice: 12000, currentValue: 15840, gainPct: "+32.0%", gain: "+₨ 69,120", yield: "17.5%", color: "#7b61ff", funded: 43 },
];

const income = [
  { month: "May 2024", amount: 8450, source: "Rental Distributions", properties: 3 },
  { month: "Apr 2024", amount: 7920, source: "Rental Distributions", properties: 3 },
  { month: "Mar 2024", amount: 7650, source: "Rental Distributions", properties: 2 },
  { month: "Feb 2024", amount: 5200, source: "Rental Distributions", properties: 2 },
  { month: "Jan 2024", amount: 5050, source: "Rental Distributions", properties: 2 },
];

const aiAlerts = [
  { type: "opportunity", icon: "⚡", title: "New Investment Opportunity", desc: "Emaar Canyon Views Villa — 96 trust score, 13.6% yield. Limited units available.", time: "2 min ago" },
  { type: "income", icon: "💰", title: "Rental Income Received", desc: "₨ 8,450 distributed from 3 properties. Check your wallet.", time: "1 hr ago" },
  { type: "ai", icon: "🤖", title: "AI Market Alert", desc: "DHA Lahore units up 4.2% this week. Consider adding to your position.", time: "3 hr ago" },
  { type: "sell", icon: "📈", title: "Sell Signal — Blue World", desc: "Your BWC units hit target price. Consider taking 30% profit.", time: "Yesterday" },
];

const chartMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const chartValues = [520000, 545000, 558000, 572000, 600000, 618000, 635000, 662000, 690000, 718000, 738000, 754500];
const maxChart = Math.max(...chartValues);

const opportunities = [
  { name: "Emaar Canyon Views", yield: "13.6%", risk: "Low", funded: 62, minInvest: "₨ 8,500", emoji: "🏡", score: 96 },
  { name: "Karachi Sea View Apts", yield: "12.1%", risk: "Med", funded: 55, minInvest: "₨ 3,500", emoji: "🌊", score: 85 },
  { name: "Park View City", yield: "10.5%", risk: "Low", funded: 71, minInvest: "₨ 2,200", emoji: "🌿", score: 83 },
];

// ── Component ─────────────────────────────────────────────
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "portfolio" | "income" | "market">("overview");
  const [hoverChart, setHoverChart] = useState<number | null>(null);

  const totalValue = portfolio.reduce((s, p) => s + p.units * p.currentValue, 0);
  const totalGain = portfolio.reduce((s, p) => s + p.units * (p.currentValue - p.unitPrice), 0);

  return (
    <div className={styles.page}>
      <Navbar />

      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>HK</div>
            <div>
              <div className={styles.userName}>Hamza Khan</div>
              <div className={styles.userTier}>⭐ Premium Investor</div>
            </div>
          </div>

          <nav className={styles.sideNav}>
            {[
              { id: "overview", icon: "📊", label: "Overview" },
              { id: "portfolio", icon: "💼", label: "My Portfolio" },
              { id: "income", icon: "💰", label: "Income" },
              { id: "market", icon: "📈", label: "Marketplace" },
            ].map((item) => (
              <button
                key={item.id}
                className={`${styles.navItem} ${activeTab === item.id ? styles.navItemActive : ""}`}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                id={`dash-nav-${item.id}`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
            <div className={styles.navDivider} />
            <Link href="/properties" className={styles.navItem} id="dash-nav-properties">
              <span className={styles.navIcon}>🏠</span>
              <span>Properties</span>
            </Link>
            <Link href="/marketplace" className={styles.navItem} id="dash-nav-marketplace">
              <span className={styles.navIcon}>🔄</span>
              <span>Trade Units</span>
            </Link>
            <button className={styles.navItem} id="dash-nav-ai">
              <span className={styles.navIcon}>🤖</span>
              <span>AI Advisor</span>
            </button>
            <button className={styles.navItem} id="dash-nav-docs">
              <span className={styles.navIcon}>📋</span>
              <span>Documents</span>
            </button>
            <button className={styles.navItem} id="dash-nav-settings">
              <span className={styles.navIcon}>⚙️</span>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* KYC badge */}
        <div className={styles.kycBadge}>
          <span>✅</span>
          <div>
            <div className={styles.kycTitle}>KYC Verified</div>
            <div className={styles.kycSub}>Full investing access</div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className={styles.main}>
        {/* Header row */}
        <div className={styles.topBar}>
          <div>
            <h1 className={styles.pageTitle}>Good evening, Hamza 👋</h1>
            <p className={styles.pageSubtitle}>Your portfolio is up <span className="text-emerald">+18.7%</span> since you joined.</p>
          </div>
          <div className={styles.topBarRight}>
            <button className="btn btn-glass btn-sm" id="dash-deposit">+ Deposit</button>
            <button className="btn btn-gold btn-sm" id="dash-invest">⚡ Invest Now</button>
          </div>
        </div>

        {/* Summary cards */}
        <div className={styles.summaryCards}>
          {[
            { label: "Portfolio Value", value: "₨ 754,500", change: "+₨ 118,830", pct: "+18.7%", color: "#f5a623", icon: "💼" },
            { label: "Monthly Income", value: "₨ 8,450", change: "+₨ 530 vs last month", pct: "+6.7%", color: "#00c896", icon: "💰" },
            { label: "Total Gain", value: "₨ 147,720", change: "on ₨ 606,780 invested", pct: "+24.3%", color: "#7b61ff", icon: "📈" },
            { label: "Active Properties", value: "3", change: "183 ownership units", pct: "", color: "#00a3ff", icon: "🏠" },
          ].map((c, i) => (
            <div key={i} className={styles.summaryCard} style={{ borderColor: `${c.color}25` }}>
              <div className={styles.summaryCardTop}>
                <div className={styles.summaryIcon} style={{ background: `${c.color}15` }}>{c.icon}</div>
                <div className={`${styles.summaryPct} ${styles.up}`}>{c.pct}</div>
              </div>
              <div className={styles.summaryValue} style={{ color: c.color }}>{c.value}</div>
              <div className={styles.summaryLabel}>{c.label}</div>
              <div className={styles.summaryChange}>{c.change}</div>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className={styles.mainGrid}>
          {/* Portfolio chart */}
          <div className={styles.chartCard}>
            <div className={styles.chartCardHeader}>
              <div>
                <div className={styles.chartCardTitle}>Portfolio Growth</div>
                <div className={styles.chartCardSub}>12-month performance</div>
              </div>
              <div className={styles.chartValueBig}>₨ 754,500</div>
            </div>

            {/* SVG line chart */}
            <div className={styles.svgWrap}>
              <svg viewBox="0 0 600 160" preserveAspectRatio="none" className={styles.chartSvg}>
                {/* Grid lines */}
                {[0, 40, 80, 120, 160].map(y => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                ))}
                {/* Area fill */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f5a623" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f5a623" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  points={chartValues.map((v, i) => `${(i / 11) * 600},${160 - (v / maxChart) * 140}`).join(" ")}
                  fill="none"
                  stroke="#f5a623"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polygon
                  points={[
                    ...chartValues.map((v, i) => `${(i / 11) * 600},${160 - (v / maxChart) * 140}`),
                    "600,160", "0,160",
                  ].join(" ")}
                  fill="url(#chartGrad)"
                />
                {/* Data points */}
                {chartValues.map((v, i) => (
                  <circle
                    key={i}
                    cx={(i / 11) * 600}
                    cy={160 - (v / maxChart) * 140}
                    r={hoverChart === i ? 6 : 4}
                    fill={hoverChart === i ? "#f5a623" : "#f5a623aa"}
                    style={{ cursor: "pointer", transition: "r 0.15s" }}
                    onMouseEnter={() => setHoverChart(i)}
                    onMouseLeave={() => setHoverChart(null)}
                  />
                ))}
              </svg>
              {/* Month labels */}
              <div className={styles.chartMonths}>
                {chartMonths.map((m, i) => (
                  <div key={i} className={styles.chartMonth}>{m}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className={styles.alertsCard}>
            <div className={styles.alertsHeader}>
              <span className={styles.alertsTitle}>AI Alerts</span>
              <span className={styles.alertsBadge}>{aiAlerts.length}</span>
            </div>
            {aiAlerts.map((a, i) => (
              <div key={i} className={`${styles.alertItem} ${styles[`alert_${a.type}`]}`} id={`alert-${i}`}>
                <div className={styles.alertIcon}>{a.icon}</div>
                <div className={styles.alertBody}>
                  <div className={styles.alertTitle}>{a.title}</div>
                  <div className={styles.alertDesc}>{a.desc}</div>
                  <div className={styles.alertTime}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio table */}
        <div className={styles.portfolioSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>My Properties</h2>
            <Link href="/properties" className="btn btn-glass btn-sm">Browse More →</Link>
          </div>

          <div className={styles.propTable}>
            <div className={styles.propTableHead}>
              <span>Property</span>
              <span>Units</span>
              <span>Unit Price</span>
              <span>Total Value</span>
              <span>Gain</span>
              <span>Yield</span>
              <span>Funded</span>
              <span></span>
            </div>
            {portfolio.map((p) => (
              <div key={p.id} className={styles.propTableRow} id={`prop-row-${p.id}`}>
                <div className={styles.propCell}>
                  <div className={styles.propEmoji} style={{ background: `${p.color}15` }}>{p.emoji}</div>
                  <div>
                    <div className={styles.propName}>{p.name}</div>
                    <div className={styles.propLoc}>{p.location}</div>
                  </div>
                </div>
                <div className={styles.propUnits}>{p.units}</div>
                <div>₨ {p.unitPrice.toLocaleString()}</div>
                <div className={styles.propValue}>₨ {(p.units * p.currentValue).toLocaleString()}</div>
                <div className="text-emerald" style={{ fontWeight: 700 }}>{p.gainPct}</div>
                <div className="text-gold" style={{ fontWeight: 700 }}>{p.yield}</div>
                <div className={styles.fundedCell}>
                  <div className={styles.fundedBar}>
                    <div className={styles.fundedFill} style={{ width: `${p.funded}%`, background: p.color }} />
                  </div>
                  <span>{p.funded}%</span>
                </div>
                <div className={styles.propActions}>
                  <button className="btn btn-glass btn-sm" id={`sell-${p.id}`}>Sell</button>
                  <button className="btn btn-gold btn-sm" id={`buy-more-${p.id}`}>Buy More</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Income + Opportunities */}
        <div className={styles.bottomGrid}>
          {/* Income */}
          <div className={styles.incomeCard}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Income History</h3>
              <span className="text-gold" style={{ fontSize: "0.8rem", fontWeight: 600 }}>₨ 34,270 YTD</span>
            </div>
            {income.map((inc, i) => (
              <div key={i} className={styles.incomeRow}>
                <div className={styles.incomeIcon}>💰</div>
                <div className={styles.incomeInfo}>
                  <div className={styles.incomeMonth}>{inc.month}</div>
                  <div className={styles.incomeSource}>{inc.source} · {inc.properties} props</div>
                </div>
                <div className="text-emerald" style={{ fontWeight: 800, fontSize: "0.9375rem" }}>
                  +₨ {inc.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Opportunities */}
          <div className={styles.oppsCard}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Recommended For You</h3>
              <span className={styles.aiLabel}>✦ AI Picks</span>
            </div>
            {opportunities.map((opp, i) => (
              <div key={i} className={styles.oppItem} id={`opp-${i}`}>
                <div className={styles.oppEmoji}>{opp.emoji}</div>
                <div className={styles.oppInfo}>
                  <div className={styles.oppName}>{opp.name}</div>
                  <div className={styles.oppMeta}>
                    <span className="text-gold">{opp.yield}</span>
                    <span className={`${styles.oppRisk} ${opp.risk === "Low" ? "text-emerald" : "text-gold"}`}>
                      {opp.risk} Risk
                    </span>
                    <span>Score: {opp.score}</span>
                  </div>
                  <div className={styles.oppBar}>
                    <div className={styles.oppFill} style={{ width: `${opp.funded}%` }} />
                  </div>
                </div>
                <div className={styles.oppRight}>
                  <div className={styles.oppMin}>{opp.minInvest}</div>
                  <button className="btn btn-gold btn-sm" id={`opp-invest-${i}`}>Invest</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
