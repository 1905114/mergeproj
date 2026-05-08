"use client";

import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import { cn } from "@/lib/utils"

const wellnessCards = [
    {
        icon: "/beaker.svg",
        iconBg: "bg-sky-50",
        en: {
            title: "Business Energy Alignment & Remedies",
            subtitle: "Energy-based solutions for business obstacles, stagnant financial flow, and blocked opportunities.",
            features: [
                "Business energy assessment",
                "Financial flow guidance",
                "Office energy cleansing",
                "Prosperity activation",
                "Remote energy correction"
            ]
        },
        tn: {
            title: "தொழில் முறையில் பரிகாரங்கள்",
            subtitle: "தொழிலில் தடைகள், பணவரவு நின்று போவது, வாய்ப்புகள் தடைபடுவது போன்ற பிரச்சனைகளுக்கு ஆற்றல் அடிப்படையிலான தீர்வுகள்.",
            features: [
                "தொழில் ஆற்றல் ஆய்வு",
                "பணவரவு ஓட்டம் மேம்படுத்தும் வழிகாட்டல்",
                "அலுவலக ஆற்றல் சுத்திகரிப்பு",
                "வளம் மற்றும் வளர்ச்சி ஆற்றல் இயக்கம்",
                "தொலைநிலை ஆற்றல் திருத்தம்"
            ]
        }
    },
    {
        icon: "/home.svg",
        iconBg: "bg-green-50",
        en: {
            title: "Home Energy Cleansing & Protection",
            subtitle: "Restoring harmony within the living space.",
            features: [
                "Home energy evaluation",
                "Negative vibration removal",
                "Family aura cleansing",
                "Protective strengthening",
                "Water therapy activation"
            ]
        },
        tn: {
            title: "வீடு மற்றும் குடும்ப ஆற்றல் சுத்திகரிப்பு",
            subtitle: "வீட்டில் இருக்கும் எதிர்மறை அதிர்வுகளை நீக்கி அமைதி மற்றும் வளத்தை உருவாக்குதல்.",
            features: [
                "வீட்டு ஆற்றல் ஆய்வு",
                "எதிர்மறை ஆற்றல் நீக்கம்",
                "குடும்ப ஆரா சுத்திகரிப்பு",
                "பாதுகாப்பு ஆற்றல் வலுப்படுத்தல்",
                "நீர் ஆற்றல் சிகிச்சை (Water Therapy)"
            ]
        }
    },
    {
        icon: "/lightning.svg",
        iconBg: "bg-amber-50",
        en: {
            title: "Face Reading",
            subtitle: "Facial structure reflects tendencies and life patterns. Balanced guidance — not fear-based prediction.",
            features: [
                "Career & financial tendencies",
                "Relationship indicators",
                "Future growth cycles",
                "Practical corrective remedies"
            ]
        },
        tn: {
            title: "முக வாசிப்பு வழிகாட்டல்",
            subtitle: "முக அமைப்பு ஒரு மனிதரின் வாழ்க்கை பாதைகள் மற்றும் சிந்தனை முறைகளை பிரதிபலிக்கிறது.",
            features: [
                "தொழில் மற்றும் பணவரவு சாத்தியங்கள்",
                "உறவு மற்றும் குடும்ப நிலைகள்",
                "வாழ்க்கை வளர்ச்சி சுழற்சிகள்",
                "மறைந்துள்ள திறமைகள்",
                "வாழ்க்கை முன்னேற்றத்திற்கு நடைமுறை தீர்வுகள்"
            ]
        }
    },
    {
        icon: "/brainstrom.svg",
        iconBg: "bg-purple-50",
        en: {
            title: "Energy Cleansing & Spiritual Protection",
            subtitle: "Spiritual methods to clear negative energy impacts and restore balance in your life.",
            features: [
                "Personal aura cleansing",
                "Advanced energy correction",
                "Protection strengthening",
                "Home & workplace reset",
                "Self-maintenance training classes"
            ]
        },
        tn: {
            title: "ஆற்றல் சுத்திகரிப்பு & ஆன்மீக பாதுகாப்பு",
            subtitle: "மனிதர்களுக்கு தெரியாமல் பல நேரங்களில் எதிர்மறை ஆற்றல் தாக்கங்கள் ஏற்படலாம். அதை சரி செய்யும் ஆன்மீக முறைகள்.",
            features: [
                "தனிப்பட்ட ஆரா சுத்திகரிப்பு",
                "ஆழமான ஆற்றல் திருத்தம்",
                "ஆன்மீக பாதுகாப்பு வலுப்படுத்தல்",
                "வீடு மற்றும் வேலை இட ஆற்றல் சமநிலை",
                "சுய பாதுகாப்பு பயிற்சி வகுப்புகள்"
            ]
        }
    }
]

export default function LandingWellness() {
    const { language } = useLanguage();

    return (
        <section className="pt-24 pb-16 bg-white dark:bg-black w-full overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center mb-16 space-y-4">
                    <AnimatedText
                        text={language === "EN" ? "Let Energy Flow Within\nLive A Divine Life Outside" : "ஆற்றல் உள்ளுக்குள் பெருகட்டும்\nஆன்மீக வாழ்க்கை வெளியில் மலரட்டும்"}
                        as="h2"
                        className="font-outfit font-bold text-[28px] sm:text-[34px] md:text-[40px] leading-[36px] sm:leading-[40px] md:leading-[50px] tracking-[0px] text-[#1a110a] dark:text-[#E8DCCB] whitespace-pre-line"
                    />
                    <p className="font-outfit font-normal text-[15px] sm:text-[18px] leading-[22.75px] text-[#6b625a] dark:text-zinc-400 max-w-3xl mx-auto opacity-90">
                        {language === "EN"
                            ? "22 years of dedicated spiritual practice helping individuals, families, and business professionals overcome unseen obstacles and restore energetic balance."
                            : "தனிநபர்கள், குடும்பங்கள் மற்றும் வணிகர்களுக்கு கடந்த 22 ஆண்டுகளாக ஆன்மீக பயிற்சி மூலம் மறைந்திருக்கும் தடைகளை நீக்கி, ஆற்றல் சமநிலையை மீட்டெடுக்க உதவுகிறோம்."}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {wellnessCards.map((card, index) => (
                        <SectionReveal
                            key={index}
                            delay={index * 0.1}
                            className="flex flex-col items-start p-8 rounded-[38px] border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all hover:-translate-y-1 h-full"
                        >
                            {/* Top Content Area with Exact Space for Alignment */}
                            <div className="min-h-fit w-full flex flex-col">
                                <div className={`h-[52px] w-[52px] rounded-full flex items-center justify-center mb-4 ${card.iconBg} shrink-0`}>
                                    <Image src={card.icon} alt="icon" width={24} height={24} style={{ height: "auto" }} className="object-contain" />
                                </div>

                                <div className="min-h-fit flex items-start mb-1">
                                    <h3 className="font-outfit font-bold text-[20px] leading-[28px] text-[#112338] dark:text-white">
                                        {card[language === "EN" ? "en" : "tn"].title}
                                    </h3>
                                </div>
                            </div>

                            <ul className="space-y-2 w-full mt-4">
                                {card[language === "EN" ? "en" : "tn"].features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-[#1a110a] dark:text-gray-300 font-normal">
                                        <div className="mt-[9px] h-1.5 w-1.5 rounded-full bg-black dark:bg-white shrink-0" />
                                        <span className="font-outfit text-[16px] leading-[22.75px]">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
