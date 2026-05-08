"use client";

import { useLanguage } from "@/context/LanguageContext"
import Image from "next/image"
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import { CtaCardTemplate } from "./cta-card-template"
import { BusinessCta } from "./business-cta"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const testimonials = [
    {
        name: { en: "Abirami", tn: "அபிராமி" },
        text: {
            en: "I was suffering from severe menstrual cramps during my periods for a long time. The pain was so intense that I would even avoid riding my bike during those days because it was very difficult to manage the discomfort.\n\nAfter learning about the water therapy sessions and taking therapy from Master Suresh, I followed the therapy consistently for more than three months.\n\nGradually, I began to notice a significant reduction in the pain. My body started responding positively, and the intensity of the cramps reduced greatly.\n\nLast Year, I was even able to shift my entire house during my period days — something I would never have imagined earlier when the pain used to stop me from doing even simple activities.\n\nI feel immense gratitude for the water therapy, and I extend my heartfelt respect to all the Mahans and Master Suresh for the transformation in my life.",
            tn: "நான் நீண்ட காலமாக மாதவிடாய் காலத்தில் கடுமையான தசைப்பிடிப்புகளால் அவதிப்பட்டு வந்தேன். வலி மிகவும் கடுமையாக இருந்ததால் அந்த நாட்களில் நான் பைக் ஓட்டுவதைக் கூட தவிர்ப்பேன். \n\nமாஸ்டர் சுரேஷிடமிருந்து நீர் சிகிச்சை அமர்வுகளைப் பற்றி அறிந்து, அவரிடமிருந்து சிகிச்சை பெற்ற பிறகு, நான் மூன்று மாதங்களுக்கும் மேலாக சிகிச்சையைத் தொடர்ந்து பின்பற்றினேன். \n\nபடிப்படியாக, வலியில் குறிப்பிடத்தக்க குறைப்பை நான் கவனிக்க ஆரம்பித்தேன். எனது உடல் சாதகமாக பதிலளிக்கத் தொடங்கியது. \n\nகடந்த ஆண்டு, எனது மாதவிடாய் நாட்களில் எனது முழு வீட்டையும் இடமாற்றம் செய்ய முடிந்தது - வலிகளால் எளிய செயல்களைச் செய்ய முடியாமல் முடங்கியிருந்த எனக்கு இது ஒரு மிகப்பெரிய மாற்றம். \n\nநீர் சிகிச்சைக்காக நான் மிகுந்த நன்றியை உணர்கிறேன், மேலும் எனது வாழ்க்கையில் ஏற்பட்ட மாற்றத்திற்காக அனைத்து மகான்களுக்கும் மாஸ்டர் சுரேஷுக்கும் எனது மனமார்ந்த மரியாதையையும் தெரிவித்துக் கொள்கிறேன்."
        },
        role: { en: "Chennai", tn: "சென்னை" },
        avatar: "/testimonial-1.jpg"
    },
    {
        name: { en: "Srivastava", tn: "ஸ்ரீவத்ஸவா" },
        text: {
            en: "A Guru who always believe in guiding the way we need towards the growth of our progressive mindset towards the development of inner soul, inner beauty & inner peace ✨ which help automatically our outer development for sure ..\n\nWe, sincerely, humbly and whole heartedly want to thank you SureshJi for your presence and guidance in our life..\n\nPrivileged, Mr&Mrs Srivastava 🙏🙏🚩",
            tn: "நமது முற்போக்கான மனநிலையின் வளர்ச்சிக்கும், ஆத்ம வளர்ச்சி, உள் அழகு மற்றும் அமைதிக்கான வழிகாட்டுதலை வழங்குவதில் எப்போதும் நம்பிக்கை கொண்ட ஒரு குரு ✨ இது நிச்சயமாக நமது வெளிப்புற வளர்ச்சிக்கு தானாகவே உதவுகிறது..\n\nசுரேஷ் ஜி, எங்கள் வாழ்க்கையில் உங்கள் இருப்பு மற்றும் வழிகாட்டலுக்காக நாங்கள் மனப்பூர்வமாகவும், தாழ்மையுடனும் உங்களுக்கு நன்றி தெரிவிக்க விரும்புகிறோம்..\n\nபாக்கியம் பெற்றவர்கள், திரு மற்றும் திருமதி ஸ்ரீவத்ஸவா 🙏🙏🚩"
        },
        role: { en: "Malaysia", tn: "மலேசியா" },
        avatar: "/tetimonial_2.jpg"
    },
    {
        name: { en: "Rajeshwari", tn: "ராஜேஸ்வரி" },
        text: {
            en: "I approached sir when i want to speak with my father. Later I requested him to teach me auto writing. I was a memorable  one. Thank you sir🙏🙏",
            tn: '"நான் என் தந்தையுடன் பேச விரும்பியபோது ஐயாவை அணுகினேன். பின்னர் எனக்கு ஆட்டோ ரைட்டிங் கற்றுத் தருமாறு அவரிடம் கோரினேன். இது ஒரு மறக்க முடியாத அனுபவமாக அமைந்தது. நன்றி ஐயா 🙏🙏"'
        },
        role: { en: "Chennai", tn: "சென்னை" },
        avatar: "/testimonial_3.jpg"
    }
]

export default function LandingTestimonials() {
    const { language } = useLanguage();
    return (
        <section className="pt-0 pb-8 bg-white dark:bg-black overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                {/* Heading */}
                <div className="text-center mb-16 space-y-4">
                    <AnimatedText
                        text={language === "EN" ? "Real People, Real Results, Real Transformation" : "உண்மையான மக்கள், உண்மையான விளைவுகள், உண்மையான மாற்றம்"}
                        as="h2"
                        className="font-outfit font-bold text-[28px] sm:text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-[#1a110a] dark:text-white"
                    />
                    <p className="font-outfit font-normal text-[15px] sm:text-[18px] text-[#6b625a] dark:text-gray-400">
                        {language === "EN"
                            ? "What people say about their transformation journey."
                            : "அவர்களின் மாற்றப் பயணத்தைப் பற்றி மக்கள் கூறுவது"}
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8 items-stretch">
                    {testimonials.map((testi, index) => (
                        <TestimonialCard key={index} testi={testi} index={index} language={language} />
                    ))}
                </div>

            </div>
        </section>
    )
}
function TestimonialCard({ testi, index, language }: { testi: any, index: number, language: string }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const text = language === "EN" ? testi.text.en : testi.text.tn;
    
        // Check if text needs expansion (roughly > 120 chars or multi-paragraph)
    const needsExpansion = text.length > 120 || text.includes('\n\n');

    return (
        <SectionReveal
            delay={index * 0.1}
            className="flex flex-col p-8 lg:p-10 rounded-[28px] border border-[#F1F5F9] dark:border-zinc-100 bg-white dark:bg-zinc-900 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 h-full"
        >

            {/* Profile Info Top */}
            <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                    <img src={testi.avatar} alt={language === "EN" ? testi.name.en : testi.name.tn} className="h-full w-full object-cover" />
                </div>
                <div>
                    <h4 className="font-outfit font-bold text-[16px] text-[#1a1a1a] dark:text-white leading-tight">
                        {language === "EN" ? testi.name.en : testi.name.tn}
                    </h4>
                    <p className="font-outfit text-[12px] font-medium text-[#8F8A84] dark:text-gray-400 mt-0.5">
                        {language === "EN" ? testi.role.en : testi.role.tn}
                    </p>
                </div>
            </div>

            {/* Testimonial Text Bottom */}
            <div className="relative flex-1 flex flex-col">
                <AnimatePresence initial={false}>
                    <motion.div
                        animate={{ height: (isExpanded || !needsExpansion) ? "auto" : "72px" }} // ~3 lines
                        initial={false}
                        className="overflow-hidden"
                        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <p className={`font-outfit text-[14.5px] text-[#4A4A4A] dark:text-gray-300 leading-[1.6] font-medium italic whitespace-pre-line ${(!isExpanded && needsExpansion) ? 'line-clamp-3' : ''}`}>
                            "{text}"
                        </p>
                    </motion.div>
                </AnimatePresence>
                
                <div className="mt-auto pt-4">
                    {needsExpansion && (
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="flex items-center gap-1.5 text-[13px] font-bold text-[#8F644B] hover:text-[#7a5541] transition-colors"
                        >
                            {isExpanded ? (
                                <>Show Less <ChevronUp className="w-4 h-4" /></>
                            ) : (
                                <>Read More <ChevronDown className="w-4 h-4" /></>
                            )}
                        </button>
                    )}
                </div>
            </div>

        </SectionReveal>
    );
}
