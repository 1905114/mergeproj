'use client';

import React, { useState } from 'react';
import Script from "next/script";
import { BookingCalendar } from './booking-calendar';
import { BookingForm } from './booking-form';

export function BookingLayout() {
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
                    Schedule Your Availability
                </h1>
                <p
                    className="font-outfit font-normal text-[#475569] max-w-[650px] mx-auto mt-2"
                    style={{ fontSize: '20px', lineHeight: '30px', letterSpacing: '0%' }}
                >
                    Choose a time to begin your journey toward balance, clarity, and spiritual alignment.
                </p>
            </div>

            <div className="flex flex-col xl:flex-row items-start justify-center gap-10 w-full max-w-[1240px]">
                <BookingCalendar 
                    selectedDate={selectedDate} 
                    setSelectedDate={setSelectedDate} 
                    selectedTime={selectedTime} 
                    setSelectedTime={setSelectedTime} 
                />
                <BookingForm 
                    selectedDate={selectedDate} 
                    selectedTime={selectedTime} 
                />
            </div>
        </div>
    );
}
