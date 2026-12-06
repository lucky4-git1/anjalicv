"use client";

import React from "react";
import TeamLanyardRail, { type LanyardMember } from "./ui/team-lanyard-rail";
import { Sparkles } from "lucide-react";

export const SKILLS_LANYARD_ITEMS: LanyardMember[] = [
  {
    id: "art-direction",
    name: "Art Direction",
    role: "Design · 99%",
    team: "Creative · Haute",
    tone: 2,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    bio: "Bespoke visual identities, editorial moodboards, and cohesive luxury campaign aesthetics.",
    tags: ["Visual Identity", "Moodboards", "Haute"],
    links: [{ label: "View Work", href: "#work" }],
  },
  {
    id: "viral-reels",
    name: "Viral Reels",
    role: "Motion · 98%",
    team: "Production · Reels",
    tone: 3,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    bio: "High-retention short-form pacing, rhythmic sound design, and hook-driven storytelling.",
    tags: ["CapCut Pro", "Premiere", "Reels"],
    links: [{ label: "Watch Reels", href: "#work" }],
  },
  {
    id: "growth-analytics",
    name: "Growth Strategy",
    role: "Analytics · 97%",
    team: "Strategy · Scale",
    tone: 4,
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80",
    bio: "Data-backed content calendars, retention audits, and audience conversion funnels.",
    tags: ["IG / TikTok", "KPIs", "Funnels"],
    links: [{ label: "Explore", href: "#work" }],
  },
  {
    id: "brand-copy",
    name: "Brand Storytelling",
    role: "Editorial · 96%",
    team: "Copy · Voice",
    tone: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    bio: "Distinctive brand voice, narrative hooks, and editorial captions that spark community.",
    tags: ["Copywriting", "Hooks", "Tone"],
    links: [{ label: "Read More", href: "#about" }],
  },
  {
    id: "feed-curation",
    name: "Feed Curation",
    role: "Aesthetics · 98%",
    team: "Design · Grid",
    tone: 2,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80",
    bio: "Color-graded Instagram grids, typography pairings, and tactile editorial layouts.",
    tags: ["Grid Design", "Lightroom", "Chic"],
    links: [{ label: "View Grid", href: "#work" }],
  },
  {
    id: "creator-collabs",
    name: "Creator Ops",
    role: "Partnerships · 95%",
    team: "Network · Talents",
    tone: 3,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    bio: "Influencer seeding, talent casting, and creator-led launch campaigns that feel organic.",
    tags: ["Influencers", "Casting", "Launches"],
    links: [{ label: "Connect", href: "#contact" }],
  },
  {
    id: "figma-systems",
    name: "Design Systems",
    role: "Tools · 94%",
    team: "Figma · Templates",
    tone: 4,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    bio: "Scalable social template kits, carousel systems, and interactive brand guidelines.",
    tags: ["Figma", "Motion UI", "Kits"],
    links: [{ label: "View Deck", href: "#work" }],
  },
  {
    id: "interactive-web",
    name: "Web & Motion",
    role: "Code · 92%",
    team: "Creative Tech",
    tone: 5,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    bio: "Interactive micro-sites, React & GSAP choreography, and tactile digital experiences.",
    tags: ["React", "GSAP", "WebGL"],
    links: [{ label: "Contact", href: "#contact" }],
  },
];

interface SkillsLanyardSectionProps {
  onOpenCvModal?: () => void;
}

export const SkillsLanyardSection: React.FC<SkillsLanyardSectionProps> = ({
  onOpenCvModal,
}) => {
  return (
    <section
      id="skills"
      className="relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw] min-h-[100dvh] flex items-center justify-center bg-[#893941] text-[#FFFEFA] py-12 sm:py-16 scroll-mt-20 overflow-hidden"
      style={
        {
          "--color-background": "#893941",
          "--color-foreground": "#FFFEFA",
          "--color-card": "#FFFEFA",
          "--color-card-foreground": "#211D1D",
          "--color-border": "rgba(137, 57, 65, 0.22)",
          "--color-muted": "#F5F3EC",
          "--color-muted-foreground": "#D4D994",
          "--color-ring": "#D4D994",
          "--color-chart-1": "#5A1E26",
          "--color-chart-2": "#CB7885",
          "--color-chart-3": "#D4D994",
          "--color-chart-4": "#5E6623",
          "--color-chart-5": "#B85666",
        } as React.CSSProperties
      }
      aria-label="Skills and Disciplines Interactive Lanyard Wall"
    >
      <style>{`
        #skills [data-face] {
          --color-muted-foreground: #5E6623;
        }
      `}</style>
      <div className="w-full max-w-[1540px] mx-auto px-2 sm:px-4">
        <TeamLanyardRail
          items={SKILLS_LANYARD_ITEMS}
          eyebrow="Creative Arsenal • Interactive Wall"
          heading="Skills & Disciplines"
          caption="Brush along the rail to inspect a skill, pull a badge down, or click to flip it."
          autoplay={true}
          interval={3000}
          maxCardWidth={164}
          labels={{
            flip: "Click or press Enter to flip skill badge",
            back: "Click again or press Esc to turn it back",
            show: "Show skill",
          }}
          className="bg-transparent"
          action={
            onOpenCvModal ? (
              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4D994] hover:bg-[#e1e6a8] px-6 py-2.5 text-xs sm:text-sm font-mono uppercase tracking-wider font-bold text-[#211D1D] shadow-lg outline-none transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FFFEFA]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#893941]" />
                <span>View Full CV &amp; Credentials</span>
              </button>
            ) : null
          }
        />
      </div>
    </section>
  );
};

export default SkillsLanyardSection;
