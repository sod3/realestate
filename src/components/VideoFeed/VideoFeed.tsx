"use client";
import styles from "./VideoFeed.module.css";
import { useState } from "react";

const reels = [
  {
    id: "reel-1",
    title: "DHA Phase 6 Luxury Penthouse Tour",
    location: "Lahore, Punjab",
    yield: "14.2% yield",
    viewers: "24.5K",
    likes: "3.2K",
    emoji: "🏢",
    gradient: "linear-gradient(135deg, #1a0533 0%, #2d1065 100%)",
    accent: "#7b61ff",
    invested: false,
  },
  {
    id: "reel-2",
    title: "Bahria Town Villa — Inside Look",
    location: "Rawalpindi",
    yield: "11.8% yield",
    viewers: "18.2K",
    likes: "2.7K",
    emoji: "🏡",
    gradient: "linear-gradient(135deg, #0a2010 0%, #0d3520 100%)",
    accent: "#00c896",
    invested: false,
  },
  {
    id: "reel-3",
    title: "Gulberg Galleria Commercial Investment",
    location: "Islamabad",
    yield: "17.5% yield",
    viewers: "31.8K",
    likes: "5.1K",
    emoji: "🛍️",
    gradient: "linear-gradient(135deg, #1a0a00 0%, #3d1f00 100%)",
    accent: "#f5a623",
    invested: false,
  },
  {
    id: "reel-4",
    title: "Karachi Pearl Tower Sea View",
    location: "Karachi, Sindh",
    yield: "12.1% yield",
    viewers: "15.9K",
    likes: "1.9K",
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #001525 0%, #002d4a 100%)",
    accent: "#00a3ff",
    invested: false,
  },
  {
    id: "reel-5",
    title: "Blue World City Farmhouses",
    location: "Islamabad",
    yield: "+42% growth",
    viewers: "42.1K",
    likes: "7.3K",
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #101a00 0%, #1f3300 100%)",
    accent: "#4caf50",
    invested: false,
  },
];

export default function VideoFeed() {
  const [activeReel, setActiveReel] = useState(0);
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set());
  const [investedReels, setInvestedReels] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedReels((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleInvest = (id: string) => {
    setInvestedReels((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const reel = reels[activeReel];

  return (
    <section className={styles.section} id="reels">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <div className="section-label"><span>▶</span> Property Reels</div>
            <h2 className="section-title">
              Browse Properties<br />
              <span className="text-gradient-gold">Like a Social Feed</span>
            </h2>
            <p className="section-subtitle">
              Swipe through curated property walkthroughs, drone footage, and investment videos.
            </p>
          </div>
        </div>

        <div className={styles.layout}>
          {/* Reel viewer */}
          <div className={styles.reelViewer}>
            {/* Phone frame */}
            <div className={styles.phone}>
              <div className={styles.phoneInner} style={{ background: reel.gradient }}>
                {/* Top bar */}
                <div className={styles.reelTopBar}>
                  <div className={styles.reelTopLeft}>
                    <div className={styles.liveBadge}>
                      <span className={styles.liveDot} />LIVE
                    </div>
                  </div>
                  <div className={styles.viewerCount}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    {reel.viewers}
                  </div>
                </div>

                {/* Property emoji */}
                <div className={styles.reelEmoji}>{reel.emoji}</div>

                {/* Investment overlay */}
                <div className={styles.investOverlay} style={{ borderColor: `${reel.accent}40` }}>
                  <div className={styles.overlayYield} style={{ color: reel.accent }}>{reel.yield}</div>
                  <button
                    className={`${styles.overlayInvestBtn} ${investedReels.has(reel.id) ? styles.invested : ""}`}
                    onClick={() => toggleInvest(reel.id)}
                    style={investedReels.has(reel.id) ? {} : { background: reel.accent }}
                    id={`reel-invest-${reel.id}`}
                  >
                    {investedReels.has(reel.id) ? "✓ Invested!" : "⚡ Invest Now"}
                  </button>
                </div>

                {/* Bottom info */}
                <div className={styles.reelInfo}>
                  <div className={styles.reelTitle}>{reel.title}</div>
                  <div className={styles.reelLocation}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {reel.location}
                  </div>
                </div>

                {/* Play button */}
                <div className={styles.playBtn}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                </div>

                {/* Action sidebar */}
                <div className={styles.actionSidebar}>
                  <button
                    className={`${styles.actionBtn} ${likedReels.has(reel.id) ? styles.liked : ""}`}
                    onClick={() => toggleLike(reel.id)}
                    id={`reel-like-${reel.id}`}
                  >
                    <span className={styles.actionIcon}>❤️</span>
                    <span className={styles.actionNum}>
                      {parseInt(reel.likes) + (likedReels.has(reel.id) ? 0.1 : 0)}K
                    </span>
                  </button>
                  <button className={styles.actionBtn} id={`reel-share-${reel.id}`}>
                    <span className={styles.actionIcon}>↗️</span>
                    <span className={styles.actionNum}>Share</span>
                  </button>
                  <button className={styles.actionBtn} id={`reel-save-${reel.id}`}>
                    <span className={styles.actionIcon}>🔖</span>
                    <span className={styles.actionNum}>Save</span>
                  </button>
                  <button className={styles.actionBtn} id={`reel-info-${reel.id}`}>
                    <span className={styles.actionIcon}>📊</span>
                    <span className={styles.actionNum}>Data</span>
                  </button>
                </div>

                {/* Progress bar */}
                <div className={styles.videoProgress}>
                  <div className={styles.videoBar} style={{ width: "47%", background: reel.accent }} />
                </div>
              </div>

              {/* Navigation dots */}
              <div className={styles.phoneDots}>
                {reels.map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.phoneDot} ${activeReel === i ? styles.phoneDotActive : ""}`}
                    onClick={() => setActiveReel(i)}
                    id={`reel-dot-${i}`}
                  />
                ))}
              </div>
            </div>

            {/* Nav arrows */}
            <button
              className={`${styles.navArrow} ${styles.navPrev}`}
              onClick={() => setActiveReel((prev) => Math.max(0, prev - 1))}
              id="reel-prev"
            >‹</button>
            <button
              className={`${styles.navArrow} ${styles.navNext}`}
              onClick={() => setActiveReel((prev) => Math.min(reels.length - 1, prev + 1))}
              id="reel-next"
            >›</button>
          </div>

          {/* Reel list */}
          <div className={styles.reelList}>
            <div className={styles.reelListHeader}>
              <h3 className={styles.reelListTitle}>Trending This Week</h3>
              <button className="btn btn-glass btn-sm" id="view-all-reels">View All</button>
            </div>
            {reels.map((r, i) => (
              <button
                key={r.id}
                className={`${styles.reelListItem} ${activeReel === i ? styles.reelListItemActive : ""}`}
                onClick={() => setActiveReel(i)}
                id={`reel-list-${r.id}`}
              >
                <div className={styles.reelListThumb} style={{ background: r.gradient }}>
                  <span>{r.emoji}</span>
                  <div className={styles.playOverlay}>▶</div>
                </div>
                <div className={styles.reelListInfo}>
                  <div className={styles.reelListName}>{r.title}</div>
                  <div className={styles.reelListMeta}>
                    <span className={styles.reelListLocation}>{r.location}</span>
                    <span className={styles.reelListYield} style={{ color: r.accent }}>{r.yield}</span>
                  </div>
                  <div className={styles.reelListStats}>
                    <span>👁 {r.viewers}</span>
                    <span>❤ {r.likes}</span>
                  </div>
                </div>
                {investedReels.has(r.id) && (
                  <div className={styles.investedBadge}>✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
