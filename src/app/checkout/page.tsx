"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Script from "next/script";
import { useLanguage } from "@/context/LanguageContext";
import { useSearchParams, useRouter } from "next/navigation";
import { ShieldCheck, Sparkles, User, Phone, Mail, ArrowRight, Lock, CheckCircle, Shield, Flower2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPaymentOrder, getRazorpayKey, recordPayment, verifyPayment } from "@/lib/payment-api";
import type { RazorpayResponse } from "@/types/razorpay";

function CheckoutForm() {
    const { language } = useLanguage();
    const searchParams = useSearchParams();
    const router = useRouter();
    const sessionName = searchParams.get('session') || "Mantra Classes";
    const queryPrice = searchParams.get('price');
    const queryDate = searchParams.get('date');

    const [formData, setFormData] = React.useState({
        name: "",
        phone: "",
        email: ""
    });

    const SESSION_DATA: Record<string, { price: number, date: string | null }> = {
        "Meditation Program": { price: 99, date: "31st March 2026" },
        "Meditation Demo Session": { price: 99, date: "30th March 2026" },
        "One on One session - 45 mins": { price: 1600, date: null },
        "Face Reading Consultation": { price: 1600, date: null },
        "Auto-Writing Program": { price: 12599, date: "17th April 2026" },
        "Mantra Classes": { price: 1600, date: "Contact Support" },
        "Mantra Training": { price: 1600, date: "Contact Support" }
    };

    const currentPrice = queryPrice ? parseInt(queryPrice) : (SESSION_DATA[sessionName]?.price || 1600);
    const sessionDate = queryDate || SESSION_DATA[sessionName]?.date;
    const [isLoading, setIsLoading] = React.useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === "phone") {
            // Allow only digits and '+'
            const sanitizedValue = value.replace(/[^\d+]/g, '');
            setFormData(prev => ({ ...prev, [name]: sanitizedValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handlePayment = async () => {
        if (!formData.name || !formData.email || !formData.phone) {
            alert("Please fill in all the details");
            return;
        }

        setIsLoading(true);

        try {
            const { orderId } = await createPaymentOrder(currentPrice, "INR");

            // 2. Open Razorpay Checkout
            const options = {
                key: getRazorpayKey(),
                amount: currentPrice * 100, // Price in paise
                currency: "INR",
                name: "Sri Sidhi Vinaayagar Meditation Academy",
                description: `Booking for ${sessionName}`,
                image: "/Desktop_logo.svg",
                order_id: orderId, // Use the real Order ID from our server!
                handler: async function (response: RazorpayResponse) {
                    // Payment successful on client side - now verify on server
                    try {
                        const verified = await verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });
                        
                        if (!verified) {
                          alert("Payment verification failed. Please contact support.");
                          setIsLoading(false);
                          return;
                        }

                        // Submit to Google Sheets after successful verification
                        await recordPayment({
                            kind: "checkout",
                            data: {
                                name: formData.name,
                                email: formData.email,
                                phone: formData.phone,
                                service: sessionName,
                                payment_status: "Completed",
                                payment_id: response.razorpay_payment_id,
                                timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
                            }
                        });
                        
                        setIsLoading(false);
                        const dataString = `session=${encodeURIComponent(sessionName)}&payment_id=${response.razorpay_payment_id}&price=${currentPrice}${sessionDate ? `&date=${encodeURIComponent(sessionDate)}` : ''}`;
                        const encodedData = window.btoa(dataString);
                        router.push(`/success?ref=${encodeURIComponent(encodedData)}`);
                    } catch (error) {
                        console.error("Error during payment completion:", error);
                        setIsLoading(false);
                        const dataString = `session=${encodeURIComponent(sessionName)}&price=${currentPrice}${sessionDate ? `&date=${encodeURIComponent(sessionDate)}` : ''}`;
                        const encodedData = window.btoa(dataString);
                        router.push(`/success?ref=${encodeURIComponent(encodedData)}`);
                    }
                },
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: { color: "#8F644B" },
                modal: {
                    ondismiss: function() {
                        setIsLoading(false);
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error("Payment initiation failed:", error);
            setIsLoading(false);
            alert("Something went wrong. Please try again later.");
        }
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-zinc-950 pt-32 pb-24 font-outfit">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1000px]">
                
                {/* Page Headers */}
                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#1a110a] dark:text-white font-bold mb-3 tracking-tight">
                        {language === "EN" ? "Start Your Journey to Inner Peace" : "உள் அமைதிக்கான உங்கள் பயணம் தொடங்குங்கள்"}
                    </h1>
                    <p className="text-[#6b625a] dark:text-gray-400 text-[13px] sm:text-[14px] md:text-base px-4">
                        {language === "EN" 
                            ? "Join thousands who have transformed their lives through guided spiritual healing." 
                            : "ஆன்மீக வழிகாட்டுதலால் வாழ்க்கை மாற்றிய ஆயிரங்களுடன் சேருங்கள்"}
                    </p>
                </div>

                {/* Main Card */}
                <div className="flex flex-col md:flex-row bg-[#FDFCFB] dark:bg-zinc-900 rounded-[1.5rem] md:rounded-[2rem] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] overflow-hidden">
                    
                    {/* Left Panel */}
                    <div className="w-full md:w-[42%] bg-[#8F644B] text-white p-8 md:p-12 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-4 sm:gap-6 mb-12 transform -translate-x-1">
                                <div className="h-9 w-9 relative flex-shrink-0">
                                    <Image 
                                        src="/Desktop_logo.svg" 
                                        alt="Sri Sidhi Vinaayagar Meditation Academy"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <span className="font-bold tracking-[0.05em] text-white text-[12px] sm:text-[13px] whitespace-nowrap uppercase">
                                    Sri Sidhi Vinaayagar Meditation Academy
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-[1.2]">
                                {language === "EN" 
                                    ? <>Begin Your<br /> Spiritual<br /> Awakening</> 
                                    : <>உங்கள்<br /> ஆன்மிக<br /> விழிப்பு<br /> தொடங்குங்கள்</>
                                }
                            </h2>
                            <p className="text-white/80 text-[15px] leading-relaxed max-w-[260px]">
                                {language === "EN"
                                    ? "Join thousands who have found peace through guided spiritual healing."
                                    : "Join thousands who have found peace through guided spiritual healing."
                                }
                            </p>
                        </div>

                        <div className="mt-12 space-y-4 text-[13px] font-medium text-white/90">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="w-5 h-5 text-[#fae588]" strokeWidth={2} />
                                {language === "EN" ? "Expert Guidance" : "நிபுணர் வழிகாட்டி"}
                            </div>
                            <div className="flex items-center gap-3">
                                <Sparkles className="w-5 h-5 text-[#fae588]" strokeWidth={2} />
                                {language === "EN" ? "Daily Affirmations" : "தினசரி உறுதிமொழிகள்"}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div className="w-full md:w-[58%] p-8 md:p-12 lg:p-14">
                        
                        {/* Session Details */}
                        <div className="space-y-6 mb-10">
                            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#8F644B] flex items-center justify-center shrink-0">
                                        <Flower2 className="w-4 h-4 text-white" strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <p className="font-extrabold text-[15px] text-[#0f172a] dark:text-white leading-tight mb-1">
                                            {language === "EN" ? sessionName : (
                                                sessionName === "Meditation Program" || sessionName === "Meditation Demo Session" ? "தியான பயிற்சி" : 
                                                (sessionName === "One on One session - 45 mins" || sessionName === "Face Reading Consultation" ? "தனிப்பட்ட அமர்வு" : 
                                                (sessionName === "Auto-Writing Program" ? "ஆட்டோ எழுதுதல்" : sessionName))
                                            )}
                                        </p>
                                        <p className="text-[12px] text-gray-400 font-medium">
                                            {language === "EN" ? "Special Session Access" : "சிறப்பு அமர்வு"}
                                        </p>
                                    </div>
                                </div>
                                <span className="font-bold text-[15px] text-[#1a1a1a] dark:text-white">₹{currentPrice}.00</span>
                            </div>

                            {/* Optional section logic removed or updated if needed, but for now we'll keep it simple as per user's request to match the card price */}
                        </div>

                        {/* International Note */}
                        <div className="mb-10 space-y-3">
                            <p className="text-[#ea580c] dark:text-orange-400 font-bold text-[14px] leading-relaxed">
                                {language === "EN" ? (
                                    <>Note : Outside India? Message us on WhatsApp (number below) to book a session or workshop. We’ll reply within 6 hours.</>
                                ) : (
                                    <>நீங்கள் இந்தியாவிற்கு வெளியே வசிப்பவராக இருந்தால், உங்கள் அமர்வு அல்லது பயிற்சி பட்டறையை முன்பதிவு செய்ய கீழே கொடுக்கப்பட்டுள்ள WhatsApp எண்ணின் மூலம் எங்களை தொடர்புகொள்ளவும். எங்கள் குழு 6 மணி நேரத்திற்குள் பதிலளிப்பார்கள்</>
                                )}
                            </p>
                            <a 
                                href="https://wa.me/919585044188"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ea580c] dark:text-orange-400 font-black text-[20px] flex items-center gap-3 hover:scale-[1.02] transition-all w-fit group"
                            >
                                <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(37,211,102,0.3)] group-hover:bg-[#22c55e] transition-colors">
                                    <Image 
                                        src="/Union.svg" 
                                        alt="WhatsApp" 
                                        width={20} 
                                        height={20} 
                                        className="w-5 h-5 flex-shrink-0"
                                    />
                                </div>
                                +91 95850 44188
                            </a>
                        </div>

                        {/* Form Fields */}
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[13px] font-bold text-[#1a1a1a] dark:text-white">
                                    {language === "EN" ? "Full Name" : "முழு பெயர்"}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User className="h-4 w-4 text-[#d9aa8a]" />
                                    </div>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="John Doe" 
                                        className="w-full pl-11 pr-4 py-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm outline-none focus:border-[#8F644B] transition-colors font-medium placeholder:text-gray-400 placeholder:font-normal text-[#1a1a1a] dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[13px] font-bold text-[#1a1a1a] dark:text-white">
                                    {language === "EN" ? "Phone Number" : "தொலைபேசி எண்"}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Phone className="h-4 w-4 text-[#d9aa8a]" />
                                    </div>
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+1 (555) 000-0000" 
                                        className="w-full pl-11 pr-4 py-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm outline-none focus:border-[#8F644B] transition-colors font-medium placeholder:text-gray-400 placeholder:font-normal text-[#1a1a1a] dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[13px] font-bold text-[#1a1a1a] dark:text-white">
                                    {language === "EN" ? "Email Address" : "மின்னஞ்சல்"}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-4 w-4 text-[#d9aa8a]" />
                                    </div>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="@gmail.com" 
                                        className="w-full pl-11 pr-4 py-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm outline-none focus:border-[#8F644B] transition-colors font-medium placeholder:text-gray-400 placeholder:font-normal text-[#1a1a1a] dark:text-white"
                                    />
                                </div>
                            </div>

                                <Button 
                                    className="w-full bg-[#f6d149] hover:bg-[#ebc439] text-[#1a1a1a] border-none font-bold text-[15px] h-14 rounded-xl mt-4 transition-all hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(246,209,73,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                                    type="button"
                                    onClick={handlePayment}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (language === "EN" ? "Processing..." : "செயலாக்கப்படுகிறது...") : (
                                        <>{language === "EN" ? "Pay Now" : "Pay Now"} <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2.5} /></>
                                    )}
                            </Button>
                        </form>

                        {/* Security Badges */}
                        <div className="flex justify-center flex-wrap gap-4 sm:gap-8 mt-10">
                            <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-[#6b625a] dark:text-zinc-500 uppercase">
                                <Lock className="w-3 h-3" /> {language === "EN" ? "Secure Payment" : "பாதுகாப்பான கட்டணம்"}
                            </div>
                            <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-[#6b625a] dark:text-zinc-500 uppercase">
                                <CheckCircle className="w-3 h-3" /> {language === "EN" ? "100% Confidential" : "100% ரகசியம்"}
                            </div>
                            <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-[#6b625a] dark:text-zinc-500 uppercase">
                                <Shield className="w-3 h-3" /> {language === "EN" ? "Certified Healer" : "சான்றளிக்கப்பட்ட ஹீலர்"}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FAFAFA] dark:bg-zinc-950 flex items-center justify-center">Loading...</div>}>
            <CheckoutForm />
        </Suspense>
    );
}
