"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const stats = [
  { value: "₨ 2.4B+", label: "Assets Under Management" },
  { value: "48,000+", label: "Active Investors" },
  { value: "340+", label: "Properties Funded" },
  { value: "18.4%", label: "Avg Annual Return" },
];

const tickers = [
  { name: "DHA Lahore Tower", change: "+4.2%", positive: true },
  { name: "Bahria Heights", change: "+2.8%", positive: true },
  { name: "Gulberg Commercial", change: "-0.5%", positive: false },
  { name: "Blue World City", change: "+6.1%", positive: true },
  { name: "Emaar Canyon Views", change: "+3.3%", positive: true },
  { name: "Park View City", change: "+1.9%", positive: true },
  { name: "Capital Smart City", change: "-1.2%", positive: false },
  { name: "Nespak Homes", change: "+5.0%", positive: true },
];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState<"invest" | "buy" | "rent">("invest");
  const [aiVisible, setAiVisible] = useState(false);
  const [aiText, setAiText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const aiSuggestions = [
    "Best property under ₨ 500,000 to invest in Lahore?",
    "Which areas have the highest rental yield?",
    "Compare DHA vs Bahria Town for investment",
    "Predicted growth for Islamabad in 2025?",
  ];

  const handleAiSuggest = (s: string) => {
    setSearchQuery(s);
    setAiVisible(false);
    inputRef.current?.focus();
  };

  return (
    <section className={styles.hero}>
      {/* Background */}
      <div className={styles.heroBg}>
        <div className={styles.bgGrid} />
        <div className={`${styles.orb} ${styles.orbPurple}`} />
        <div className={`${styles.orb} ${styles.orbGold}`} />
        <div className={`${styles.orb} ${styles.orbEmerald}`} />
        <div className={styles.particles}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={styles.particle} style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }} />
          ))}
        </div>
      </div>

      {/* Live ticker */}
      <div className={styles.tickerBar}>
        <div className={styles.tickerLabel}>
          <span className={styles.liveIndicator} />
          LIVE
        </div>
        <div className={styles.tickerTrack}>
          <div className={styles.tickerContent}>
            {[...tickers, ...tickers].map((t, i) => (
              <div key={i} className={styles.tickerItem}>
                <span className={styles.tickerName}>{t.name}</span>
                <span className={`${styles.tickerChange} ${t.positive ? styles.positive : styles.negative}`}>
                  {t.change}
                </span>
                <span className={styles.tickerSep}>•</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container">
        <div className={styles.heroContent}>
          {/* Badge */}
          <div className={styles.heroBadge}>
            <span className={styles.heroBadgeDot} />
            Pakistan&apos;s #1 Real Estate Investment Platform
          </div>

          {/* Headline */}
          <h1 className={styles.heroTitle}>
            Own Real Estate.
            <br />
            <span className={styles.heroTitleAccent}>Instantly.</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Invest in premium properties with as little as{" "}
            <strong className="text-gold">₨ 10,000</strong>. Earn rental income, 
            capital gains & profit sharing — all from your phone.
          </p>

          {/* Search */}
          <div className={styles.searchBox}>
            {/* Type tabs */}
            <div className={styles.searchTabs}>
              {(["invest", "buy", "rent"] as const).map((t) => (
                <button
                  key={t}
                  className={`${styles.searchTab} ${searchType === t ? styles.searchTabActive : ""}`}
                  onClick={() => setSearchType(t)}
                  id={`search-tab-${t}`}
                >
                  {t === "invest" ? "🪙 Invest" : t === "buy" ? "🏠 Buy" : "🔑 Rent"}
                </button>
              ))}
            </div>

            {/* Input row */}
            <div className={styles.searchInputRow}>
              <div className={styles.searchInputWrap}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.searchIcon}>
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  ref={inputRef}
                  id="hero-search"
                  type="text"
                  placeholder={
                    searchType === "invest"
                      ? "Search investment opportunities, areas, or ask AI..."
                      : searchType === "buy"
                      ? "Search properties in Lahore, Karachi, Islamabad..."
                      : "Search rental properties..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setAiVisible(true)}
                  onBlur={() => setTimeout(() => setAiVisible(false), 200)}
                  className={styles.searchInput}
                />
                {/* AI indicator */}
                <div className={styles.aiIndicator}>
                  <span>AI</span>
                </div>
              </div>
              <button className={`btn btn-gold btn-lg ${styles.searchBtn}`} id="hero-search-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                Search
              </button>
            </div>

            {/* AI suggestions dropdown */}
            {aiVisible && (
              <div className={styles.aiDropdown}>
                <div className={styles.aiDropdownHeader}>
                  <span className={styles.aiSpark}>✦</span>
                  AI Suggestions
                </div>
                {aiSuggestions.map((s, i) => (
                  <button
                    key={i}
                    className={styles.aiSuggestion}
                    onMouseDown={() => handleAiSuggest(s)}
                    id={`ai-suggestion-${i}`}
                  >
                    <span className={styles.aiSuggestionIcon}>→</span>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick filters */}
          <div className={styles.quickFilters}>
            <span className={styles.quickFiltersLabel}>Popular:</span>
            {["DHA Lahore", "Bahria Town", "Islamabad", "Karachi Sea View", "Gulberg"].map((tag) => (
              <button key={tag} className={styles.quickFilter} id={`filter-${tag.replace(" ", "-")}`}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statItem} style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
