'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '03:30 PM'];

interface BookingCalendarProps {
    selectedDate: Date | null;
    setSelectedDate: (date: Date | null) => void;
    selectedTime: string;
    setSelectedTime: (time: string) => void;
}

export function BookingCalendar({ selectedDate, setSelectedDate, selectedTime, setSelectedTime }: BookingCalendarProps) {
    const [currentDate, setCurrentDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1)); // Default to current month

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Get days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Get days from previous month to fill the first row
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    const prevMonthDays = Array.from({ length: firstDayOfMonth }, (_, i) => ({
        day: prevMonthLastDay - firstDayOfMonth + i + 1,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - firstDayOfMonth + i + 1)
    }));

    // Current month days
    const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => ({
        day: i + 1,
        isCurrentMonth: true,
        date: new Date(year, month, i + 1)
    }));

    // Next month days to fill the rest of the 7x6 or 7x5 grid
    const totalDays = prevMonthDays.length + currentMonthDays.length;
    const nextMonthDaysCount = totalDays > 35 ? 42 - totalDays : 35 - totalDays;
    const nextMonthDays = Array.from({ length: nextMonthDaysCount }, (_, i) => ({
        day: i + 1,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i + 1)
    }));

    const allDays = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const isSameDate = (d1: Date, d2: Date | null) => {
        if (!d2) return false;
        return d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();
    };

    const isPastDate = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    return (
        <div className="bg-white rounded-[12px] p-6 sm:p-[32px] border border-[#E2E8F0] shadow-[0px_1px_2px_0px_#0000000D] flex flex-col w-full xl:w-[670px] min-h-[672px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2
                    className="font-outfit font-bold text-[#1a1a1a]"
                    style={{ fontSize: '20px', lineHeight: '30px', letterSpacing: '0%' }}
                >
                    Select Date & Time
                </h2>
                <div className="flex items-center gap-4 bg-[#F8FAFC] rounded-lg px-2 py-1">
                    <button
                        onClick={prevMonth}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                    >
                        <ChevronLeft className="h-4 w-4 text-[#64748B]" />
                    </button>
                    <span className="text-[14px] font-semibold text-[#0F172A] min-w-[100px] text-center">
                        {monthName} {year}
                    </span>
                    <button
                        onClick={nextMonth}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                    >
                        <ChevronRight className="h-4 w-4 text-[#64748B]" />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="mt-12">
                <div className="grid grid-cols-7 mb-8">
                    {daysOfWeek.map((day) => (
                        <div key={day} className="text-center text-[12px] font-medium text-[#94A3B8] uppercase tracking-wider">
                            {day}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-y-8">
                    {allDays.map((item, idx) => {
                        const isSelected = isSameDate(item.date, selectedDate);
                        const isPast = isPastDate(item.date);

                        return (
                            <div
                                key={idx}
                                className={cn(
                                    "relative flex justify-center items-center h-12 group",
                                    isPast ? "cursor-not-allowed opacity-40 grayscale" : "cursor-pointer"
                                )}
                                onClick={() => {
                                    if (item.isCurrentMonth && !isPast) {
                                        setSelectedDate(item.date)
                                    }
                                }}
                            >
                                {isSelected && !isPast && (
                                    <div className="absolute inset-0 m-auto h-[64px] w-[64px] bg-[#FBD037] rounded-full shadow-[0_4px_15px_rgba(251,208,55,0.4)]" />
                                )}
                                <div className="relative z-10 flex flex-col items-center">
                                    <span className={cn(
                                        "text-[16px] transition-colors",
                                        isSelected && !isPast ? "font-bold text-[#0F172A]" :
                                            item.isCurrentMonth ? "text-[#0F172A]" : "text-[#CBD5E1]"
                                    )}>
                                        {item.day}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Available Times - Pushed to bottom to align with Payment Button */}
            <div className="mt-auto pb-2">
                <h3
                    className="font-outfit font-bold text-[#0F172A] mb-4"
                    style={{ fontSize: '14px', lineHeight: '21px', letterSpacing: '0%' }}
                >
                    Available Times (UTC-5)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {timeSlots.map((slot) => (
                        <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={cn(
                                "font-outfit font-semibold transition-all border",
                                slot === selectedTime
                                    ? "bg-[#FFFBEB] border-[#FBD037] text-[#FBD037] shadow-[0_0_12px_rgba(251,208,55,0.15)]"
                                    : "bg-white border-[#E2E8F0] text-[#334155] hover:border-[#FBD037]"
                            )}
                            style={{
                                padding: '12px 0',
                                borderRadius: '8px',
                                fontSize: '14px',
                                lineHeight: '21px'
                            }}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
