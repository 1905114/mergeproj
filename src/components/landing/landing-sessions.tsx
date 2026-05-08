"use client";

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import { cn } from "@/lib/utils"

const sessions = [
    {
        image: "/Session_1.1.png",
        icon: "/Recharge_icon.png",
        iconBg: "bg-[#25155C]/60",

        en: {
            title: "Meditation Demo Session",
            subtitle: "Join Our Transformational Meditation Demo Session. Awaken Your Inner Energy & Transform Your Life.",
            price: "Demo session: ₹99",
            schedule: "30 March 2026",
            timeInfo: "90 Minutes | 📞 9585044188 |⚠️ Limited Seats Available!",
            features: [
                "Master Your Breath & Mind",
                "Increase Spiritual Energy",
                "Clear Mind Blocks for Success",
                "Develop Intuition & Third Eye"
            ]
        },
        tn: {
            title: "தியான டெமோ வகுப்பு",
            subtitle: "தியான டெமோ வகுப்பில் சேருங்கள். உள் சக்தியை உணருங்கள் & உங்கள் வாழ்க்கையை மாற்றுங்கள்.",
            price: "டெமோ வகுப்பு: ₹99",
            schedule: "30 மார்ச் 2026",
            timeInfo: "90 நிமிடங்கள் | 📞 9585044188 |⚠️ குறைந்த இடங்கள் மட்டுமே!",
            features: [
                "தியானத்தின் அடிப்படை முறைகள்",
                "மூச்சுப் பயிற்சி நுட்பங்கள்",
                "தினசரி வாழ்க்கையில் தியானத்தின் பயன்கள்",
                "மன அமைதி பெறும் வழிகள்"
            ]
        }
    },
    {
        image: "/Session-3.png",
        icon: "/heart_icon.png",
        iconBg: "bg-[#023328]/60",

        en: {
            title: "One on One session - 45 mins",
            subtitle: "What You Will Receive in This Session:",
            price: "Special Offer: ₹1600",
            schedule: "Note: After booking, our team will contact you within 24 hours to schedule your session.",
            timeInfo: "",
            features: [
                "Nature Analysis: Understand your true personality and inner nature.",
                "Behaviour & Mannerisms: Insights into your habits, reactions, and behaviour patterns.",
                "Current Life Situation: Clarity about what is happening in your present life phase.",
                "Work / Business Guidance: Suggestions and remedies for career growth or business improvement.",
                "Home & Energy Remedies: Simple remedies to improve peace, positivity, and harmony at home.",
                "Do’s & Don’ts: Clear guidance on what to follow and what to avoid for better results.",
                "Follow-Up Support: Option for follow-up session to track progress and guide further."
            ]
        },
        tn: {
            title: "தனிப்பட்ட அமர்வு - 45 நிமிடம்",
            subtitle: "இந்த ஆலோசனையில் நீங்கள் பெறுவது:",
            price: "சிறப்புச் சலுகை: ₹1600",
            schedule: "குறிப்பு: முன்பதிவு செய்த 24 மணிநேரத்திற்குள் எங்கள் குழு உங்களைத் தொடர்பு கொள்ளும்.",
            timeInfo: "",
            features: [
                "உங்கள் இயல்பு (Nature) விளக்கம்: உங்கள் உண்மையான தன்மை மற்றும் உள்ளார்ந்த இயல்பை அறிதல்.",
                "பழக்கவழக்கம் & நடத்தை (Mannerisms): உங்கள் பழக்கங்கள், நடத்தை மற்றும் எதிர்வினைகளைப் புரிந்து கொள்வது.",
                "தற்போதைய வாழ்க்கை நிலை (Present Situation): இப்போது உங்கள் வாழ்க்கையில் என்ன நடைபெறுகிறது என்பதை தெளிவாக அறிதல்.",
                "வேலை / தொழில் வழிகாட்டல் (Work / Business Remedies): உங்கள் தொழில் அல்லது வியாபார வளர்ச்சிக்கு தேவையான பரிகாரங்கள் மற்றும் வழிகள்.",
                "வீட்டு பரிகாரங்கள் (House Remedies): வீட்டில் அமைதி, நன்மை மற்றும் சக்தி அதிகரிக்க எளிய பரிகாரங்கள்.",
                "செய்ய வேண்டியது & தவிர்க்க வேண்டியது (Do’s & Don’ts): சரியான முடிவுகளுக்கான தெளிவான வழிகாட்டுதல்.",
                "தொடர்ந்து ஆலோசனை (Follow-Up Session): முன்னேற்றத்தைப் பார்க்க மற்றும் மேலதிக வழிகாட்டலுக்கான தொடர்ச்சி ஆலோசனை."
            ]
        }
    },
    {
        image: "/Frame 2147205178.png",
        icon: "/lotus.png",
        iconBg: "bg-[#42221C]/60",

        en: {
            title: "Auto-Writing Program",
            subtitle: "Learn a powerful spiritual practice that allows your hand to become a bridge between your conscious mind and higher guidance.",
            price: "Special Offer: ₹12,599",
            //schedule: "Starts on 17th April 2026",
            timeInfo: "5 days intensive program",
            features: [
                "Connect. Receive. Transform.",
                "Your Spirit Guides Are Waiting to Help You.",
                "Awaken Your Soul's True Guidance."
            ]
        },
        tn: {
            title: "ஆட்டோ எழுதுதல் பயிற்சி",
            subtitle: "உங்கள் உள்ளுணர்வையும் ஆன்மிக வழிகாட்டுதலையும் இணைக்கும் பயிற்சி.",
            price: "சிறப்புச் சலுகை: ₹12599",
            // schedule: "ஏப்ரல் 17, 2026 முதல் தொடங்குகிறது",
            timeInfo: "5 நாட்கள் தீவிர பயிற்சி",
            features: [
                "உள்ளுணர்வு வளர்ச்சி",
                "ஆன்மிக தொடர்பு",
                "உள் வழிகாட்டல் பெறுதல்"
            ]
        }
    }
]

export default function LandingSessions() {
    const { language } = useLanguage();
    const router = useRouter();
    const [expandedCards, setExpandedCards] = useState<number[]>([]);

    const toggleCard = (index: number) => {
        setExpandedCards(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    return (
        <section id="sessions" className="py-24 bg-white">
            <div className="container px-4 md:px-6 lg:max-w-[1350px] mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <AnimatedText
                        text={language === "EN" ? "Book your Session" : "உங்கள் அமர்வை முன்பதிவு செய்யுங்கள்"}
                        as="h2"
                        className="font-outfit font-bold text-[32px] sm:text-[36px] md:text-[40px] leading-[40px] tracking-[0px] text-center text-[#3A2A1A] dark:text-[#E8DCCB]"
                    />
                    <p className="font-outfit font-normal text-[16px] sm:text-[18px] leading-[24px] tracking-[0px] text-center text-[#6b625a] dark:text-zinc-400">
                        {language === "EN"
                            ? "What people say about their transformation journey."
                            : "அவர்களின் மாற்றப் பயணத்தைப் பற்றி மக்கள் கூறுவது"}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
                    {sessions.map((session, index) => {
                        const isExpanded = expandedCards.includes(index);
                        const langData = session[language === "EN" ? "en" : "tn"];
                        const allFeatures = langData.features;
                        const displayFeatures = isExpanded ? allFeatures : allFeatures.slice(0, 3);

                        return (
                            <SectionReveal
                                key={index}
                                delay={index * 0.15}
                                className="overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col hover:-translate-y-2 transition-all duration-300 bg-[#FFF3CD] rounded-[2.5rem] h-full"
                            >
                                {/* Image Header */}
                                <div className={cn(
                                    "relative h-[250px] sm:h-[300px] w-full shrink-0 overflow-hidden",
                                    !session.en.title.includes("Auto-Writing") && "bg-black"
                                )}>
                                    <Image
                                        src={session.image}
                                        alt="Session Image"
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className={cn(
                                            "w-full h-full transition-all duration-300",
                                            session.en.title.includes("Auto-Writing") ? "object-cover" : "object-contain",
                                            session.en.title.includes("One on One")
                                                ? "md:scale-[1.15] md:hover:scale-[1.2]"
                                                : session.en.title.includes("Auto-Writing")
                                                    ? ""
                                                    : "hover:scale-105"
                                        )}
                                    />
                                </div>

                                {/* Content Body */}
                                <div className="flex flex-col flex-1 p-8 sm:p-10 pb-12">
                                    {/* Content Heading and Schedule with Reserved Height */}
                                    <div className="flex-1 flex flex-col">
                                        <h3 className="font-outfit font-semibold text-[20px] leading-[30px] text-[#2a1b11] flex-shrink-0">
                                            {langData.title}
                                        </h3>
                                        <p className="font-outfit font-normal text-[13.6px] leading-[19px] text-[#2a1b11]/80 mt-4 line-clamp-3">
                                            {langData.subtitle}
                                        </p>

                                        {langData.price && (
                                            <div className="mt-4 text-left">
                                                {(() => {
                                                    const priceStr = langData.price;
                                                    const parts = priceStr.split(':');
                                                    if (parts.length === 2) {
                                                        return (
                                                            <div className="flex flex-wrap items-baseline gap-2">
                                                                <span className="font-outfit font-semibold text-[20px] leading-[28px] text-[#2a1b11]">
                                                                    {parts[0]}:
                                                                </span>
                                                                <span className="font-outfit font-bold text-[24px] leading-[40px] text-[#2a1b11]">
                                                                    {parts[1].trim()}
                                                                </span>
                                                            </div>
                                                        );
                                                    }
                                                    return (
                                                        <p className="font-outfit font-normal text-[13.6px] leading-[19px] text-[#2a1b11]">
                                                            {priceStr}
                                                        </p>
                                                    );
                                                })()}
                                            </div>
                                        )}

                                        <div className="mt-auto pt-6 space-y-1 text-left">
                                            <p className="font-outfit font-bold text-[16px] leading-[24px] text-[#2a1b11]">
                                                {langData.schedule}
                                            </p>
                                            <p className="font-outfit font-normal text-[13.6px] leading-[19px] text-[#2a1b11]/80">
                                                {langData.timeInfo}
                                            </p>
                                        </div>
                                    </div>

                                    <ul className="space-y-3.5 mt-8 mb-4">
                                        {displayFeatures.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3.5 text-[13.6px] leading-[19px] text-[#1a110a] font-normal animate-in fade-in slide-in-from-top-1 duration-300">
                                                <div className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#1a110a] shrink-0" />
                                                <span className="font-outfit">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Read More Toggle */}
                                    {allFeatures.length > 2 && (
                                        <div
                                            className="flex items-center justify-start gap-2 mb-8 cursor-pointer text-[#1a110a] hover:opacity-70 transition-all group"
                                            onClick={() => toggleCard(index)}
                                        >
                                            <span className="font-outfit font-normal text-[13.6px] leading-[19px]">
                                                {isExpanded ? "Show less" : "Read more"}
                                            </span>
                                            <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", isExpanded && "rotate-180")} />
                                        </div>
                                    )}

                                    <Button
                                        className="w-full h-[64px] rounded-full bg-[#FFD541] hover:bg-[#e6b800] text-[#1a110a] font-outfit font-bold text-[18px] shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] border-none mt-auto"
                                        onClick={() => {
                                            const name = session["en"].title;
                                            const price = session["en"].price.replace(/[^\d]/g, '');
                                            const date = session["en"].schedule || "";
                                            router.push(`/checkout?session=${encodeURIComponent(name)}&price=${price}&date=${encodeURIComponent(date)}`);
                                        }}
                                    >
                                        Book Now
                                    </Button>
                                </div>
                            </SectionReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
