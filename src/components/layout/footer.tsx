"use client";

/*
import Link from "next/link";
import { Infinity } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";


const footerLinks: { title: { en: string; tn: string }; links: { name: { en: string; tn: string }; href: string }[] }[] = [
    {
        title: { en: "Company", tn: "நிறுவனம்" },
        links: [
            { name: { en: "About Us", tn: "எங்களைப் பற்றி" }, href: "#" },
            { name: { en: "Careers", tn: "வேலைவாய்ப்புகள்" }, href: "#" },
            { name: { en: "Press", tn: "செய்திகள்" }, href: "#" },
            { name: { en: "Our Science", tn: "எங்கள் அறிவியல்" }, href: "#" }
        ]
    },
    {
        title: { en: "Products", tn: "சேவைகள்" },
        links: [
            { name: { en: "Core Assessment", tn: "முக்கிய மதிப்பீடு" }, href: "#" },
            { name: { en: "App Download", tn: "செயலி பதிவிறக்கம்" }, href: "#" },
            { name: { en: "Supplements", tn: "கூடுதல் சத்துக்கள்" }, href: "#" },
            { name: { en: "For Clinics", tn: "மருத்துவமனைகளுக்கு" }, href: "#" }
        ]
    },
    {
        title: { en: "Legal", tn: "சட்டபூர்வமானவை" },
        links: [
            { name: { en: "Privacy Policy", tn: "தனியுரிமைக் கொள்கை" }, href: "#" },
            { name: { en: "Terms of Service", tn: "சேவை விதிமுறைகள்" }, href: "#" },
            { name: { en: "Cookie Policy", tn: "குக்கீ கொள்கை" }, href: "#" },
            { name: { en: "HIPAA Compliance", tn: "HIPAA இணக்கம்" }, href: "#" }
        ]
    }
]

const socialLinks = ["Twitter", "Instagram", "LinkedIn", "YouTube"]

export function Footer() {
    const { language } = useLanguage();

    return (
        <footer className="bg-white dark:bg-black py-20 border-t border-gray-100 dark:border-zinc-900 font-sans">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                <div className="flex flex-col lg:flex-row justify-between mb-32 gap-16 lg:gap-8">

                    <div className="w-full lg:w-[35%] space-y-6">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="h-8 w-8 relative">
                                <Image 
                                    src="/Desktop_logo.svg" 
                                    alt="Sri Sidhi Vinaayagar Meditation Academy"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-[15px] font-bold text-[#111] dark:text-white tracking-widest uppercase">
                                {language === "EN" ? "Sri Sidhi Vinaayagar Meditation Academy" : "ஸ்ரீ சித்தி விநாயகர் தியான அகாடமி"}
                            </span>
                        </Link>
                        <p className="text-[#64748b] dark:text-gray-400 text-[13px] leading-[1.8] max-w-sm">
                            {language === "EN" 
                                ? "The world's first AI-driven longevity ecosystem. Science-backed, medical-grade, human-focused." 
                                : "உலகின் முதல் AI-அடிப்படையிலான நீண்ட ஆயுள் சுற்றுச்சூழல் அமைப்பு. அறிவியல் ரீதியிலானது, மருத்துவ தரம் வாய்ந்தது, மனிதனை மையமாகக் கொண்டது."}
                        </p>
                    </div>

                    <div className="w-full lg:w-[60%] grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                        {footerLinks.map((column, i) => (
                            <div key={i} className="space-y-6 text-left">
                                <h4 className="text-[15px] font-bold text-[#111] dark:text-white">
                                    {language === "EN" ? column.title.en : column.title.tn}
                                </h4>
                                <ul className="space-y-4">
                                    {column.links.map((link, j) => (
                                        <li key={j}>
                                            <Link href={link.href} className="text-[13px] text-[#64748b] dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                                {language === "EN" ? link.name.en : link.name.tn}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 text-[12px] text-[#94a3b8] dark:text-gray-500 font-medium border-t border-gray-100 dark:border-zinc-900 mt-8">
                    <p>
                        &copy; 2024 {language === "EN" ? "Sri Sidhi Vinaayagar Meditation Academy. All rights reserved." : "ஸ்ரீ சித்தி விநாயகர் தியான அகாடமி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."}
                    </p>
                    <div className="flex items-center gap-6">
                        {socialLinks.map((social, i) => (
                            <Link key={i} href="#" className="hover:text-black dark:hover:text-gray-300 transition-colors">
                                {social}
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </footer>
    )
}
*/

export function Footer() {
    return null;
}
