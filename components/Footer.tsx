"use client"

import config from "@/lib/config"

interface FooterProps {
    dark: boolean
    accent: string
}

const cols = [
    { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
    { title: "Resources", links: ["Documentation", "Tutorials", "Blog", "Support"] },
    { title: "Legal", links: ["License", "Privacy", "Terms", "Refunds"] },
]

export default function Footer({ dark, accent }: FooterProps) {
    const ink = dark ? "#f0efe9" : "#0a0a0f"
    const muted = "#7a7a90"
    const border = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"

    return (
        <footer style={{ padding: "56px 5% 32px", borderTop: `1px solid ${border}` }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
                {/* Brand blurb */}
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-.03em", color: ink, marginBottom: 12 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: accent, display: "inline-block" }} />
                        {config.brand}
                    </div>
                    <p style={{ fontSize: ".86rem", color: muted, lineHeight: 1.72, maxWidth: 240 }}>
                        Beautiful SaaS templates for founders who move fast. HTML, Dark Mode, and React versions available.
                    </p>
                </div>

                {/* Link columns */}
                {cols.map(c => (
                    <div key={c.title}>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".83rem", marginBottom: 14, color: ink }}>{c.title}</div>
                        <ul style={{ listStyle: "none" }}>
                            {c.links.map(l => (
                                <li key={l} style={{ marginBottom: 9 }}>
                                    <a href="#" style={{ fontSize: ".84rem", color: muted, textDecoration: "none" }}>{l}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, borderTop: `1px solid ${border}`, fontSize: ".78rem", color: muted }}>
                <span>© 2025 LaunchKit. All rights reserved.</span>
                <div style={{ display: "flex", gap: 18 }}>
                    {["Twitter", "GitHub", "Gumroad"].map(l => (
                        <a key={l} href="#" style={{ fontSize: ".78rem", color: muted, textDecoration: "none" }}>{l}</a>
                    ))}
                </div>
            </div>
        </footer>
    )
}
