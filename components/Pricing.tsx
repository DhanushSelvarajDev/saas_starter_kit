"use client"

import config from "@/lib/config"
import { useInView } from "@/hooks/useInView"
import { useStagger } from "@/hooks/useStagger"

interface PricingProps {
    dark: boolean
    accent: string
    accent2: string
}

export default function Pricing({ dark, accent, accent2 }: PricingProps) {
    const [ref, visible] = useInView<HTMLElement>(0.1)
    const shown = useStagger(config.plans.length + 1, visible, 100)

    return (
        <section
            id="pricing"
            style={{ background: dark ? "#0d0d14" : "#0a0a0f", padding: "100px 5%" }}
            ref={ref}
        >
            {/* Heading */}
            <div style={{ opacity: shown.includes(0) ? 1 : 0, transform: shown.includes(0) ? "none" : "translateY(24px)", transition: "all .6s ease", marginBottom: 52 }}>
                <div style={{ fontSize: ".74rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: accent2, marginBottom: 12 }}>✦ Pricing</div>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.9rem,3.5vw,2.9rem)", fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1.05, marginBottom: 12, color: "#f0efe9" }}>
                    Simple pricing.<br />No surprises.
                </h2>
                <p style={{ color: "rgba(240,239,233,0.4)", fontSize: "1rem", maxWidth: 440 }}>Start with HTML, upgrade to React when you&apos;re ready.</p>
            </div>

            {/* Plans grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
                {config.plans.map((p, i) => (
                    <div
                        key={i}
                        style={{
                            position: "relative",
                            background: p.popular ? `linear-gradient(135deg,${accent}22,${accent}0d)` : "rgba(255,255,255,0.04)",
                            border: `1px solid ${p.popular ? `${accent}55` : "rgba(255,255,255,0.08)"}`,
                            borderRadius: 20, padding: 28,
                            opacity: shown.includes(i + 1) ? 1 : 0,
                            transform: shown.includes(i + 1) ? "none" : "translateY(24px)",
                            transition: "all .6s ease",
                            boxShadow: p.popular ? `0 0 40px ${accent}22` : "none",
                        }}
                        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-4px)")}
                        onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                    >
                        {p.popular && (
                            <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: accent, color: "#fff", padding: "4px 14px", borderRadius: 100, fontSize: ".68rem", fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                                Most Popular
                            </div>
                        )}

                        <div style={{ fontSize: ".8rem", color: "rgba(240,239,233,0.45)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10 }}>{p.name}</div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "2.7rem", fontWeight: 800, letterSpacing: "-.04em", color: "#f0efe9", marginBottom: 2 }}>{p.price}</div>
                        <div style={{ fontSize: ".8rem", color: "rgba(240,239,233,0.4)", marginBottom: 24 }}>{p.period}</div>

                        <ul style={{ listStyle: "none", marginBottom: 28 }}>
                            {p.feats.map((f, j) => (
                                <li key={j} style={{ padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: ".85rem", color: "rgba(240,239,233,0.8)", display: "flex", alignItems: "center", gap: 8 }}>
                                    <span style={{ color: p.popular ? accent2 : "rgba(240,239,233,0.4)", fontWeight: 700 }}>✓</span>{f}
                                </li>
                            ))}
                        </ul>

                        <button
                            style={{ display: "block", width: "100%", padding: 13, borderRadius: 100, fontSize: ".86rem", fontWeight: 600, cursor: "pointer", border: "none", background: p.popular ? accent : "rgba(255,255,255,0.08)", color: "#fff", boxShadow: p.popular ? `0 8px 24px ${accent}44` : "none", transition: "opacity .2s" }}
                            onMouseEnter={e => (e.currentTarget.style.opacity = ".85")}
                            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                        >
                            {p.cta}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    )
}
