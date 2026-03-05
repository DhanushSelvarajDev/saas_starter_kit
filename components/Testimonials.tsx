"use client"

import config from "@/lib/config"
import { useInView } from "@/hooks/useInView"
import { useStagger } from "@/hooks/useStagger"

interface TestimonialsProps {
    dark: boolean
    accent: string
    accent2: string
}

export default function Testimonials({ dark, accent, accent2 }: TestimonialsProps) {
    const [ref, visible] = useInView<HTMLElement>(0.1)
    const shown = useStagger(config.testimonials.length + 1, visible, 80)

    const ink = dark ? "#f0efe9" : "#0a0a0f"
    const cardBg = dark ? "#13131a" : "#fff"
    const border = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"

    return (
        <section
            id="reviews"
            style={{ padding: "100px 5%" }}
            ref={ref}
        >
            {/* Heading */}
            <div style={{ opacity: shown.includes(0) ? 1 : 0, transform: shown.includes(0) ? "none" : "translateY(24px)", transition: "all .6s", marginBottom: 52 }}>
                <div style={{ fontSize: ".74rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: accent, marginBottom: 12 }}>✦ Reviews</div>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.9rem,3.5vw,2.9rem)", fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1.05, marginBottom: 12, color: ink }}>
                    Loved by builders.
                </h2>
                <p style={{ color: "#7a7a90", fontSize: "1rem", maxWidth: 440 }}>From solo founders to freelancers — real feedback from real buyers.</p>
            </div>

            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
                {config.testimonials.map((t, i) => (
                    <div
                        key={i}
                        style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 24, opacity: shown.includes(i + 1) ? 1 : 0, transform: shown.includes(i + 1) ? "none" : "translateY(24px)", transition: "all .6s ease" }}
                        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = dark ? "0 16px 36px rgba(0,0,0,0.3)" : "0 16px 36px rgba(10,10,15,0.07)" }}
                        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none" }}
                    >
                        <div style={{ color: accent2, fontSize: ".86rem", marginBottom: 14, letterSpacing: 2 }}>★★★★★</div>
                        <p style={{ fontSize: ".88rem", lineHeight: 1.72, marginBottom: 18, color: dark ? "rgba(240,239,233,0.75)" : ink }}>
                            &ldquo;{t.text}&rdquo;
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                            <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${accent}22`, color: accent, border: `1px solid ${accent}44`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".82rem" }}>
                                {t.initials}
                            </div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: ".84rem", color: ink }}>{t.name}</div>
                                <div style={{ fontSize: ".73rem", color: "#7a7a90" }}>{t.role}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
