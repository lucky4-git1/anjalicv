import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export const FlightFlower: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const bloomRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const container = containerRef.current
    if (!container) return

    // Flight state object driven by ScrollTrigger
    const flight = { p: 0 }

    // Subtle pointer parallax when resting in hero
    const mousePos = { currentX: 0, currentY: 0, targetX: 0, targetY: 0 }

    const handleMouseMove = (e: MouseEvent) => {
      if (flight.p > 0.08) return
      const normX = (e.clientX / window.innerWidth) * 2 - 1
      const normY = (e.clientY / window.innerHeight) * 2 - 1
      mousePos.targetX = normX * 12
      mousePos.targetY = normY * 8
    }

    if (window.matchMedia("(hover: hover)").matches) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true })
    }

    // ScrollTrigger to scrub flight progress 1:1 with scroll (zero overshoot lag)
    let wasLanded = false
    const trigger = ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      endTrigger: "#portrait-flower-anchor",
      end: "center 62%",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        flight.p = self.progress
      }
    })

    // Refresh ScrollTrigger once lazy-loaded #portrait-flower-anchor mounts
    let refreshObserver: MutationObserver | null = null
    if (!document.getElementById("portrait-flower-anchor")) {
      refreshObserver = new MutationObserver(() => {
        if (document.getElementById("portrait-flower-anchor")) {
          ScrollTrigger.refresh()
          refreshObserver?.disconnect()
          refreshObserver = null
        }
      })
      refreshObserver.observe(document.body, { childList: true, subtree: true })
    }

    // Dirty-check state so we don't thrash layout/DOM at 120fps when idle or offscreen
    let lastScrollY = -1
    let lastP = -1
    let lastMX = 999
    let lastMY = 999

    // GSAP Ticker ensures buttery 60/120fps sync with zero coordinate drift
    const renderFrame = () => {
      if (!container) return

      const p = Math.min(Math.max(flight.p, 0), 1)
      const scrollY = window.scrollY
      const mouseActive =
        p <= 0.08 &&
        (Math.abs(mousePos.targetX - mousePos.currentX) > 0.05 ||
          Math.abs(mousePos.targetY - mousePos.currentY) > 0.05)

      if (
        !mouseActive &&
        Math.abs(scrollY - lastScrollY) < 0.25 &&
        Math.abs(p - lastP) < 0.0005 &&
        Math.abs(mousePos.currentX - lastMX) < 0.05 &&
        Math.abs(mousePos.currentY - lastMY) < 0.05
      ) {
        return
      }

      const heroAnchor =
        document.getElementById("hero-flower-anchor") ||
        document.getElementById("hero-letter-j")
      const portraitAnchor = document.getElementById("portrait-flower-anchor")

      if (!heroAnchor || !portraitAnchor) return

      const portRect = portraitAnchor.getBoundingClientRect()
      // Lock cleanly onto the portrait photo as soon as it enters the upper 62% of viewport
      const effectiveP =
        p >= 0.96 || portRect.top <= window.innerHeight * 0.62 ? 1 : p

      if (effectiveP >= 1 && !wasLanded) {
        wasLanded = true
        window.dispatchEvent(new CustomEvent("flower-landed"))
      } else if (effectiveP < 1 && wasLanded) {
        wasLanded = false
        window.dispatchEvent(new CustomEvent("flower-unlanded"))
      }

      // Smooth pointer parallax falloff
      mousePos.currentX += (mousePos.targetX - mousePos.currentX) * 0.1
      mousePos.currentY += (mousePos.targetY - mousePos.currentY) * 0.1
      const mouseFactor = Math.max(0, 1 - effectiveP * 6)

      lastScrollY = scrollY
      lastP = p
      lastMX = mousePos.currentX
      lastMY = mousePos.currentY

      // When docked, hide the fixed flight layer so the DOM-locked portrait flower takes over with zero scroll drift
      if (effectiveP >= 1) {
        container.style.opacity = "0"
        container.style.visibility = "hidden"
        return
      }

      // Start position (pinned atop "j" in hero)
      let startX: number
      let startY: number

      const jEl = document.getElementById("hero-letter-j")
      if (jEl) {
        const jRect = jEl.getBoundingClientRect()
        const isSmallViewport = window.innerWidth < 640
        // Crown just above the dot of "j" without covering "Anjali" or the subtitle
        startX = jRect.left + jRect.width * 0.48 + mousePos.currentX * mouseFactor
        startY =
          jRect.top -
          jRect.height * (isSmallViewport ? 0.42 : 0.14) +
          mousePos.currentY * mouseFactor
      } else {
        const heroRect = heroAnchor.getBoundingClientRect()
        startX = heroRect.left + heroRect.width / 2 + mousePos.currentX * mouseFactor
        startY = heroRect.top + heroRect.height * 0.6 + mousePos.currentY * mouseFactor
      }

      // End position (docked on top-right of portrait photo)
      const endX = portRect.left + portRect.width / 2
      const endY = portRect.top + portRect.height / 2

      // Silky cubic-bezier easing for the journey
      const easedP = effectiveP < 0.5 ? 4 * effectiveP * effectiveP * effectiveP : 1 - Math.pow(-2 * effectiveP + 2, 3) / 2

      let curX: number
      let curY: number
      let curScale: number
      let curRot: number
      let curOpacity = 1

      if (effectiveP < 1) {
        // In flight: smooth glide with botanical arc (lift + drift)
        curX = startX + (endX - startX) * easedP
        curY = startY + (endY - startY) * easedP

        // Organic arc trajectory: gentle aerodynamic lift as flower travels
        const arc = Math.sin(effectiveP * Math.PI)
        curX += arc * -32
        curY += arc * -48

        curScale = 1.0 + (0.25 - 1.0) * easedP
        curRot = 0 + (-26 - 0) * easedP
      } else {
        // Perfectly docked to portrait card, moves with it as user scrolls
        curX = endX
        curY = endY
        curScale = 0.25
        curRot = -26

        // Fade out gracefully only when portrait scrolls past the top of the viewport
        if (portRect.bottom < 80) {
          curOpacity = Math.max(0, portRect.bottom / 80)
        }
      }

      if (prefersReducedMotion) {
        curX = effectiveP > 0.5 ? endX : startX
        curY = effectiveP > 0.5 ? endY : startY
        curScale = effectiveP > 0.5 ? 0.25 : 1.0
        curRot = effectiveP > 0.5 ? -26 : 0
      }

      // Apply transform with GPU acceleration
      container.style.visibility = curOpacity <= 0.01 ? "hidden" : "visible"
      container.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${curScale}) rotate(${curRot}deg)`
      container.style.opacity = `${curOpacity}`
    }

    gsap.ticker.add(renderFrame)

    // Coordinated blooming intro animation for flower
    if (!prefersReducedMotion && bloomRef.current) {
      gsap.fromTo(
        bloomRef.current,
        { scale: 0.7, opacity: 0, filter: "blur(4px)" },
        { scale: 1.0, opacity: 1, filter: "blur(0px)", duration: 1.25, delay: 0.25, ease: "power3.out" }
      )
    }

    // Gentle organic breathing float when resting in the hero
    let floatTween: gsap.core.Tween | null = null
    if (!prefersReducedMotion && imgRef.current) {
      floatTween = gsap.to(imgRef.current, {
        y: -6,
        rotation: 0.8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })
    }

    return () => {
      gsap.ticker.remove(renderFrame)
      trigger.kill()
      if (refreshObserver) refreshObserver.disconnect()
      if (floatTween) floatTween.kill()
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      id="traveling-flight-flower"
      className="fixed top-0 left-0 pointer-events-none select-none"
      style={{
        zIndex: 35,
        width: "clamp(128px, 22vw, 336px)",
        height: "clamp(146px, 25vw, 384px)",
        willChange: "transform, opacity",
        filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.12))"
      }}
      aria-hidden="true"
    >
      <div
        ref={bloomRef}
        className="relative w-full h-full flex items-center justify-center"
      >
        <picture>
          <img
            ref={imgRef}
            src="/assets/lily/lily-full.png"
            alt="Botanical Lily Bouquet"
            width={465}
            height={536}
            // @ts-expect-error - fetchpriority is valid HTML attribute
            fetchpriority="high"
            className="w-full h-full object-contain pointer-events-none"
            loading="eager"
          />
        </picture>
      </div>
    </div>
  )
}
