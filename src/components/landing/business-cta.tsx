"use client";

import { useLanguage } from "@/context/LanguageContext"
import { CtaCardTemplate } from "./cta-card-template"

interface BusinessCtaProps {
    className?: string;
    delay?: number;
}

export function BusinessCta({ className = "", delay = 0.4 }: BusinessCtaProps) {
    const { language } = useLanguage();

    return (
        <CtaCardTemplate
            titleEn="Business Energy Alignment & Remedies"
            titleTn="தொழில் முறையில் பரிகாரங்கள்"
            descEn="Trust your instincts"
            descTn="உங்கள் உள்ளுணர்வை நம்புங்கள்"
            buttonEn="Book Now"
            buttonTn="இப்போதே முன்பதிவு செய்யுங்கள்"
            className={className}
            delay={delay}
        />
    )
}
