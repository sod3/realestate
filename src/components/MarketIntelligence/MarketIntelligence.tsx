"use client";
import styles from "./MarketIntelligence.module.css";
import { useState } from "react";

const areas = [
  { name: "DHA Lahore", growth: "+22%", yield: "14.2%", trend: "up", price: "₨ 45K/sqft", volume: "High", score: 94 },
  { name: "Bahria Town", growth: "+18%", yield: "11.8%", trend: "up", price: "₨ 28K/sqft", volume: "High", score: 89 },
  { name: "Gulberg Islbd", growth: "+31%", yield: "17.5%", trend: "up", price: "₨ 65K/sqft", volume: "Medium", score: 92 },
  { name: "Karachi Clifton", growth: "+13%", yield: "13.8%", trend: "flat", price: "₨ 52K/sqft", volume: "Medium", score: 81 },
  { name: "Blue World City", growth: "+42%", yield: "9.8%", trend: "up", price: "₨ 12K/sqft", volume: "High", score: 76 },
  { name: "Park View City", growth: "+19%", yield: "10.5%", trend: "up", price: "₨ 22K/sqft", volume: "Medium", score: 83 },
];

const chartData = [
  { month: "Jan", lahore: 38, islamabad: 42, karachi: 31 },
  { month: "Feb", lahore: 41, islamabad: 44, karachi: 33 },
  { month: "Mar", lahore: 45, islamabad: 48, karachi: 35 },
  { month: "Apr", lahore: 43, islamabad: 52, karachi: 36 },
  { month: "May", lahore: 50, islamabad: 58, karachi: 38 },
  { month: "Jun", lahore: 55, islamabad: 61, karachi: 40 },
  { month: "Jul", lahore: 58, islamabad: 59, karachi: 42 },
  { month: "Aug", lahore: 62, islamabad: 65, karachi: 45 },
  { month: "Sep", lahore: 68, islamabad: 70, karachi: 43 },
  { month: "Oct", lahore: 72, islamabad: 75, karachi: 48 },
  { month: "Nov", lahore: 78, islamabad: 80, karachi: 51 },
  { month: "Dec", lahore: 85, islamabad: 88, karachi: 55 },
];

const maxVal = 100;

export default function MarketIntelligence() {
  const [activeCity, setActiveCity] = useState<"lahore" | "islamabad" | "karachi">("islamabad");
  const cities = [
    { key: "lahore" as const, label: "Lahore", color: "#f5a623" },
    { key: "islamabad" as const, label: "Islamabad", color: "#7b61ff" },
    { key: "karachi" as const, label: "Karachi", color: "#00c896" },
  ];

  return (
    <section className={styles.section} id="market">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="section-label"><span>📊</span> Market Intelligence</div>
          <h2 className="section-title">
            Real-Time Market<br />
            <span className="text-gradient-emerald">Data & Forecasts</span>
          </h2>
          <p className="section-subtitle">
            AI-powered market analytics updated every 15 minutes. Track price trends, rental yields, 
            and growth predictions across Pakistan&apos;s top markets.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Chart card */}
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>Price Appreciation Index</div>
                <div className={styles.chartSubtitle}>Indexed to Jan 2024 = 100</div>
              </div>
              <div className={styles.cityTabs}>
                {cities.map((c) => (
                  <button
                    key={c.key}
                    className={`${styles.cityTab} ${activeCity === c.key ? styles.cityTabActive : ""}`}
                    onClick={() => setActiveCity(c.key)}
                    style={activeCity === c.key ? { borderColor: c.color, color: c.color } : {}}
                    id={`chart-city-${c.key}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bar chart */}
            <div className={styles.chart}>
              {chartData.map((d, i) => {
                const val = d[activeCity];
                const color = cities.find((c) => c.key === activeCity)?.color ?? "#fff";
                return (
                  <div key={i} className={styles.chartBar}>
                    <div className={styles.barWrap}>
                      <div
                        className={styles.bar}
                        style={{ height: `${(val / maxVal) * 100}%`, background: `${color}cc` }}
                        title={`${d.month}: ${val}`}
                      />
                    </div>
                    <div className={styles.barLabel}>{d.month.slice(0, 1)}</div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className={styles.chartLegend}>
              {cities.map((c) => (
                <div key={c.key} className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: c.color }} />
                  <span>{c.label}</span>
                </div>
              ))}
            </div>

            {/* Key metrics */}
            <div className={styles.metricsRow}>
              <div className={styles.metric}>
                <div className={styles.metricValue} style={{ color: "#7b61ff" }}>+88%</div>
                <div className={styles.metricLabel}>Islamabad YTD</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue} style={{ color: "#f5a623" }}>+85%</div>
                <div className={styles.metricLabel}>Lahore YTD</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue} style={{ color: "#00c896" }}>+55%</div>
                <div className={styles.metricLabel}>Karachi YTD</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>Q4</div>
                <div className={styles.metricLabel}>Best Quarter</div>
              </div>
            </div>
          </div>

          {/* Area table */}
          <div className={styles.rightPanel}>
            {/* Area performance table */}
            <div className={styles.tableCard}>
              <div className={styles.tableHeader}>
                <div className={styles.tableTitle}>Top Performing Areas</div>
                <button className="btn btn-glass btn-sm" id="view-all-areas">View All</button>
              </div>
              <div className={styles.table}>
                <div className={styles.tableHead}>
                  <span>Area</span>
                  <span>Growth</span>
                  <span>Yield</span>
                  <span>Score</span>
                </div>
                {areas.map((a, i) => (
                  <div key={i} className={styles.tableRow} id={`area-row-${i}`}>
                    <div className={styles.areaName}>
                      <span className={`${styles.trendIcon} ${a.trend === "up" ? styles.trendUp : styles.trendFlat}`}>
                        {a.trend === "up" ? "↑" : "→"}
                      </span>
                      {a.name}
                    </div>
                    <div className={styles.growthVal}>{a.growth}</div>
                    <div className={styles.yieldVal}>{a.yield}</div>
                    <div className={styles.scoreWrap}>
                      <div className={styles.scoreBar}>
                        <div
                          className={styles.scoreFill}
                          style={{ width: `${a.score}%`, background: a.score >= 90 ? "var(--brand-emerald)" : a.score >= 80 ? "var(--brand-gold)" : "var(--brand-purple)" }}
                        />
                      </div>
                      <span className={styles.scoreNum}>{a.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className={styles.quickStats}>
              {[
                { icon: "🏗️", label: "New Launches This Month", value: "23", color: "#7b61ff" },
                { icon: "📋", label: "Verified Properties", value: "340+", color: "#f5a623" },
                { icon: "💰", label: "Avg Rental Yield", value: "13.2%", color: "#00c896" },
                { icon: "🌍", label: "Overseas Investors", value: "12,400+", color: "#00a3ff" },
              ].map((s, i) => (
                <div key={i} className={styles.quickStat}>
                  <div className={styles.quickStatIcon} style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className={styles.quickStatValue} style={{ color: s.color }}>{s.value}</div>
                    <div className={styles.quickStatLabel}>{s.label}</div>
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
