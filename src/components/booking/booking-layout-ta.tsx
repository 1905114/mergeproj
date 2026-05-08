'use client';

import React, { useState } from 'react';
import Script from "next/script";
import { BookingCalendarTa } from './booking-calendar-ta';
import { BookingFormTa } from './booking-form-ta';

export function BookingLayoutTa() {
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
    const [selectedTime, setSelectedTime] = useState<string>('10:30 AM');

    return (
        <div className="w-full min-h-screen bg-[#F8FAFC] flex flex-col items-center pt-32 md:pt-48 lg:pt-64 pb-20 px-4 sm:px-8">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
            <div className="max-w-7xl w-full text-center mb-16">
                <h1
                    className="font-outfit font-bold text-[#0F172A]"
                    style={{ fontSize: '40px', lineHeight: '60px', letterSpacing: '0%' }}
                >
                    உங்கள் கிடைக்கும் நேரத்தை திட்டமிடுங்கள்
                </h1>
                <p
                    className="font-outfit font-normal text-[#475569] max-w-[650px] mx-auto mt-2"
                    style={{ fontSize: '20px', lineHeight: '30px', letterSpacing: '0%' }}
                >
                    சமநிலை, தெளிவு மற்றும் ஆன்மிக ஒத்திசைவை நோக்கி உங்கள் பயணத்தை தொடங்க ஒரு நேரத்தை தேர்ந்தெடுக்கவும்.
                </p>
            </div>

            <div className="flex flex-col xl:flex-row items-start justify-center gap-10 w-full max-w-[1240px]">
                <BookingCalendarTa 
                    selectedDate={selectedDate} 
                    setSelectedDate={setSelectedDate} 
                    selectedTime={selectedTime} 
                    setSelectedTime={setSelectedTime} 
                />
                <BookingFormTa 
                    selectedDate={selectedDate} 
                    selectedTime={selectedTime} 
                />
            </div>
        </div>
    );
}
