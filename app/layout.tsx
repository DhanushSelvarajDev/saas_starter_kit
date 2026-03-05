import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "LaunchKit — Launch your SaaS in hours",
  description:
    "A production-ready Next.js landing page template. Config-driven, dark-mode ready, Vercel deployable in one click.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* Google Fonts — Syne (headings) + DM Sans (body) */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
