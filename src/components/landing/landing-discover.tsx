"use client";

import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import { BusinessCta } from "./business-cta"

const imbalanceSigns = [
    {
        en: "Repeated business or financial blocks",
        tn: "தொழில் அல்லது பணிகளில் தொடர்ச்சியான தடைகள்"
    },
    {
        en: "Sudden obstacles despite consistent effort",
        tn: "தொடர்ச்சியான முயற்சிகளுக்கு இடையேயும் திடீர் தடைகள்"
    },
    {
        en: "Unexplained stress within the home environment",
        tn: "வீட்டுச் சூழலில் விவரிக்க முடியாத மனஅழுத்தம்"
    },
    {
        en: "Lack of clarity in career or life direction",
        tn: "தொழில் அல்லது வாழ்க்கை திசையில் தெளிவின்மை"
    },
    {
        en: "Feeling energetically drained or stuck",
        tn: "ஆற்றல் குறைந்த உணர்வு அல்லது தேக்கநிலை"
    },
    {
        en: "Negative patterns repeating in relationship",
        tn: "உறவுகளில் மீண்டும் மீண்டும் ஏற்படும் எதிர்மறை நிலைகள்"
    }
]

const progressMetrics = [
    { labelEn: "Inner Peace", labelTn: "Inner Peace", value: "92%", statusEn: "Balanced", statusTn: "Balanced", width: "92%" },
    { labelEn: "Energy Flow", labelTn: "Energy Flow", value: "89%", statusEn: "Stable", statusTn: "Stable", width: "89%" },
    { labelEn: "Financial Flow", labelTn: "Financial Flow", value: "87%", statusEn: "Strengthened", statusTn: "Strengthened", width: "87%" },
    { labelEn: "Mental Clarity", labelTn: "Mental Clarity", value: "90%", statusEn: "Improved", statusTn: "Improved", width: "90%" }
]

export default function LandingDiscover() {
    const { language } = useLanguage();

    return (
        <section className="py-16 md:py-24 bg-white dark:bg-black overflow-hidden flex justify-center">
            <div className="container px-4 sm:px-6 lg:px-8 w-full max-w-[1240px]">
                {/* Business CTA above the Discover Section */}
                <BusinessCta className="py-0 mb-16" />

                {/* Main rounded container */}
                <div className="flex flex-col lg:flex-row w-full rounded-[32px] overflow-hidden shadow-lg border border-gray-100 dark:border-zinc-800">

                    {/* Left Side: Content */}
                    <div className="w-full lg:w-[45%] bg-[#FEFBD0] dark:bg-[#FEFBD0]/90 p-10 md:p-14 lg:p-16 flex flex-col justify-center">
                        <p className="font-outfit font-bold text-[#1a110a] tracking-[0.1em] mb-6 text-[13px] uppercase">
                            {language === "EN" ? "YOUR JOURNEY" : "உங்கள் பயணம்"}
                        </p>

                        <AnimatedText
                            text={language === "EN" ? "Discover, align, and awaken your inner spirit." : "உள்ளார்ந்த ஆற்றலை விழிப்புட்டுங்கள்"}
                            as="h2"
                            className="font-outfit text-[26px] sm:text-[34px] md:text-[40px] font-bold text-[#1a110a] mb-8 leading-[1.2] tracking-tight"
                        />

                        <p className="font-outfit text-[16px] leading-[1.6] text-[#1a110a]/80 mb-10">
                            {language === "EN"
                                ? "Every space and individual carries an energetic field. When this energy becomes imbalanced due to stress, environment, or accumulated negativity, it can influence clarity, relationships, financial flow, and emotional wellbeing. Energy correction focuses on identifying these subtle imbalances and restoring harmony so that life can progress naturally."
                                : "ஒவ்வொரு இடத்திற்கும் தனிநபருக்கும் ஒரு ஆற்றல் களம் உள்ளது. மனஅழுத்தம், சுற்றுச்சூழல் அல்லது எதிர்மறை ஆற்றலால் இந்த சமநிலை குலைந்தால், அது தெளிவு, உறவுகள், நிதி ஓட்டம் மற்றும் உணர்ச்சி நல்வாழ்வை பாதிக்கலாம். ஆற்றல் சீரமைப்பு இந்த நுட்பமான ஏற்றத்தாழ்வுகளைக் கண்டறிந்து, வாழ்க்கை இயல்பாக முன்னேற அமைதியை மீட்டெடுப்பதில் கவனம் செலுத்துகிறது."}
                        </p>

                        <h3 className="font-outfit font-bold text-[#1a110a] text-[18px] mb-6">
                            {language === "EN" ? "Common Signs of Energetic Imbalance" : "ஆற்றல் சமநிலையின்மையின் பொதுவான அறிகுறிகள்"}
                        </h3>

                        <ul className="space-y-4">
                            {imbalanceSigns.map((sign, index) => (
                                <SectionReveal key={index} delay={index * 0.1} scale={false}>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-2 h-1.5 w-1.5 rounded-full bg-black shrink-0" />
                                        <span className="font-outfit text-[15px] text-[#1a110a] font-medium leading-relaxed">
                                            {language === "EN" ? sign.en : sign.tn}
                                        </span>
                                    </li>
                                </SectionReveal>
                            ))}
                        </ul>
                    </div>

                    {/* Right Side: Image & Progress Card */}
                    <div className="w-full lg:w-[55%] relative min-h-[500px] lg:min-h-full flex items-center justify-center">
                        <Image
                            src="/Discover.jpeg"
                            alt="Waterfall meditation"
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover blur-[2px]"
                            priority
                        />

                        {/* Custom Overall Life Progress Card */}
                        <SectionReveal delay={0.3} className="relative z-10 w-[90%] max-w-[440px] bg-black/30 backdrop-blur-xl border border-white/20 rounded-[30px] p-8 shadow-2xl">
                            <h4 className="text-white font-outfit font-bold text-[24px] mb-1">
                                Overall Life Progress
                            </h4>
                            <p className="text-[#fae588] font-outfit font-bold text-[12px] tracking-widest uppercase mb-8">
                                91% ALIGNED
                            </p>

                            <div className="space-y-7">
                                {progressMetrics.map((metric, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-white/90 font-outfit font-medium text-[14px]">
                                                {language === "EN" ? metric.labelEn : metric.labelTn}
                                            </span>
                                            <span className="text-white/90 font-outfit font-bold text-[13px]">
                                                {language === "EN" ? `${metric.value} ${metric.statusEn}` : `${metric.value} ${metric.statusTn}`}
                                            </span>
                                        </div>
                                        <div className="h-[5px] w-full bg-white/20 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#fbd037] rounded-full shadow-[0_0_10px_rgba(251,208,55,0.5)]"
                                                style={{ width: metric.width }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </SectionReveal>
                    </div>

                </div>
            </div>
        </section>
    )
}
