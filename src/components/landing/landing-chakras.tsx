"use client";

import { useLanguage } from "@/context/LanguageContext"
import { XCircle, CheckCircle2, GraduationCap, LayoutGrid, Users, Hammer, Languages } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"

const beforeJoiningData = [
    {
        en: "No proper learning structure",
        tn: "தெளிவான கற்றல் திட்டம் இல்லாமல் குழப்பம்"
    },
    {
        en: "Too much theory, very little practice",
        tn: "Theory மட்டும் அதிகம் – நடைமுறை அனுபவம் குறைவு"
    },
    {
        en: "Doubts remain unanswered",
        tn: "சந்தேகங்களுக்கு சரியான விளக்கம் கிடைக்காத நிலை"
    },
    {
        en: "Hard to understand concepts due to language barriers",
        tn: "ஆங்கிலத்தில் concepts புரிந்து கொள்ள சிரமம்"
    },
    {
        en: "No mentor to guide progress",
        tn: "வழிகாட்டும் mentor இல்லாததால் முன்னேற்றம் மந்தம்"
    },
    {
        en: "Learning alone without support",
        tn: "கற்றலில் நேர சுதந்திரம் இல்லாமை"
    }
]

const afterJoiningData = [
    {
        en: "Structured Step-by-Step Learning Program",
        enSub: "Clear roadmap from beginner to advanced level",
        tn: "படி வாரியாக வடிவமைக்கப்பட்ட கல்வித் திட்டம்",
        tnSub: "ஆரம்ப நிலை முதல் மேம்பட்ட நிலை வரை தெளிவான வழிகாட்டி"
    },
    {
        en: "Lifetime Mentorship",
        enSub: "Continuous guidance and support from mentors",
        tn: "வாழ்நாள் வழிகாட்டுதல் மற்றும் ஆதரவு",
        tnSub: "ஆலோசகர்களிடமிருந்து தொடர்ந்து வழிகாட்டுதல் மற்றும் ஆதரவு"
    },
    {
        en: "More Practical Classes",
        enSub: "Learn by doing with real practice sessions",
        tn: "அதிகமான செயல்முறை வகுப்புகள்",
        tnSub: "நேரடி பயிற்சி அமர்வுகள் மூலம் செய்முறை கற்றல்"
    },
    {
        en: "Tamil Medium Communication",
        enSub: "Better understanding and more doubts clarified",
        tn: "தமிழ் வழி தொடர்பு மற்றும் வழிகாட்டல்",
        tnSub: "சிறந்த புரிதல் மற்றும் கூடுதலான சந்தேகங்கள் தெளிவுபடுத்தப்படும்"
    },
    {
        en: "Supportive Learning Environment",
        enSub: "Motivation and guidance throughout the journey",
        tn: "ஆதரவான கற்றல் சூழல்",
        tnSub: "பயணம் முழுவதும் ஊக்கம் மற்றும் வழிகாட்டுதல்"
    },
    {
        en: "Both Online & Offline Sessions Available",
        enSub: "Flexible learning options for everyone",
        tn: "ஆன்லைன் மற்றும் ஆஃப்லைன் வகுப்புகள்",
        tnSub: "அனைவருக்கும் ஏற்ற நெகிழ்வான கற்றல் விருப்பங்கள்"
    }
]

export default function LandingChakras() {
    const { language } = useLanguage();

    return (
        <section className="bg-[#F8FAFC] dark:bg-black w-full overflow-hidden">
            <div className="flex flex-col items-center gap-12 w-full px-6 py-16 md:py-24 max-w-7xl mx-auto">
                {/* Header Content Section */}
                <div className="text-center space-y-4 mb-2">
                    <AnimatedText
                        text={language === "EN" ? "From Confusion to Clarity Transform your Learning Journey" : "உங்கள் ஆன்மிக கற்றல் பயணத்தை மாற்றுங்கள்"}
                        as="h2"
                        className="font-outfit font-bold text-[28px] sm:text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-[#1a110a] dark:text-[#E8DCCB]"
                    />
                    <p className="font-outfit font-normal text-[16px] sm:text-[18px] leading-[28px] text-[#6b625a] dark:text-zinc-400 max-w-3xl mx-auto">
                        {language === "EN"
                            ? "A safe space to realign, with expert guidance."
                            : "நிபுணத்துவ வழிகாட்டுதலுடன், உங்களை சீரமைத்துக் கொள்ள ஒரு பாதுகாப்பான இடம்."}
                    </p>
                </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full max-w-[1100px] mx-auto">
                {/* Before Joining */}
                <SectionReveal
                    className="rounded-[32px] p-8 md:p-10 relative overflow-hidden h-full flex flex-col items-center"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #FCA5A5" // Lighter red border like in Figma
                    }}
                    delay={0}
                >
                    <div className="mb-12 w-full max-w-[344px]">
                        <div className="bg-[#B91C1C] text-white py-3 rounded-full text-[14px] font-bold uppercase tracking-wider text-center shadow-md">
                            BEFORE JOINING
                        </div>
                    </div>

                    <ul className="space-y-6 w-full">
                        {beforeJoiningData.map((item, i) => (
                            <SectionReveal key={i} delay={i * 0.1} scale={false}>
                                <li className="flex items-start gap-4">
                                    <div className="w-[22px] h-[22px] rounded-full bg-[#D14343] shrink-0 mt-[2px] flex items-center justify-center">
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                            <path d="M2 2L8 8M8 2L2 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <span className="text-[#1a110a] font-outfit font-medium text-[16px] leading-[24px]">
                                        {language === "EN" ? item.en : item.tn}
                                    </span>
                                </li>
                            </SectionReveal>
                        ))}
                    </ul>
                </SectionReveal>

                {/* After Joining */}
                <SectionReveal
                    className="rounded-[32px] p-8 md:p-10 relative overflow-hidden h-full flex flex-col items-center"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #6EE7B7" // Lighter green border like in Figma
                    }}
                    delay={0.2}
                >
                    <div className="mb-12 w-full max-w-[344px]">
                        <div className="bg-[#054132] text-white py-3 rounded-full text-[14px] font-bold uppercase tracking-wider text-center shadow-md">
                            AFTER JOINING
                        </div>
                    </div>

                    <ul className="space-y-6 w-full">
                        {afterJoiningData.map((item, i) => (
                            <SectionReveal key={i} delay={i * 0.1} scale={false}>
                                <li className="flex items-start gap-4">
                                    <div className="w-[22px] h-[22px] rounded-full bg-[#054132] shrink-0 mt-[4px] flex items-center justify-center">
                                        <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                                            <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[#1E293B] font-outfit font-medium text-[16px] leading-[24px]">
                                            {language === "EN" ? item.en : item.tn}
                                        </span>
                                        {((language === "EN" && item.enSub) || (language === "TN" && item.tnSub)) && (
                                            <span className="text-[#1E293B] font-outfit font-medium text-[14px] leading-relaxed">
                                                {language === "EN" ? item.enSub : item.tnSub}
                                            </span>
                                        )}
                                    </div>
                                </li>
                            </SectionReveal>
                        ))}
                    </ul>
                </SectionReveal>
            </div>

            {/* Difference Section */}
            <div className="mt-24 text-center space-y-10">
                <AnimatedText
                    text={language === "EN" ? "The Difference is the System + Mentorship" : "முறைமை + வழிகாட்டுதல் தான் எங்களுக்கிடையிலான வித்தியாசம்"}
                    as="h2"
                    className="font-outfit font-bold text-[28px] md:text-[42px] leading-[1.4] md:leading-tight text-[#1a110a] dark:text-[#E8DCCB]"
                />

                <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 text-[#6b625a] font-outfit font-medium text-[14px] md:text-[18px]">
                    <span>{language === "EN" ? "Learn Clearly" : "தெளிவாகக் கற்றல்"}</span>
                    <span className="text-[#FFB800]">→</span>
                    <span>{language === "EN" ? "Practice Confidently" : "நம்பிக்கையுடன் பயிற்சி"}</span>
                    <span className="text-[#FFB800]">→</span>
                    <span>{language === "EN" ? "Grow Successfully" : "வெற்றியுடன் வளர்தல்"}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 mt-16 max-w-[1280px] mx-auto px-4">
                    {[
                        { en: "Join Our Academy Today", tn: "இன்றே எங்களுடன் இணையுங்கள்", icon: "/Convacation_cap.svg" },
                        { en: "Structured Program", tn: "கட்டமைக்கப்பட்ட திட்டம்", icon: "/n8n.svg" },
                        { en: "Lifetime Mentorship", tn: "வாழ்நாள் வழிகாட்டுதல்", icon: "/heart_home.svg" },
                        { en: "Practical Learning", tn: "செய்முறை கற்றல்", icon: "/mind.svg" },
                        { en: "Tamil Friendly Teaching", tn: "தமிழ் வழி கற்பித்தல்", icon: "/tamil_trans.svg" }
                    ].map((card, i) => (
                        <SectionReveal
                            key={i}
                            delay={0.1 * i}
                            className="bg-[#F8FAFC]/50 border border-[#E2E8F0] rounded-[24px] p-7 flex flex-col items-start gap-5 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 group h-full"
                        >
                            <div className="w-12 h-12 rounded-[14px] bg-[#FFF3CD] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <img src={card.icon} alt={card.en} className="w-8 h-8 object-contain" />
                            </div>
                            <span className="text-left font-outfit font-bold text-[16px] leading-tight text-[#1a110a]">
                                {language === "EN" ? card.en : card.tn}
                            </span>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </div>
    </section>
);
}
