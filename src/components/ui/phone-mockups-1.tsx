import React from "react";
import {
  ImageItem,
  PhoneCarousel,
} from "@/components/ui/phone-mockups-1-utils/phone-carousel";

const exampleImages: ImageItem[] = [
  {
    src: "https://assets.solaceui.com/solaceui-Behance-screen.png",
    alt: "Behance campaign reel on iPhone",
    title: "Silk & Radiance",
    client: "Sérénité Beauty",
    // videoSrc: "/assets/reels/reel-1.mp4",
  },
  {
    src: "https://assets.solaceui.com/solaceui-Notion-screen.png",
    alt: "Notion brand playbook on iPhone",
    title: "Sculpted Touch",
    client: "L'Or Atelier",
    // videoSrc: "/assets/reels/reel-2.mp4",
  },
  {
    src: "https://assets.solaceui.com/solaceui-One-screen.png",
    alt: "Editorial lookbook reel on iPhone",
    title: "Atelier Céramique",
    client: "Studio Terre",
    // videoSrc: "/assets/reels/reel-3.mp4",
  },
  {
    src: "https://assets.solaceui.com/solaceui-Reddit-nj7hwh.png",
    alt: "Social community campaign on iPhone",
    title: "Sovereign Muse",
    client: "Komorebi Paris",
    // videoSrc: "/assets/reels/reel-4.mp4",
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    alt: "Luxury fashion motion reel on iPhone",
    title: "Velvet Monograph",
    client: "Maison Éclat",
    // videoSrc: "/assets/reels/reel-5.mp4",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    alt: "Portrait beauty reel on iPhone",
    title: "Golden Hour Edit",
    client: "Aura Botanica",
    // videoSrc: "/assets/reels/reel-6.mp4",
  },
];

export default function PhoneMockupBasic() {
  return <PhoneCarousel images={exampleImages} />;
}
