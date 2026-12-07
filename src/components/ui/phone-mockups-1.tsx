import React from "react";
import {
  ImageItem,
  PhoneCarousel,
} from "@/components/ui/phone-mockups-1-utils/phone-carousel";

const exampleImages: ImageItem[] = [
  {
    alt: "Silk & Radiance campaign reel on iPhone",
    title: "Silk & Radiance",
    client: "Sérénité Beauty",
    videoSrc: "/assets/reels/reel-1.mp4",
  },
  {
    alt: "Sculpted Touch brand reel on iPhone",
    title: "Sculpted Touch",
    client: "L'Or Atelier",
    videoSrc: "/assets/reels/reel-2.mp4",
  },
  {
    alt: "Real estate spatial reel on iPhone",
    title: "Sanctuary Spaces",
    client: "ASN Creations",
    videoSrc: "/assets/reels/reel-3.mp4",
  },
  {
    alt: "Sovereign Muse campaign reel on iPhone",
    title: "Sovereign Muse",
    client: "Komorebi Paris",
    videoSrc: "/assets/reels/reel-4.mp4",
  },
  {
    alt: "Velvet Monograph motion reel on iPhone",
    title: "Velvet Monograph",
    client: "Maison Éclat",
    videoSrc: "/assets/reels/reel-5.mp4",
  },
  {
    alt: "Golden Hour Edit beauty reel on iPhone",
    title: "Golden Hour Edit",
    client: "Aura Botanica",
    videoSrc: "/assets/reels/reel-6.mp4",
  },
  {
    alt: "Architectural narrative reel on iPhone",
    title: "Crafted Intent",
    client: "DPR Infra",
    videoSrc: "/assets/reels/reel-7.mp4",
  },
  {
    alt: "Editorial motion showcase reel on iPhone",
    title: "Everyday Luxury",
    client: "Studio Terre",
    videoSrc: "/assets/reels/reel-8.mp4",
  },
];

export default function PhoneMockupBasic() {
  return <PhoneCarousel images={exampleImages} />;
}
