"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import styles from "./properties.module.css";

const allProperties = [
  { id: "pr1", name: "DHA Phase 6 — Luxury Tower", location: "Lahore, Punjab", type: "Commercial", emoji: "🏢", value: "₨ 45,000,000", unitPrice: 4500, funded: 74, yield: "14.2%", growth: "+22%", risk: "Low", riskColor: "#00c896", score: 94, investors: 312, badge: "Trending", area: "DHA", city: "Lahore" },
  { id: "pr2", name: "Bahria Orchard Heights", location: "Rawalpindi, Punjab", type: "Residential", emoji: "🏠", value: "₨ 28,000,000", unitPrice: 2800, funded: 91, yield: "11.8%", growth: "+18%", risk: "Low", riskColor: "#00c896", score: 91, investors: 587, badge: "Hot Deal", area: "Bahria", city: "Rawalpindi" },
  { id: "pr3", name: "Gulberg Galleria Mall", location: "Islamabad", type: "Commercial", emoji: "🛍️", value: "₨ 120,000,000", unitPrice: 12000, funded: 43, yield: "17.5%", growth: "+31%", risk: "Medium", riskColor: "#f5a623", score: 88, investors: 144, badge: "High Yield", area: "Gulberg", city: "Islamabad" },
  { id: "pr4", name: "Emaar Canyon Views Villa", location: "Islamabad", type: "Luxury", emoji: "🏡", value: "₨ 85,000,000", unitPrice: 8500, funded: 62, yield: "13.6%", growth: "+26%", risk: "Low", riskColor: "#00c896", score: 96, investors: 238, badge: "Premium", area: "Emaar", city: "Islamabad" },
  { id: "pr5", name: "Karachi Sea View Apartments", location: "Karachi, Sindh", type: "Residential", emoji: "🌊", value: "₨ 35,000,000", unitPrice: 3500, funded: 55, yield: "12.1%", growth: "+15%", risk: "Medium", riskColor: "#f5a623", score: 85, investors: 421, badge: "Income Play", area: "Sea View", city: "Karachi" },
  { id: "pr6", name: "Blue World City Farmhouse", location: "Islamabad", type: "Land", emoji: "🌿", value: "₨ 18,000,000", unitPrice: 1800, funded: 28, yield: "9.8%", growth: "+42%", risk: "High", riskColor: "#ff4d6a", score: 79, investors: 89, badge: "High Growth", area: "Blue World", city: "Islamabad" },
  { id: "pr7", name: "Park View City Villas", location: "Islamabad", type: "Luxury", emoji: "🌳", value: "₨ 52,000,000", unitPrice: 5200, funded: 71, yield: "10.5%", growth: "+19%", risk: "Low", riskColor: "#00c896", score: 83, investors: 316, badge: "Steady Returns", area: "Park View", city: "Islamabad" },
  { id: "pr8", name: "Clifton Pearl Tower", location: "Karachi, Sindh", type: "Commercial", emoji: "💎", value: "₨ 95,000,000", unitPrice: 9500, funded: 38, yield: "16.2%", growth: "+28%", risk: "Medium", riskColor: "#f5a623", score: 90, investors: 175, badge: "New Launch", area: "Clifton", city: "Karachi" },
  { id: "pr9", name: "Nespak Homes Phase 3", location: "Lahore, Punjab", type: "Residential", emoji: "🏘️", value: "₨ 22,000,000", unitPrice: 2200, funded: 83, yield: "10.9%", growth: "+14%", risk: "Low", riskColor: "#00c896", score: 82, investors: 504, badge: "Almost Full", area: "Nespak", city: "Lahore" },
];

const cities = ["All Cities", "Lahore", "Islamabad", "Karachi", "Rawalpindi"];
const types = ["All Types", "Residential", "Commercial", "Luxury", "Land"];
const risks = ["All Risk", "Low", "Medium", "High"];
const sorts = ["Top Rated", "Highest Yield", "Lowest Risk", "Most Funded", "Newest"];

export default function Properties() {
  const [activeCity, setActiveCity] = useState("All Cities");
  const [activeType, setActiveType] = useState("All Types");
  const [activeRisk, setActiveRisk] = useState("All Risk");
  const [sortBy, setSortBy] = useState("Top Rated");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [investedIds, setInvestedIds] = useState<Set<string>>(new Set());

  const filtered = allProperties.filter((p) => {
    if (activeCity !== "All Cities" && p.city !== activeCity) return false;
    if (activeType !== "All Types" && p.type !== activeType) return false;
    if (activeRisk !== "All Risk" && p.risk !== activeRisk) return false;
    return true;
  });

  const selected = allProperties.find((p) => p.id === selectedId);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.layout}>
        {/* Filters panel */}
        <aside className={styles.filters}>
          <div className={styles.filtersTitle}>Filters</div>

          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>City</div>
            {cities.map((c) => (
              <button
                key={c}
                className={`${styles.filterBtn} ${activeCity === c ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveCity(c)}
                id={`city-filter-${c.replace(" ", "-")}`}
              >{c}</button>
            ))}
          </div>
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Property Type</div>
            {types.map((t) => (
              <button
                key={t}
                className={`${styles.filterBtn} ${activeType === t ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveType(t)}
                id={`type-filter-${t.replace(" ", "-")}`}
              >{t}</button>
            ))}
          </div>
          <div className={styles.filterGroup}>
            <div className={styles.filterLabel}>Risk Level</div>
            {risks.map((r) => (
              <button
                key={r}
                className={`${styles.filterBtn} ${activeRisk === r ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveRisk(r)}
                id={`risk-filter-${r.replace(" ", "-")}`}
              >{r}</button>
            ))}
          </div>

          <div className={styles.filterDivider} />

          {/* Investment calculator */}
          <div className={styles.calcCard}>
            <div className={styles.calcTitle}>Investment Calc</div>
            <div className={styles.calcRow}>
              <label className={styles.calcLabel}>Amount (₨)</label>
              <input type="number" className={styles.calcInput} defaultValue={50000} id="calc-amount" />
            </div>
            <div className={styles.calcResult}>
              <div className={styles.calcResultRow}>
                <span>Est. Annual Return</span>
                <span className="text-gold font-bold">₨ 7,250</span>
              </div>
              <div className={styles.calcResultRow}>
                <span>Monthly Income</span>
                <span className="text-emerald font-bold">₨ 604</span>
              </div>
              <div className={styles.calcResultRow}>
                <span>5-Year Value</span>
                <span className="text-purple font-bold">₨ 92,000</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className={styles.main}>
          {/* Top bar */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Investment Properties</h1>
              <p className={styles.pageSubtitle}>{filtered.length} properties available</p>
            </div>
            <div className={styles.topControls}>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                id="sort-select"
              >
                {sorts.map((s) => <option key={s}>{s}</option>)}
              </select>
              <div className={styles.viewToggle}>
                <button
                  className={`${styles.viewBtn} ${view === "grid" ? styles.viewBtnActive : ""}`}
                  onClick={() => setView("grid")}
                  id="view-grid"
                >⊞</button>
                <button
                  className={`${styles.viewBtn} ${view === "list" ? styles.viewBtnActive : ""}`}
                  onClick={() => setView("list")}
                  id="view-list"
                >☰</button>
              </div>
            </div>
          </div>

          {/* Property grid */}
          <div className={view === "grid" ? styles.propGrid : styles.propList}>
            {filtered.map((p, i) => (
              <div
                key={p.id}
                className={`${view === "grid" ? styles.propCard : styles.propListCard} ${selectedId === p.id ? styles.propCardSelected : ""}`}
                onClick={() => setSelectedId(selectedId === p.id ? null : p.id)}
                id={`prop-${p.id}`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Image */}
                <div className={styles.propImg}>
                  <div className={styles.propEmoji}>{p.emoji}</div>
                  <div className={`${styles.propBadge} ${p.risk === "Low" ? styles.badgeGreen : p.risk === "Medium" ? styles.badgeGold : styles.badgeRed}`}>
                    {p.badge}
                  </div>
                  <div className={styles.propScore}>{p.score}</div>
                </div>

                {/* Content */}
                <div className={styles.propContent}>
                  <div className={styles.propMeta}>
                    <span className={styles.propType}>{p.type}</span>
                    <span className={styles.propLoc}>📍 {p.location}</span>
                  </div>
                  <div className={styles.propName}>{p.name}</div>

                  <div className={styles.propStats}>
                    <div className={styles.propStat}>
                      <div className="text-gold" style={{ fontWeight: 800, fontSize: "0.9375rem" }}>{p.yield}</div>
                      <div className={styles.propStatLabel}>Yield</div>
                    </div>
                    <div className={styles.propStat}>
                      <div className="text-emerald" style={{ fontWeight: 800, fontSize: "0.9375rem" }}>{p.growth}</div>
                      <div className={styles.propStatLabel}>Growth</div>
                    </div>
                    <div className={styles.propStat}>
                      <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>{p.investors}</div>
                      <div className={styles.propStatLabel}>Investors</div>
                    </div>
                  </div>

                  <div className={styles.propProgress}>
                    <div className={styles.propProgressInfo}>
                      <span>{p.funded}% funded</span>
                      <span>{p.value}</span>
                    </div>
                    <div className={styles.propBar}>
                      <div className={styles.propFill} style={{ width: `${p.funded}%`, background: p.riskColor }} />
                    </div>
                  </div>

                  <div className={styles.propFooter}>
                    <div>
                      <div className={styles.propUnitPrice}>₨ {p.unitPrice.toLocaleString()}</div>
                      <div className={styles.propUnitLabel}>per unit</div>
                    </div>
                    <button
                      className={`btn ${investedIds.has(p.id) ? "btn-emerald" : "btn-gold"} btn-sm`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setInvestedIds((prev) => { const n = new Set(prev); n.add(p.id); return n; });
                      }}
                      id={`invest-${p.id}`}
                    >
                      {investedIds.has(p.id) ? "✓ Invested" : "Invest Now"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Detail panel */}
        {selected && (
          <aside className={styles.detailPanel}>
            <button className={styles.closeDetail} onClick={() => setSelectedId(null)} id="close-detail">✕</button>
            <div className={styles.detailEmoji}>{selected.emoji}</div>
            <h2 className={styles.detailName}>{selected.name}</h2>
            <div className={styles.detailLocation}>📍 {selected.location}</div>

            <div className={styles.detailStats}>
              <div className={styles.detailStat}>
                <div className="text-gold" style={{ fontWeight: 900, fontSize: "1.25rem" }}>{selected.yield}</div>
                <div>Annual Yield</div>
              </div>
              <div className={styles.detailStat}>
                <div className="text-emerald" style={{ fontWeight: 900, fontSize: "1.25rem" }}>{selected.growth}</div>
                <div>Expected Growth</div>
              </div>
              <div className={styles.detailStat}>
                <div style={{ fontWeight: 900, fontSize: "1.25rem", color: "var(--brand-purple-2)" }}>{selected.score}</div>
                <div>Trust Score</div>
              </div>
            </div>

            <div className={styles.detailProgress}>
              <div className={styles.detailProgressLabel}>
                <span>{selected.funded}% Funded</span>
                <span>{selected.investors} investors</span>
              </div>
              <div className={styles.detailBar}>
                <div className={styles.detailFill} style={{ width: `${selected.funded}%` }} />
              </div>
            </div>

            <div className={styles.detailRows}>
              {[
                ["Property Value", selected.value],
                ["Unit Price", `₨ ${selected.unitPrice.toLocaleString()}`],
                ["Risk Level", selected.risk],
                ["Property Type", selected.type],
                ["Status", "Fully Verified ✓"],
              ].map(([k, v]) => (
                <div key={k} className={styles.detailRow}>
                  <span className={styles.detailRowKey}>{k}</span>
                  <span className={styles.detailRowVal}>{v}</span>
                </div>
              ))}
            </div>

            <button
              className="btn btn-gold w-full"
              style={{ width: "100%", marginTop: 8 }}
              id={`detail-invest-${selected.id}`}
              onClick={() => setInvestedIds((prev) => { const n = new Set(prev); n.add(selected.id); return n; })}
            >
              {investedIds.has(selected.id) ? "✓ Already Invested" : "⚡ Invest Now"}
            </button>
          </aside>
        )}
      </div>
    </div>
  );
}
