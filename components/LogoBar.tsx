"use client"

interface LogoBarProps {
    dark: boolean
}

const logos = ["Vercel", "Notion", "Linear", "Raycast", "Loom", "Figma"]

export default function LogoBar({ dark }: LogoBarProps) {
    const muted = dark ? "rgba(240,239,233,0.25)" : "rgba(0,0,0,0.2)"
    const border = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"

    return (
        <section style={{
            padding: "52px 5%",
            borderTop: `1px solid ${border}`,
            borderBottom: `1px solid ${border}`,
            textAlign: "center",
        }}>
            <div style={{ fontSize: ".78rem", color: muted, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 26 }}>
                Trusted by teams at
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, flexWrap: "wrap" }}>
                {logos.map(l => (
                    <span key={l} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1rem", color: muted, letterSpacing: "-.02em" }}>
                        {l}
                    </span>
                ))}
            </div>
        </section>
    )
}
