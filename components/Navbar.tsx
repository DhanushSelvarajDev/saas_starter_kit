"use client"

import { useEffect, useState } from "react"
import config from "@/lib/config"
import themes, { ThemeName } from "@/lib/themes"

interface NavbarProps {
    dark: boolean
    setDark: (v: boolean) => void
    theme: ThemeName
    setTheme: (v: ThemeName) => void
    accent: string
}

export default function Navbar({ dark, setDark, theme, setTheme, accent }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", handler)
        return () => window.removeEventListener("scroll", handler)
    }, [])

    return (
        <nav
            style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "16px 5%",
                background: dark
                    ? `rgba(10,10,15,${scrolled ? "0.92" : "0.7"})`
                    : `rgba(245,244,240,${scrolled ? "0.92" : "0.7"})`,
                backdropFilter: "blur(20px)",
                borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                transition: "background 0.3s",
            }}
        >
            {/* Logo */}
            <div style={{
                display: "flex", alignItems: "center", gap: 8,
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.3rem",
                letterSpacing: "-0.03em", color: dark ? "#f0efe9" : "#0a0a0f",
            }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: accent, display: "inline-block", animation: "pulse 2s infinite" }} />
                {config.brand}
            </div>

            {/* Right side */}
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                {/* Nav links */}
                {config.nav.map(n => (
                    <a
                        key={n}
                        href={`#${n.toLowerCase()}`}
                        style={{ fontSize: ".86rem", fontWeight: 500, color: dark ? "rgba(240,239,233,0.5)" : "#6b6b80", textDecoration: "none", transition: "color .2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = dark ? "#f0efe9" : "#0a0a0f")}
                        onMouseLeave={e => (e.currentTarget.style.color = dark ? "rgba(240,239,233,0.5)" : "#6b6b80")}
                    >
                        {n}
                    </a>
                ))}

                {/* Theme swatches */}
                <div style={{ display: "flex", gap: 6 }}>
                    {(Object.keys(themes) as ThemeName[]).map(k => (
                        <button
                            key={k}
                            onClick={() => setTheme(k)}
                            style={{
                                width: 18, height: 18, borderRadius: "50%",
                                background: themes[k].accent,
                                border: theme === k ? "2px solid white" : "2px solid transparent",
                                cursor: "pointer", transition: "transform .2s",
                                transform: theme === k ? "scale(1.2)" : "scale(1)",
                            }}
                        />
                    ))}
                </div>

                {/* Dark mode toggle */}
                <button
                    onClick={() => setDark(!dark)}
                    style={{
                        background: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
                        border: "none", borderRadius: 100, padding: "8px 14px", cursor: "pointer",
                        fontSize: ".8rem", color: dark ? "#f0efe9" : "#0a0a0f",
                        fontWeight: 600, transition: "background .2s",
                    }}
                >
                    {dark ? "☀️ Light" : "🌙 Dark"}
                </button>

                {/* CTA button */}
                <button
                    style={{
                        background: accent, color: "#fff", border: "none",
                        padding: "9px 20px", borderRadius: 100, cursor: "pointer",
                        fontSize: ".86rem", fontWeight: 600, transition: "opacity .2s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = ".85")}
                    onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                >
                    {config.cta}
                </button>
            </div>
        </nav>
    )
}
