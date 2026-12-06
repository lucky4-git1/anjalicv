import React, { useState, useEffect, useRef } from "react"
import { FileText, Plus } from "lucide-react"
import LiquidNavbar, { NimbusIcons, type LiquidNavItem } from "./ui/liquid-navbar"

interface NavigationProps {
  onOpenCvModal: () => void
  onOpenContactModal: () => void
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenCvModal,
  onOpenContactModal,
}) => {
  const [activeSection, setActiveSection] = useState<string>("hero")
  const [isAboveHero, setIsAboveHero] = useState<boolean>(true)
  const navLockUntilRef = useRef<number>(0)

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

      setIsAboveHero(scrollY < Math.max(120, winHeight * 0.45))

      // Skip scroll-spy updates while smooth-scrolling to a clicked nav tab
      if (performance.now() < navLockUntilRef.current) {
        ticking = false
        return
      }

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
    <header className="fixed top-4 sm:top-5 inset-x-0 z-[70] pointer-events-none px-3 sm:px-6">
      <div className="max-w-7xl mx-auto relative flex items-center justify-start sm:justify-center min-h-[42px]">
        {/* Right Action Controls — Visible above Hero, fades out smoothly on scroll */}
        <div
          className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 sm:gap-2 transition-all duration-300 ease-out ${
            isAboveHero
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 translate-x-2 pointer-events-none"
          }`}
          aria-hidden={!isAboveHero}
        >
          <button
            onClick={onOpenCvModal}
            tabIndex={isAboveHero ? 0 : -1}
            className="h-8 sm:h-[34px] px-2.5 sm:px-3 rounded-full border border-white/80 bg-white/65 hover:bg-white/90 backdrop-blur-md text-[#161616] flex items-center gap-1.5 transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 shadow-[0_2px_10px_rgba(137,57,65,0.10),inset_0_1px_1px_rgba(255,255,255,0.9)]"
            aria-label="View Curriculum Vitae"
            title="Curriculum Vitae"
            type="button"
          >
            <FileText className="w-3.5 h-3.5 text-[#893941] stroke-[1.9]" />
            <span className="hidden sm:inline font-mono text-[11px] font-semibold tracking-wider uppercase">
              CV
            </span>
          </button>

          <button
            onClick={onOpenContactModal}
            tabIndex={isAboveHero ? 0 : -1}
            className="w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-full border border-white/80 bg-white/65 hover:bg-white/90 backdrop-blur-md text-[#161616] flex items-center justify-center transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 shadow-[0_2px_10px_rgba(137,57,65,0.10),inset_0_1px_1px_rgba(255,255,255,0.9)]"
            aria-label="Initiate Inquiry"
            title="Initiate Inquiry"
            type="button"
          >
            <Plus className="w-3.5 h-3.5 text-[#893941] stroke-[2]" />
          </button>
        </div>

        {/* Centered Floating Liquid Glass Pill */}
        <div
          className={`pointer-events-auto transition-transform duration-300 ease-out ${
            isAboveHero ? "translate-x-0" : "mx-auto sm:mx-0"
          }`}
        >
          <LiquidNavbar
            items={navItems}
            active={activeIndex}
            onChange={(idx) => {
              const sectionIds = ["hero", "about", "work", "contact"]
              const targetId = sectionIds[idx]
              if (targetId) {
                navLockUntilRef.current = performance.now() + 850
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
      </div>
    </header>
  )
}
