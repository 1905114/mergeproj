import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Book your session and transform your life.",
};

const servicesList = [
  {
    title: "Mediation Program",
    description: "Discover the power of meditation through our 3-level Structured Meditation Program designed to help you achieve inner peace, clarity, and spiritual awakening.",
    price: "99",
    image: "/Session-1.png",
    popular: false,
    bullets: [],
    href: "/services/meditation"
  },
  {
    title: "One on One session - 45 mins",
    description: "Healing Sound Energy for Daily Life.\nLearn correct usage of sound energy...",
    price: "1600",
    image: "/Session-2.png",
    popular: true,
    bullets: [],
    href: "/services/one-on-one"
  },
  {
    title: "Auto-Writing Program",
    description: "Learn a powerful spiritual practice that allows you to tap into awareness, a bridge between your conscious mind and higher guidance.",
    price: "12,599",
    image: "/Session-3.png",
    popular: false,
    bullets: [],
    href: "/services/auto-writing"
  },
  {
    title: "Business energy alignments and remedies",
    description: "",
    price: "699",
    image: "/Session-1.png",
    popular: false,
    bullets: ["Business energy assessment", "Financial flow guidance"],
    href: "/services/business-energy"
  },
  {
    title: "Home energy cleansing and Protection",
    description: "",
    price: "1599",
    image: "/Session-2.png",
    popular: true,
    bullets: ["Home energy evaluation", "Negative vibration removal"],
    href: "/services/home-energy"
  },
  {
    title: "Face Reading",
    description: "",
    price: "12,499",
    image: "/Session-3.png",
    popular: false,
    bullets: ["Career & financial tendencies", "Relationship indicators", "Future growth cycles"],
    href: "/services/face-reading"
  },
  {
    title: "Energy cleansing and spiritual Protection",
    description: "",
    price: "699",
    image: "/Session-1.png",
    popular: false,
    bullets: ["Personal aura cleansing", "Advanced energy correction"],
    href: "/services/energy-cleansing"
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Header Section */}
      <section className="text-center pt-36 pb-12 px-4">
        <h1 className="heading-style text-[2.5rem] md:text-[3rem] font-bold text-[#3B2F2F] mb-3">
          Book your Session
        </h1>
        <p className="subtext-style text-gray-600 max-w-2xl mx-auto">
          What people say about their transformation journey.
        </p>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <Link key={index} href={service.href}>
              <Card
                className="overflow-hidden flex flex-col bg-[#FDF8D8] border-none shadow-md hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 rounded-3xl h-full cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  {service.popular && (
                    <span className="absolute top-4 right-4 bg-emerald-400 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <CardContent className="flex flex-col flex-grow p-6 pt-6 text-left">
                  <h3 className="text-xl font-bold text-[#3B2F2F] mb-3 leading-snug">
                    {service.title}
                  </h3>

                  {service.description && (
                    <p className="text-sm text-gray-700 mb-4 whitespace-pre-line leading-relaxed">
                      {service.description}
                    </p>
                  )}

                  {service.bullets.length > 0 && (
                    <ul className="list-disc pl-5 mb-4 space-y-1.5">
                      {service.bullets.map((bullet, i) => (
                        <li key={i} className="text-sm text-gray-700 font-medium">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Spacer to push pricing and button to the bottom */}
                  <div className="flex-grow" />

                  <div className="mt-4">
                    <p className="text-[#3B2F2F] font-semibold mb-4">
                      Special Offer: <span className="font-bold text-lg">₹{service.price}</span>
                    </p>
                    <Button className="w-full bg-[#FACC15] hover:bg-[#FACC15]/90 text-black font-semibold rounded-full shadow-sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
