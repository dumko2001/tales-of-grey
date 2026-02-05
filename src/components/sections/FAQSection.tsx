"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Clock, Baby, Camera, Calendar, MapPin, Image, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const faqData = [
    {
        q: "What is the best time for a newborn shoot?",
        a: "The ideal window is when your baby is 5 to 20 days old. During this time, babies are sleepier and more flexible, allowing us to safely achieve those adorable curled-up poses.",
        icon: Baby,
        category: "Timing",
    },
    {
        q: "How early should I book my slot?",
        a: "We recommend booking while you are still pregnant! Please confirm your booking 10-12 days in advance of your due date.",
        icon: Calendar,
        category: "Booking",
    },
    {
        q: "Do you provide clothing and props?",
        a: "Yes! We have a curated collection of sanitized wraps, outfits, and props for newborns. You do not need to bring anything.",
        icon: Camera,
        category: "Props",
    },
    {
        q: "Is it safe? I'm worried about the poses.",
        a: "Safety is our #1 priority. We never force a baby into a pose and work with your baby's natural flexibility and comfort. All poses are composite images ensuring complete safety.",
        icon: HelpCircle,
        category: "Safety",
    },
    {
        q: "Where will the shoot take place?",
        a: "You have options: Our Studio in Kochi, Your Home, or Outdoors for maternity or family shoots. We'll discuss the best location during planning.",
        icon: MapPin,
        category: "Location",
    },
    {
        q: "How long does a session take?",
        a: "Newborn sessions can take 2-4 hours to allow for feeding and soothing breaks. Baby/Toddler sessions are faster, usually 1-2 hours.",
        icon: Clock,
        category: "Duration",
    },
    {
        q: "When will I get my photos?",
        a: "The final gallery is usually delivered within 14 working days. Rush delivery is available for an additional fee.",
        icon: Image,
        category: "Delivery",
    },
];

const WHATSAPP_NUMBER = "919876543210";

// WhatsApp SVG Icon component
const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

export default function FAQSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLDivElement>(null);
    const [openItem, setOpenItem] = useState<string | undefined>(undefined);

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        message: "",
    });

    useGSAP(() => {
        // Header animation
        gsap.from(headerRef.current?.querySelectorAll(".reveal-item") || [], {
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
            },
        });

        // FAQ items stagger
        const items = contentRef.current?.querySelectorAll(".faq-item");
        if (items) {
            gsap.from(items, {
                y: 25,
                opacity: 0,
                stagger: 0.06,
                duration: 0.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: contentRef.current,
                    start: "top 80%",
                    once: true,
                },
            });
        }

        // Form animation
        if (formRef.current) {
            gsap.from(formRef.current, {
                y: 30,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: formRef.current,
                    start: "top 85%",
                    once: true,
                },
            });
        }
    }, { scope: sectionRef });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = encodeURIComponent(
            `Hi! I'm ${formData.name}.\n\n${formData.message}\n\nYou can reach me at: ${formData.phone}`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section
            id="faq"
            ref={sectionRef}
            className="py-20 md:py-28 bg-secondary"
        >
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
                    {/* Left Column - Header & FAQ */}
                    <div>
                        <div ref={headerRef} className="mb-10">
                            <div className="reveal-item w-12 h-0.5 bg-accent mb-6" />
                            <h2 className="reveal-item text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                                Common Questions
                            </h2>
                            <p className="reveal-item text-base text-muted-foreground">
                                Everything you need to know before booking your session.
                            </p>
                        </div>

                        {/* Accordion */}
                        <div ref={contentRef}>
                            <Accordion
                                type="single"
                                collapsible
                                className="space-y-2"
                                value={openItem}
                                onValueChange={setOpenItem}
                            >
                                {faqData.map((item, index) => (
                                    <AccordionItem
                                        key={index}
                                        value={`faq-${index}`}
                                        className={`faq-item bg-white rounded-xl border overflow-hidden transition-colors duration-200 ${openItem === `faq-${index}`
                                                ? "border-accent/30"
                                                : "border-border/50 hover:border-border"
                                            }`}
                                    >
                                        <AccordionTrigger className="px-5 py-4 hover:no-underline group">
                                            <div className="flex items-center gap-3 text-left">
                                                <span className={`text-xs font-semibold w-6 h-6 rounded-full flex items-center justify-center transition-colors ${openItem === `faq-${index}`
                                                        ? "bg-accent text-white"
                                                        : "bg-accent/10 text-accent"
                                                    }`}>
                                                    {index + 1}
                                                </span>
                                                <span className={`text-sm font-medium transition-colors ${openItem === `faq-${index}`
                                                        ? "text-accent"
                                                        : "text-foreground group-hover:text-accent"
                                                    }`}>
                                                    {item.q}
                                                </span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-5 pb-5">
                                            <div className="pl-9">
                                                <p className="text-muted-foreground text-sm leading-relaxed">
                                                    {item.a}
                                                </p>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div ref={formRef} className="lg:sticky lg:top-24 lg:self-start">
                        <div className="bg-white rounded-2xl border border-border/50 p-6 lg:p-8 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                                    <WhatsAppIcon className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground">Still have questions?</h3>
                                    <p className="text-xs text-muted-foreground">We reply within 2 hours</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                                        Your Question
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors resize-none"
                                        placeholder="What would you like to know?"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    variant="editorial"
                                    size="lg"
                                    className="w-full rounded-xl"
                                >
                                    <Send className="w-4 h-4" />
                                    Send via WhatsApp
                                </Button>
                            </form>

                            <p className="text-xs text-muted-foreground text-center mt-4">
                                Your message will open in WhatsApp
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
