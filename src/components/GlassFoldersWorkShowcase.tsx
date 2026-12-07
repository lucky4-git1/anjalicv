"use client"

import React, { Suspense, lazy, useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Compass, X, ArrowUpRight, Eye } from "lucide-react"
import GlassFolder, { FolderFile, ArtRecipe } from "@/components/ui/glass-folder-cards"
import type { WorksWheelItem } from "@/components/ui/works-wheel"
import { LiquidButton } from "@/components/ui/liquid-button"

const WorksWheel = lazy(() => import("@/components/ui/works-wheel"))

const PINK_CARD_DESIGNS: Record<"blush" | "rose" | "petal" | "velvet", ArtRecipe> = {
  blush: {
    style: "marble",
    colors: ["#fff5f7", "#fbd3dc", "#f29fb1", "#cb7885", "#f9eae6"],
    scale: 0.72,
    warp: 2.1,
    angle: -0.45,
    gloss: 0.42,
    veins: 0.22,
  },
  rose: {
    style: "streak",
    colors: ["#ffeff3", "#f4b6c2", "#e08193", "#a84654", "#f9eae6"],
    scale: 0.68,
    warp: 1.6,
    angle: 0.52,
    gloss: 0.36,
    veins: 0.18,
  },
  petal: {
    style: "marble",
    colors: ["#fff8fa", "#f8cad4", "#e799aa", "#c26374", "#f5d6dd"],
    scale: 0.76,
    warp: 2.5,
    angle: 0.28,
    gloss: 0.48,
    veins: 0.28,
  },
  velvet: {
    style: "streak",
    colors: ["#ffeaf0", "#efabb9", "#cb7885", "#893941", "#f6cfd7"],
    scale: 0.65,
    warp: 1.9,
    angle: -0.65,
    gloss: 0.38,
    veins: 0.24,
  },
}

type CollectionKey = "construction" | "fashion" | "interiors" | "software"

const PINK_FOLDER_ART: Record<CollectionKey, ArtRecipe> = {
  construction: {
    style: "streak",
    colors: ["#fff4f6", "#f5cad2", "#cb7885", "#893941", "#f9eae6"],
    scale: 0.72,
    warp: 1.5,
    angle: -0.55,
    gloss: 0.28,
    veins: 0.15,
  },
  fashion: {
    style: "marble",
    colors: ["#f9eae6", "#e8a8b3", "#cb7885", "#893941", "#5a1e26"],
    scale: 0.68,
    warp: 2.6,
    angle: -0.4,
    gloss: 0.45,
    veins: 0.35,
  },
  interiors: {
    style: "streak",
    colors: ["#ffeff3", "#e295a2", "#cb7885", "#9e424e", "#f9eae6"],
    scale: 0.75,
    warp: 1.8,
    angle: 0.45,
    gloss: 0.32,
    veins: 0.2,
  },
  software: {
    style: "marble",
    colors: ["#fff4f6", "#e5a3af", "#cb7885", "#7a2c35", "#3d1218"],
    scale: 0.7,
    warp: 2.2,
    angle: 0.35,
    gloss: 0.38,
    veins: 0.28,
  },
}

export interface ShowcaseProject {
  id: string
  title: string
  folder: CollectionKey
  meta: string
  image: string
  client: string
  description: string
  metrics?: string
  tags: string[]
}

const COLLECTIONS: Record<
  CollectionKey,
  {
    name: string
    badge: string
    wheelLabel: string
    tone: "light" | "dark"
    art: "aurora" | "ember" | "verdant"
    seed: number
    files: FolderFile[]
    items: WorksWheelItem[]
  }
> = {
  construction: {
    name: "Construction",
    badge: "Infrastructure ✦",
    wheelLabel: "Construction",
    tone: "light",
    art: "aurora",
    seed: 3,
    files: [
      { name: "Construction 01", art: PINK_CARD_DESIGNS.blush },
      { name: "Construction 02", art: PINK_CARD_DESIGNS.rose },
      { name: "Construction 03", art: PINK_CARD_DESIGNS.petal },
      { name: "Construction 04", art: PINK_CARD_DESIGNS.velvet },
    ],
    items: [
      { title: "Construction 01", image: "/assets/archives/construction/1.jpg", href: "#construction-1" },
      { title: "Construction 02", image: "/assets/archives/construction/2.jpg", href: "#construction-2" },
      { title: "Construction 03", image: "/assets/archives/construction/3.jpg", href: "#construction-3" },
      { title: "Construction 04", image: "/assets/archives/construction/4.jpg", href: "#construction-4" },
      { title: "Construction 05", image: "/assets/archives/construction/5.jpg", href: "#construction-5" },
      { title: "Construction 06", image: "/assets/archives/construction/6.jpg", href: "#construction-6" },
      { title: "Construction 07", image: "/assets/archives/construction/7.jpg", href: "#construction-7" },
    ],
  },
  fashion: {
    name: "Fashion",
    badge: "Editorial Style ♡",
    wheelLabel: "Fashion",
    tone: "dark",
    art: "ember",
    seed: 11,
    files: [
      { name: "Fashion 01", art: PINK_CARD_DESIGNS.velvet },
      { name: "Fashion 02", art: PINK_CARD_DESIGNS.blush },
      { name: "Fashion 03", art: PINK_CARD_DESIGNS.rose },
      { name: "Fashion 04", art: PINK_CARD_DESIGNS.petal },
    ],
    items: [
      { title: "Fashion 01", image: "/assets/archives/fashion/1.jpg", href: "#fashion-1" },
      { title: "Fashion 02", image: "/assets/archives/fashion/2.jpg", href: "#fashion-2" },
      { title: "Fashion 03", image: "/assets/archives/fashion/3.jpg", href: "#fashion-3" },
      { title: "Fashion 04", image: "/assets/archives/fashion/4.jpg", href: "#fashion-4" },
    ],
  },
  interiors: {
    name: "Interiors",
    badge: "Spatial Design ✿",
    wheelLabel: "Interiors",
    tone: "light",
    art: "verdant",
    seed: 19,
    files: [
      { name: "Interiors 01", art: PINK_CARD_DESIGNS.rose },
      { name: "Interiors 02", art: PINK_CARD_DESIGNS.petal },
      { name: "Interiors 03", art: PINK_CARD_DESIGNS.blush },
      { name: "Interiors 04", art: PINK_CARD_DESIGNS.velvet },
    ],
    items: [
      { title: "Interiors 01", image: "/assets/archives/interiors/1.jpg", href: "#interiors-1" },
      { title: "Interiors 02", image: "/assets/archives/interiors/2.jpg", href: "#interiors-2" },
      { title: "Interiors 03", image: "/assets/archives/interiors/3.jpg", href: "#interiors-3" },
      { title: "Interiors 04", image: "/assets/archives/interiors/4.jpg", href: "#interiors-4" },
      { title: "Interiors 05", image: "/assets/archives/interiors/5.jpg", href: "#interiors-5" },
      { title: "Interiors 06", image: "/assets/archives/interiors/6.jpg", href: "#interiors-6" },
      { title: "Interiors 07", image: "/assets/archives/interiors/7.jpg", href: "#interiors-7" },
      { title: "Interiors 08", image: "/assets/archives/interiors/8.jpg", href: "#interiors-8" },
      { title: "Interiors 09", image: "/assets/archives/interiors/9.png", href: "#interiors-9" },
    ],
  },
  software: {
    name: "Software",
    badge: "Digital Product ⚡",
    wheelLabel: "Software",
    tone: "dark",
    art: "ember",
    seed: 27,
    files: [
      { name: "Software 01", art: PINK_CARD_DESIGNS.petal },
      { name: "Software 02", art: PINK_CARD_DESIGNS.velvet },
      { name: "Software 03", art: PINK_CARD_DESIGNS.blush },
      { name: "Software 04", art: PINK_CARD_DESIGNS.rose },
    ],
    items: [
      { title: "Software 01", image: "/assets/archives/software/1.jpg", href: "#software-1" },
      { title: "Software 02", image: "/assets/archives/software/2.jpg", href: "#software-2" },
      { title: "Software 03", image: "/assets/archives/software/3.jpg", href: "#software-3" },
      { title: "Software 04", image: "/assets/archives/software/4.jpg", href: "#software-4" },
      { title: "Software 05", image: "/assets/archives/software/5.jpg", href: "#software-5" },
    ],
  },
}

interface GlassFoldersWorkShowcaseProps {
  onSelectProject?: (item: WorksWheelItem) => void
}

export const GlassFoldersWorkShowcase: React.FC<GlassFoldersWorkShowcaseProps> = ({
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<CollectionKey>("construction")
  const [openFolder, setOpenFolder] = useState<CollectionKey | null>("construction")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [wheelActiveIndex, setWheelActiveIndex] = useState<number | undefined>(undefined)

  const activeCollection = COLLECTIONS[activeTab]

  // Lock body scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.overflow = ""
      return
    }
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isModalOpen])

  // Clicking a folder: opens the folder AND launches the 3D Works Wheel Modal!
  const handleFolderClick = (key: CollectionKey) => {
    setActiveTab(key)
    setOpenFolder(key)
    setWheelActiveIndex(0)
    setIsModalOpen(true)
  }

  // Clicking a file inside the folder: opens modal directly spun to that card!
  const handleFileClick = (key: CollectionKey, index: number) => {
    setActiveTab(key)
    setOpenFolder(key)
    setWheelActiveIndex(index)
    setIsModalOpen(true)
  }

  return (
    <div className="relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw] bg-[rgb(137,57,65)] text-[#F5F3EC] min-h-[100dvh] flex flex-col justify-center py-16 sm:py-24 overflow-hidden">
      {/* ── FULL-BLEED DOTTED MATRIX DESK PATTERN (EDGE TO EDGE) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.20]"
        style={{
          backgroundImage: "radial-gradient(#D4D994 1.25px, transparent 1.45px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Decorative ambient lighting */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-[#5A1E26]/40 blur-[64px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 rounded-full bg-[#CB7885]/25 blur-[64px] pointer-events-none" />

      {/* ── CENTERED EDITORIAL CONTAINER ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* ── SINGLE CENTERED HEADLINE (CLEAN MINIMALIST EDITORIAL) ── */}
        <div className="text-center mb-24 md:mb-16">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#FFFEFA] font-normal tracking-wide">
            Curated Campaign Archives
          </h3>
        </div>

        {/* ── ROW OF 4 CLICKABLE GLASS FOLDERS ON THE DOTTED DESK ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-6 justify-items-center items-end py-6">
          {/* FOLDER 1: Construction */}
          <div
            className={`flex flex-col items-center transition-all duration-300 cursor-pointer ${
              activeTab === "construction" ? "scale-105" : "opacity-85 hover:opacity-100 hover:scale-[1.02]"
            }`}
            onClick={() => handleFolderClick("construction")}
          >
            <GlassFolder
              label="Construction"
              meta="7 Projects"
              tone="pink"
              art={PINK_FOLDER_ART.construction}
              seed={3}
              width={265}
              open={openFolder === "construction"}
              onOpenChange={(isOpen) => {
                if (isOpen) handleFolderClick("construction")
                else if (openFolder === "construction") setOpenFolder(null)
              }}
              files={COLLECTIONS.construction.files}
              hideFileLabels
              onFileSelect={(_, idx) => handleFileClick("construction", idx)}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleFolderClick("construction")
              }}
              className="mt-4 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer bg-[#D4D994] text-[#211D1D] font-bold shadow-lg hover:bg-[#c3c87e] active:scale-95"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Open 3D Construction Wheel ✦</span>
            </button>
          </div>

          {/* FOLDER 2: Fashion */}
          <div
            className={`flex flex-col items-center transition-all duration-300 cursor-pointer ${
              activeTab === "fashion" ? "scale-105" : "opacity-85 hover:opacity-100 hover:scale-[1.02]"
            }`}
            onClick={() => handleFolderClick("fashion")}
          >
            <GlassFolder
              label="Fashion"
              meta="4 Projects"
              tone="pink"
              art={PINK_FOLDER_ART.fashion}
              seed={11}
              width={265}
              action="more"
              open={openFolder === "fashion"}
              onOpenChange={(isOpen) => {
                if (isOpen) handleFolderClick("fashion")
                else if (openFolder === "fashion") setOpenFolder(null)
              }}
              files={COLLECTIONS.fashion.files}
              hideFileLabels
              onFileSelect={(_, idx) => handleFileClick("fashion", idx)}
              menu={[
                { label: "Open 3D Wheel", onSelect: () => handleFolderClick("fashion") },
                { label: "Share Collection" },
              ]}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleFolderClick("fashion")
              }}
              className="mt-4 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer bg-[#CB7885] text-white font-bold shadow-lg hover:bg-[#b56572] active:scale-95"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Open 3D Fashion Wheel ✦</span>
            </button>
          </div>

          {/* FOLDER 3: Interiors */}
          <div
            className={`flex flex-col items-center transition-all duration-300 cursor-pointer ${
              activeTab === "interiors" ? "scale-105" : "opacity-85 hover:opacity-100 hover:scale-[1.02]"
            }`}
            onClick={() => handleFolderClick("interiors")}
          >
            <GlassFolder
              label="Interiors"
              meta="9 Projects"
              tone="pink"
              art={PINK_FOLDER_ART.interiors}
              seed={19}
              width={265}
              action="add"
              open={openFolder === "interiors"}
              onOpenChange={(isOpen) => {
                if (isOpen) handleFolderClick("interiors")
                else if (openFolder === "interiors") setOpenFolder(null)
              }}
              files={COLLECTIONS.interiors.files}
              hideFileLabels
              onFileSelect={(_, idx) => handleFileClick("interiors", idx)}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleFolderClick("interiors")
              }}
              className="mt-4 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer bg-[#D4D994] text-[#211D1D] font-bold shadow-lg hover:bg-[#c3c87e] active:scale-95"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Open 3D Interiors Wheel ✦</span>
            </button>
          </div>

          {/* FOLDER 4: Software */}
          <div
            className={`flex flex-col items-center transition-all duration-300 cursor-pointer ${
              activeTab === "software" ? "scale-105" : "opacity-85 hover:opacity-100 hover:scale-[1.02]"
            }`}
            onClick={() => handleFolderClick("software")}
          >
            <GlassFolder
              label="Software"
              meta="5 Projects"
              tone="pink"
              art={PINK_FOLDER_ART.software}
              seed={27}
              width={265}
              action="more"
              open={openFolder === "software"}
              onOpenChange={(isOpen) => {
                if (isOpen) handleFolderClick("software")
                else if (openFolder === "software") setOpenFolder(null)
              }}
              files={COLLECTIONS.software.files}
              hideFileLabels
              onFileSelect={(_, idx) => handleFileClick("software", idx)}
              menu={[
                { label: "Open 3D Wheel", onSelect: () => handleFolderClick("software") },
                { label: "Share Collection" },
              ]}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleFolderClick("software")
              }}
              className="mt-4 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer bg-[#CB7885] text-white font-bold shadow-lg hover:bg-[#b56572] active:scale-95"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Open 3D Software Wheel ✦</span>
            </button>
          </div>
        </div>

        {/* Helpful Hint Pill */}
        <div className="flex items-center justify-center my-6">
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#D4D994] bg-black/50 px-5 py-2 rounded-full border border-white/10 shadow-md">
            Click any folder or button to launch the 3D Work Drum Modal
          </p>
        </div>
      </div>

      {/* ── COMPLETE FULL-SCREEN 3D WORKS WHEEL MODAL OVERLAY (PORTALED TO BODY) ── */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[999999] w-screen h-screen bg-[#F9EAE6] text-[#211D1D] flex flex-col overflow-hidden"
              >
                {/* Full-bleed dotted desk pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage: "radial-gradient(#893941 1.25px, transparent 1.45px)",
                    backgroundSize: "22px 22px",
                  }}
                />

                {/* Ambient glow */}
                <div className="absolute top-1/3 -right-36 w-[36rem] h-[36rem] rounded-full bg-[#CB7885]/20 blur-[160px] pointer-events-none" />
                <div className="absolute bottom-1/3 -left-36 w-[36rem] h-[36rem] rounded-full bg-[#D4D994]/25 blur-[160px] pointer-events-none" />

                {/* ── SLEEK FULLY RESPONSIVE MODAL NAVBAR WITH LIQUID BUTTONS ── */}
                <header className="relative z-30 px-3 sm:px-8 py-2.5 sm:py-3.5 border-b border-[#893941]/15 bg-[#F9EAE6]/90 backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-4 shadow-[0_10px_30px_rgba(137,57,65,0.08)] shrink-0">
                  <div className="flex items-center justify-between w-full md:w-auto gap-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#893941] px-2.5 py-1 rounded-full bg-[#CB7885]/15 border border-[#893941]/25 font-semibold hidden sm:inline-block">
                        Archive
                      </span>
                      <div>
                        <h3 className="font-serif text-sm sm:text-base md:text-lg font-medium text-[#211D1D] tracking-wide leading-tight">
                          Active Drum: <span className="text-[#893941]">{activeCollection.name}</span>
                        </h3>
                        <p className="font-sans text-[10px] sm:text-xs text-[#5A4246] mt-0.5">
                          {activeCollection.items.length} Curated Works • Drag or scroll drum wheel
                        </p>
                      </div>
                    </div>

                    {/* Mobile Close Button (Top right on mobile) */}
                    <div className="md:hidden">
                      <LiquidButton
                        size="sm"
                        variant="destructive"
                        onClick={() => setIsModalOpen(false)}
                        className="rounded-full px-3 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-mono text-xs uppercase tracking-wider font-extrabold shadow-md border border-red-300/80 cursor-pointer flex items-center gap-1 active:scale-95"
                        aria-label="Close Full Screen 3D Drum"
                      >
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Close</span>
                      </LiquidButton>
                    </div>
                  </div>

                  {/* Center: Liquid Glass Button Navigation Bar */}
                  <nav className="flex items-center gap-1 sm:gap-2.5 p-1 rounded-full bg-[#893941]/10 border border-[#893941]/15 backdrop-blur-md shadow-inner overflow-x-auto max-w-full">
                    {(["construction", "fashion", "interiors", "software"] as const).map((key) => {
                      const col = COLLECTIONS[key]
                      const isActive = activeTab === key
                      return (
                        <LiquidButton
                          key={key}
                          size="sm"
                          onClick={() => {
                            setActiveTab(key)
                            setOpenFolder(key)
                            setWheelActiveIndex(0)
                          }}
                          className={`rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-mono tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                            isActive
                              ? "text-[#FFFEFA] font-bold shadow-[0_4px_16px_rgba(137,57,65,0.28)] border border-[#893941] bg-[#893941] scale-[1.02]"
                              : "text-[#4A2529] hover:text-[#211D1D] border border-[#893941]/15 hover:bg-[#CB7885]/15"
                          }`}
                        >
                          <span>{col.wheelLabel}</span>
                        </LiquidButton>
                      )
                    })}
                  </nav>

                  {/* Desktop Close Button */}
                  <div className="hidden md:block">
                    <LiquidButton
                      size="sm"
                      variant="destructive"
                      onClick={() => setIsModalOpen(false)}
                      className="rounded-full px-4 sm:px-6 py-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-extrabold shadow-[0_4px_25px_rgba(220,38,38,0.45)] hover:shadow-[0_6px_30px_rgba(220,38,38,0.65)] border-2 border-red-300/80 cursor-pointer flex items-center gap-2 active:scale-95 transition-all"
                      aria-label="Close Full Screen 3D Drum"
                    >
                      <X className="w-4 h-4 stroke-[2.5]" />
                      <span>Close</span>
                      <span className="text-[10px] opacity-80 font-mono hidden sm:inline">(ESC)</span>
                    </LiquidButton>
                  </div>
                </header>

                {/* 3D Works Wheel Stage — Fills the entire rest of the screen */}
                <div className="relative z-10 flex-1 w-full h-[calc(100vh-68px)] overflow-hidden bg-gradient-to-b from-[#F9EAE6]/85 via-[#F5E0DA]/90 to-[#F9EAE6]/85">
                  <Suspense fallback={<div className="size-full bg-[#F9EAE6]" />}>
                    <WorksWheel
                      key={activeTab}
                      items={activeCollection.items}
                      label={activeCollection.wheelLabel}
                      action="View"
                      activeIndex={wheelActiveIndex}
                      className="bg-transparent text-[#211D1D]"
                      onItemSelect={(item) => {
                        if (onSelectProject) {
                          onSelectProject(item)
                        }
                      }}
                    />
                  </Suspense>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}

export default GlassFoldersWorkShowcase
