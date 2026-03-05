"use client"

import { useState } from "react"
import themes, { ThemeName } from "@/lib/themes"

import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import LogoBar from "@/components/LogoBar"
import Features from "@/components/Features"
import Pricing from "@/components/Pricing"
import Testimonials from "@/components/Testimonials"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"

export default function Home() {
  const [dark, setDark] = useState<boolean>(false)
  const [themeName, setThemeName] = useState<ThemeName>("orange")

  const { accent, accent2 } = themes[themeName]
  const bg = dark ? "#0a0a0f" : "#f5f4f0"

  return (
    <>
      <div
        style={{
          background: bg,
          color: dark ? "#f0efe9" : "#0a0a0f",
          minHeight: "100vh",
          transition: "background .3s, color .3s",
        }}
      >
        <Navbar
          dark={dark}
          setDark={setDark}
          theme={themeName}
          setTheme={setThemeName}
          accent={accent}
        />

        <Hero dark={dark} accent={accent} accent2={accent2} />
        <LogoBar dark={dark} />
        <Features dark={dark} accent={accent} />
        <Pricing dark={dark} accent={accent} accent2={accent2} />
        <Testimonials dark={dark} accent={accent} accent2={accent2} />
        <CTA dark={dark} accent={accent} accent2={accent2} />
        <Footer dark={dark} accent={accent} />
      </div>
    </>
  )
}
