"use client";

import React, { useState, useEffect } from "react"
import { useLanguage } from "@/context/LanguageContext"
import { useRouter } from "next/navigation"
import { SectionReveal } from "@/components/ui/section-reveal"
import { RegisterButton } from "@/components/ui/register-button"
import { BusinessCta } from "./business-cta"

export default function LandingMantra() {
    const { language } = useLanguage();
    const router = useRouter();

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            // Target date: March 30, 2026
            const targetDate = new Date("2026-03-30T00:00:00+05:30").getTime();
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    const t = {
        title2En: "Meditation Demo Session",
        title2Tn: "தியான டெமோ வகுப்பு",
        desc2En: "Awaken Your Inner Energy & Transform Your Life. Master Your Breath & Mind, Increase Spiritual Energy, and Clear Mind Blocks for Success.",
        desc2Tn: "உள் சக்தியை உணருங்கள் & உங்கள் வாழ்க்கையை மாற்றுங்கள். மூச்சுப் பயிற்சி மற்றும் தியான முறைகள் மூலம் மன அமைதி பெறுங்கள்.",
        daysEn: "DAYS",
        daysTn: "நாட்கள்",
        hrsEn: "HOURS",
        hrsTn: "மணிகள்",
        minEn: "MINUTES",
        minTn: "நிமிடங்கள்",
        secEn: "SECONDS",
        secTn: "வினாடிகள்",
        btn2En: "Register Now",
        btn2Tn: "இப்போதே பதிவு செய்யுங்கள்"
    }

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <section className="py-16 md:py-24 bg-white dark:bg-black overflow-hidden flex flex-col items-center gap-12">

            {/* Component 1: Using Template */}
            <BusinessCta className="py-0" />

            {/* Component 2: Custom Layout based on Template Style */}
            <div className="w-full flex justify-center px-6">
                <SectionReveal
                    delay={0.6}
                    className="w-full max-w-[850px]"
                >
                    <div className="bg-[#FFF8DE] rounded-[60px] md:rounded-[80px] flex flex-col items-center text-center relative border-none shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] w-full" style={{ padding: "52px 24px" }}>

                        <h2 className="text-[#1a1a1a] font-outfit font-extrabold text-[26px] sm:text-[32px] md:text-[36px] leading-[1.2] max-w-[620px] relative z-10 mb-6">
                            {language === "EN" ? t.title2En : t.title2Tn}
                        </h2>

                        <p className="text-[#1a1a1a] font-outfit font-normal text-[15px] sm:text-[16px] md:text-[18px] max-w-[540px] relative z-10 leading-relaxed opacity-85 mb-10">
                            {language === "EN" ? t.desc2En : t.desc2Tn}
                        </p>

                        {/* Timer Section */}
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-7 mb-12 relative z-10">
                            {/* Days */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] bg-[#FBD037] rounded-[22px] flex items-center justify-center text-[#1a1a1a] font-outfit font-extrabold text-[28px] md:text-[36px] shadow-lg">
                                    {formatNumber(timeLeft.days)}
                                </div>
                                <span className="text-[#1a1a1a] font-outfit font-bold text-[10px] md:text-[11px] tracking-widest opacity-70">
                                    {language === "EN" ? t.daysEn : t.daysTn}
                                </span>
                            </div>

                            {/* Hours */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] bg-[#FBD037] rounded-[22px] flex items-center justify-center text-[#1a1a1a] font-outfit font-extrabold text-[28px] md:text-[36px] shadow-lg">
                                    {formatNumber(timeLeft.hours)}
                                </div>
                                <span className="text-[#1a1a1a] font-outfit font-bold text-[10px] md:text-[11px] tracking-widest opacity-70">
                                    {language === "EN" ? t.hrsEn : t.hrsTn}
                                </span>
                            </div>

                            {/* Minutes */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] bg-[#FBD037] rounded-[22px] flex items-center justify-center text-[#1a1a1a] font-outfit font-extrabold text-[28px] md:text-[36px] shadow-lg">
                                    {formatNumber(timeLeft.minutes)}
                                </div>
                                <span className="text-[#1a1a1a] font-outfit font-bold text-[10px] md:text-[11px] tracking-widest opacity-70">
                                    {language === "EN" ? t.minEn : t.minTn}
                                </span>
                            </div>

                            {/* Seconds */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] bg-[#FBD037] rounded-[22px] flex items-center justify-center text-[#1a1a1a] font-outfit font-extrabold text-[28px] md:text-[36px] shadow-lg">
                                    {formatNumber(timeLeft.seconds)}
                                </div>
                                <span className="text-[#1a1a1a] font-outfit font-bold text-[10px] md:text-[11px] tracking-widest opacity-70">
                                    {language === "EN" ? t.secEn : t.secTn}
                                </span>
                            </div>
                        </div>

                        {/* Special Offer Section */}
                        <div className="relative z-10 flex flex-col items-center gap-1 mb-10">
                            <p className="text-[#1a1a1a] font-outfit font-bold text-[20px] sm:text-[24px] md:text-[28px]">
                                {language === "EN" ? "Today Only Offer: ₹99" : "இன்றைய சிறப்பு சலுகை: ₹99"}
                            </p>
                            <p className="text-[#B91C1C] font-outfit font-bold text-[12px] sm:text-[14px] uppercase tracking-wider opacity-80">
                                {language === "EN" ? "Seats Filling Fast" : "இடங்கள் வேகமாக நிரம்புகின்றன"}
                            </p>
                        </div>

                        <RegisterButton 
                            textEn={t.btn2En}
                            textTn={t.btn2Tn}
                            sessionName="Meditation Demo Session"
                            className="max-w-[400px]"
                        />
                    </div>
                </SectionReveal>
            </div>

        </section>
    )
}
