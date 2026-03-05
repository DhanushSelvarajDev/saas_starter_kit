"use client"

import config from "@/lib/config"
import HeroMockup from "./HeroMockup"

interface HeroProps {
    dark: boolean
    accent: string
    accent2: string
}

export default function Hero({ dark, accent, accent2 }: HeroProps) {
    const ink = dark ? "#f0efe9" : "#0a0a0f"
    const muted = "#7a7a90"

    return (
        <section
            style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: 60, padding: "120px 5% 80px" }}
        >
            <div>
                {/* Badge */}
                <div style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    background: dark ? `${accent}22` : "#0a0a0f",
                    color: dark ? accent : "#f5f4f0",
                    border: dark ? `1px solid ${accent}44` : "none",
                    padding: "6px 14px", borderRadius: 100, fontSize: ".74rem", fontWeight: 600,
                    letterSpacing: ".05em", textTransform: "uppercase",
                    marginBottom: 28, animation: "fadeUp .6s ease both",
                }}>
                    ✦ <span style={{ color: accent2 }}>{config.badge}</span>
                </div>

                {/* Headline */}
                <h1 style={{
                    fontFamily: "'Syne',sans-serif", fontSize: "clamp(2.8rem,5vw,5rem)",
                    fontWeight: 800, lineHeight: 1.0, letterSpacing: "-.04em",
                    marginBottom: 22, color: ink, animation: "fadeUp .6s .1s ease both",
                }}>
                    {config.tagline.split("SaaS").map((part, i) =>
                        i === 0
                            ? <span key={i}>{part}<em style={{ fontStyle: "normal", color: accent }}>SaaS</em></span>
                            : <span key={i}>{part}</span>
                    )}
                </h1>

                {/* Sub-copy */}
                <p style={{ fontSize: "1.05rem", color: muted, fontWeight: 300, maxWidth: 440, marginBottom: 36, lineHeight: 1.75, animation: "fadeUp .6s .2s ease both" }}>
                    {config.sub}
                </p>

                {/* CTAs */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", animation: "fadeUp .6s .3s ease both" }}>
                    <button
                        style={{ background: accent, color: "#fff", padding: "15px 28px", borderRadius: 100, fontSize: ".93rem", fontWeight: 500, border: "none", cursor: "pointer", boxShadow: `0 8px 28px ${accent}44`, transition: "transform .2s, box-shadow .2s" }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 14px 40px ${accent}55` }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 8px 28px ${accent}44` }}
                    >
                        {config.cta} — {config.price} →
                    </button>
                    <span style={{ color: muted, fontSize: ".9rem", fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                        See what&apos;s inside →
                    </span>
                </div>

                {/* Stats */}
                <div style={{ display: "flex", gap: 32, marginTop: 48, animation: "fadeUp .6s .4s ease both" }}>
                    {config.stats.map(s => (
                        <div key={s.label}>
                            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.7rem", fontWeight: 800, letterSpacing: "-.03em", color: ink }}>{s.num}</div>
                            <div style={{ fontSize: ".78rem", color: muted }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <HeroMockup dark={dark} accent={accent} />
        </section>
    )
}
