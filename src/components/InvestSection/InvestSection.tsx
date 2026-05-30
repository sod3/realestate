"use client";
import styles from "./InvestSection.module.css";
import { useState } from "react";

const properties = [
  {
    id: "prop-1",
    name: "DHA Phase 6 – Luxury Tower",
    location: "Lahore, Punjab",
    image: "🏢",
    type: "Commercial",
    value: "₨ 45,000,000",
    unitPrice: "₨ 4,500",
    funded: 74,
    investors: 312,
    yield: "14.2%",
    appreciation: "+22%",
    risk: "Low",
    riskColor: "emerald",
    badge: "Trending",
    badgeType: "gold",
    units: 10000,
    unitsSold: 7400,
    minInvest: "₨ 4,500",
    score: 94,
  },
  {
    id: "prop-2",
    name: "Bahria Orchard Heights",
    location: "Lahore, Punjab",
    image: "🏠",
    type: "Residential",
    value: "₨ 28,000,000",
    unitPrice: "₨ 2,800",
    funded: 91,
    investors: 587,
    yield: "11.8%",
    appreciation: "+18%",
    risk: "Low",
    riskColor: "emerald",
    badge: "Hot Deal",
    badgeType: "red",
    units: 10000,
    unitsSold: 9100,
    minInvest: "₨ 2,800",
    score: 91,
  },
  {
    id: "prop-3",
    name: "Gulberg Galleria Mall",
    location: "Islamabad",
    image: "🛍️",
    type: "Commercial",
    value: "₨ 120,000,000",
    unitPrice: "₨ 12,000",
    funded: 43,
    investors: 144,
    yield: "17.5%",
    appreciation: "+31%",
    risk: "Medium",
    riskColor: "gold",
    badge: "New",
    badgeType: "purple",
    units: 10000,
    unitsSold: 4300,
    minInvest: "₨ 12,000",
    score: 88,
  },
  {
    id: "prop-4",
    name: "Emaar Canyon Views Villa",
    location: "Islamabad",
    image: "🏡",
    type: "Luxury",
    value: "₨ 85,000,000",
    unitPrice: "₨ 8,500",
    funded: 62,
    investors: 238,
    yield: "13.6%",
    appreciation: "+26%",
    risk: "Low",
    riskColor: "emerald",
    badge: "Premium",
    badgeType: "gold",
    units: 10000,
    unitsSold: 6200,
    minInvest: "₨ 8,500",
    score: 96,
  },
  {
    id: "prop-5",
    name: "Karachi Sea View Apartments",
    location: "Karachi, Sindh",
    image: "🌊",
    type: "Residential",
    value: "₨ 35,000,000",
    unitPrice: "₨ 3,500",
    funded: 55,
    investors: 421,
    yield: "12.1%",
    appreciation: "+15%",
    risk: "Medium",
    riskColor: "gold",
    badge: "Rental Income",
    badgeType: "emerald",
    units: 10000,
    unitsSold: 5500,
    minInvest: "₨ 3,500",
    score: 85,
  },
  {
    id: "prop-6",
    name: "Blue World City Farmhouse",
    location: "Islamabad",
    image: "🌿",
    type: "Land",
    value: "₨ 18,000,000",
    unitPrice: "₨ 1,800",
    funded: 28,
    investors: 89,
    yield: "9.8%",
    appreciation: "+42%",
    risk: "High",
    riskColor: "red",
    badge: "High Growth",
    badgeType: "purple",
    units: 10000,
    unitsSold: 2800,
    minInvest: "₨ 1,800",
    score: 79,
  },
];

const categories = ["All", "Trending", "Highest Yield", "Newest", "Low Risk", "Quick Fill"];

export default function InvestSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section className={styles.section} id="invest">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <div className="section-label">
              <span>⚡</span> Live Investment Opportunities
            </div>
            <h2 className="section-title">
              Invest in <span className="text-gradient-gold">Premium Properties</span>
              <br />From Anywhere in the World
            </h2>
            <p className="section-subtitle">
              Professionally vetted properties. Verified ownership. Real-time performance tracking.
            </p>
          </div>
          <div className={styles.headerRight}>
            <div className={styles.liveStats}>
              <div className={styles.liveDot} />
              <div>
                <div className={styles.liveNum}>₨ 2.4B+</div>
                <div className={styles.liveLabel}>Invested Today</div>
              </div>
            </div>
          </div>
        </div>

        {/* Category filter */}
        <div className={styles.filterRow}>
          {categories.map((cat) => (
            <button
              key={cat}
              id={`invest-cat-${cat.replace(" ", "-")}`}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Property cards */}
        <div className={styles.grid}>
          {properties.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className={styles.ctaRow}>
          <button className="btn btn-glass btn-lg" id="view-all-properties">
            View All 340+ Properties →
          </button>
        </div>
      </div>
    </section>
  );
}

function PropertyCard({ property: p, index }: { property: typeof properties[0]; index: number }) {
  const [invested, setInvested] = useState(false);
  const [amount, setAmount] = useState(1);

  const badgeClass = {
    gold: "badge-gold",
    red: "badge-red",
    purple: "badge-purple",
    emerald: "badge-emerald",
  }[p.badgeType] ?? "badge-glass";

  const fillClass = {
    emerald: styles.fillEmerald,
    gold: styles.fillGold,
    red: styles.fillRed,
  }[p.riskColor] ?? "";

  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${index * 0.08}s` }}
      id={`property-card-${p.id}`}
    >
      {/* Image area */}
      <div className={styles.cardImage}>
        <div className={styles.cardEmoji}>{p.image}</div>
        <div className={`badge ${badgeClass} ${styles.cardBadge}`}>{p.badge}</div>
        <div className={styles.cardScore}>
          <span className={styles.scoreNum}>{p.score}</span>
          <span className={styles.scoreLabel}>Score</span>
        </div>
      </div>

      {/* Content */}
      <div className={styles.cardContent}>
        <div className={styles.cardMeta}>
          <span className={styles.cardType}>{p.type}</span>
          <span className={styles.cardLocation}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {p.location}
          </span>
        </div>
        <h3 className={styles.cardName}>{p.name}</h3>

        {/* Stats grid */}
        <div className={styles.cardStats}>
          <div className={styles.cardStat}>
            <div className={`${styles.cardStatValue} text-gold`}>{p.yield}</div>
            <div className={styles.cardStatLabel}>Annual Yield</div>
          </div>
          <div className={styles.cardStat}>
            <div className={`${styles.cardStatValue} text-emerald`}>{p.appreciation}</div>
            <div className={styles.cardStatLabel}>Growth</div>
          </div>
          <div className={styles.cardStat}>
            <div className={styles.cardStatValue}>{p.investors}</div>
            <div className={styles.cardStatLabel}>Investors</div>
          </div>
        </div>

        {/* Progress */}
        <div className={styles.progressWrap}>
          <div className={styles.progressInfo}>
            <span className={styles.progressText}>{p.funded}% Funded</span>
            <span className={styles.progressText}>{p.value}</span>
          </div>
          <div className="progress-bar">
            <div
              className={`progress-fill ${fillClass}`}
              style={{ width: `${p.funded}%` }}
            />
          </div>
          <div className={styles.progressSub}>
            {p.unitsSold.toLocaleString()} / {p.units.toLocaleString()} units sold
          </div>
        </div>

        {/* Invest row */}
        <div className={styles.investRow}>
          <div className={styles.unitInfo}>
            <div className={styles.unitPrice}>{p.unitPrice}</div>
            <div className={styles.unitLabel}>per unit</div>
          </div>
          <button
            className={`btn btn-gold btn-sm ${styles.investBtn} ${invested ? styles.invested : ""}`}
            onClick={() => setInvested(true)}
            id={`invest-btn-${p.id}`}
          >
            {invested ? "✓ Invested" : "Invest Now"}
          </button>
        </div>

        {/* Risk */}
        <div className={styles.riskRow}>
          <span className={styles.riskLabel}>Risk Level</span>
          <span className={`${styles.riskValue} ${styles[`risk${p.risk}`]}`}>{p.risk}</span>
        </div>
      </div>
    </div>
  );
}
