"use client";
import styles from "./AISection.module.css";
import { useState, useRef, useEffect } from "react";

type Message = { role: "user" | "ai"; text: string; };

const quickPrompts = [
  { icon: "📈", label: "Best investment under ₨ 500K?", prompt: "What is the best property I can invest in with ₨ 500,000?" },
  { icon: "🏙️", label: "Compare DHA vs Bahria", prompt: "Compare DHA Lahore vs Bahria Town for investment returns." },
  { icon: "📊", label: "Highest rental yields", prompt: "Which areas in Pakistan have the highest rental yields right now?" },
  { icon: "🔮", label: "5-year growth forecast", prompt: "Give me a 5-year growth forecast for Islamabad real estate." },
  { icon: "⚠️", label: "Detect property fraud", prompt: "How do I know if a property listing is fraudulent?" },
  { icon: "💼", label: "Build Rs. 1M portfolio", prompt: "How can I build a ₨ 1,000,000 real estate portfolio from scratch?" },
];

const aiResponses: Record<string, string> = {
  default: "Based on current market data, I recommend exploring fractional investments in DHA Lahore and Bahria Town. These areas show 18-24% annual appreciation with low risk scores. Would you like me to generate a detailed investment report?",
  invest: "With ₨ 500,000, you can own fractional shares in 2-3 premium projects. I recommend: **DHA Phase 6 Tower** (14.2% yield, Low Risk) and **Bahria Orchard Heights** (11.8% yield). Combined expected return: ~16.8% per annum. Want me to run a full simulation?",
  compare: "**DHA Lahore** vs **Bahria Town** Analysis:\n\n• DHA: +22% avg appreciation | 14.2% rental yield | Risk: Low\n• Bahria: +18% avg appreciation | 11.8% yield | Risk: Low\n\nVerdict: DHA edges out for long-term capital gains. Bahria wins for steady rental income.",
  yield: "**Top Rental Yield Areas (2024):**\n\n1. Gulberg Islamabad — 17.5%\n2. DHA Phase 6 Lahore — 14.2%\n3. Clifton Karachi — 13.8%\n4. F-7 Islamabad — 12.9%\n5. DHA Karachi — 12.1%",
  forecast: "**Islamabad 5-Year Growth Forecast:**\n\n• 2024: +14% | 2025: +19% | 2026: +24% | 2027: +22% | 2028: +28%\n\nKey drivers: CPEC connectivity, IT sector boom, embassy district demand. Expected cumulative return: +132% by 2028.",
  fraud: "🛡️ **Brickly Fraud Detection System:**\n\n✅ All our properties are verified on blockchain\n✅ Legal documents scanned & authenticated\n✅ Ownership verified through SECP & FBR\n✅ Real-time fraud risk score for each listing\n\nRed flags to watch: Unverified ownership, missing NOC, below-market prices.",
  portfolio: "**₨ 1M Portfolio Blueprint:**\n\n• 40% (₨ 400K) — DHA Lahore Tower (High yield)\n• 30% (₨ 300K) — Gulberg Mall (Growth play)\n• 20% (₨ 200K) — Bahria Orchard (Stable income)\n• 10% (₨ 100K) — Blue World City (High risk/reward)\n\nProjected annual return: ₨ 184,000 | 3-year target: ₨ 1.8M",
};

function getAIResponse(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("500") || lower.includes("invest")) return aiResponses.invest;
  if (lower.includes("compare") || lower.includes("dha") || lower.includes("bahria")) return aiResponses.compare;
  if (lower.includes("yield") || lower.includes("rental")) return aiResponses.yield;
  if (lower.includes("forecast") || lower.includes("growth") || lower.includes("year")) return aiResponses.forecast;
  if (lower.includes("fraud") || lower.includes("safe")) return aiResponses.fraud;
  if (lower.includes("portfolio") || lower.includes("1m") || lower.includes("1,000,000")) return aiResponses.portfolio;
  return aiResponses.default;
}

export default function AISection() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "👋 Hi! I'm **Brickly AI** — your personal real estate investment advisor. I can analyze markets, compare properties, predict growth, detect fraud, and build you a personalized investment portfolio. What would you like to explore?" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { role: "ai", text: getAIResponse(text) }]);
    }, 1200 + Math.random() * 600);
  };

  const formatText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");
  };

  return (
    <section className={styles.section} id="ai">
      <div className="container">
        <div className={styles.layout}>
          {/* Left: Info */}
          <div className={styles.leftPanel}>
            <div className="section-label">
              <span>✦</span> Brickly AI Assistant
            </div>
            <h2 className="section-title">
              Your Personal<br />
              <span className="text-gradient-purple">Real Estate Advisor</span>
            </h2>
            <p className="section-subtitle" style={{ color: "var(--text-secondary)", marginBottom: 32 }}>
              Powered by advanced AI trained on millions of Pakistan real estate transactions, 
              legal databases, and market movements.
            </p>

            {/* Capabilities */}
            <div className={styles.capabilities}>
              {[
                { icon: "📊", title: "Market Analysis", desc: "Real-time area & price trend analysis" },
                { icon: "🔮", title: "Growth Prediction", desc: "AI-predicted appreciation forecasts" },
                { icon: "🛡️", title: "Fraud Detection", desc: "Document verification & risk scoring" },
                { icon: "💼", title: "Portfolio Builder", desc: "Personalized investment strategies" },
                { icon: "📋", title: "Legal Analysis", desc: "NOC, title deed & registry checks" },
                { icon: "💬", title: "24/7 Support", desc: "Always available, instant answers" },
              ].map((c, i) => (
                <div key={i} className={styles.capItem}>
                  <div className={styles.capIcon}>{c.icon}</div>
                  <div>
                    <div className={styles.capTitle}>{c.title}</div>
                    <div className={styles.capDesc}>{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Chat */}
          <div className={styles.chatPanel}>
            {/* Chat header */}
            <div className={styles.chatHeader}>
              <div className={styles.chatAvatar}>
                <span>🤖</span>
                <div className={styles.chatOnline} />
              </div>
              <div>
                <div className={styles.chatName}>Brickly AI</div>
                <div className={styles.chatStatus}>Online · Analyzing 340+ properties</div>
              </div>
              <div className={styles.chatHeaderRight}>
                <div className={styles.aiPill}>GPT-4o Powered</div>
              </div>
            </div>

            {/* Messages */}
            <div className={styles.chatMessages}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`${styles.msg} ${msg.role === "user" ? styles.msgUser : styles.msgAI}`}
                >
                  {msg.role === "ai" && <div className={styles.msgAvatar}>🤖</div>}
                  <div
                    className={styles.msgBubble}
                    dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
                  />
                </div>
              ))}
              {typing && (
                <div className={`${styles.msg} ${styles.msgAI}`}>
                  <div className={styles.msgAvatar}>🤖</div>
                  <div className={`${styles.msgBubble} ${styles.typingBubble}`}>
                    <span className={styles.typingDot} />
                    <span className={styles.typingDot} />
                    <span className={styles.typingDot} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick prompts */}
            <div className={styles.quickPrompts}>
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  className={styles.quickPrompt}
                  onClick={() => sendMessage(qp.prompt)}
                  id={`ai-quick-${i}`}
                >
                  {qp.icon} {qp.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className={styles.chatInputRow}>
              <input
                id="ai-chat-input"
                type="text"
                placeholder="Ask me anything about real estate..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                className={styles.chatInput}
              />
              <button
                onClick={() => sendMessage(input)}
                className={`btn btn-gold ${styles.sendBtn}`}
                id="ai-send-btn"
                disabled={!input.trim() || typing}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9l20-7z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
