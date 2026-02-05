"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Cake, Users, Camera, Heart, ArrowRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: "newborn",
        title: "Newborn Sessions",
        subtitle: "0–20 Days",
        description: "Capture the sleepy, curly poses of your baby's first days in our safe, warm studio.",
        icon: Baby,
        featured: true,
        gradient: "from-stone-900/60 to-transparent",
    },
    {
        id: "milestone",
        title: "Milestone",
        subtitle: "3–12 Months",
        description: "Smiles, sitting up, first steps—document every precious moment.",
        icon: Camera,
        featured: false,
        image: "/service-milestone.png",
        color: "bg-emerald-600",
    },
    {
        id: "cakesmash",
        title: "Cake Smash",
        subtitle: "1st Birthday",
        description: "Celebrate the first birthday with a fun, messy cake smash session.",
        icon: Cake,
        featured: false,
        image: "/service-cakesmash.png",
        color: "bg-amber-500",
    },
    {
        id: "family",
        title: "Family Portraits",
        subtitle: "All Ages",
        description: "Timeless memories for the whole family, captured beautifully.",
        icon: Users,
        featured: false,
        image: "/service-family.png",
        color: "bg-blue-600",
    },
    {
        id: "maternity",
        title: "Maternity",
        subtitle: "The Beginning",
        description: "Celebrate the journey with elegant maternity portraits.",
        icon: Heart,
        featured: false,
        image: "/service-maternity.png",
        color: "bg-rose-600",
    },
];

export default function ServicesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Header reveal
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

        // Cards stagger
        const cards = gridRef.current?.querySelectorAll(".service-card-wrapper");
        if (cards) {
            gsap.from(cards, {
                y: 50,
                opacity: 0,
                stagger: 0.12,
                duration: 1.0,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 85%",
                    once: true,
                },
            });
        }
    }, { scope: sectionRef });

    return (
        <section
            id="services"
            ref={sectionRef}
            className="py-20 md:py-28 bg-secondary"
        >
            <div className="container-custom">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-14">
                    <div className="reveal-item w-12 h-0.5 bg-accent mx-auto mb-6" />
                    <h2 className="reveal-item text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                        Our Services
                    </h2>
                    <p className="reveal-item text-base md:text-lg text-muted-foreground max-w-md mx-auto">
                        From first breaths to first birthdays, we capture every milestone.
                    </p>
                </div>

                {/* Grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
                >
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className={`service-card-wrapper group perspective-1000 h-[400px] ${service.featured ? "sm:row-span-2 sm:h-[824px]" : ""
                                }`}
                        >
                            {service.featured ? (
                                /* Newborn Card (Static, Featured) */
                                <Card className="h-full border-none shadow-lg overflow-hidden relative group-hover:translate-y-[-5px] transition-transform duration-300">
                                    <div className="absolute inset-0 z-0">
                                        <Image
                                            src="/service-newborn.png"
                                            alt="Newborn Sessions"
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-90 mix-blend-multiply`} />
                                        <div className="absolute inset-0 bg-black/10" />
                                    </div>

                                    <CardContent className="h-full p-8 flex flex-col justify-end relative z-10 text-white">
                                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 shadow-sm border border-white/20">
                                            <service.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                                        </div>
                                        <p className="text-sm uppercase tracking-wider text-white/80 font-semibold mb-3">
                                            {service.subtitle}
                                        </p>
                                        <h3 className="text-4xl font-medium text-white mb-4">
                                            {service.title}
                                        </h3>
                                        <p className="text-lg text-white/90 leading-relaxed max-w-sm">
                                            {service.description}
                                        </p>

                                        {/* Decorative blob */}
                                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                                    </CardContent>
                                </Card>
                            ) : (
                                // Flip Cards
                                <div className="flip-card-inner relative w-full h-full transform-style-3d cursor-pointer shadow-lg rounded-2xl group-hover:rotate-y-180 transition-transform duration-700">
                                    {/* Front Side */}
                                    <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden bg-white border border-border/50 z-10">
                                        {/* Image Background */}
                                        <div className="absolute inset-0">
                                            <div className={`absolute inset-0 ${service.color} opacity-20 z-10`} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                                            <Image
                                                src={service.image || "/hero-baby-ai.png"}
                                                alt={service.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="absolute inset-x-0 bottom-0 p-8 z-20">
                                            <p className="text-xs uppercase tracking-wider text-white/80 font-bold mb-2">
                                                {service.subtitle}
                                            </p>
                                            <h3 className="text-2xl font-medium text-white mb-2">
                                                {service.title}
                                            </h3>
                                            <div className="w-10 h-1 rounded-full bg-accent/80" />
                                        </div>
                                    </div>

                                    {/* Back Side */}
                                    <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-white border border-border/50 p-8 flex flex-col items-center justify-center text-center z-0" style={{ transform: 'rotateY(180deg)' }}>
                                        <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                                            <service.icon className="w-7 h-7 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-medium text-foreground mb-3">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                                            {service.description}
                                        </p>
                                        <div className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
