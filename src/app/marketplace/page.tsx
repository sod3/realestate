"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import styles from "./marketplace.module.css";

// ── Mock order book data ──────────────────────────────────
const listings = [
  { id: "m1", name: "DHA Phase 6 Tower", emoji: "🏢", city: "Lahore", units: 45, askPrice: 5100, bidPrice: 5050, lastPrice: 5080, change: "+3.2%", positive: true, volume: "2,340 units", mktCap: "₨ 508M", yield: "14.2%", score: 94 },
  { id: "m2", name: "Bahria Orchard Heights", emoji: "🏠", city: "Rawalpindi", units: 120, askPrice: 3050, bidPrice: 3010, lastPrice: 3030, change: "+2.1%", positive: true, volume: "5,120 units", mktCap: "₨ 303M", yield: "11.8%", score: 91 },
  { id: "m3", name: "Gulberg Galleria Mall", emoji: "🛍️", city: "Islamabad", units: 18, askPrice: 15800, bidPrice: 15600, lastPrice: 15750, change: "+5.4%", positive: true, volume: "890 units", mktCap: "₨ 1.58B", yield: "17.5%", score: 88 },
  { id: "m4", name: "Karachi Sea View Apts", emoji: "🌊", city: "Karachi", units: 60, askPrice: 3480, bidPrice: 3410, lastPrice: 3440, change: "-0.8%", positive: false, volume: "1,200 units", mktCap: "₨ 344M", yield: "12.1%", score: 85 },
  { id: "m5", name: "Emaar Canyon Views", emoji: "🏡", city: "Islamabad", units: 30, askPrice: 9200, bidPrice: 9100, lastPrice: 9150, change: "+1.9%", positive: true, volume: "710 units", mktCap: "₨ 920M", yield: "13.6%", score: 96 },
  { id: "m6", name: "Blue World City", emoji: "🌿", city: "Islamabad", units: 200, askPrice: 2050, bidPrice: 1980, lastPrice: 2010, change: "+7.8%", positive: true, volume: "8,400 units", mktCap: "₨ 201M", yield: "9.8%", score: 79 },
  { id: "m7", name: "Park View City Villas", emoji: "🌳", city: "Islamabad", units: 85, askPrice: 5500, bidPrice: 5420, lastPrice: 5460, change: "-1.2%", positive: false, volume: "3,210 units", mktCap: "₨ 546M", yield: "10.5%", score: 83 },
  { id: "m8", name: "Clifton Pearl Tower", emoji: "💎", city: "Karachi", units: 50, askPrice: 10200, bidPrice: 10100, lastPrice: 10150, change: "+4.1%", positive: true, volume: "1,560 units", mktCap: "₨ 1.02B", yield: "16.2%", score: 90 },
];

const bids =  [5080, 5060, 5050, 5040, 5020, 5000, 4990, 4980].map((p, i) => ({ price: p, qty: [120, 85, 320, 200, 450, 380, 290, 180][i] }));
const asks =  [5100, 5120, 5130, 5150, 5200, 5210, 5250, 5300].map((p, i) => ({ price: p, qty: [90, 210, 170, 340, 280, 120, 390, 450][i] }));

export default function Marketplace() {
  const [selected, setSelected] = useState(listings[0]);
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [price, setPrice] = useState(selected.askPrice.toString());
  const [qty, setQty] = useState("10");
  const [orders, setOrders] = useState<{ type: string; name: string; qty: number; price: number; time: string; status: string }[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const totalCost = Number(price) * Number(qty);

  const handleOrder = () => {
    if (!price || !qty) return;
    setOrders(prev => [{
      type: orderType.toUpperCase(),
      name: selected.name,
      qty: Number(qty),
      price: Number(price),
      time: new Date().toLocaleTimeString(),
      status: "Pending",
    }, ...prev.slice(0, 9)]);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  const maxBid = Math.max(...bids.map(b => b.qty));
  const maxAsk = Math.max(...asks.map(a => a.qty));

  return (
    <div className={styles.page}>
      <Navbar />

      <div className={styles.layout}>
        {/* ── Left: Listings table ── */}
        <aside className={styles.listingPanel}>
          <div className={styles.listingHeader}>
            <h2 className={styles.listingTitle}>Property Exchange</h2>
            <div className={styles.liveTag}><span className={styles.liveDot} />LIVE</div>
          </div>
          {/* Column headers */}
          <div className={styles.tableHead}>
            <span>Property</span>
            <span className="text-right">Last</span>
            <span className="text-right">Change</span>
          </div>
          {listings.map((item) => (
            <button
              key={item.id}
              className={`${styles.listingRow} ${selected.id === item.id ? styles.listingRowActive : ""}`}
              onClick={() => { setSelected(item); setPrice(item.askPrice.toString()); }}
              id={`mkt-listing-${item.id}`}
            >
              <div className={styles.listingLeft}>
                <div className={styles.listingEmoji}>{item.emoji}</div>
                <div>
                  <div className={styles.listingName}>{item.name}</div>
                  <div className={styles.listingCity}>{item.city} · {item.yield} yield</div>
                </div>
              </div>
              <div className={styles.listingPrice}>₨ {item.lastPrice.toLocaleString()}</div>
              <div className={`${styles.listingChange} ${item.positive ? styles.changeUp : styles.changeDown}`}>
                {item.change}
              </div>
            </button>
          ))}
        </aside>

        {/* ── Center: Chart + Order book ── */}
        <main className={styles.centerPanel}>
          {/* Header */}
          <div className={styles.centerHeader}>
            <div className={styles.selectedInfo}>
              <div className={styles.selectedEmoji}>{selected.emoji}</div>
              <div>
                <div className={styles.selectedName}>{selected.name}</div>
                <div className={styles.selectedCity}>📍 {selected.city}</div>
              </div>
            </div>
            <div className={styles.selectedStats}>
              <div className={styles.selectedStat}>
                <div className={styles.selectedPrice}>₨ {selected.lastPrice.toLocaleString()}</div>
                <div className={`${styles.selectedChange} ${selected.positive ? styles.changeUp : styles.changeDown}`}>
                  {selected.change} today
                </div>
              </div>
              <div className={styles.statDivider}/>
              <div className={styles.selectedStatItem}>
                <div className={styles.statVal}>{selected.yield}</div>
                <div className={styles.statLbl}>Annual Yield</div>
              </div>
              <div className={styles.selectedStatItem}>
                <div className={styles.statVal}>{selected.mktCap}</div>
                <div className={styles.statLbl}>Market Cap</div>
              </div>
              <div className={styles.selectedStatItem}>
                <div className={styles.statVal}>{selected.volume}</div>
                <div className={styles.statLbl}>24h Volume</div>
              </div>
              <div className={styles.selectedStatItem}>
                <div className={styles.statVal} style={{ color: "var(--brand-gold)" }}>{selected.score}</div>
                <div className={styles.statLbl}>Trust Score</div>
              </div>
            </div>
          </div>

          {/* Fake price chart */}
          <div className={styles.chartWrap}>
            <div className={styles.chartLabel}>Price History — Last 30 Days</div>
            <svg viewBox="0 0 800 120" preserveAspectRatio="none" className={styles.mktChart}>
              <defs>
                <linearGradient id="mktGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={selected.positive ? "#00c896" : "#ff4d6a"} stopOpacity="0.25"/>
                  <stop offset="100%" stopColor={selected.positive ? "#00c896" : "#ff4d6a"} stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid */}
              {[30, 60, 90].map(y => (
                <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              ))}
              <polyline
                points={"60,90 100,85 140,78 180,82 220,70 260,65 300,58 340,62 380,50 420,55 460,42 500,48 540,38 580,44 620,32 660,28 700,22 740,18 780,15 820,12"}
                fill="none"
                stroke={selected.positive ? "#00c896" : "#ff4d6a"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polygon
                points={"60,90 100,85 140,78 180,82 220,70 260,65 300,58 340,62 380,50 420,55 460,42 500,48 540,38 580,44 620,32 660,28 700,22 740,18 780,15 820,12 820,120 60,120"}
                fill="url(#mktGrad)"
              />
            </svg>
          </div>

          {/* Order book */}
          <div className={styles.orderBook}>
            <div className={styles.orderBookTitle}>Order Book</div>
            <div className={styles.orderBookGrid}>
              {/* Asks */}
              <div className={styles.orderSide}>
                <div className={styles.orderSideHead}>
                  <span>Price (₨)</span><span>Qty</span><span>Total</span>
                </div>
                {asks.slice().reverse().map((a, i) => (
                  <div key={i} className={`${styles.orderRow} ${styles.askRow}`}>
                    <div className={styles.orderRowBg} style={{ width: `${(a.qty / maxAsk) * 100}%`, background: "rgba(255,77,106,0.1)" }} />
                    <span className={styles.askPrice}>₨ {a.price.toLocaleString()}</span>
                    <span>{a.qty}</span>
                    <span className={styles.orderTotal}>₨ {(a.price * a.qty / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
              {/* Spread */}
              <div className={styles.spreadRow}>
                <span className={styles.spreadLabel}>Spread</span>
                <span className={styles.spreadVal}>₨ {(selected.askPrice - selected.bidPrice).toLocaleString()}</span>
              </div>
              {/* Bids */}
              <div className={styles.orderSide}>
                {bids.map((b, i) => (
                  <div key={i} className={`${styles.orderRow} ${styles.bidRow}`}>
                    <div className={styles.orderRowBg} style={{ width: `${(b.qty / maxBid) * 100}%`, background: "rgba(0,200,150,0.1)" }} />
                    <span className={styles.bidPrice}>₨ {b.price.toLocaleString()}</span>
                    <span>{b.qty}</span>
                    <span className={styles.orderTotal}>₨ {(b.price * b.qty / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent orders */}
          {orders.length > 0 && (
            <div className={styles.myOrders}>
              <div className={styles.myOrdersTitle}>My Orders</div>
              <div className={styles.myOrdersHead}>
                <span>Type</span><span>Property</span><span>Qty</span><span>Price</span><span>Time</span><span>Status</span>
              </div>
              {orders.map((o, i) => (
                <div key={i} className={styles.myOrderRow}>
                  <span className={`${styles.myOrderType} ${o.type === "BUY" ? styles.typeBuy : styles.typeSell}`}>{o.type}</span>
                  <span className={styles.myOrderName}>{o.name.split(" ").slice(0, 3).join(" ")}</span>
                  <span>{o.qty}</span>
                  <span>₨ {o.price.toLocaleString()}</span>
                  <span className={styles.myOrderTime}>{o.time}</span>
                  <span className={styles.myOrderStatus}>⏳ {o.status}</span>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* ── Right: Order form ── */}
        <aside className={styles.orderPanel}>
          <div className={styles.orderPanelHeader}>
            <button
              className={`${styles.orderTab} ${orderType === "buy" ? styles.orderTabBuy : ""}`}
              onClick={() => setOrderType("buy")}
              id="order-tab-buy"
            >Buy</button>
            <button
              className={`${styles.orderTab} ${orderType === "sell" ? styles.orderTabSell : ""}`}
              onClick={() => setOrderType("sell")}
              id="order-tab-sell"
            >Sell</button>
          </div>

          <div className={styles.orderForm}>
            {/* Property */}
            <div className={styles.orderProperty}>
              <div className={styles.orderPropertyEmoji}>{selected.emoji}</div>
              <div>
                <div className={styles.orderPropertyName}>{selected.name}</div>
                <div className={styles.orderPropertyCity}>{selected.city}</div>
              </div>
            </div>

            {/* Fields */}
            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="order-price">Price Per Unit (₨)</label>
              <div className={styles.inputWrap}>
                <input
                  id="order-price"
                  type="number"
                  className={styles.formInput}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <div className={styles.inputHint}>
                  {orderType === "buy"
                    ? `Ask: ₨ ${selected.askPrice.toLocaleString()}`
                    : `Bid: ₨ ${selected.bidPrice.toLocaleString()}`}
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="order-qty">Quantity (Units)</label>
              <div className={styles.qtyRow}>
                <button className={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, Number(q) - 1).toString())} id="qty-minus">−</button>
                <input
                  id="order-qty"
                  type="number"
                  className={styles.formInput}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  style={{ textAlign: "center" }}
                />
                <button className={styles.qtyBtn} onClick={() => setQty(q => (Number(q) + 1).toString())} id="qty-plus">+</button>
              </div>
              {/* Quick qty buttons */}
              <div className={styles.qtyQuick}>
                {[5, 10, 25, 50, 100].map((n) => (
                  <button key={n} className={styles.qtyQuickBtn} onClick={() => setQty(n.toString())} id={`qty-${n}`}>{n}</button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className={styles.orderSummary}>
              <div className={styles.orderSummaryRow}>
                <span>Subtotal</span>
                <span>₨ {(Number(price) * Number(qty)).toLocaleString()}</span>
              </div>
              <div className={styles.orderSummaryRow}>
                <span>Platform Fee (0.5%)</span>
                <span>₨ {(Number(price) * Number(qty) * 0.005).toFixed(0)}</span>
              </div>
              <div className={`${styles.orderSummaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>₨ {(Number(price) * Number(qty) * 1.005).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
              </div>
            </div>

            {/* Estimated income */}
            <div className={styles.expectedIncome}>
              <div className={styles.expectedLabel}>Estimated Annual Income</div>
              <div className={styles.expectedValue}>
                ₨ {((Number(price) * Number(qty)) * (parseFloat(selected.yield) / 100)).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              </div>
              <div className={styles.expectedSub}>at {selected.yield} yield · monthly: ₨ {((Number(price) * Number(qty)) * (parseFloat(selected.yield) / 100) / 12).toFixed(0)}</div>
            </div>

            <button
              onClick={handleOrder}
              className={`btn ${orderType === "buy" ? "btn-gold" : "btn-emerald"}`}
              style={{ width: "100%", marginBottom: 8 }}
              id="submit-order"
            >
              {submitted ? "✓ Order Placed!" : `${orderType === "buy" ? "⚡ Place Buy Order" : "↗ Place Sell Order"}`}
            </button>

            <div className={styles.orderNote}>
              Orders are matched instantly with active sellers. Funds held in escrow until confirmation.
            </div>
          </div>

          {/* Wallet */}
          <div className={styles.walletCard}>
            <div className={styles.walletLabel}>Available Balance</div>
            <div className={styles.walletBalance}>₨ 250,000</div>
            <button className="btn btn-glass btn-sm" style={{ width: "100%" }} id="wallet-deposit">+ Deposit Funds</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
