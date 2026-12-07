"use client";
import React, { useEffect, useState, useRef, useId, useCallback } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "./use-mobile";

interface Iphone15ProProps extends React.SVGProps<SVGSVGElement> {
  width?: number | string;
  height?: number | string;
  src?: string;
  videoSrc?: string;
  muted?: boolean;
  alt?: string;
}

export const Iphone15Pro: React.FC<Iphone15ProProps> = ({
  width = "100%",
  height,
  src,
  videoSrc,
  muted = true,
  alt = "iPhone screen content",
  className,
  ...props
}) => {
  const rawId = useId();
  const clipId = `roundedCorners-${rawId.replace(/[^a-zA-Z0-9-_]/g, "")}`;
  const computedHeight =
    typeof height === "number"
      ? height
      : typeof width === "number"
        ? Math.round(width * (882 / 433))
        : undefined;

  return (
    <div className={cn("relative filter drop-shadow-xl", className)}>
      <svg
        width={width}
        height={computedHeight}
        viewBox="0 0 433 882"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "transition-transform duration-300 ease-out",
          width === "100%" ? "w-full h-auto" : ""
        )}
        {...props}
      >
        {/* Outer frame */}
        <path
          d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
          className="dark:fill-[#DADADA] fill-[#2B2B2B]"
        />
        {/* side nubs */}
        <path
          d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
          className="dark:fill-[#DADADA] fill-[#2B2B2B]"
        />
        <path
          d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
          className="dark:fill-[#DADADA] fill-[#2B2B2B]"
        />
        <path
          d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
          className="dark:fill-[#DADADA] fill-[#2B2B2B]"
        />
        <path
          d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
          className="dark:fill-[#DADADA] fill-[#2B2B2B]"
        />
        {/* inner body */}
        <path
          d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
          className="fill-[#1A1A1A] dark:fill-gradient-to-b dark:from-white dark:to-[#F0F0F0]"
        />
        <path
          opacity="0.5"
          d="M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z"
          className="dark:fill-[#DADADA] fill-[#383838]"
        />
        {/* screen area */}
        <path
          d="M21.25 75C21.25 44.2101 46.2101 19.25 77 19.25H355C385.79 19.25 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 21.25 837.79 21.25 807V75Z"
          className="dark:fill-[#F5F5F5] fill-[#111111] dark:stroke-[#E0E0E0] stroke-[#222222] stroke-[0.5]"
          filter="drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))"
        />
        {(src || videoSrc) && (
          <foreignObject
            x="21.25"
            y="19.25"
            width="389.5"
            height="843.5"
            clipPath={`url(#${clipId})`}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                position: "relative",
                backgroundColor: "#111",
              }}
            >
              {videoSrc ? (
                <video
                  src={videoSrc}
                  poster={src}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="metadata"
                  aria-label={alt}
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (!src) return;
                    const filename = src.split("/").pop();
                    if (filename && !src.includes("assets.solaceui.com")) {
                      (e.currentTarget as HTMLImageElement).src = `https://assets.solaceui.com/solaceui-${filename}`;
                    }
                  }}
                />
              )}
            </div>
          </foreignObject>
        )}
        {/* Dynamic Island notch area */}
        <path
          d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
          className="fill-[#000000] dark:fill-[#000000]"
        />
        <path
          d="M249 48.5C249 42.701 253.701 38 259.5 38C265.299 38 270 42.701 270 48.5C270 54.299 265.299 59 259.5 59C253.701 59 249 54.299 249 48.5Z"
          className="fill-[#1A1A1A]"
        />
        <path
          d="M254 48.5C254 45.4624 256.462 43 259.5 43C262.538 43 265 45.4624 265 48.5C265 51.5376 262.538 54 259.5 54C256.462 54 254 51.5376 254 48.5Z"
          className="fill-[#2B2B2B]"
        />
        {/* Highlight border */}
        <path
          d="M76 4C37.3401 4 6 35.3401 6 74V808C6 846.66 37.3401 878 76 878H356C394.66 878 426 846.66 426 808V74C426 35.3401 394.66 4 356 4H76Z"
          className="fill-transparent stroke-white/10 stroke-[0.5]"
        />
        <defs>
          <clipPath id={clipId}>
            <rect
              x="21.25"
              y="19.25"
              width="389.5"
              height="843.5"
              rx="55.75"
              ry="55.75"
            />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};

export interface ImageItem {
  src?: string;
  alt: string;
  videoSrc?: string;
  title?: string;
  client?: string;
}

interface PhoneCarouselProps {
  images: ImageItem[];
  className?: string;
  featureMode?: boolean;
  featuresData?: { images: ImageItem[] }[];
  activeFeatureIndex?: number;
}

export const PhoneCarousel: React.FC<PhoneCarouselProps> = ({
  images,
  className,
  featureMode,
  featuresData,
  activeFeatureIndex = 0,
}) => {
  const [isClient, setIsClient] = useState<boolean>(false);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [unmutedIndex, setUnmutedIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const updateScrollBounds = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener("resize", updateScrollBounds);
    return () => window.removeEventListener("resize", updateScrollBounds);
  }, [updateScrollBounds, images.length]);

  if (!isClient) {
    return (
      <div className="w-full h-[420px] flex items-center justify-center">
        <div className="animate-pulse w-64 h-96 rounded-3xl bg-[#893941]/10" />
      </div>
    );
  }

  // FEATURE MODE
  if (featureMode && featuresData) {
    const total = featuresData.length;
    const active = activeFeatureIndex;
    const prev = (active - 1 + total) % total;
    const next = (active + 1) % total;

    const prevImage = featuresData[prev].images[0];
    const activeImage = featuresData[active].images[0];
    const nextImage = featuresData[next].images[0];

    return (
      <section
        className={cn("relative w-full py-6 md:py-10 overflow-visible", className)}
        aria-label="iPhone product showcase in feature mode"
      >
        <div className="relative h-[600px] sm:h-[650px] lg:h-[700px] w-full">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
            {/* 1) Back phone (prev) */}
            <div
              className="absolute opacity-60 transition-transform duration-500"
              style={{
                transform: "translateY(-20px) scale(0.92)",
                zIndex: 10,
              }}
            >
              <Iphone15Pro
                width={isMobile ? 260 : 330}
                height="auto"
                src={prevImage.src}
                alt={prevImage.alt}
              />
            </div>

            {/* 2) Middle phone (next) */}
            <div
              className="absolute opacity-80 transition-transform duration-500"
              style={{
                transform: "translateY(25px) scale(0.96)",
                zIndex: 20,
              }}
            >
              <Iphone15Pro
                width={isMobile ? 260 : 330}
                height="auto"
                src={nextImage.src}
                alt={nextImage.alt}
              />
            </div>

            {/* 3) Front phone (active) */}
            <div
              className="relative transition-transform duration-500"
              style={{
                transform: "translateY(70px) scale(1)",
                zIndex: 30,
              }}
            >
              <Iphone15Pro
                width={isMobile ? 260 : 330}
                height="auto"
                src={activeImage.src}
                alt={activeImage.alt}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // HORIZONTAL 4-UP SIDE-BY-SIDE VIDEO REEL TRACK
  const scrollByStep = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.52);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={cn("relative w-full py-2 md:py-4 select-none", className)}
      aria-label="iPhone video reels showcase"
    >
      <div className="w-full">
        {/* 4 phones visible side-by-side on desktop; extra phones reveal on horizontal scroll */}
        <div
          ref={trackRef}
          onScroll={updateScrollBounds}
          className="flex items-start gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((item, index) => {
            const isMuted = unmutedIndex !== index;
            return (
              <div
                key={`${item.alt}-${index}`}
                className="group relative shrink-0 snap-start w-[66vw] max-w-[250px] sm:w-[calc((100%-1.5rem)/2.25)] sm:max-w-none lg:w-[calc((100%-3*1.5rem)/4)] flex flex-col items-center"
              >
                <div className="relative w-full transition-transform duration-300 group-hover:-translate-y-1.5">
                  <Iphone15Pro
                    width="100%"
                    src={item.src}
                    videoSrc={item.videoSrc}
                    muted={isMuted}
                    alt={item.alt}
                  />

                  {item.videoSrc && (
                    <button
                      type="button"
                      onClick={() => setUnmutedIndex(isMuted ? index : null)}
                      aria-label={isMuted ? `Unmute ${item.title || item.alt}` : `Mute ${item.title || item.alt}`}
                      className="absolute bottom-5 right-5 z-20 w-8 h-8 rounded-full bg-[#211D1D]/75 hover:bg-[#893941] text-[#FFFEFA] border border-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer shadow-md"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {(item.title || item.client) && (
                  <div className="mt-3 text-center px-2">
                    {item.title && (
                      <p className="font-serif text-base sm:text-lg text-[#893941] font-semibold leading-tight">
                        {item.title}
                      </p>
                    )}
                    {item.client && (
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5E6623] mt-0.5">
                        {item.client}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Scroll Controls */}
        {images.length > 4 && (
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scrollByStep("left")}
              disabled={!canScrollLeft}
              className="rounded-full bg-[#893941]/90 disabled:opacity-35 border-[#CB7885]/40 hover:bg-[#893941] text-[#FFFEFA] shadow-md transition-all duration-200 cursor-pointer"
              aria-label="Scroll phones left"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#893941]/80 px-3 py-1 rounded-full bg-white/60 border border-[#CB7885]/25">
              Scroll to explore all {images.length} reels
            </span>

            <Button
              variant="outline"
              size="icon"
              onClick={() => scrollByStep("right")}
              disabled={!canScrollRight}
              className="rounded-full bg-[#893941]/90 disabled:opacity-35 border-[#CB7885]/40 hover:bg-[#893941] text-[#FFFEFA] shadow-md transition-all duration-200 cursor-pointer"
              aria-label="Scroll phones right"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
export default PhoneCarousel;
