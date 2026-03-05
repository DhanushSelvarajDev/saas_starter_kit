"use client"

interface HeroMockupProps {
    dark: boolean
    accent: string
}

const bars = [38, 58, 44, 80, 62, 88, 68, 100]

const floatingBadges = [
    { top: "-18px", right: "-18px", animDelay: "0s", icon: "⚛️", label: "React 18" },
    { bottom: "18px", left: "-28px", animDelay: "1.1s", icon: "🚀", label: "Vercel ready" },
]

export default function HeroMockup({ dark, accent }: HeroMockupProps) {
    return (
        <div style={{ position: "relative", animation: "fadeUp .6s .2s ease both" }}>
            {/* Browser window card */}
            <div style={{
                background: dark ? "#13131a" : "#fff",
                borderRadius: 20,
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)"}`,
                boxShadow: dark ? "0 40px 80px rgba(0,0,0,0.6)" : "0 40px 80px rgba(10,10,15,0.12)",
                overflow: "hidden",
            }}>
                {/* Browser bar */}
                <div style={{ background: dark ? "#0d0d14" : "#1c1c2e", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ display: "flex", gap: 5 }}>
                        {["#ff5f57", "#ffbd2e", "#28c840"].map(c => (
                            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                        ))}
                    </div>
                    <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 6, padding: "5px 12px", fontSize: ".72rem", color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>
                        app.yoursaas.io/dashboard
                    </div>
                </div>

                {/* Body */}
                <div style={{ padding: 20 }}>
                    {/* Bar chart */}
                    <div style={{ background: dark ? "#1a1a24" : "#f8f7f3", border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`, borderRadius: 12, padding: 16, marginBottom: 14 }}>
                        <div style={{ fontSize: ".7rem", color: "#7a7a90", marginBottom: 12, fontWeight: 500 }}>Monthly Revenue ↑ 34%</div>
                        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 72 }}>
                            {bars.map((h, i) => (
                                <div
                                    key={i}
                                    style={{
                                        flex: 1, borderRadius: "4px 4px 0 0", height: `${h}%`,
                                        background: i === 7 ? accent : dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
                                        boxShadow: i === 7 ? `0 0 14px ${accent}66` : "none",
                                        animation: `barGrow 1s ${i * 0.05}s ease both`,
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* KPI cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                        {[["$48k", "MRR", "↑ 12%"], ["1,240", "Users", "↑ 8%"], ["94%", "Retention", "↑ 3%"]].map(([n, l, c]) => (
                            <div
                                key={l}
                                style={{ background: dark ? "#0a0a0f" : "#f5f4f0", border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`, borderRadius: 10, padding: 10 }}
                            >
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.1rem", fontWeight: 700, color: dark ? "#f0efe9" : "#0a0a0f" }}>{n}</div>
                                <div style={{ fontSize: ".66rem", color: "#7a7a90" }}>{l}</div>
                                <div style={{ fontSize: ".68rem", color: "#4ade80", fontWeight: 500 }}>{c}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating badges */}
            {floatingBadges.map(({ icon, label, animDelay, ...pos }, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        ...pos,
                        background: dark ? "#13131a" : "#fff",
                        border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.09)"}`,
                        borderRadius: 12, padding: "8px 12px", fontSize: ".74rem", fontWeight: 500,
                        boxShadow: dark ? "0 8px 24px rgba(0,0,0,0.4)" : "0 8px 24px rgba(10,10,15,0.1)",
                        display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
                        color: dark ? "#f0efe9" : "#0a0a0f",
                        animation: `float 3s ${animDelay} ease-in-out infinite`,
                    }}
                >
                    <span>{icon}</span>{label}
                </div>
            ))}
        </div>
    )
}
