"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useSearchParams } from "next/navigation";
import { Check, MessageCircle, Heart, Star, Flower2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionReveal } from "@/components/ui/section-reveal";

function SuccessContent() {
    const { language } = useLanguage();
    const searchParams = useSearchParams();
    
    // Attempt to decode parameters from Base64 'ref' query or fallback to direct query params
    const getParams = () => {
        const ref = searchParams.get('ref');
        if (ref) {
            try {
                const decoded = window.atob(decodeURIComponent(ref));
                const params = new URLSearchParams(decoded);
                return {
                    session: params.get('session') || "Mantra Training",
                    payment_id: params.get('payment_id'),
                    price: params.get('price'),
                    date: params.get('date')
                };
            } catch (e) {
                console.error("Failed to decode ref", e);
            }
        }
        return {
            session: searchParams.get('session') || "Mantra Training",
            payment_id: searchParams.get('payment_id'),
            price: searchParams.get('price'),
            date: searchParams.get('date')
        };
    };

    const { session: sessionName, payment_id: paymentId, price: queryPrice, date: queryDate } = getParams();

    const SESSION_DATA: Record<string, { price: number, date: string | null }> = {
        "Meditation Program": { price: 99, date: "31st March 2026" },
        "Meditation Demo Session": { price: 99, date: "30th March 2026" },
        "One on One session - 45 mins": { price: 1600, date: null },
        "Face Reading Consultation": { price: 1600, date: null },
        "Auto-Writing Program": { price: 12599, date: "17th April 2026" },
        "Mantra Classes": { price: 1600, date: "Contact Support" },
        "Mantra Training": { price: 1600, date: "Contact Support" }
    };

    const currentData = {
        price: queryPrice ? parseInt(queryPrice) : (SESSION_DATA[sessionName]?.price || 1600),
        date: queryDate || (SESSION_DATA[sessionName]?.date || null)
    };
    const priceFormatted = currentData.price.toLocaleString('en-IN');
    const normalizedDate =
        typeof currentData.date === "string" &&
        currentData.date.trim() &&
        currentData.date !== "null" &&
        currentData.date !== "undefined"
            ? currentData.date
            : null;

    return (
        <div className="min-h-screen bg-[#F9FAFB] dark:bg-zinc-950 pt-32 pb-24 font-outfit">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[700px]">
                
                {/* Header Section with Purple/Pink Glow */}
                <div className="flex flex-col items-center text-center mt-4">
                    <div className="relative mb-10">
                        {/* Ambient Glows from Design */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-400/20 blur-[40px] rounded-full pointer-events-none" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-400/10 blur-[30px] rounded-full pointer-events-none" />
                        
                        <div className="relative z-10">
                            <Image 
                                src="/Verified_tick.svg" 
                                alt="Success" 
                                width={140} 
                                height={140}
                                className="object-contain"
                            />
                        </div>
                    </div>

                    <h1 className="text-[28px] sm:text-[32px] md:text-[38px] text-[#0f172a] dark:text-white font-extrabold mb-5 tracking-tight leading-tight px-4">
                        {language === "EN" ? "Your Journey Has Begun!" : "உங்கள் பயணம் தொடங்கியது!"}
                    </h1>
                    
                    <div className="flex flex-col items-center gap-2 mb-10">
                        <p className="text-[#64748b] dark:text-gray-400 text-[14px] sm:text-[16px] leading-relaxed max-w-[480px] font-medium px-6">
                            {language === "EN" ? (
                                <>
                                    Payment of ₹{priceFormatted} successful.<br />
                                    Your session is confirmed. Please join the WhatsApp group to receive class links and important updates.
                                </>
                            ) : (
                                <>
                                    ₹{priceFormatted} கட்டணம் வெற்றிகரமாக செலுத்தப்பட்டது.<br />
                                    உங்கள் அமர்வு உறுதி செய்யப்பட்டது. வகுப்பு இணைப்புகள் மற்றும் முக்கியமான அறிவிப்புகளைப் பெற தயவுசெய்து வாட்ஸ்அப் குழுவில் சேருங்கள்.
                                </>
                            )}
                        </p>
锦
                    </div>

                    <Button 
                        className="w-full sm:w-auto bg-[#22c55e] hover:bg-[#16a34a] text-white border-none font-bold text-[16px] px-10 h-16 rounded-full mb-16 transition-all hover:scale-[1.02] shadow-[0_12px_24px_rgba(34,197,94,0.3)] active:scale-[0.98] group"
                        onClick={() => {
                            let whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_LINK_DEFAULT || "https://chat.whatsapp.com/FZuaYiix2qj7u0V2QrAvCB?mode=gi_t"; 

                            if (sessionName === "One on One session - 45 mins") {
                                whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_LINK_ONE_ON_ONE || "https://chat.whatsapp.com/JEnnbgx6xcY7Rznozz4gyp?mode=hq2tswi";
                            } else if (sessionName === "Auto-Writing Program") {
                                whatsappLink = process.env.NEXT_PUBLIC_WHATSAPP_LINK_AUTO_WRITING || "https://chat.whatsapp.com/L5iTxS6QUUx6zTXC7dLQlB?mode=gi_t";
                            }

                            window.open(whatsappLink, "_blank");
                        }}
                    >
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3">
                            <path d="M10.042 0C12.6837 6.94808e-05 15.2174 1.04524 17.085 2.90527C18.9525 4.76535 20.0011 7.28803 20 9.91797C19.9976 15.382 15.5301 19.8281 10.042 19.8281H10.0381C8.37562 19.828 6.73931 19.4136 5.2793 18.6221L0 20L1.41309 14.8643C0.540333 13.3578 0.0818855 11.6492 0.0839844 9.91016C0.0861807 4.44582 4.55281 0 10.042 0ZM10.0449 1.67383C5.47973 1.67395 1.76767 5.3687 1.76562 9.91016C1.76332 11.4609 2.20148 12.981 3.03027 14.2939L3.22754 14.6055L2.39160 17.6455L5.52344 16.8281L5.82617 17.0059C7.10158 17.7577 8.55683 18.1544 10.0391 18.1543H10.042C14.6038 18.1543 18.3165 14.459 18.3184 9.91699C18.3201 5.36628 14.616 1.67567 10.0449 1.67383ZM6.99316 5.33887C7.17033 5.3459 7.36666 5.35468 7.55273 5.7666C7.77394 6.25643 8.25712 7.48257 8.31934 7.60645C8.38147 7.73025 8.42276 7.87499 8.33984 8.04004C8.25694 8.20508 8.21614 8.30856 8.09180 8.45312C7.96747 8.59766 7.83043 8.77576 7.71875 8.88672C7.59394 9.01021 7.46423 9.14460 7.60938 9.39258C7.75481 9.641 8.25394 10.4513 8.99316 11.1074C9.94361 11.9512 10.7453 12.213 10.9941 12.3369C11.243 12.4608 11.3879 12.4395 11.5332 12.2744C11.6786 12.1092 12.1554 11.5517 12.3213 11.3037C12.4871 11.056 12.6529 11.0972 12.8809 11.1797C13.1089 11.2623 14.3316 11.8612 14.5811 11.9854C14.8299 12.1092 14.9964 12.171 15.0586 12.2744C15.1208 12.3779 15.1204 12.8736 14.9131 13.4521C14.7057 14.0308 13.6897 14.5886 13.2334 14.6299C12.7772 14.6712 12.3495 14.8347 10.248 14.0098C7.71908 13.0169 6.12148 10.4372 5.99707 10.2715C5.87274 10.1059 4.98145 8.92768 4.98145 7.70898C4.98150 6.49047 5.62443 5.89146 5.85254 5.64355C6.02056 5.45273 6.26083 5.33976 6.51562 5.33301C6.68140 5.33301 6.84811 5.33269 6.99316 5.33887Z" fill="currentColor"/>
                        </svg>
                        {language === "EN" ? "Join Our Workshop WhatsApp Group" : "வாட்ஸ்அப் குழுவில் சேருங்கள்"}
                    </Button>
                </div>

                <div className="w-full space-y-8">
                    {/* Booking Summary Card */}
                    <SectionReveal delay={0.1} className="w-full bg-white dark:bg-zinc-900 rounded-[32px] border border-gray-100 dark:border-zinc-800 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)]">
                        <h3 className="text-[18px] font-extrabold text-[#0f172a] dark:text-white mb-10">
                            {language === "EN" ? "Booking Summary" : "பதிவு சுருக்கம்"}
                        </h3>

                        <div className="space-y-7">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-full bg-[#8F644B] flex items-center justify-center shrink-0 shadow-sm">
                                        <Flower2 className="w-5 h-5 text-white" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <p className="font-extrabold text-[15px] text-[#0f172a] dark:text-white leading-tight mb-1">
                                            {language === "EN" ? sessionName : (
                                                sessionName === "Meditation Program" || sessionName === "Meditation Demo Session" ? "தியான பயிற்சி" : 
                                                (sessionName === "One on One session - 45 mins" || sessionName === "Face Reading Consultation" ? "தனிப்பட்ட அமர்வு" : 
                                                (sessionName === "Auto-Writing Program" ? "ஆட்டோ எழுதுதல்" : sessionName))
                                            )}
                                        </p>
                                        <p className="text-[13px] text-gray-400 font-medium">
                                            {language === "EN" ? (normalizedDate ? `Starts on ${normalizedDate}` : "Flexible Schedule") : (normalizedDate ? `${normalizedDate} தொடக்கம்` : "நெகிழ்வான அட்டவணை")}
                                        </p>
                                    </div>
                                </div>
                                <span className="font-bold text-[16px] text-[#0f172a] dark:text-white">₹{priceFormatted}</span>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 flex items-center justify-between border-t border-gray-100 dark:border-zinc-800">
                            <span className="font-bold text-[16px] text-[#64748b] dark:text-gray-400">
                                {language === "EN" ? "Total Amount Paid" : "மொத்தம் செலுத்தியது"}
                            </span>
                            <span className="font-extrabold text-[22px] text-[#8F644B] dark:text-[#c48e6d]">₹{priceFormatted}</span>
                        </div>
                    </SectionReveal>

                    {/* Testimonial Card - Updated for Suresh Nagarajan */}
                    <SectionReveal delay={0.2} className="w-full bg-[#FDF8F0] dark:bg-zinc-900/50 rounded-[32px] border border-[#fbd037]/20 p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.02)]">
                        <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-center">
                            <div className="relative shrink-0">
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#FFD541] shadow-md">
                                    <Image 
                                        src="/Cilent_about.png" 
                                        alt="Suresh Nagarajan" 
                                        width={96} 
                                        height={96} 
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div className="absolute bottom-1 right-1 w-7 h-7 bg-[#22c55e] rounded-full flex items-center justify-center border-4 border-[#FDF8F0] dark:border-zinc-900 shadow-sm">
                                    <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />
                                </div>
                            </div>
                            <div className="text-center sm:text-left">
                                <p className="text-[#334155] dark:text-gray-300 text-[15px] leading-relaxed mb-4 font-medium italic">
                                    {language === "EN" 
                                        ? "\"I am honored to guide you through this transformation. Your energy is already shifting towards a higher frequency. Prepare your space, open your heart, and I will see you in the light.\""
                                        : "\"இந்த மாற்றத்தின் வழியில் உங்களை வழிநடத்துவது எனக்கு பெருமை. உங்கள் சக்தி ஏற்கனவே உயர்ந்த அதிர்விற்கு நகர்கிறது. உங்கள் இடத்தை தயார் செய்யுங்கள், இதயத்தை திறங்குகள். ஒளியில் உங்களை சந்திப்பேன்.\""}
                                </p>
                                <p className="font-extrabold text-[#0f172a] dark:text-white text-[15px]">
                                    — Suresh Nagarajan, Spiritual Mentor
                                </p>
                            </div>
                        </div>
                    </SectionReveal>

                </div>
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#F4F7F7] dark:bg-zinc-950 flex items-center justify-center">Loading...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
