// ── THEME CONFIG ──────────────────────────────────────────────────────────────

export interface Theme {
    accent: string
    accent2: string
    glow: string
}

export type ThemeName = keyof typeof themes

const themes: Record<string, Theme> = {
    orange: { accent: "#ff4d00", accent2: "#ffb800", glow: "rgba(255,77,0,0.3)" },
    blue: { accent: "#2563eb", accent2: "#60a5fa", glow: "rgba(37,99,235,0.3)" },
    purple: { accent: "#7c3aed", accent2: "#a78bfa", glow: "rgba(124,58,237,0.3)" },
    teal: { accent: "#0d9488", accent2: "#2dd4bf", glow: "rgba(13,148,136,0.3)" },
}

export default themes
