// ── SITE CONFIG ───────────────────────────────────────────────────────────────
// Buyers change only this file to customise the template.

export interface StatItem { num: string; label: string }
export interface FeatureItem { icon: string; title: string; desc: string; wide?: boolean }
export interface PlanItem { name: string; price: string; period: string; feats: string[]; popular: boolean; cta: string }
export interface TestimonialItem { initials: string; name: string; role: string; text: string }

interface SiteConfig {
    brand: string
    tagline: string
    sub: string
    badge: string
    price: string
    cta: string
    nav: string[]
    stats: StatItem[]
    features: FeatureItem[]
    plans: PlanItem[]
    testimonials: TestimonialItem[]
}

const config: SiteConfig = {
    brand: "LaunchKit",
    tagline: "Launch your SaaS in hours.",
    sub: "A production-ready Next.js landing page template. Config-driven, dark-mode ready, Vercel deployable in one click.",
    badge: "React / Next.js Edition",
    price: "$29",
    cta: "Get the Template",
    nav: ["Features", "Pricing", "Reviews"],

    stats: [
        { num: "2.4k+", label: "Downloads" },
        { num: "4.9★", label: "Rating" },
        { num: "$29", label: "One-time" },
    ],

    features: [
        { icon: "⚛️", title: "Next.js 14 App Router", desc: "Built on the latest Next.js App Router with TypeScript. File-based routing, server components, and zero-config deployment to Vercel.", wide: true },
        { icon: "🎨", title: "Tailwind CSS", desc: "Utility-first styling with a custom config. Change your brand color in one line — everything updates." },
        { icon: "🌙", title: "Dark Mode Built In", desc: "next-themes integration with system preference detection and a toggle button. Works instantly." },
        { icon: "✨", title: "Framer Motion", desc: "Scroll-triggered animations, staggered reveals, and spring physics on every section." },
        { icon: "📦", title: "shadcn/ui Components", desc: "Battle-tested UI components — Button, Card, Badge. Industry-standard quality." },
        { icon: "🚀", title: "Vercel Deploy Button", desc: "One click to deploy. README includes a Vercel deploy button — live in under 2 minutes." },
    ],

    plans: [
        {
            name: "HTML Pro", price: "$9", period: "MVP 2", popular: false, cta: "Get HTML Version",
            feats: ["Light HTML template", "All 9 sections", "Commercial license", "Email support"],
        },
        {
            name: "Dark Edition", price: "$19", period: "MVP 3", popular: false, cta: "Get Dark Edition",
            feats: ["4 dark HTML variants", "Light version included", "All 9 sections", "Commercial license", "Priority support"],
        },
        {
            name: "React Bundle", price: "$29", period: "MVP 4 — Best value", popular: true, cta: "Get React Bundle →",
            feats: ["This Next.js template", "All HTML variants (5 files)", "TypeScript included", "Framer Motion animations", "Dark mode toggle", "Vercel deploy button", "Lifetime updates"],
        },
    ],

    testimonials: [
        { initials: "AK", name: "Arjun Kumar", role: "Founder, Synthex AI", text: "Finally a React template that doesn't need a PhD to set up. Changed config.ts, ran npm dev — perfect in 10 minutes." },
        { initials: "SR", name: "Sarah Reeves", role: "Freelance Dev", text: "The Framer Motion animations are chef's kiss. Clients think I spent weeks on this. It was a $29 template and two hours of work." },
        { initials: "MJ", name: "Marcus J.", role: "Indie Hacker", text: "Next.js + Tailwind + shadcn is exactly my stack. This fits right into my workflow. Zero friction setup." },
        { initials: "PL", name: "Priya L.", role: "Co-founder, Fieldr", text: "TypeScript support out of the box. The config.ts approach is genius — everything in one place." },
        { initials: "TN", name: "Tom N.", role: "Backend Dev", text: "Deployed to Vercel in literally 90 seconds using the deploy button in the README. Unreal." },
        { initials: "EM", name: "Elena M.", role: "Product Designer", text: "Dark mode toggle works perfectly — system preference + manual override. This is how it should be done." },
    ],
}

export default config
