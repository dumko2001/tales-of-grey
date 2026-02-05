"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Palette, Baby, Image, ArrowRight, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        icon: Calendar,
        title: "Book",
        description: "Message us on WhatsApp to save your due date and lock in your slot",
        details: ["Confirm 10-12 days before due date", "Secure your preferred date"],
        color: "from-rose-500 to-orange-500",
    },
    {
        icon: Palette,
        title: "Plan",
        description: "We'll discuss colors, themes, and styling for your perfect session",
        details: ["Choose your color palette", "Select outfits and props"],
        color: "from-amber-500 to-yellow-500",
    },
    {
        icon: Baby,
        title: "Arrive",
        description: "Just bring your baby—we handle everything else",
        details: ["Warm, safe studio", "All props provided"],
        color: "from-emerald-500 to-teal-500",
    },
    {
        icon: Image,
        title: "Receive",
        description: "Get your beautifully edited gallery within 14 working days",
        details: ["High-res digital files", "Print-ready images"],
        color: "from-blue-500 to-indigo-500",
    },
];

export default function ProcessSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Header animation - Simple and performant
        const headerChildren = headerRef.current?.children;
        if (headerChildren && headerChildren.length > 0) {
            gsap.from(headerChildren, {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });
        }

        // Connecting line
        if (lineRef.current) {
            gsap.from(lineRef.current, {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: stepsRef.current,
                    start: "top 75%",
                    once: true,
                },
            });
        }

        // Steps reveal
        const stepElements = stepsRef.current?.querySelectorAll(".step-item");
        if (stepElements && stepElements.length > 0) {
            stepElements.forEach((step, index) => {
                gsap.from(step, {
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: stepsRef.current,
                        start: "top 85%",
                        once: true,
                    },
                });
            });
        }
        // Doodle Arrow Animation
        const arrows = stepsRef.current?.querySelectorAll(".doodle-arrow path");
        if (arrows && arrows.length > 0) {
            gsap.to(arrows, {
                strokeDashoffset: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: stepsRef.current,
                    start: "top 70%",
                    once: true,
                },
            });
        }
    }, { scope: sectionRef });

    return (
        <section
            id="process"
            ref={sectionRef}
            className="py-20 md:py-28 overflow-hidden bg-background relative"
        >
            {/* Simple static background decorations instead of animated blurs for performance */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

            <div className="container-custom relative">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-16">
                    <div className="w-12 h-0.5 bg-accent mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                        Simple & Stress-Free
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto">
                        Four easy steps to capturing your baby&apos;s first moments.
                    </p>
                </div>

                {/* Steps */}
                <div
                    ref={stepsRef}
                    className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
                >
                    {/* Connecting line */}
                    <div
                        ref={lineRef}
                        className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-accent/20 z-0"
                    />

                    {steps.map((step, index) => (
                        <div
                            key={step.title}
                            className="step-item group relative z-10"
                        >
                            {/* Doodle Arrow (visible on desktop between steps) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute -right-12 top-8 z-0 w-24 h-12 pointer-events-none opacity-40">
                                    <svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full doodle-arrow">
                                        <path
                                            d="M10,20 C30,5 70,5 90,20"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            className="text-accent stroke-dasharray-100 stroke-dashoffset-100"
                                            style={{ strokeDasharray: 100, strokeDashoffset: 100 }}
                                        />
                                        <path
                                            d="M85,15 L90,20 L85,25"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            className="text-accent stroke-dasharray-20 stroke-dashoffset-20"
                                            style={{ strokeDasharray: 20, strokeDashoffset: 20 }}
                                        />
                                    </svg>
                                </div>
                            )}

                            {/* Icon connector */}
                            <div className="flex justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1">
                                <div className={`relative w-14 h-14 rounded-2xl bg-white border border-accent/20 flex items-center justify-center shadow-sm z-10`}>
                                    <step.icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                                </div>
                            </div>

                            {/* Step number badge */}
                            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm z-20">
                                {index + 1}
                            </div>

                            {/* Card content */}
                            <div className="bg-white border border-border/50 rounded-xl p-6 h-full transition-all duration-300 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/5">
                                <h3 className="text-lg font-medium text-foreground mb-2 text-center">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed text-center mb-4">
                                    {step.description}
                                </p>
                                <ul className="space-y-2">
                                    {step.details.map((detail, i) => (
                                        <li key={i} className="flex items-start gap-2 text-xs text-foreground/70">
                                            <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Arrow (mobile) */}
                            {index < steps.length - 1 && (
                                <div className="lg:hidden absolute -bottom-4 left-1/2 -translate-x-1/2 z-10">
                                    <ArrowRight className="w-5 h-5 text-accent/30 rotate-90 sm:rotate-0" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
