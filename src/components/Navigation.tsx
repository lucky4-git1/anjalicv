import React, { useState, useEffect } from "react"
import LiquidNavbar, { NimbusIcons, type LiquidNavItem } from "./ui/liquid-navbar"

interface NavigationProps {
  onOpenCvModal?: () => void
  onOpenContactModal?: () => void
}

export const Navigation: React.FC<NavigationProps> = () => {
  const [activeSection, setActiveSection] = useState<string>("hero")

  const navItems: LiquidNavItem[] = [
    { label: "Home", href: "#hero", icon: NimbusIcons.home, fx: "glow" },
    { label: "About", href: "#about", icon: NimbusIcons.user, fx: "wave" },
    { label: "Work", href: "#work", icon: NimbusIcons.sparkle, fx: "drop" },
    { label: "Contact", href: "#contact", icon: NimbusIcons.plane, fx: "plane" },
  ]

  const sectionMap: Record<string, number> = {
    hero: 0,
    about: 1,
    work: 2,
    contact: 3,
  }
  const activeIndex = sectionMap[activeSection] ?? 0

  useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      const scrollY = window.scrollY
      const winHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY < 100) {
        setActiveSection("hero")
        ticking = false
        return
      }

      if (winHeight + scrollY >= docHeight - 70) {
        setActiveSection("contact")
        ticking = false
        return
      }

      const sectionIds = ["hero", "about", "work", "contact"]
      let currentActive = "hero"
      const focalY = winHeight * 0.35

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= focalY) {
          currentActive = id
          break
        }
      }

      setActiveSection(currentActive)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection)
        ticking = true
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    updateActiveSection()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-[70] pointer-events-none px-3 w-full flex justify-center">
      <div className="pointer-events-auto">
        <LiquidNavbar
          items={navItems}
          active={activeIndex}
          onChange={(idx) => {
            const sectionIds = ["hero", "about", "work", "contact"]
            const targetId = sectionIds[idx]
            if (targetId) {
              setActiveSection(targetId)
              const target = document.getElementById(targetId)
              if (target) {
                target.scrollIntoView({ behavior: "smooth" })
              }
            }
          }}
          tone="light"
        />
      </div>
    </header>
  )
}
