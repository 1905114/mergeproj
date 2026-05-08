/*
"use client";

import { BookingLayoutTa } from "@/components/booking/booking-layout-ta";
import { BookingLayout } from "@/components/booking/booking-layout";
import { useLanguage } from "@/context/LanguageContext";
import { Footer } from "@/components/layout/footer";

export default function TamilBookingPage() {
    const { language } = useLanguage();
    const isTamil = language === "TN";

    return (
        <div key={language} className="flex flex-col bg-white dark:bg-black">
            {isTamil ? (
                <BookingLayoutTa key="lang-ta" />
            ) : (
                <BookingLayout key="lang-en" />
            )}
        </div>
    );
}
*/
export default function TamilBookingPage() {
    return <div>Work in progress...</div>;
}
