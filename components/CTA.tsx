"use client"

import { useInView } from "@/hooks/useInView"

interface CTAProps {
    dark: boolean
    accent: string
    accent2: string
}

export default function CTA({ dark, accent, accent2 }: CTAProps) {
    const [ref, visible] = useInView<HTMLDivElement>(0.1)

    return (
        <div
            style={{ padding: "0 5% 100px" }}
            ref={ref}
        >
            <div style={{
                background: dark ? "linear-gradient(135deg,#13131a,#0f0f18)" : "#1c1c2e",
                border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "transparent"}`,
                borderRadius: 28, padding: "72px 80px", textAlign: "center",
                position: "relative", overflow: "hidden",
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(28px)",
                transition: "all .7s ease",
            }}>
                {/* Radial glows */}
                <div style={{ position: "absolute", width: 500, height: 500, background: `radial-gradient(circle,${accent}18 0%,transparent 65%)`, top: -200, left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", width: 280, height: 280, background: `radial-gradient(circle,${accent2}10 0%,transparent 65%)`, bottom: -80, right: "8%", pointerEvents: "none" }} />

                <div style={{ position: "relative" }}>
                    <div style={{ fontSize: ".74rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: accent2, marginBottom: 14 }}>✦ Get Started Today</div>
                    <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, letterSpacing: "-.04em", color: "#f0efe9", marginBottom: 14 }}>
                        Stop waiting.<br />Start shipping.
                    </h2>
                    <p style={{ color: "rgba(240,239,233,0.4)", fontSize: "1rem", marginBottom: 36 }}>
                        Your Next.js landing page is 20 minutes away from being live on Vercel.
                    </p>
                    <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                        <button
                            style={{ background: accent, color: "#fff", padding: "15px 28px", borderRadius: 100, fontSize: ".93rem", fontWeight: 600, border: "none", cursor: "pointer", boxShadow: `0 8px 28px ${accent}44`, transition: "transform .2s" }}
                            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                            onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                        >
                            Get React Bundle — $29
                        </button>
                        <span style={{ color: "rgba(240,239,233,0.4)", fontSize: ".9rem", cursor: "pointer" }}>View live demo →</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
