"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { CheckCircle2, Play, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

const faqData = [
  {
    question: {
      en: "What is Auto-Writing?",
      tn: "ஆட்டோ-ரைட்டிங் (Auto-Writing) என்றால் என்ன?"
    },
    answer: {
      en: "Auto-writing is a powerful spiritual practice where the individual enters a meditative state and allows their subconscious or higher guidance to flow through their hand in the form of spontaneous control.",
      tn: "ஆட்டோ-ரைட்டிங் என்பது ஒரு சக்திவாய்ந்த ஆன்மீகப் பயிற்சியாகும், இங்கு தனிநபர் தியான நிலைக்குச் சென்று, அவர்களின் ஆழ்மனம் அல்லது உயரிய வழிகாட்டுதல் அவர்களின் கையின் வழியாக தன்னிச்சையான கட்டுப்பாட்டு வடிவத்தில் பாய அனுமதிக்கிறது."
    }
  },
  {
    question: {
      en: "Do I need prior experience?",
      tn: "எனக்கு முன் அனுபவம் தேவையா?"
    },
    answer: {
      en: "No prior experience is required. Our program is designed to guide you step-by-step from the basics.",
      tn: "முன் அனுபவம் தேவையில்லை. எங்கள் திட்டம் உங்களை அடிப்படைகளிலிருந்து படிப்படியாக வழிநடத்தும் வகையில் வடிவமைக்கப்பட்டுள்ளது."
    }
  },
  {
    question: {
      en: "How long is each session?",
      tn: "ஒவ்வொரு அமர்வும் எவ்வளவு நேரம் இருக்கும்?"
    },
    answer: {
      en: "Each session lasts for approximately 45 minutes to 1 hour, depending on the individual's flow.",
      tn: "ஒவ்வொரு அமர்வும் தனிநபரின் ஓட்டத்தைப் பொறுத்து சுமார் 45 நிமிடங்கள் முதல் 1 மணிநேரம் வரை நீடிக்கும்."
    }
  },
  {
    question: {
      en: "Can this be done online?",
      tn: "இதை ஆன்லைனில் செய்ய முடியுமா?"
    },
    answer: {
      en: "Yes, we offer both in-person and online sessions. The guidance is equally effective in both formats.",
      tn: "ஆம், நாங்கள் நேரில் மற்றும் ஆன்லைன் அமர்வுகளை வழங்குகிறோம். இரண்டு வடிவங்களிலும் வழிகாட்டுதல் சமமாக பயனுள்ளதாக இருக்கும்."
    }
  },
  {
    question: {
      en: "What materials do I need?",
      tn: "எனக்கு என்ன பொருட்கள் தேவை?"
    },
    answer: {
      en: "You will need a clean notebook and a pen that you find comfortable to write with. A quiet space is also recommended.",
      tn: "உங்களுக்கு ஒரு சுத்தமான நோட்டுப் புத்தகம் மற்றும் நீங்கள் எழுத வசதியாக இருக்கும் ஒரு பேனா தேவைப்படும். அமைதியான இடமும் பரிந்துரைக்கப்படுகிறது."
    }
  }
];


export default function AutoWritingPage() {
  const { language } = useLanguage();
  const [mainImage, setMainImage] = useState("/Session-3.png");

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-outfit text-[#3B2F2F] pt-[150px] md:pt-[180px]">
      {/* Breadcrumbs */}
      <nav className="container mx-auto px-4 pb-6">
        <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#8F8A84]">
          <Link href="/services" className="hover:text-[#3B2F2F] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#3B2F2F]">Auto-Writing</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Images */}
          <div className="space-y-6">
            <motion.div 
              key={mainImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image 
                src={mainImage} 
                alt="Auto-Writing Program" 
                fill 
                className="object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-3 gap-4">
              {["/Session-1.png", "/Session-2.png", "/Session-3.png"].map((imgUrl, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setMainImage(imgUrl)}
                  className={`relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-md cursor-pointer transition-all duration-300 ${mainImage === imgUrl ? 'ring-4 ring-[#FACC15] scale-95 shadow-lg' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                >
                  <Image 
                    src={imgUrl} 
                    alt={`Gallery Image ${i + 1}`} 
                    fill 
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col space-y-8">
            <div className="flex gap-3">
              <span className="bg-[#F3F4F6] text-[#6B7280] text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                Heart Interview
              </span>
              <span className="bg-[#F3F4F6] text-[#6B7280] text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                Spiritual Consultant
              </span>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Auto-Writing Program</h1>
              <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
                Learn a powerful spiritual practice that allows your hand to become a bridge between your conscious mind and higher guidance.
              </p>
              
              <div className="mb-8 p-6 bg-white/50 rounded-3xl border border-white">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#8F8A84] mb-1">PROGRAM FEE</p>
                <p className="text-3xl font-bold text-[#3B2F2F]">₹12,599</p>
              </div>

              <div className="flex flex-wrap gap-4 mb-10">
                <Button className="h-14 px-10 bg-[#FACC15] hover:bg-[#EAB308] text-black font-bold rounded-full shadow-lg transition-all hover:scale-105">
                  Book Now
                </Button>
                <Button variant="ghost" className="h-14 px-8 text-[#8F644B] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#7a5541]">
                  Special Offer
                </Button>
              </div>

              <ul className="space-y-4">
                {[
                  "Connect with the Divine Transform.",
                  "Your Spirit Guides Are Waiting To Help You.",
                  "Activate Your Soul's True Expression.",
                  "Receive Answers Beyond the Physical World.",
                  "Open the Door to Divine Guidance."
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-medium text-[#4B5563]">
                    <CheckCircle2 className="w-5 h-5 text-[#FACC15]" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[#4B5563] text-sm leading-relaxed border-l-2 border-[#FACC15] pl-6 py-2 italic font-medium">
              In this unique program, you will learn how to safely connect with your guiding spirits and receive clear guidance for your life. Through simple spiritual techniques, you will awaken your inner awareness, strengthen intuition, and learn how to receive messages for daily decisions, personal growth, and life direction.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                About the Practice — One on One session - 45 mins
              </h2>
              <p className="text-[#6B7280]">
                What people say about their transformation journey.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                For a long time people have used writing as a way to connect with inner wisdom and guidance. Now you too can learn this ancient method and experience it yourself.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Calm your mind and relax.",
                  "Feel a deeper connection with yourself.",
                  "Get clear answers for your life.",
                  "Let your thoughts flow naturally while writing."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FACC15]" />
                    <span className="text-sm font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative p-10 bg-[#FAF9F6] rounded-[40px] border border-[#F3F4F6] shadow-inner text-center">
              <Quote className="w-10 h-10 text-[#FACC15]/30 mx-auto mb-6" />
              <p className="text-xl md:text-2xl font-bold italic leading-relaxed text-[#5F4B32]">
                &quot;Your hand becomes the connection. Your writing becomes the message. Your hand becomes the portal. Your writing becomes the message.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Hear From Our Community</h2>
          <p className="text-[#8F8A84] mb-12 uppercase tracking-widest text-xs font-bold">Real people, real transformation.</p>
          
          <div className="relative group cursor-pointer aspect-video rounded-[40px] overflow-hidden shadow-2xl">
            <Image 
              src="/Poster.png" 
              alt="Community Video Placeholder" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition-colors group-hover:bg-black/30">
              <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
                <Play className="fill-current w-10 h-10 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-[#8F8A84] uppercase tracking-widest text-xs font-bold">Real people, real transformation.</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq, idx) => (
              <AccordionItem 
                key={idx} 
                value={`faq-${idx}`}
                className="border-none bg-[#FAF9F6] rounded-3xl px-8"
              >
                <AccordionTrigger className="hover:no-underline text-left font-bold text-lg py-6">
                  {language === 'EN' ? faq.question.en : faq.question.tn}
                </AccordionTrigger>
                <AccordionContent className="pb-8 text-[#4B5563] leading-relaxed">
                  {language === 'EN' ? faq.answer.en : faq.answer.tn}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

    </div>
  );
}
