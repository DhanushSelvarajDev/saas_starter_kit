"use client"

import config from "@/lib/config"
import { useInView } from "@/hooks/useInView"
import { useStagger } from "@/hooks/useStagger"

interface FeaturesProps {
    dark: boolean
    accent: string
}

export default function Features({ dark, accent }: FeaturesProps) {
    const [ref, visible] = useInView<HTMLElement>(0.1)
    const shown = useStagger(config.features.length + 1, visible, 90)

    const ink = dark ? "#f0efe9" : "#0a0a0f"
    const cardBg = dark ? "#13131a" : "#fff"
    const border = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"

    return (
        <section
            id="features"
            style={{ padding: "100px 5%" }}
            ref={ref}
        >
            {/* Heading */}
            <div style={{ opacity: shown.includes(0) ? 1 : 0, transform: shown.includes(0) ? "none" : "translateY(24px)", transition: "all .6s ease", marginBottom: 52 }}>
                <div style={{ fontSize: ".74rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: accent, marginBottom: 12 }}>✦ Features</div>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.9rem,3.5vw,2.9rem)", fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1.05, marginBottom: 12, color: ink }}>
                    Built for developers<br />who ship fast.
                </h2>
                <p style={{ color: "#7a7a90", fontSize: "1rem", maxWidth: 460 }}>Next.js 14 + TypeScript + Tailwind + Framer Motion — the stack you already use.</p>
            </div>

            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
                {config.features.map((f, i) => (
                    <div
                        key={i}
                        style={{
                            gridColumn: f.wide ? "span 2" : "span 1",
                            background: f.wide
                                ? (dark ? "linear-gradient(135deg,#13131a,#1a1a24)" : "#0a0a0f")
                                : cardBg,
                            border: `1px solid ${f.wide ? "transparent" : border}`,
                            borderRadius: 20, padding: 28,
                            color: f.wide ? "#f0efe9" : ink,
                            opacity: shown.includes(i + 1) ? 1 : 0,
                            transform: shown.includes(i + 1) ? "none" : "translateY(24px)",
                            transition: "all .6s ease",
                            cursor: "default",
                        }}
                        onMouseEnter={e => {
                            if (!f.wide) {
                                e.currentTarget.style.transform = "translateY(-4px)"
                                e.currentTarget.style.boxShadow = dark ? "0 20px 40px rgba(0,0,0,0.3)" : "0 20px 40px rgba(10,10,15,0.07)"
                            }
                        }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none" }}
                    >
                        <div style={{ width: 44, height: 44, background: f.wide ? "rgba(255,255,255,0.1)" : (dark ? "rgba(255,255,255,0.06)" : "#f5f4f0"), borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", marginBottom: 16 }}>
                            {f.icon}
                        </div>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.02rem", fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
                        <div style={{ fontSize: ".87rem", color: f.wide ? "rgba(240,239,233,0.55)" : "#7a7a90", lineHeight: 1.65 }}>{f.desc}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}
