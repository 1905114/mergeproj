"use client";

import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"
import { useRouter } from "next/navigation"
import { SectionReveal } from "@/components/ui/section-reveal"
import { RegisterButton } from "@/components/ui/register-button"

interface CtaCardTemplateProps {
    titleEn: string;
    titleTn: string;
    descEn: string;
    descTn: string;
    buttonEn: string;
    buttonTn: string;
    delay?: number;
    className?: string;
}

export function CtaCardTemplate({
    titleEn,
    titleTn,
    descEn,
    descTn,
    buttonEn,
    buttonTn,
    delay = 0.4,
    className = ""
}: CtaCardTemplateProps) {
    const { language } = useLanguage();
    const router = useRouter();

    return (
        <div className={`w-full flex justify-center px-6 py-8 ${className}`}>
            <SectionReveal
                delay={delay}
                className="w-full max-w-[672px]"
            >
                <div className="bg-[#FFF8DE] rounded-[32px] flex flex-col items-center justify-center text-center relative border-none shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] w-full min-h-[352px]" style={{ padding: "16px" }}>
                    {/* Inner Dashed Border - Custom SVG for precise dash spacing */}
                    <div
                        className="absolute inset-[12px] rounded-[24px] pointer-events-none"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='24' ry='24' stroke='%231A110A4D' stroke-width='3' stroke-dasharray='5%2c 5' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`
                        }}
                    />

                    <h2 className="text-[#1a1a1a] font-outfit font-extrabold text-[32px] md:text-[36px] leading-[1.2] max-w-[550px] relative z-10 mb-2">
                        {language === "EN" ? titleEn : titleTn}
                    </h2>

                    <p className="text-[#1a1a1a] font-outfit font-normal text-[16px] md:text-[18px] max-w-[520px] relative z-10 leading-relaxed opacity-85 mb-8">
                        {language === "EN" ? descEn : descTn}
                    </p>

                    <RegisterButton 
                        textEn={buttonEn}
                        textTn={buttonTn}
                        sessionName="One on One session - 45 mins"
                        className="sm:max-w-[400px]"
                    />
                </div>
            </SectionReveal>
        </div>
    )
}
