import React, { Suspense, lazy, useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { motion } from "framer-motion"
import {
  Mail,
  Copy,
  Check,
  Send,
  Sparkles,
  X,
  Heart,
  Palette,
  Layers,
  Code2,
  Wand2,
  Star,
  Zap,
  Bookmark,
  Play
} from "lucide-react"
import confetti from "canvas-confetti"
import { PORTFOLIO_DATA } from "../data/portfolioData"
import type { WorksWheelItem } from "./ui/works-wheel"

const GlassFoldersWorkShowcase = lazy(() =>
  import("./GlassFoldersWorkShowcase").then((m) => ({
    default: m.GlassFoldersWorkShowcase,
  }))
)
const PhoneMockupBasic = lazy(() => import("./ui/phone-mockups-1"))
const RotatingPhonesShowcase = lazy(() => import("./RotatingPhonesShowcase"))
const KoiPondContactSection = lazy(() =>
  import("./KoiPondContactSection").then((m) => ({
    default: m.KoiPondContactSection,
  }))
)
const AboutSideLily = lazy(() =>
  import("./AboutSideLily").then((m) => ({
    default: m.AboutSideLily,
  }))
)
const SkillsLanyardSection = lazy(() =>
  import("./SkillsLanyardSection").then((m) => ({
    default: m.SkillsLanyardSection,
  }))
)

export interface WorkSample {
  id: string
  title: string
  client: string
  category: string
  views: string
  reach: string
  shares: string
  image: string
  description: string
  tags: string[]
}

export const WORK_SAMPLES: WorkSample[] = [
  {
    id: "sample-1",
    title: "Aura Silk Elixir",
    client: "Maison Botanique",
    category: "Luxury Skincare Campaign",
    views: "2.8M",
    reach: "1.4M",
    shares: "128K",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    description: "Multi-sensory skincare macro visual reel capturing silk texture, organic serum droplets, and botanical radiance. Directed for high-conversion organic social engagement.",
    tags: ["Art Direction", "Macro Texture", "Viral Reel"]
  },
  {
    id: "sample-2",
    title: "Sculpted Touch",
    client: "L'Or Atelier",
    category: "Haute Jewelry & Rituals",
    views: "3.4M",
    reach: "1.9M",
    shares: "174K",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    description: "Tactile editorial hand choreography highlighting gold vermeil rings and bespoke craftsmanship with ambient sunlight and warm linen tones.",
    tags: ["Jewelry Styling", "Hand Choreography", "Editorial"]
  },
  {
    id: "sample-3",
    title: "Atelier Céramique",
    client: "Studio Terre",
    category: "Artisanal Craft Process",
    views: "1.6M",
    reach: "980K",
    shares: "86K",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80",
    description: "Hypnotic wheel-throwing ceramics documentation exploring raw clay tactile physics, gentle water droplets, and artisanal stoneware forms.",
    tags: ["Process Reel", "Artisanal", "Sound Design"]
  },
  {
    id: "sample-4",
    title: "Sovereign Muse",
    client: "Komorebi Paris",
    category: "Fashion Monograph Lookbook",
    views: "4.2M",
    reach: "2.3M",
    shares: "245K",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    description: "Close-up cinematic beauty monologues and fluid camera movement authoring bespoke brand personality across TikTok and Instagram Reels.",
    tags: ["Campaign Direction", "Talent Casting", "Motion Editorial"]
  }
]

interface CuteSkill {
  name: string
  category: "design" | "tools" | "tech"
  badge: string
  icon: React.ComponentType<{ className?: string }>
  affinity: string
  cuteTag: string
}

const CUTE_SKILLS: CuteSkill[] = [
  // Design Expertise
  {
    name: "Editorial Art Direction",
    category: "design",
    badge: "Haute",
    icon: Palette,
    affinity: "99%",
    cuteTag: "Curated ✿"
  },
  {
    name: "Haute Couture Brand Identity",
    category: "design",
    badge: "Luxury",
    icon: Sparkles,
    affinity: "98%",
    cuteTag: "Obsessed ♡"
  },
  {
    name: "Typography & Micro-Hierarchy",
    category: "design",
    badge: "Type",
    icon: Bookmark,
    affinity: "96%",
    cuteTag: "Pixel-Pure ✦"
  },
  {
    name: "Spatial Layout & Print Monographs",
    category: "design",
    badge: "Monograph",
    icon: Layers,
    affinity: "94%",
    cuteTag: "Tactile ⋆"
  },
  {
    name: "Design Systems & Token Architecture",
    category: "design",
    badge: "Systems",
    icon: Wand2,
    affinity: "97%",
    cuteTag: "DesignOps ⚙"
  },
  {
    name: "Creative Campaign Direction",
    category: "design",
    badge: "Campaign",
    icon: Star,
    affinity: "95%",
    cuteTag: "Couture ✧"
  },

  // Creative Tools
  {
    name: "Figma / FigJam (Master)",
    category: "tools",
    badge: "Master ✦",
    icon: Palette,
    affinity: "100%",
    cuteTag: "Daily Driver ♡"
  },
  {
    name: "Adobe InDesign & Illustrator",
    category: "tools",
    badge: "Vector",
    icon: Wand2,
    affinity: "97%",
    cuteTag: "Vector Art ✿"
  },
  {
    name: "Adobe Photoshop & After Effects",
    category: "tools",
    badge: "Motion",
    icon: Sparkles,
    affinity: "95%",
    cuteTag: "Keyframes ✧"
  },
  {
    name: "Blender 3D Modeling",
    category: "tools",
    badge: "3D Craft",
    icon: Layers,
    affinity: "90%",
    cuteTag: "Sculpting ✦"
  },
  {
    name: "Glyphs (Type Design)",
    category: "tools",
    badge: "Kerning",
    icon: Bookmark,
    affinity: "92%",
    cuteTag: "Bespoke ⋆"
  },
  {
    name: "Cinema 4D / Octane",
    category: "tools",
    badge: "Render",
    icon: Star,
    affinity: "89%",
    cuteTag: "Raytraced ☼"
  },

  // Technical Capabilities
  {
    name: "WebGL & Three.js Shaders",
    category: "tech",
    badge: "GLSL",
    icon: Zap,
    affinity: "93%",
    cuteTag: "Realtime ⚡"
  },
  {
    name: "React / TypeScript / Next.js",
    category: "tech",
    badge: "Modern Web",
    icon: Code2,
    affinity: "99%",
    cuteTag: "Engineered ✦"
  },
  {
    name: "Tailwind CSS Architecture",
    category: "tech",
    badge: "Styling",
    icon: Palette,
    affinity: "99%",
    cuteTag: "Utility Art ✿"
  },
  {
    name: "GSAP ScrollTrigger Animation",
    category: "tech",
    badge: "Motion",
    icon: Sparkles,
    affinity: "98%",
    cuteTag: "Silk Scrub ♡"
  },
  {
    name: "HTML5 Canvas & SVG Rendering",
    category: "tech",
    badge: "Canvas",
    icon: Layers,
    affinity: "95%",
    cuteTag: "Math & Art ✧"
  },
  {
    name: "WCAG AAA Accessibility",
    category: "tech",
    badge: "Universal",
    icon: Check,
    affinity: "99%",
    cuteTag: "Inclusive ⋆"
  }
]

const ABOUT_BODY_TEXT =
  "I craft viral Reels, aesthetic feeds, and data-driven growth strategies that elevate brand presence across Instagram, TikTok, and YouTube. Blending trend forecasting with creative direction, I produce captivating multi-platform content that drives genuine engagement and converts views into community."

const AboutTypingText: React.FC<{ bio: string }> = ({ bio }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const [bioCount, setBioCount] = useState(0)
  const [bodyCount, setBodyCount] = useState(0)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBioCount(bio.length)
      setBodyCount(ABOUT_BODY_TEXT.length)
      setStarted(true)
      return
    }
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [bio.length])

  useEffect(() => {
    if (!started) return
    if (bioCount < bio.length) {
      const id = window.setTimeout(() => setBioCount((c) => c + 1), 16)
      return () => window.clearTimeout(id)
    }
    if (bodyCount < ABOUT_BODY_TEXT.length) {
      const id = window.setTimeout(() => setBodyCount((c) => c + 2), 14)
      return () => window.clearTimeout(id)
    }
  }, [started, bioCount, bodyCount, bio.length])

  const typingBio = started && bioCount < bio.length
  const typingBody = started && bioCount >= bio.length && bodyCount < ABOUT_BODY_TEXT.length

  return (
    <div
      ref={containerRef}
      className="sm:col-span-7 lg:col-span-5 space-y-4 sm:space-y-5 font-serif text-[#211D1D] text-center sm:text-left"
    >
      <p className="relative text-xl sm:text-2xl lg:text-[28px] font-normal italic text-[#893941] leading-[1.3] tracking-tight">
        <span aria-hidden="true" className="opacity-0 select-none">
          {bio}
        </span>
        <span className="sr-only">{bio}</span>
        <span aria-hidden="true" className="absolute inset-0">
          {bio.slice(0, bioCount)}
          {typingBio && (
            <span className="inline-block w-[2px] h-[0.95em] bg-[#893941] animate-pulse align-middle ml-0.5" />
          )}
        </span>
      </p>

      <p className="relative text-base sm:text-lg lg:text-[20px] font-light text-[#211D1D]/95 leading-relaxed tracking-wide">
        <span aria-hidden="true" className="opacity-0 select-none">
          {ABOUT_BODY_TEXT}
        </span>
        <span className="sr-only">{ABOUT_BODY_TEXT}</span>
        <span aria-hidden="true" className="absolute inset-0">
          {ABOUT_BODY_TEXT.slice(0, bodyCount)}
          {typingBody && (
            <span className="inline-block w-[2px] h-[0.95em] bg-[#893941] animate-pulse align-middle ml-0.5" />
          )}
        </span>
      </p>
    </div>
  )
}

interface EditorialPortfolioBoardProps {
  onOpenCvModal: () => void
  onOpenContactModal: () => void
}

export const EditorialPortfolioBoard: React.FC<EditorialPortfolioBoardProps> = ({
  onOpenCvModal,
  onOpenContactModal,
}) => {
  const { personal } = PORTFOLIO_DATA

  const [selectedSample, setSelectedSample] = useState<WorkSample | null>(null)
  const [copied, setCopied] = useState(false)
  const [flowerLanded, setFlowerLanded] = useState(false)
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  )

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const onFlowerLanded = () => setFlowerLanded(true)
    const onFlowerUnlanded = () => setFlowerLanded(false)
    window.addEventListener("flower-landed", onFlowerLanded)
    window.addEventListener("flower-unlanded", onFlowerUnlanded)

    const handleScroll = () => {
      const anchor = document.getElementById("portrait-flower-anchor")
      if (anchor) {
        const rect = anchor.getBoundingClientRect()
        setFlowerLanded(rect.top <= window.innerHeight * 0.62)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("flower-landed", onFlowerLanded)
      window.removeEventListener("flower-unlanded", onFlowerUnlanded)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])
  const [activeSkillTab, setActiveSkillTab] = useState<"all" | "design" | "tools" | "tech">("all")
  const [likedSkills, setLikedSkills] = useState<Record<string, boolean>>({
    "Editorial Art Direction": true,
    "Figma / FigJam (Master)": true,
    "React / TypeScript / Next.js": true
  })

  const handleLikeSkill = (name: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const willLike = !likedSkills[name]
    setLikedSkills((prev) => ({ ...prev, [name]: willLike }))
    if (willLike) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
      const x = (rect.left + rect.width / 2) / window.innerWidth
      const y = (rect.top + rect.height / 2) / window.innerHeight
      confetti({
        particleCount: 22,
        spread: 45,
        origin: { x, y },
        colors: ["#CB7885", "#D4D994", "#FDE8EC", "#FFB6C1"]
      })
    }
  }

  const filteredSkills =
    activeSkillTab === "all"
      ? CUTE_SKILLS
      : CUTE_SKILLS.filter((s) => s.category === activeSkillTab)

  const likedCount = Object.values(likedSkills).filter(Boolean).length

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 },
      colors: ["#CB7885", "#893941", "#D4D994", "#F5F3EC"],
    })
    setTimeout(() => setCopied(false), 2200)
  }

  const handleShowcaseSelect = (item: WorksWheelItem) => {
    const found = WORK_SAMPLES.find(
      (s) => s.title.toLowerCase() === item.title.toLowerCase()
    )
    if (found) {
      setSelectedSample(found)
    } else {
      setSelectedSample({
        id: item.title.toLowerCase().replace(/\s+/g, "-"),
        title: item.title,
        client: "Luxury Editorial Brand",
        category: "Social Campaign & 3D Wheel Reel",
        views: "3.8M",
        reach: "1.9M",
        shares: "98K",
        image: item.image,
        description: `Bespoke social media direction, visual storytelling, and high-conversion aesthetic reel production for ${item.title}. Engineered to captivate audiences and drive viral engagement.`,
        tags: ["Social Media", "Art Direction", "Viral Reel", "Editorial Stills"]
      })
    }
  }

  return (
    <div id="portfolio-board" className="relative bg-[#F9EAE6] pt-16 md:pt-24 pb-0 text-[#211D1D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12 md:space-y-16">

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 2: ABOUT ME (100VH) — 90% WIDTH CARD WITH PORTRAIT, TEXT & LILY
        ════════════════════════════════════════════════════════════════════ */}
        <section
          id="about"
          className="relative left-1/2 -translate-x-1/2 w-[92vw] sm:w-[90vw] max-w-[1600px] flex items-center py-3 sm:py-4 scroll-mt-20"
        >
          {/* PANEL 2: ABOUT ME + PROFILE + LILY — 90% Width Dusty Rose Editorial Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full rounded-2xl sm:rounded-3xl bg-[#CB7885] text-[#211D1D] p-4 sm:p-6 lg:p-7 flex flex-col justify-center shadow-[0_12px_40px_rgba(0,0,0,0.12)] relative overflow-hidden border border-[#D4D994]/30 will-change-transform"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-center text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#893941] leading-none mb-3 sm:mb-4"
              >
                ABOUT ME
              </motion.h2>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
                {/* Portrait Image Frame — Target landing point for the traveling hero flower */}
                <motion.div
                  id="about-portrait-card"
                  initial={{ opacity: 0, y: 22, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative sm:col-span-5 lg:col-span-3 rounded-2xl border-2 transition-colors duration-700 bg-[#F5F3EC] shadow-md group max-w-[190px] sm:max-w-[215px] lg:max-w-[235px] w-full mx-auto will-change-transform ${
                    flowerLanded
                      ? "border-[#D4D994] shadow-[0_12px_40px_rgba(212,217,148,0.35)] ring-2 ring-[#D4D994]/40"
                      : "border-[#893941]/20 hover:border-[#D4D994]"
                  }`}
                >
                  {/* Landing anchor & physically locked docked flower on top-right of portrait */}
                  <div
                    id="portrait-flower-anchor"
                    className="absolute -top-3 -right-3 w-6 h-6 pointer-events-none z-30"
                    aria-hidden="true"
                  >
                    <img
                      src="/assets/lily/lily-full.png"
                      alt=""
                      className="pointer-events-none select-none object-contain transition-opacity duration-150"
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "clamp(128px, 22vw, 336px)",
                        height: "clamp(146px, 25vw, 384px)",
                        maxWidth: "none",
                        transform: "translate(-50%, -50%) scale(0.24) rotate(-26deg)",
                        filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.12))",
                        opacity: flowerLanded ? 1 : 0,
                      }}
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden relative">
                    <img
                      id="about-portrait-img"
                      src="/assets/anjali-rajput.png"
                      alt="Anjali Rajput — Social Media Manager"
                      loading="eager"
                      // @ts-expect-error - fetchpriority is valid HTML attribute
                      fetchpriority="high"
                      decoding="async"
                      className={`w-full aspect-[3/4] object-cover object-top transition-all duration-1000 ease-out ${
                        flowerLanded
                          ? "grayscale-0 contrast-100 saturate-105 scale-[1.01]"
                          : "grayscale contrast-115 hover:grayscale-0"
                      }`}
                    />

                    {/* Shimmer / bloom sheen on landing */}
                    {flowerLanded && (
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none animate-pulse" />
                    )}

                    <div className="py-3 px-3 bg-[#F5F3EC] text-center border-t border-[#893941]/10">
                      <span className="text-sm sm:text-base font-serif uppercase tracking-wider text-[#893941] font-bold flex items-center justify-center gap-1.5">
                        Anjali Rajput
                        {flowerLanded && (
                          <span className="text-[#CB7885] animate-bounce text-sm">✿</span>
                        )}
                      </span>
                      <span className="text-xs sm:text-[13px] font-sans font-medium text-[#5E6623] mt-0.5 block tracking-wide">
                        Social Media Manager
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Personal Intro & Philosophy */}
                <AboutTypingText bio={personal.bio} />

                {/* Interactive WebGL Point-Line Lily inside the About Me card beside the text (desktop only) */}
                {isDesktop && (
                  <div className="hidden lg:flex lg:col-span-4 h-[430px] w-full relative items-center justify-center">
                    <Suspense fallback={null}>
                      <AboutSideLily />
                    </Suspense>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 2B: SKILLS & DISCIPLINES INTERACTIVE LANYARD WALL
        ════════════════════════════════════════════════════════════════════ */}
        <Suspense fallback={<div className="min-h-[100dvh] bg-[#893941]" />}>
          <SkillsLanyardSection onOpenCvModal={onOpenCvModal} />
        </Suspense>


        {/* ════════════════════════════════════════════════════════════════════
            SECTION 3: WORK SAMPLE (MATCHES REFERENCE WITH 4 PHONE MODELS)
        ════════════════════════════════════════════════════════════════════ */}
        <section id="work" className="scroll-mt-24">
          <div className="min-h-[100dvh] flex flex-col justify-center py-12">
          {/* Section Header: Matching Reference Screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#893941] font-normal tracking-wide">
              Work Sample
            </h2>
          </motion.div>

          {/* Interactive 4-Up Scrollable Video Phone Showcase */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <Suspense fallback={<div className="min-h-[520px]" />}>
              <PhoneMockupBasic />
            </Suspense>
          </div>
          </div>

          {/* Archival Glass Folders & 3D Works Wheel Showcase */}
          <Suspense fallback={<div className="min-h-[100dvh] bg-[rgb(137,57,65)]" />}>
            <GlassFoldersWorkShowcase onSelectProject={handleShowcaseSelect} />
          </Suspense>

          {/* 3 Rotating Phones Showcase */}
          <Suspense fallback={<div className="min-h-[100dvh] bg-[#F9EAE6]" />}>
            <RotatingPhonesShowcase />
          </Suspense>
        </section>





        {/* ════════════════════════════════════════════════════════════════════
            SECTION 8: INTERACTIVE 3D KOI POND CONTACT SECTION
        ════════════════════════════════════════════════════════════════════ */}
        <Suspense fallback={<div className="h-[100svh] bg-[#0d3333]" />}>
          <KoiPondContactSection
            email={personal.email}
            fullName={personal.fullName}
            onOpenContactModal={onOpenContactModal}
          />
        </Suspense>

      </div>

      {/* ── WORK SAMPLE DETAIL MODAL ── */}
      {selectedSample &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
            onClick={() => setSelectedSample(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F5F3EC] text-[#211D1D] border-2 border-[#893941] rounded-2xl p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedSample(null)}
                className="absolute top-5 right-5 p-1.5 rounded-lg border border-[#893941]/30 text-[#893941] hover:bg-[#893941]/10 cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <span className="text-[10px] font-mono uppercase text-[#893941] font-bold">
                  {selectedSample.client} • {selectedSample.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#893941] mt-0.5">
                  {selectedSample.title}
                </h3>
              </div>

              <div className="w-full max-h-[52vh] rounded-xl overflow-hidden border border-[#893941]/20 mb-6 bg-[#F9EAE6] flex items-center justify-center">
                <img
                  src={selectedSample.image}
                  alt={selectedSample.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-h-[52vh] object-contain"
                />
              </div>

            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-white border border-[#893941]/15 mb-6 text-xs font-mono text-center">
              <div>
                <span className="text-[10px] uppercase text-[#893941] font-bold block">Total Views</span>
                <span className="text-[#211D1D] font-bold text-sm sm:text-base">{selectedSample.views}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#893941] font-bold block">Account Reach</span>
                <span className="text-[#5E6623] font-bold text-sm sm:text-base">{selectedSample.reach}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#893941] font-bold block">Saves & Shares</span>
                <span className="text-[#893941] font-bold text-sm sm:text-base">{selectedSample.shares}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6 text-xs text-[#211D1D] font-sans leading-relaxed">
              <div>
                <h4 className="text-xs font-semibold text-[#893941] uppercase font-mono tracking-wider mb-1">
                  Social Media Strategy & Reel Concept
                </h4>
                <p className="text-sm leading-relaxed text-[#211D1D]/85">{selectedSample.description}</p>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase text-[#893941] font-bold block mb-2">Campaign Focus & Tags</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSample.tags.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-[#CB7885]/20 border border-[#893941]/20 text-[10px] font-mono text-[#893941] font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
