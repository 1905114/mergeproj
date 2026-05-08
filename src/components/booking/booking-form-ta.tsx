'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPaymentOrder, getRazorpayKey, recordPayment, verifyPayment } from '@/lib/payment-api';
import type { RazorpayResponse } from '@/types/razorpay';

export function BookingFormTa({ selectedDate, selectedTime }: { selectedDate: Date | null, selectedTime: string }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === "phone") {
            const sanitizedValue = value.replace(/[^\d+]/g, '');
            setFormData(prev => ({ ...prev, [name]: sanitizedValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handlePayment = async () => {
        if (!formData.name || !formData.email || !formData.phone) {
            alert("தயவுசெய்து அனைத்து விவரங்களையும் நிரப்பவும்");
            return;
        }

        if (!selectedDate) {
            alert("தயவுசெய்து ஒரு தேதியைத் தேர்ந்தெடுக்கவும்");
            return;
        }

        setIsLoading(true);
        const sessionName = `1.1 Consultation - ${selectedDate.toLocaleDateString()} @ ${selectedTime}`;
        const price = 999;

        try {
            const { orderId } = await createPaymentOrder(price, "INR");

            // 2. Open Razorpay Checkout
            const options = {
                key: getRazorpayKey(),
                amount: price * 100,
                currency: "INR",
                name: "Aanmega Bala Ratna",
                description: sessionName,
                image: "/Desktop_logo.svg",
                order_id: orderId,
                handler: async function (response: RazorpayResponse) {
                    try {
                        const verified = await verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });
                        if (!verified) {
                            alert("பணம் செலுத்துதல் சரிபார்ப்பு தோல்வியடைந்தது.");
                            setIsLoading(false);
                            return;
                        }

                        // 4. Record successful payment
                        await recordPayment({
                            kind: "booking",
                            data: {
                                name: formData.name,
                                email: formData.email,
                                phone: formData.phone,
                                service: sessionName + (formData.message ? ` | Msg: ${formData.message}` : ""),
                                payment_status: "Completed",
                                payment_id: response.razorpay_payment_id
                            }
                        });
                        
                        setIsLoading(false);
                        router.push(`/success?session=${encodeURIComponent("1.1 Consultation")}&payment_id=${response.razorpay_payment_id}`);
                    } catch (error) {
                        console.error("Error finalizing payment:", error);
                        setIsLoading(false);
                        router.push(`/success?session=${encodeURIComponent("1.1 Consultation")}`);
                    }
                },
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: { color: "#8F644B" }
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function () {
                setIsLoading(false);
            });
            rzp.open();
        } catch (error) {
            console.error("Payment initiation failed:", error);
            setIsLoading(false);
            alert("ஏதோ தவறு நடந்துவிட்டது. பின்னர் மீண்டும் முயற்சிக்கவும்.");
        }
    };
    return (
        <div className="bg-white rounded-[12px] p-6 sm:p-[32px] border border-[#E2E8F0] shadow-[0px_1px_2px_0px_#0000000D] flex flex-col w-full xl:w-[540px] min-h-[672px]">
            <div className="mb-8">
                <h2 className="text-[20px] font-bold text-[#0F172A] mb-2 font-outfit">ஆலோசனை ₹999</h2>
                <p className="text-[14px] text-[#64748B] font-outfit">உங்கள் அனுபவத்தைத் தனிப்பயனாக்க உங்கள் விவரங்களை நிரப்பவும்.</p>
            </div>

            <div className="flex flex-col flex-1">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label
                            className="block text-[#334155]"
                            style={{ fontFamily: 'Noto Sans, sans-serif', fontWeight: 700, fontSize: '14px', lineHeight: '21px' }}
                        >
                            முழு பெயர்
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className="border border-[#E2E8F0] focus:outline-none focus:border-[#FBD037] transition-colors text-[#0F172A] w-full h-[52px] px-4 rounded-lg font-sans text-base"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            className="block text-[#334155]"
                            style={{ fontFamily: 'Noto Sans, sans-serif', fontWeight: 700, fontSize: '14px', lineHeight: '21px' }}
                        >
                            மின்னஞ்சல்
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="name@company.com"
                            className="border border-[#E2E8F0] focus:outline-none focus:border-[#FBD037] transition-colors text-[#0F172A] w-full h-[52px] px-4 rounded-lg font-sans text-base"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            className="block text-[#334155]"
                            style={{ fontFamily: 'Noto Sans, sans-serif', fontWeight: 700, fontSize: '14px', lineHeight: '21px' }}
                        >
                            மொபைல் எண்
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91"
                            className="border border-[#E2E8F0] focus:outline-none focus:border-[#FBD037] transition-colors text-[#0F172A] w-full h-[52px] px-4 rounded-lg font-sans text-base"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            className="block text-[#334155]"
                            style={{ fontFamily: 'Noto Sans, sans-serif', fontWeight: 700, fontSize: '14px', lineHeight: '21px' }}
                        >
                            செய்தி <span style={{ fontFamily: 'Noto Sans, sans-serif', fontWeight: 700, fontSize: '14px', lineHeight: '21px' }}>(விருப்பம்)</span>
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            placeholder="சில வார்த்தைகள் எழுதவும்..."
                            className="border border-[#E2E8F0] focus:outline-none focus:border-[#FBD037] transition-colors text-[#0F172A] resize-none w-full h-[117px] p-4 rounded-lg font-sans text-base"
                        />
                    </div>
                </div>

                <div className="mt-auto">
                    <button
                        onClick={handlePayment}
                        disabled={isLoading}
                        className="w-full h-16 rounded-full font-outfit font-semibold transition-all relative overflow-hidden active:scale-[0.99] hover:bg-[#FBD037] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                            background: '#FFD541',
                            border: '4px solid #FFFBEB',
                            boxShadow: '0px 1px 29.1px 0px #B2970099',
                            fontSize: '20px',
                            lineHeight: '28px',
                            letterSpacing: '-0.5px',
                            color: '#000000',
                            textAlign: 'center'
                        }}
                    >
                        {isLoading ? "செயலாக்கப்படுகிறது..." : "Proceed to Payment"}
                    </button>
                    <p className="text-[12px] text-[#94A3B8] text-center font-outfit mt-4">
                        By scheduling, you agree to our Terms and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
}
