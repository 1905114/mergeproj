"use client";

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/context/LanguageContext"
import { BadgeCheck, Globe, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"
import { RegisterButton } from "@/components/ui/register-button"
import { motion, AnimatePresence } from "framer-motion"

const expertiseList = [
    { icon: "🔮", title: "Auto Writing", desc: "A protected method of guided spiritual communication for clarity and insight." },
    { icon: "🏢", title: "Business Energy Alignment", desc: "Helping entrepreneurs remove energetic blocks affecting growth and financial flow." },
    { icon: "🏠", title: "Home Energy Cleansing", desc: "Restoring balance and harmony within living spaces." },
    { icon: "👁", title: "Face Reading", desc: "Understanding personality patterns, life cycles, and future tendencies with practical remedies." },
    { icon: "🧘", title: "Meditation Training", desc: "From beginner to advanced levels — building inner clarity and strength." },
    { icon: "🔱", title: "Mantra Classes", desc: "Practical use of sound energy for emotional stability and protection." },
    { icon: "🌿", title: "Energy Cleansing & Protection", desc: "Advanced methods to restore, realign, and strengthen personal and environmental energy." }
]

export default function LandingProfile() {
    const { language } = useLanguage();
    const router = useRouter();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <>
        <section className="pt-24 pb-4 bg-white dark:bg-black overflow-hidden relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 relative">

                    {/* Left Avatar Image */}
                    <SectionReveal 
                        className="w-full lg:w-[45%] flex justify-center shrink-0"
                        scale={false}
                    >
                        <div className="relative aspect-[640/877] w-full max-w-[550px] overflow-hidden bg-gray-100 rounded-none shadow-sm">
                            <Image
                                src="/Cilent_about.png"
                                alt="Suresh Nagarajan - Profile"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </SectionReveal>

                    {/* Right Text Content */}
                    <SectionReveal 
                        className="w-full lg:w-[55%] space-y-12 font-outfit lg:pb-12"
                        delay={0.2}
                        scale={false}
                    >
                        {language === "EN" ? (
                        <>
                        <div className="space-y-4 border-b border-gray-200 dark:border-zinc-800 pb-8">
                           
                            <h2 className="text-[#b48e4d] font-outfit font-semibold text-[14px] md:text-[16px] tracking-wide mb-2 uppercase">
                               Aanmega Balaratna
                            </h2>
                            <p className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[32px] sm:text-[40px] md:text-[48px] leading-tight">
                                Medium Suresh Nagarajan
                            </p>
                             <p className="text-[#94a3b8] uppercase tracking-[0.2em] text-[13px] font-bold">
                                About the Mentor
                            </p>
                            <div className="flex flex-col gap-3 mt-6 text-[#475569] dark:text-zinc-400 font-medium">
                                <div className="flex items-center gap-3">
                                    <BadgeCheck className="w-[22px] h-[22px] text-[#2e7d32]" />
                                    <span>Established 2004 | 22 Years of Professional Experience</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Globe className="w-[22px] h-[22px] text-[#2e7d32]" />
                                    <span>Online Consultations (Singapore, Malaysia & Other Countries)</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-sm">
                                        <Image 
                                            src="/Union.svg" 
                                            alt="WhatsApp" 
                                            width={16} 
                                            height={16} 
                                            className="w-4 h-4"
                                        />
                                    </div>
                                    <a 
                                        href="https://wa.me/919585044188"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#25D366] transition-colors font-bold"
                                    >
                                        WhatsApp: +91 95850 44188
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Expandable Content Trigger */}
                        <div className="py-2">
                            <button 
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="flex items-center gap-2 text-[#b48e4d] font-bold text-[18px] hover:text-[#9a7b41] transition-colors group"
                            >
                                {isExpanded ? (
                                    <>Show Less <ChevronUp className="w-5 h-5 transition-transform group-hover:-translate-y-1" /></>
                                ) : (
                                    <>Read More <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-1" /></>
                                )}
                            </button>
                        </div>

                        <AnimatePresence>
                            {isExpanded && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-12">
                                        {/* Section 1 */}
                                        <div className="space-y-5">
                                            <h3 className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[26px]">Private. Ethical. Transformational.</h3>
                                            <p className="text-[#475569] dark:text-zinc-400 leading-relaxed text-[17.5px]">
                                                With over two decades of dedicated spiritual practice, Medium Suresh Nagarajan has guided individuals, families, and business professionals in overcoming unseen challenges and restoring energetic balance. His work is built on clarity, discipline, and real-world application — helping clients move forward with confidence and direction.
                                            </p>
                                            <ul className="space-y-3 mt-4">
                                                {["Confidential One-to-One Consultations", "Structured & Ethical Approach", "By Appointment Only"].map((item, i) => (
                                                    <li key={i} className="flex items-center gap-3 text-[#334155] dark:text-zinc-300 font-medium">
                                                        <CheckCircle2 className="w-[20px] h-[20px] text-[#2e7d32] shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>



                                        {/* Section 3 Area of expertise */}
                                        <div className="space-y-6 pt-8 border-t border-gray-200 dark:border-zinc-800">
                                            <h3 className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[26px]">Areas of Expertise</h3>
                                            <p className="text-[#475569] dark:text-zinc-400 leading-relaxed text-[17.5px]">
                                                Medium Suresh Nagarajan offers a range of structured spiritual services designed to address real-life challenges:
                                            </p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                                {expertiseList.map((exp, i) => (
                                                    <div key={i} className="bg-[#f8fafc] dark:bg-zinc-900 p-5 rounded-xl border border-gray-100 dark:border-zinc-800 shadow-sm">
                                                        <h4 className="font-bold text-[#1a110a] dark:text-[#E8DCCB] flex items-center gap-2 mb-2 text-[17px]">
                                                            <span>{exp.icon}</span> {exp.title}
                                                        </h4>
                                                        <p className="text-[#64748b] dark:text-zinc-400 text-[14.5px] leading-snug">{exp.desc}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Section 4 */}
                                        <div className="space-y-5 pt-8 border-t border-gray-200 dark:border-zinc-800">
                                            <h3 className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[26px]">Why Work With Medium Suresh Nagarajan?</h3>
                                            <p className="text-[#b48e4d] font-bold text-[19px]">Experience. Integrity. Results.</p>
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                                {["Serving Since 2004", "22 Years of Consistent Practice", "Ethical & Structured Spiritual Methods", "Confidential One-to-One Guidance", "International Client Experience", "Practical Solutions with Clear Direction"].map((item, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-[#334155] dark:text-zinc-300 text-[16px] font-medium">
                                                        <CheckCircle2 className="w-[20px] h-[20px] text-[#2e7d32] shrink-0 mt-0.5" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Philosophy Quote */}
                        <div className="border-l-[4px] border-[#FFD541] pl-6 py-3 my-10 bg-[#FFD541]/5 rounded-r-xl pr-4">
                            <p className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[22px] md:text-[26px] leading-[1.4]">
                                Get energy aligned, life grows naturally
                            </p>
                        </div>

                        <RegisterButton 
                            className="bg-[#FFD541] hover:bg-[#FBD037] mt-8"
                        />
                        </>
                        ) : (
                        <>
                        <div className="space-y-4 border-b border-gray-200 dark:border-zinc-800 pb-8">
                            <p className="text-[#94a3b8] uppercase tracking-[0.2em] text-[13px] font-bold">
                                அனுபவம் • நேர்மை • உண்மையான மாற்றம்
                            </p>
                            <h2 className="text-[#b48e4d] font-outfit font-bold text-[28px] md:text-[32px] tracking-wide mb-2 uppercase">
                                ஸ்ரீ சித்தி விநாயகர் தியான அகாடமி
                            </h2>
                            <p className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[40px] md:text-[48px] leading-tight">
                                மீடியம் சுரேஷ் நாகராஜன் 
                            </p>
                        </div>

                        {/* Expandable Content Trigger */}
                        <div className="py-2">
                            <button 
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="flex items-center gap-2 text-[#b48e4d] font-bold text-[18px] hover:text-[#9a7b41] transition-colors group"
                            >
                                {isExpanded ? (
                                    <>குறைவாகக் காட்டு <ChevronUp className="w-5 h-5 transition-transform group-hover:-translate-y-1" /></>
                                ) : (
                                    <>மேலும் வாசிக்க <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-1" /></>
                                )}
                            </button>
                        </div>

                        <AnimatePresence>
                            {isExpanded && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-5 pt-4">
                                        <ul className="space-y-5">
                                            {[
                                                { icon: "✨", text: "22 ஆண்டுகளாக தொடர்ந்து ஆன்மிக பயிற்சி மற்றும் வழிகாட்டல்" },
                                                { icon: "🏛️", text: "சித்தர் பரிகார முறைகள் மற்றும் பரிசோதிக்கப்பட்ட செயல்முறைகள்" },
                                                { icon: "🔒", text: "முழு ரகசியத்துடன் வழங்கப்படும் தனிப்பட்ட ஆலோசனை" },
                                                { icon: "🌍", text: "வெளி நாடுகளில் இருந்து வந்தவர்களின் நம்பிக்கை மற்றும் அனுபவம்" },
                                                { icon: "📈", text: "வாழ்க்கையில் முன்னேற்றம் தரும் தெளிவான நடைமுறை தீர்வுகள்" }
                                            ].map((item, i) => (
                                                <li key={i} className="flex items-start gap-3 text-[#334155] dark:text-zinc-300 font-medium text-[17px]">
                                                    <span className="shrink-0">{item.icon}</span>
                                                    <span>{item.text}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="border-l-[4px] border-[#FFD541] pl-6 py-3 my-10 bg-[#FFD541]/5 rounded-r-xl pr-4">
                            <p className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[22px] md:text-[26px] leading-[1.4]">
                                ஆற்றலை சமநிலைப்படுத்துங்கள், வாழ்க்கை இயல்பாக வளரும்
                            </p>
                        </div>

                        <div className="space-y-6 mt-8">
                            <h3 className="text-[#1a110a] dark:text-[#E8DCCB] font-bold text-[24px]">தனிப்பட்ட ஆலோசனை பதிவு செய்யுங்கள்</h3>
                            <p className="text-[#475569] dark:text-zinc-400 leading-relaxed text-[17px]">
                                உங்கள் வாழ்க்கையின் ஆற்றல் அமைப்பை (Energy Blueprint) ஆழமாக புரிந்து கொண்டு உங்களுக்கு தேவையான தெளிவான வழிகாட்டலை பெறுங்கள்.
                            </p>
                            <p className="text-[#b48e4d] font-bold text-[19px]">
                                1 – 1 தனிப்பட்ட ஆன்மிக ஆலோசனை
                            </p>
                        </div>

                        <div className="mt-8 flex flex-col gap-2">
                            <p className="text-[#1a110a] dark:text-[#E8DCCB] font-bold flex items-center gap-2">
                                🔶 Availability பார்க்க
                            </p>
                            <RegisterButton 
                                className="bg-[#FFD541] hover:bg-[#FBD037]"
                            />
                        </div>
                        </>
                        )}
                    </SectionReveal>
                </div>

                {/* Poster Section Added Below */}
                <div className="w-full mt-10">
                    <SectionReveal
                        className="w-full relative rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white"
                        delay={0.4}
                    >
                        <Image 
                            src="/Poster.png"
                            alt="Success and Transformation Poster"
                            width={1920}
                            height={1080}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </SectionReveal>
                </div>
            </div>
        </section>
    </>
    )
}
