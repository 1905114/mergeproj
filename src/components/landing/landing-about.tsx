"use client";

import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"

export default function LandingAbout() {
    const { language } = useLanguage();

    return (
        <section id="section" className="py-24 md:py-32 bg-white dark:bg-[#0a0a0a] overflow-hidden flex justify-center">
            <div className="container max-w-[1100px] px-6 sm:px-8">
                <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-24">

                    {/* Left Side Content */}
                    <SectionReveal
                        className="flex-1 space-y-8 w-full"
                        scale={false}
                    >
                        <div className="space-y-4">
                            <AnimatedText
                                text={language === "EN" ? "About the Practice - Auto Writing" : "பயிற்சி பற்றி - ஆட்டோ எழுதுதல்"}
                                as="h2"
                                className="font-outfit font-bold text-[40px] leading-[40px] tracking-[0px] text-[#231C01] dark:text-white"
                            />
                            <p className="font-outfit font-normal text-[18px] leading-[29.25px] tracking-[0px] text-[#616161] dark:text-zinc-400">
                                {language === "EN"
                                    ? "What people say about their transformation journey."
                                    : "அனுபவம் • நேர்மை • உண்மையான மாற்றம்"}
                            </p>
                        </div>

                        {language === "EN" ? (
                            <div className="space-y-6 font-outfit font-normal text-[18px] leading-[29.25px] text-[#616161] dark:text-zinc-400 max-w-lg">
                                <p>
                                    For a long time, people have used writing as a way to connect with inner wisdom and guidance.
                                </p>
                                <p>
                                    Now, you can also learn this simple method and experience it yourself.
                                </p>

                                <ul className="space-y-4 text-[#616161]">
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>Calm your mind and relax</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>Let your thoughts flow naturally while writing</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>Get clear answers for your life</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>Feel a deeper connection within yourself</span>
                                    </li>
                                </ul>

                                <div className="space-y-1 pt-2">
                                    <p className="font-outfit font-normal text-[#616161] text-[18px] leading-[29.25px] dark:text-zinc-400">
                                        Your hand becomes the connection.
                                    </p>
                                    <p className="font-outfit font-normal text-[#616161] text-[18px] leading-[29.25px] dark:text-zinc-400">
                                        Your writing becomes the message.
                                    </p>
                                    <p className="font-outfit font-bold text-[#231C01] text-[18px] leading-[29.25px] dark:text-white mt-4">
                                        Your hand becomes the portal. Your writing becomes the message
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6 font-outfit font-normal text-[18px] leading-[29.25px] text-[#616161] dark:text-zinc-400 max-w-lg">
                                <p>
                                    நீண்ட காலமாக, மனிதர்கள் உள் ஞானம் மற்றும் ஆன்மீக வழிகாட்டுதலைப் பெற எழுத்தைச் சக்திவாய்ந்த கருவியாகப் பயன்படுத்துகின்றனர்.
                                </p>
                                <p>
                                    இப்போது, நீங்களும் இந்த எளிய முறையைக் கற்றுக்கொண்டு அதை நீங்களே அனுபவிக்கலாம்.
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>உங்கள் மனதை அமைதிப்படுத்தி ஓய்வெடுங்கள்</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>எழுதும்போது உங்கள் எண்ணங்கள் இயல்பாக ஓடட்டும்</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>உங்கள் வாழ்க்கைக்கு தெளிவான பதில்களைப் பெறுங்கள்</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[18px] leading-none mt-1">✨</span>
                                        <span>உங்களுக்குள் ஆழமான ஆன்மீகத் தொடர்பை உணருங்கள்</span>
                                    </li>
                                </ul>

                                <div className="space-y-1 pt-2">
                                    <p className="font-outfit font-normal text-[#616161] text-[18px] leading-[29.25px] dark:text-zinc-400">
                                        உங்கள் கை இணைப்பாக மாறுகிறது.
                                    </p>
                                    <p className="font-outfit font-normal text-[#616161] text-[18px] leading-[29.25px] dark:text-zinc-400">
                                        உங்கள் எழுத்து செய்தியாக மாறுகிறது.
                                    </p>
                                    <p className="font-outfit font-bold text-[#231C01] text-[18px] leading-[29.25px] dark:text-white mt-4">
                                        உங்கள் கை ஒரு நுழைவாயிலாக மாறுகிறது. உங்கள் எழுத்து செய்தியாக மாறுகிறது.
                                    </p>
                                </div>
                            </div>
                        )}
                    </SectionReveal>

                    {/* Right Side Image */}
                    <SectionReveal
                        className="flex-1 w-full max-w-lg lg:max-w-none relative aspect-[4/5] group"
                        delay={0.2}
                    >
                        <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl bg-zinc-100">
                            <Image
                                src="/Session-2.png"
                                alt="Artistic spiritual guide representation"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </section>
    )
}
