"use client";

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Sparkles } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import SwipeCarousel from "@/components/ui/SwipeCarousel"
import { cn } from "@/lib/utils"

const SLIDES = [
    { 
        type: 'hero' as const,
        image: '/hero-new.png',
        mobileImage: '/mobile_hero-1.png',
        desktopObjectPosition: 'object-center',
        mobileObjectPosition: 'object-top', // Added to pull image down
        titleEn: "Sri Sidhi Vinaayagar\nMeditation Academy",
        titleTn: "ஸ்ரீ சித்தி விநாயகர்\nதியான அகாடமி",
        descEn: "Deep dive into your personal energy blueprint with a 1-on-1 session.",
        descTn: "1-on-1 அமர்வுடன் உங்கள் தனிப்பட்ட ஆற்றல் வரைபடத்தை ஆழமாக ஆராயுங்கள்.",
        btnEn: "Book 1:1 Session",
        btnTn: "1:1 அமர்வை முன்பதிவு செய்யுங்கள்",
        link: `/checkout?session=${encodeURIComponent("One on One session - 45 mins")}&price=1600`,
        showAcademyName: false
    },
    { 
        type: 'hero' as const,
        image: '/hero-2.png',
        mobileImage: '/mobile_hero-2.png',
        desktopObjectPosition: 'object-center',
        titleEn: "Face Reading\nConsultation",
        titleTn: "முக வாசிப்பு\nஆலோசனை",
        descEn: "What You Will Receive in This Session Nature Analysis, Behaviour & Mannerisms, Work / Business Guidance, Home & Energy Remedies, Follow-Up Support.",
        descTn: "இயல்பு பகுப்பாய்வு, நடத்தை மற்றும் பழக்கவழக்கங்கள், வேலை / வணிக வழிகாட்டல், வீடு மற்றும் ஆற்றல் தீர்வுகள், பின்தொடர்தல் ஆதரவு.",
        btnEn: "Register Now",
        btnTn: "இப்போதே பதிவு செய்யுங்கள்",
        link: `/checkout?session=${encodeURIComponent("One on One session - 45 mins")}&price=1600`,
        showAcademyName: false
    },
    { 
        type: 'hero' as const,
        image: '/Session-1.png',
        mobileImage: '/mobile_hero-3.png',
        desktopObjectPosition: 'object-center',
        mobileObjectPosition: 'object-top', // Added to pull image down
        titleEn: "Meditation Demo\nSession",
        titleTn: "தியான டெமோ\nவகுப்பு",
        descEn: "Awaken Your Inner Energy & Transform Your Life. Join our transformational session to master your breath and mind.",
        descTn: "உள் சக்தியை உணருங்கள் & வாழ்க்கையை மாற்றியமைக்க தியான டெமோ வகுப்பில் சேருங்கள்.",
        btnEn: "Register Now",
        btnTn: "இப்போதே பதிவு செய்யுங்கள்",
        link: `/checkout?session=${encodeURIComponent("Meditation Demo Session")}&price=99&date=${encodeURIComponent("30th March 2026")}`,
        showAcademyName: true
    }
];

export default function LandingHero() {
    const { language } = useLanguage();
    const router = useRouter();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    return (
        <section 
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative w-full h-[600px] sm:h-[750px] lg:h-[912px] overflow-hidden bg-[#0a0a0a]"
        >
            <SwipeCarousel
                autoPlay={!isPaused}
                interval={8000}
                className="w-full h-full"
                heightClassName="h-[600px] sm:h-[750px] lg:h-[912px]"
                onSlideChange={(index) => setCurrentSlide(index)}
            >
                {SLIDES.map((slide, index) => (
                    <div key={index} className="relative w-full h-full overflow-hidden">
                        {/* Background Images */}
                        <div className="absolute inset-0 z-0">
                            {/* Desktop Image */}
                            <div className="hidden md:block relative w-full h-full">
                                <Image
                                    src={slide.image!}
                                    alt=""
                                    fill
                                    sizes="100vw"
                                    className={cn(
                                        "object-cover",
                                        slide.desktopObjectPosition || "object-center"
                                    )}
                                    priority={index === 0}
                                />
                            </div>
                            {/* Mobile Image */}
                            <div className="block md:hidden relative w-full h-full">
                                <Image
                                    src={slide.mobileImage || slide.image!}
                                    alt=""
                                    fill
                                    sizes="100vw"
                                    className={cn(
                                        "object-cover",
                                        slide.mobileObjectPosition || "object-center"
                                    )}
                                    priority={index === 0}
                                />
                            </div>
                            
                            {/* Overlays */}
                            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Content */}
                        <div className="relative z-10 w-full h-full flex flex-col justify-end pb-16 sm:pb-36 px-6 sm:px-12 md:px-20 lg:px-24">
                            <div className="flex flex-col gap-2 items-start w-full max-w-[1200px] mx-auto">
                                {(() => {
                                    const title = language === "EN" ? slide.titleEn! : slide.titleTn!;
                                    const titleParts = title.split('\n');
                                    return (
                                        <div className="space-y-1">
                                            <h1 className={cn(
                                                "text-white font-bold leading-tight tracking-tight drop-shadow-2xl",
                                                language === "EN" ? "text-3xl sm:text-4xl md:text-5xl lg:text-7xl" : "text-2xl sm:text-3xl md:text-4xl lg:text-6xl"
                                            )}>
                                                {titleParts[0]}
                                            </h1>
                                            {titleParts[1] && (
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[#FFD541] text-2xl sm:text-4xl md:text-5xl font-light">—</span>
                                                    <h2 className={cn(
                                                        "text-white font-bold drop-shadow-xl",
                                                        language === "EN" ? "text-2xl sm:text-3xl md:text-4xl lg:text-6xl" : "text-xl sm:text-2xl md:text-3xl lg:text-5xl"
                                                    )}>
                                                        {titleParts[1].replace(/^[–—]\s*/, '')}
                                                    </h2>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })()}

                                <p className={cn(
                                    "text-white/90 font-medium mt-3 leading-snug drop-shadow-lg mb-6 sm:mb-10 max-w-xl",
                                    language === "EN" ? "text-xs sm:text-base md:text-lg" : "text-[12px] sm:text-[16px] md:text-[18px]"
                                )}>
                                    {language === "EN" ? slide.descEn : slide.descTn}
                                </p>

                                <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            router.push(slide.link!);
                                        }}
                                        className="h-12 sm:h-16 px-6 sm:px-10 rounded-full bg-[#FFD541] text-black text-sm sm:text-[18px] font-bold transition-all duration-300 hover:scale-[1.05] shadow-xl border-none group relative overflow-hidden"
                                    >
                                        <div className="relative h-4 w-4 sm:h-6 sm:w-6 mr-2">
                                            <Image 
                                                src="/glow.png" 
                                                alt="sparkle" 
                                                fill 
                                                className="object-contain" 
                                            />
                                        </div>
                                        <span className="font-outfit font-extrabold relative z-10">
                                            {language === "EN" ? slide.btnEn : slide.btnTn}
                                        </span>
                                    </Button>

                                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-1.5 px-3 sm:px-6 h-12 sm:h-16">
                                        <div className="flex -space-x-2">
                                            {["-1", "-2", "-3", "-4"].map((id) => (
                                                <div key={id} className="h-6 w-6 sm:h-10 sm:w-10 rounded-full border border-white/40 overflow-hidden">
                                                    <img src={`/hero-testi${id}.png`} alt="" className="h-full w-full object-cover" />
                                                </div>
                                            ))}
                                            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-full bg-[#FBD037] flex items-center justify-center text-[8px] sm:text-[12px] font-black text-black">
                                                +7k
                                            </div>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-white font-bold text-[10px] sm:text-[15px] leading-none">7500+ Souls</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </SwipeCarousel>
        </section>
    )
}
