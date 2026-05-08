"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Users, History, BadgeCheck } from "lucide-react";
import { AnimatedText } from "@/components/ui/animated-text";
import { SectionReveal } from "@/components/ui/section-reveal";
import { CtaCardTemplate } from "./cta-card-template";
import { BusinessCta } from "./business-cta";
import { cn } from "@/lib/utils";

function CountUp({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutQuint for buttery smooth slowing down at the end
      const easeOut = 1 - Math.pow(1 - progress, 5);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function LandingStats() {
  const { language } = useLanguage();

  return (
    <section className="bg-white dark:bg-black w-full overflow-hidden flex flex-col items-center pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      {/* Main Container */}
      <SectionReveal className="bg-[#FEFBD0] dark:bg-[#FEFBD0]/90 rounded-[24px] md:rounded-[32px] px-6 py-10 md:px-14 lg:px-20 lg:py-16 w-full max-w-[1240px] flex flex-col lg:flex-row items-center gap-12 lg:gap-16 shadow-sm">

        {/* Left Text */}
        <div className="flex-shrink-0 lg:max-w-[400px] xl:max-w-[440px] space-y-4 md:space-y-6 text-center lg:text-left">
          <AnimatedText
            text={language === "EN" ? "Destiny Makes you Reach Us!" : "விதியின் வழிநடத்தலில் நீங்கள் எங்களை அடைந்துள்ளீர்கள்."}
            as="h2"
            className={cn(
              "text-[#1a1a1a] font-extrabold tracking-tight font-outfit",
              language === "EN" ? "text-[28px] sm:text-[32px] md:text-[40px] leading-[1.2] md:leading-[48px]" : "text-[26px] sm:text-[30px] md:text-[36px] leading-[1.3]"
            )}
          />
          <p className="text-[#1a1a1a] text-[16px] md:text-[18px] leading-[1.6] font-outfit font-normal opacity-90">
            {language === "EN"
              ? "Our services help you transform your life and reach your higher self."
              : "உங்கள் உயர்ந்த நிலையை அடைய நாங்கள் உதவுகிறோம்."
            }
          </p>
        </div>

        {/* Right Cards */}
        <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 w-full flex-1 h-full items-stretch">
          {/* Card 1 */}
          <SectionReveal
            delay={0.1}
            className="bg-[#FBD037] rounded-[24px] p-6 py-8 md:py-10 flex flex-col items-center justify-center text-center flex-1 w-full shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-[52px] h-[52px] bg-white/40 dark:bg-white/20 rounded-full flex flex-col items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#1a1a1a]" strokeWidth={2} />
            </div>
            <p className="text-[#1a1a1a] font-extrabold text-[28px] sm:text-[32px] md:text-[36px] leading-tight font-outfit mb-2">
              <CountUp end={7500} suffix="+" duration={4000} />
            </p>
            <p className={cn(
              "text-[#1a1a1a] font-bold font-outfit px-2 tracking-tight uppercase",
              language === "EN" ? "text-[13px]" : "text-[12px] leading-relaxed"
            )}>
              {language === "EN"
                ? <>LIVE TRANSFORMATIONS<br /> SINCE 2010</>
                : <>2010 முதல் 5000+<br />மாற்றங்கள்</>
              }
            </p>
          </SectionReveal>

          {/* Card 2 */}
          <SectionReveal
            delay={0.2}
            className="bg-[#FBD037] rounded-[24px] p-6 py-8 md:py-10 flex flex-col items-center justify-center text-center flex-1 w-full shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-[52px] h-[52px] bg-white/40 dark:bg-white/20 rounded-full flex flex-col items-center justify-center mb-4">
              <History className="w-[22px] h-[22px] text-[#1a1a1a]" strokeWidth={2.5} />
            </div>
            <p className="text-[#1a1a1a] font-extrabold text-[28px] sm:text-[32px] md:text-[36px] leading-tight font-outfit mb-2">
              <CountUp end={22} duration={4000} />
            </p>
            <p className={cn(
              "text-[#1a1a1a] font-bold font-outfit px-2 tracking-tight uppercase",
              language === "EN" ? "text-[13px]" : "text-[12px] leading-relaxed"
            )}>
              {language === "EN"
                ? <>YEARS OF RESEARCH &<br /> EXPERIENCE</>
                : <>22 ஆண்டு கால ஆராய்ச்சி<br />மற்றும் அனுபவம்</>
              }
            </p>
          </SectionReveal>

          {/* Card 3 */}
          <SectionReveal
            delay={0.3}
            className="bg-[#FBD037] rounded-[24px] p-6 py-8 md:py-10 flex flex-col items-center justify-center text-center flex-1 w-full shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <BadgeCheck className="absolute -bottom-10 -right-10 w-[160px] h-[160px] text-[#e0a800] opacity-30 dark:text-yellow-600/30" strokeWidth={1} />
            <p className="text-[#1a1a1a] font-extrabold text-[28px] sm:text-[32px] md:text-[36px] leading-tight font-outfit mb-2 relative z-10">
              <CountUp end={10000} suffix="+" duration={4000} />
            </p>
            <p className={cn(
              "text-[#1a1a1a] font-bold font-outfit relative z-10 px-0 lg:px-2 tracking-tight uppercase",
              language === "EN" ? "text-[13px]" : "text-[12px] leading-relaxed"
            )}>
              {language === "EN"
                ? <>Global Community &<br />Network of practitioners</>
                : <>உலகளாவிய சமூகம் மற்றும்<br />பயிற்சியாளர்களின் குழு</>
              }
            </p>
          </SectionReveal>
        </div>
      </SectionReveal>

      {/* Bottom CTA Card Template */}
      <BusinessCta className="mt-6" />
    </section>
  );
}
