"use client";
import styles from "./Categories.module.css";
import { useState } from "react";

const categories = [
  { id: "residential", icon: "🏠", label: "Residential", count: 142, yield: "11.8% avg", color: "#00c896", desc: "Apartments, houses & gated communities" },
  { id: "commercial", icon: "🏢", label: "Commercial", count: 68, yield: "17.2% avg", color: "#7b61ff", desc: "Offices, shops & business centres" },
  { id: "luxury", icon: "💎", label: "Luxury", count: 34, yield: "14.5% avg", color: "#f5a623", desc: "Premium villas & penthouses" },
  { id: "land", icon: "🌍", label: "Land", count: 56, yield: "32% exp",  color: "#00a3ff", desc: "Plots & farmhouses across Pakistan" },
  { id: "apartments", icon: "🏗️", label: "Apartments", count: 89, yield: "12.4% avg", color: "#ff6b9d", desc: "Studio to 4-bedroom residentials" },
  { id: "villas", icon: "🏡", label: "Villas", count: 28, yield: "13.9% avg", color: "#ffa94d", desc: "Standalone villas in premium areas" },
  { id: "coinvest", icon: "🤝", label: "Co-Investment", count: 47, yield: "19.6% avg", color: "#ff4d6a", desc: "Group investment in mega-projects" },
  { id: "overseas", icon: "✈️", label: "Overseas", count: 22, yield: "24.1% avg", color: "#4ade80", desc: "UAE, UK & Canada properties" },
];

const stories = [
  {
    name: "Hamza Raza",
    location: "London, UK",
    avatar: "👨‍💼",
    invested: "₨ 150,000",
    returned: "₨ 214,000",
    gain: "+42.7%",
    period: "18 months",
    quote: "I was always afraid of real estate because of the huge capital needed. Brickly changed everything. I invested from London, tracked everything on my phone, and made 42% returns. Incredible.",
    property: "DHA Lahore Tower",
  },
  {
    name: "Ayesha Malik",
    location: "Dubai, UAE",
    avatar: "👩‍💼",
    invested: "₨ 500,000",
    returned: "₨ 724,000",
    gain: "+44.8%",
    period: "24 months",
    quote: "As an overseas Pakistani, I always wanted to invest back home but didn't trust the process. Brickly's verification system gave me complete confidence. My portfolio grew 44% in 2 years.",
    property: "Bahria Town + Gulberg",
  },
  {
    name: "Usman Khan",
    location: "Karachi, Pakistan",
    avatar: "👨",
    invested: "₨ 50,000",
    returned: "₨ 71,500",
    gain: "+43.0%",
    period: "15 months",
    quote: "I started with just ₨ 50,000 — my first investment ever. Brickly made it so simple. I received rental income every month and my units doubled in value. I've now invested ₨ 300,000 total.",
    property: "Blue World City",
  },
];

export default function Categories() {
  const [activeStory, setActiveStory] = useState(0);

  return (
    <>
      {/* Categories Section */}
      <section className={styles.catSection} id="properties">
        <div className="container">
          <div className={styles.catHeader}>
            <div className="section-label"><span>🏙️</span> Property Categories</div>
            <h2 className="section-title">
              Every Type of Property.<br />
              <span className="text-gradient-purple">One Platform.</span>
            </h2>
          </div>
          <div className={styles.catGrid}>
            {categories.map((cat, i) => (
              <div
                key={cat.id}
                className={styles.catCard}
                id={`category-${cat.id}`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={styles.catIcon} style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}>
                  {cat.icon}
                </div>
                <div className={styles.catContent}>
                  <div className={styles.catLabel}>{cat.label}</div>
                  <div className={styles.catDesc}>{cat.desc}</div>
                </div>
                <div className={styles.catMeta}>
                  <div className={styles.catCount} style={{ color: cat.color }}>{cat.count}</div>
                  <div className={styles.catCountLabel}>Properties</div>
                  <div className={styles.catYield} style={{ color: cat.color }}>{cat.yield}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className={styles.storiesSection} id="stories">
        <div className="container">
          <div className={styles.storiesHeader}>
            <div className="section-label"><span>⭐</span> Investor Stories</div>
            <h2 className="section-title">
              Real People.<br />
              <span className="text-gradient-gold">Real Returns.</span>
            </h2>
          </div>

          <div className={styles.storiesLayout}>
            {/* Story tabs */}
            <div className={styles.storyTabs}>
              {stories.map((s, i) => (
                <button
                  key={i}
                  className={`${styles.storyTab} ${activeStory === i ? styles.storyTabActive : ""}`}
                  onClick={() => setActiveStory(i)}
                  id={`story-tab-${i}`}
                >
                  <div className={styles.storyTabAvatar}>{s.avatar}</div>
                  <div>
                    <div className={styles.storyTabName}>{s.name}</div>
                    <div className={styles.storyTabLocation}>{s.location}</div>
                  </div>
                  <div className={`${styles.storyTabGain} text-emerald`}>{s.gain}</div>
                </button>
              ))}
            </div>

            {/* Active story */}
            <div className={styles.storyCard} key={activeStory}>
              <div className={styles.storyQuote}>&ldquo;{stories[activeStory].quote}&rdquo;</div>
              <div className={styles.storyAuthor}>
                <div className={styles.storyAuthorAvatar}>{stories[activeStory].avatar}</div>
                <div>
                  <div className={styles.storyAuthorName}>{stories[activeStory].name}</div>
                  <div className={styles.storyAuthorLocation}>{stories[activeStory].location}</div>
                </div>
              </div>
              <div className={styles.storyStats}>
                <div className={styles.storyStat}>
                  <div className={styles.storyStatValue}>{stories[activeStory].invested}</div>
                  <div className={styles.storyStatLabel}>Invested</div>
                </div>
                <div className={styles.storyArrow}>→</div>
                <div className={styles.storyStat}>
                  <div className={`${styles.storyStatValue} text-emerald`}>{stories[activeStory].returned}</div>
                  <div className={styles.storyStatLabel}>Returned</div>
                </div>
                <div className={styles.storyGainBadge}>
                  <div className={styles.storyGainVal}>{stories[activeStory].gain}</div>
                  <div className={styles.storyGainLabel}>in {stories[activeStory].period}</div>
                </div>
              </div>
              <div className={styles.storyProperty}>
                <span className={styles.storyPropertyLabel}>Property:</span>
                <span>{stories[activeStory].property}</span>
              </div>
            </div>
          </div>

          {/* Global expansion */}
          <div className={styles.expansionSection}>
            <div className={styles.expansionHeader}>
              <div className="section-label"><span>🌍</span> Global Expansion</div>
              <h3 className={styles.expansionTitle}>
                Launching Across<br /><span className="text-gradient-gold">3 Continents</span>
              </h3>
            </div>
            <div className={styles.expansionGrid}>
              {[
                { phase: "Phase 1", label: "Pakistan", cities: "Lahore · Karachi · Islamabad · Peshawar", status: "Live", color: "#00c896", flag: "🇵🇰" },
                { phase: "Phase 2", label: "Middle East", cities: "Dubai · Abu Dhabi · Riyadh · Jeddah", status: "Q2 2025", color: "#f5a623", flag: "🇦🇪 🇸🇦" },
                { phase: "Phase 3", label: "Western Markets", cities: "London · Toronto · New York · Berlin", status: "Q4 2025", color: "#7b61ff", flag: "🇬🇧 🇨🇦 🇺🇸" },
              ].map((exp, i) => (
                <div key={i} className={styles.expansionCard} style={{ borderColor: `${exp.color}25` }}>
                  <div className={styles.expPhase} style={{ color: exp.color, background: `${exp.color}12`, borderColor: `${exp.color}25` }}>{exp.phase}</div>
                  <div className={styles.expFlag}>{exp.flag}</div>
                  <div className={styles.expLabel}>{exp.label}</div>
                  <div className={styles.expCities}>{exp.cities}</div>
                  <div className={styles.expStatus} style={{ background: `${exp.color}12`, color: exp.color, borderColor: `${exp.color}25` }}>
                    {exp.status === "Live" ? "🟢 " : "🔜 "}{exp.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
