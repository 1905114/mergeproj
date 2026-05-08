"use client";

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import GreenGradientBlobs from "@/components/GreenGradientBlobs"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"

export default function LandingCtaBanner() {
    const { language } = useLanguage();

    const t = {
        topTitle: language === "EN" ? "BOOK YOUR CONSULTATION" : "உங்கள் ஆலோசனையை முன்பதிவு செய்யுங்கள்",
        topDesc: language === "EN" ? "Deep dive into your personal energy blueprint with a 1-on-1 session." : "1-க்கு-1 அமர்வில் உங்கள் தனிப்பட்ட ஆற்றல் வடிவமைப்பை ஆழமாக அறிந்து கொள்ளுங்கள்.",
        bottomBadge: language === "EN" ? "Exclusive Community" : "சிறப்பு சமூக குழு",
        bottomTitle: language === "EN" ? "Join Our Inner Circle" : "எங்கள் வாட்ஸ்அப் சமூகத்தில்\n இணையுங்கள்",
        bottomDesc: language === "EN" ? "Experience exclusive spiritual insights, daily affirmations, and direct access to our experts by joining our private WhatsApp community." : "சிறப்பு ஆன்மீக அறிவுரைகள், தினசரி உறுதிமொழிகள்,\nமற்றும் எங்கள் நிபுணர்களை நேரடியாக அணுகும்\nவாய்ப்பைப் பெறுங்கள்.",
        msg1: language === "EN" ? 'Good morning everyone! Today\'s affirmation: "I am a vessel of peace." ✨' : 'இன்றைய உறுதிமொழி: "நான்\nஅமைதியின் பாத்திரம்." ✨',
        msg2: language === "EN" ? "Joining now! Thank you for the guidance." : "இப்போது சேர்கிறேன்! வழிகாட்டுதலுக்கு நன்றி.",
        msg3: language === "EN" ? "Check out the new meditation session uploaded to the portal!" : "புதிய தியான அமர்வு போர்ட்டலில்\nபதிவேற்றப்பட்டுள்ளது \u2013 பார்த்து\nகொள்ளுங்கள்!"
    }

    return (
        <section className="pt-4 pb-24 bg-white dark:bg-black overflow-hidden relative flex flex-col items-center">
            <div className="container px-4 sm:px-6 lg:px-8 max-w-[1240px] space-y-12">


                {/* WhatsApp Inner Circle Banner */}
                <SectionReveal
                    className="relative w-full rounded-[40px] bg-[#f4faee]/80 dark:bg-green-950/20 border border-[#e2ebd9] dark:border-green-900/40 overflow-hidden shadow-sm flex flex-col lg:flex-row items-center p-8 sm:p-14 lg:p-20 gap-12 lg:gap-24"
                    delay={0.2}
                    scale={true}
                >
                    {/* Faded Background Icon */}
                    <svg className="absolute top-10 right-16 w-40 h-40 text-[#dfebd4] dark:text-green-900/40 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path fillRule="evenodd" clipRule="evenodd" d="M21.2 5.09995C21.2 3.82967 20.1703 2.79995 18.9 2.79995H5.1C3.82974 2.79995 2.8 3.82969 2.8 5.09995V16.6C2.8 17.8702 3.82974 18.9 5.1 18.9H13.784L19.261 22.0306C19.5539 22.198 19.9234 22.1264 20.1245 21.8465C20.1741 21.7774 20.208 21.6963 20.2229 21.6096L21.2 15.9082V5.09995Z" /></svg>

                    {/* Left Content */}
                    <div className="w-full lg:w-[45%] relative z-10 flex flex-col items-start text-left">
                        <div className="inline-flex items-center gap-2 bg-[#dcfce7] dark:bg-green-900/60 text-[#16a34a] dark:text-green-400 px-4 py-2 rounded-full text-[13px] font-bold mb-8 font-outfit shadow-sm">
                            <Image src="/Union.svg" alt="whatsapp" width={16} height={16} className="w-4 h-4" />
                            <span>{t.bottomBadge}</span>
                        </div>

                        <AnimatedText
                            text={t.bottomTitle}
                            as="h2"
                            className="text-[28px] sm:text-[36px] md:text-[40px] font-extrabold text-[#112338] dark:text-white mb-6 leading-[1.2] tracking-tight whitespace-pre-line font-outfit"
                        />

                        <p className="text-[#596574] dark:text-gray-400 text-[15px] sm:text-[16px] leading-[22px] sm:leading-[26px] font-medium mb-10 whitespace-pre-line font-outfit">
                            {t.bottomDesc}
                        </p>

                        <button 
                            className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-[15px] py-[16px] px-8 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-md shadow-green-500/20 hover:shadow-lg font-outfit whitespace-nowrap duration-300 hover:scale-[1.05] active:scale-[0.98] group cursor-pointer"
                            onClick={() => window.open(process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK || "https://chat.whatsapp.com/CAoeiOWFlyhJEBCucV6bpR", "_blank")}
                        >
                            <Image src="/Union.svg" alt="whatsapp" width={20} height={20} className="w-5 h-5 flex-shrink-0" />
                            {language === "EN" ? "Join WhatsApp Community" : "வாட்ஸ்அப் சமூகத்தில் சேருங்கள்"}
                            <div className="ml-2 flex items-center overflow-hidden w-0 group-hover:w-8 transition-all duration-300 ease-out">
                                <div className="h-[2px] bg-white w-0 group-hover:w-4 transition-all duration-300 ease-out -mr-1"></div>
                                <ArrowRight className="h-5 w-5 shrink-0" />
                            </div>
                        </button>
                    </div>

                    {/* Right Content - Chat Mockup */}
                    <div className="w-full lg:w-[55%] relative z-10 flex justify-center lg:justify-end">
                        <div className="bg-white dark:bg-zinc-800 rounded-[24px] p-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)] w-full max-w-[440px] border border-gray-100 dark:border-zinc-700">
                            {/* Chat Header */}
                            <div className="flex items-center gap-4 mb-5 border-b border-gray-100 dark:border-zinc-700 pb-5">
                                <div className="w-10 h-10 rounded-full bg-[#fae8db] dark:bg-orange-900/40 text-[#ea580c] dark:text-orange-400 flex items-center justify-center font-bold text-sm">
                                    SV
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[14px] font-extrabold text-[#0f172a] dark:text-white leading-tight font-outfit mb-0.5">
                                        {language === "EN" ? "Sri Sidhi Vinaayagar Meditation Academy" : "ஸ்ரீ சித்தி விநாயகர் தியான அகாடமி"}
                                    </h4>
                                    <p className="text-[11px] font-medium text-[#94a3b8] dark:text-gray-400 font-outfit">
                                        {language === "EN" ? "2,481 members • Online" : "2,481 உறுப்பினர்கள் • ஆன்லைனில்"}
                                    </p>
                                </div>
                            </div>

                            {/* Chat Messages */}
                            <div className="space-y-4">
                                <div className="bg-[#f0f4f8] dark:bg-zinc-900 text-[#475569] dark:text-gray-300 text-[13px] p-3.5 px-4 rounded-xl rounded-tl-sm w-[85%] font-medium leading-[20px] font-outfit whitespace-pre-line border border-gray-50/50 dark:border-zinc-800">
                                    {t.msg1}
                                </div>
                                <div className="flex justify-end">
                                    <div className="bg-[#feebd9] dark:bg-orange-900/40 text-[#c24a10] dark:text-orange-400 text-[13px] p-3.5 px-4 rounded-xl rounded-tr-sm w-[88%] font-medium leading-[20px] font-outfit">
                                        {t.msg2}
                                    </div>
                                </div>
                                <div className="bg-[#f0f4f8] dark:bg-zinc-900 text-[#475569] dark:text-gray-300 text-[13px] p-3.5 px-4 rounded-xl rounded-tl-sm w-[90%] font-medium leading-[20px] font-outfit whitespace-pre-line border border-gray-50/50 dark:border-zinc-800">
                                    {t.msg3}
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionReveal>

            </div>
        </section>
    )
}
