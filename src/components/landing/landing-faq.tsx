"use client";

import { useLanguage } from "@/context/LanguageContext"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AnimatedText } from "@/components/ui/animated-text"
import { SectionReveal } from "@/components/ui/section-reveal"

const faqsData = [
    {
        question: {
            en: "What is Auto-Writing?",
            tn: "ஆட்டோ-ரைட்டிங் (Auto-Writing) என்றால் என்ன?"
        },
        answer: {
            en: "Auto writing is the guidance received from our guiding angels, ancestors, and spirits. When our mind calms, the higher self starts communicating.",
            tn: "ஆட்டோ-ரைட்டிங் என்பது நமது வழிகாட்டி தேவதைகள், முன்னோர்கள் மற்றும் ஆத்மாக்களிடமிருந்து பெறப்படும் வழிகாட்டுதலாகும். நமது மனம் அமைதியடையும் போது, நமது உயரிய ஆன்மா தொடர்புகொள்ளத் தொடங்குகிறது."
        }
    },
    {
        question: {
            en: "Do I need prior meditation experience?",
            tn: "எனக்கு முன் தியான அனுபவம் தேவையா?"
        },
        answer: {
            en: "No. The program is designed for both beginners and experienced meditators, with clear step-by-step guidance.",
            tn: "இல்லை. இந்த பயிற்சி தொடக்க மற்றும் அனுபவம் வாய்ந்த தியானிகளுக்காக தெளிவான படி-படி வழிகாட்டலுடன் வடிவமைக்கப்பட்டுள்ளது."
        }
    },
    {
        question: {
            en: "What is Water Therapy with Mantras?",
            tn: "மந்திரங்களுடன் கூடிய நீர் சிகிச்சை (Water Therapy) என்றால் என்ன?"
        },
        answer: {
            en: "It is a mindfulness therapy practice offered to clients in which positive mantras are recited over water with intention as part of a daily spiritual routine.",
            tn: "இது தினசரி ஆன்மீக வழக்கத்தின் ஒரு பகுதியாக, நோக்கத்துடன் நீரின் மீது நேர்மறையான மந்திரங்கள் உச்சரிக்கப்படும் ஒரு நினைவாற்றல் சிகிச்சை முறையாகும்."
        }
    },
    {
        question: {
            en: "What will I learn in this program?",
            tn: "இந்தத் திட்டத்தில் நான் என்ன கற்றுக்கொள்வேன்?"
        },
        answer: {
            en: "Participants learn: Guided auto-writing techniques, Simple meditation practices, Ways to build a daily mindfulness routine.",
            tn: "பங்கேற்பாளர்கள் கற்றுக்கொள்வது: வழிகாட்டப்பட்ட ஆட்டோ-ரைட்டிங் நுட்பங்கள், எளிய தியான நடைமுறைகள், தினசரி நினைவாற்றல் வழக்கத்தை உருவாக்குவதற்கான வழிகள்."
        }
    },
    {
        question: {
            en: "Who is this program suitable for?",
            tn: "இந்தத் திட்டம் யாருக்குப் பொருத்தமானது?"
        },
        answer: {
            en: "This program is for people interested in self-reflection, meditation, mindfulness, and spiritual awareness.",
            tn: "இந்தத் திட்டம் சுய-பிரதிபலிப்பு, தியானம், நினைவாற்றல் மற்றும் ஆன்மீக விழிப்புணர்வில் ஆர்வமுள்ளவர்களுக்கானது."
        }
    },
    {
        question: {
            en: "Will I receive guidance during the learning process?",
            tn: "கற்றல் செயல்பாட்டின் போது எனக்கு வழிகாட்டுதல் கிடைக்குமா?"
        },
        answer: {
            en: "Yes. Participants receive detailed guidance and mentorship throughout the program, and once they are part of the community, they enjoy lifetime mentorship.",
            tn: "ஆம். கற்பவர்கள் பயிற்சி முழுவதும் விரிவான வழிகாட்டுதலைப் பெறுகிறார்கள், மேலும் சமூகத்தின் ஒரு பகுதியாக இணைந்தவுடன், அவர்கள் வாழ்நாள் வழிகாட்டுதலை அனுபவிக்கிறார்கள்."
        }
    },
    {
        question: {
            en: "How can I join this training?",
            tn: "இந்த பயிற்சியில் எப்படி சேரலாம்?"
        },
        answer: {
            en: "You can contact the center directly for training dates and registration details.\n\nSri Siddhi Vinayagar Meditation Center\nMedium Suresh Nagarajan\n📞 95850 44188",
            tn: "பயிற்சி நாட்கள் மற்றும் பதிவு விவரங்களுக்கு மையத்தை நேரடியாக தொடர்பு கொள்ளலாம்.\n\nஸ்ரீ சித்தி விநாயகர் தியான மையம்\nமீடியம் சுரேஷ் நாகராஜன்\n📞 95850 44188"
        }
    }
]

export default function LandingFaq() {
    const { language } = useLanguage();

    return (
        <section className="py-24 bg-white dark:bg-black">
            <div className="container mx-auto px-4 max-w-4xl">

                {/* Heading */}
                <div className="text-center mb-12">
                    <AnimatedText
                        text={language === "EN" ? "Frequently Asked Questions" : "அடிக்கடி கேட்கப்படும் கேள்விகள்"}
                        as="h2"
                        className="text-[#1a110a] dark:text-[#E8DCCB] font-outfit font-bold text-[28px] sm:text-[36px] md:text-[44px] leading-tight tracking-tight mb-4"
                    />
                </div>

                {/* Accordion */}
                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqsData.map((faq, index) => (
                        <SectionReveal
                            key={index}
                            delay={index * 0.1}
                            scale={false}
                        >
                            <AccordionItem
                                value={`item-${index}`}
                                className="bg-[#F8F9FC] dark:bg-zinc-900 border-none rounded-[24px] px-6 sm:px-10 shadow-sm transition-all hover:shadow-md"
                            >
                                <AccordionTrigger
                                    className="text-[#0f172a] dark:text-white hover:no-underline py-6 text-left [&[data-state=open]>svg]:rotate-180 text-[16px] sm:text-[18px]"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 700,
                                        lineHeight: '28px',
                                        letterSpacing: '0px',
                                        verticalAlign: 'middle'
                                    }}
                                >
                                    {language === "EN" ? faq.question.en : faq.question.tn}
                                </AccordionTrigger>
                                <AccordionContent className="pb-6">
                            <p className="text-[14px] md:text-[16px] text-[#4A4A4A] dark:text-[#E8DCCB] leading-[1.6] opacity-90 font-outfit font-normal pl-4 md:pl-6 border-l-2 border-[#1a110a] dark:border-white whitespace-pre-line">
                                {language === "EN" ? faq.answer.en : faq.answer.tn}
                            </p>
                        </AccordionContent>
                            </AccordionItem>
                        </SectionReveal>
                    ))}
                </Accordion>

            </div>
        </section>
    )
}
