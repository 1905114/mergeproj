"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "ta" | "en";

interface LanguageContextType {
    lang: Language;
    setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Language>("ta");

    // Persist language choice in localStorage
    useEffect(() => {
        const savedLang = localStorage.getItem("preferred_language") as Language;
        if (savedLang && (savedLang === "ta" || savedLang === "en")) {
            setLang(savedLang);
        }
    }, []);

    const handleSetLang = (newLang: Language) => {
        setLang(newLang);
        localStorage.setItem("preferred_language", newLang);
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang: handleSetLang }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
