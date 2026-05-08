"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface RegisterButtonProps {
    className?: string;
    sessionName?: string;
    showIcon?: boolean;
    variant?: "default" | "sm";
    textEn?: string;
    textTn?: string;
    href?: string;
}

export function RegisterButton({ 
    className, 
    sessionName = "One on One session - 45 mins", 
    showIcon = true,
    variant = "default",
    textEn,
    textTn,
    href
}: RegisterButtonProps) {
    const { language } = useLanguage();

    const defaultText = language === "EN" ? "Book 1:1 Session" : "1:1 அமர்வை முன்பதிவு செய்யுங்கள்";
    const buttonText = language === "EN" ? (textEn || defaultText) : (textTn || defaultText);

    const buttonContent = (
        <div className={cn(
            "rounded-full bg-[#FFD541] text-black font-bold transition-all duration-300 hover:scale-[1.03] shadow-[0_15px_40px_-5px_rgba(255,213,65,0.5)] hover:shadow-[0_20px_50px_rgba(255,213,65,0.7)] cursor-pointer flex items-center justify-center gap-2 sm:gap-3 border-none relative overflow-hidden active:scale-[0.98]",
            variant === "sm" ? "h-11 px-6 text-[13px]" : "h-12 sm:h-[64px] w-full max-w-[280px] sm:max-w-[400px] md:max-w-[541px] px-6 sm:px-10 text-[15px] sm:text-[18px] mx-auto",
            className
        )}>
            {showIcon && <Sparkles className={cn(variant === "sm" ? "h-3.5 w-3.5" : "h-5 w-5 sm:h-6 sm:w-6", "text-white relative z-10")} fill="white" />}
            <span className={cn("font-outfit relative z-10", variant === "sm" ? "font-semibold" : "font-extrabold")}>
                {buttonText}
            </span>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none transition-transform duration-500" />
            
            {variant !== "sm" && (
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full pointer-events-none" />
            )}
        </div>
    );

    return (
        <div className={cn("relative group", variant === "sm" ? "w-auto" : "w-full flex justify-center")}>
            {/* Soft Ambient Glow behind button */}
            <div className={cn(
                "absolute bg-[#FFD541] blur-3xl opacity-30 group-hover:opacity-50 transition-all duration-300 rounded-full",
                variant === "sm" ? "-inset-2" : "-inset-4"
            )} />

            {href ? (
                <Link href={href} className="w-full">
                    {buttonContent}
                </Link>
            ) : (
                <Link href={`/checkout?session=${encodeURIComponent(sessionName)}`} className="w-full">
                    {buttonContent}
                </Link>
            )}
        </div>
    );
}
