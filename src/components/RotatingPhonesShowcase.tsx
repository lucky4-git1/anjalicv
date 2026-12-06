import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Iphone15Pro, type ImageItem } from "./ui/phone-mockups-1-utils/phone-carousel";
import { useIsMobile } from "./ui/phone-mockups-1-utils/use-mobile";

const ROTATING_PHONE_IMAGES: ImageItem[] = [
  {
    src: "https://assets.solaceui.com/solaceui-Behance-screen.png",
    alt: "Behance app on iPhone",
  },
  {
    src: "https://assets.solaceui.com/solaceui-Notion-screen.png",
    alt: "Notion app on iPhone",
  },
  {
    src: "https://assets.solaceui.com/solaceui-One-screen.png",
    alt: "One app on iPhone",
  },
  {
    src: "https://assets.solaceui.com/solaceui-Reddit-nj7hwh.png",
    alt: "Reddit app on iPhone",
  },
];

export const RotatingPhonesShowcase: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || isHovering || !isVisible) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ROTATING_PHONE_IMAGES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPaused, isHovering, isVisible]);

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? ROTATING_PHONE_IMAGES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ROTATING_PHONE_IMAGES.length);
  };

  const phoneWidth = isMobile ? 235 : 285;

  return (
    <section
      ref={sectionRef}
      className="relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw] min-h-[100dvh] flex flex-col justify-center py-12 sm:py-16 overflow-hidden select-none bg-[#F9EAE6]"
      aria-label="Interactive Rotating iPhone Showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-4 sm:mb-6">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#893941] font-normal tracking-wide">
            Featured Mobile Experiences
          </h3>
          <p className="text-xs sm:text-sm font-mono text-[#5E6623] mt-1.5">
            Click flanking screens or use controls to cycle • Auto-rotating showcase
          </p>
        </div>

        <div className="relative">
          <div
            className="flex justify-center items-center min-h-[500px] sm:min-h-[580px] md:min-h-[620px] relative"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative flex justify-center items-center w-full h-full">
              {ROTATING_PHONE_IMAGES.map((image, index) => {
                const total = ROTATING_PHONE_IMAGES.length;
                const isActive = index === currentIndex;
                const isPrevious =
                  index === currentIndex - 1 ||
                  (currentIndex === 0 && index === total - 1);
                const isNext =
                  index === currentIndex + 1 ||
                  (currentIndex === total - 1 && index === 0);

                let transformStyle = "translateX(0) scale(0.85)";
                if (isActive) {
                  transformStyle = "translateX(0) scale(1)";
                } else if (isPrevious) {
                  transformStyle = isMobile
                    ? "translateX(-45%) scale(0.85)"
                    : "translateX(-65%) scale(0.9)";
                } else if (isNext) {
                  transformStyle = isMobile
                    ? "translateX(45%) scale(0.85)"
                    : "translateX(65%) scale(0.9)";
                }

                return (
                  <div
                    key={index}
                    className={cn(
                      "absolute transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform",
                      isActive
                        ? "z-20 opacity-100 cursor-pointer pointer-events-auto"
                        : "opacity-0 pointer-events-none",
                      isPrevious || isNext
                        ? "opacity-45 z-10 brightness-90 pointer-events-auto cursor-pointer"
                        : "",
                      !isActive && !isPrevious && !isNext
                        ? "opacity-0 scale-75"
                        : ""
                    )}
                    style={{ transform: transformStyle }}
                    onClick={() => {
                      if (isPrevious) handlePrevious();
                      if (isNext) handleNext();
                    }}
                    aria-hidden={!isActive}
                  >
                    <div className="group transition-transform duration-300">
                      <Iphone15Pro
                        width={phoneWidth}
                        height="auto"
                        src={image.src}
                        alt={image.alt}
                        className="transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center items-center gap-3 sm:gap-4 mt-4 z-30 relative">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              className="rounded-full bg-[#2A2424]/85 backdrop-blur-md border-[#CB7885]/30 hover:bg-[#893941] hover:border-[#FFFEFA]/40 shadow-lg transition-all duration-200 text-[#F5F3EC] cursor-pointer"
              aria-label="Previous screen"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsPaused((prev) => !prev)}
              className="rounded-full bg-[#2A2424]/85 backdrop-blur-md border-[#CB7885]/30 hover:bg-[#893941] hover:border-[#FFFEFA]/40 shadow-lg transition-all duration-200 text-[#F5F3EC] cursor-pointer"
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
            >
              {isPaused ? (
                <Play className="h-4 w-4 ml-0.5" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="rounded-full bg-[#2A2424]/85 backdrop-blur-md border-[#CB7885]/30 hover:bg-[#893941] hover:border-[#FFFEFA]/40 shadow-lg transition-all duration-200 text-[#F5F3EC] cursor-pointer"
              aria-label="Next screen"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RotatingPhonesShowcase;
