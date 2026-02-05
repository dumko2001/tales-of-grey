"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Sparkles, Clock, Camera, Award, Users } from "lucide-react";
import { InfiniteRibbon } from "@/components/ui/infinite-ribbon";

gsap.registerPlugin(ScrollTrigger);

const trustFeatures = [
    {
        icon: Heart,
        title: "Gentle Care",
        description: "Trained in newborn safety and soothing techniques for your baby's comfort.",
        highlight: "Safety First",
    },
    {
        icon: Sparkles,
        title: "Safe Space",
        description: "Sanitized studio and props. Everything is cleaned between sessions.",
        highlight: "Hygienic",
    },
    {
        icon: Clock,
        title: "Baby's Pace",
        description: "Sessions are relaxed, allowing plenty of time for feeding and soothing breaks.",
        highlight: "No Rush",
    },
];

const ribbonItems = [
    { icon: Camera, text: "Professional Photography" },
    { icon: Award, text: "5+ Years Experience" },
    { icon: Users, text: "500+ Happy Families" },
    { icon: Heart, text: "Safety Certified" },
    { icon: Sparkles, text: "Premium Quality" },
];

export default function TrustSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Header animation
        gsap.from(headerRef.current?.children || [], {
            y: 50,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
            },
        });

        // List items stagger
        const items = cardsRef.current?.querySelectorAll(".trust-item");
        if (items) {
            gsap.from(items, {
                y: 30,
                opacity: 0,
                stagger: 0.2,
                duration: 1.0,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: cardsRef.current,
                    start: "top 80%",
                    once: true,
                },
            });
        }
    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            className="py-20 md:py-32 bg-stone-50/30 relative overflow-hidden"
        >
            {/* Gradient mesh background */}
            <div className="absolute inset-0 gradient-mesh-subtle pointer-events-none" />

            {/* Decorative elements */}
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-accent/5 blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-accent/3 blur-3xl" />

            <div className="container-custom relative">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-14">
                    <div className="w-12 h-0.5 bg-accent mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                        Trusted & Cherished
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto">
                        Your baby&apos;s safety and comfort are always our first priority.
                    </p>
                </div>

                <div ref={cardsRef} className="max-w-4xl mx-auto mb-20 space-y-12">
                    {trustFeatures.map((feature, index) => (
                        <div
                            key={feature.title}
                            className="trust-item group flex flex-col md:flex-row gap-6 md:gap-12 items-start text-left pb-12 border-b border-border/10 last:border-none"
                        >
                            {/* Icon & Number */}
                            <div className="flex-shrink-0 flex items-center gap-4">
                                <span className="text-4xl font-serif text-stone-200 font-light select-none">
                                    0{index + 1}
                                </span>
                                <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-500">
                                    <feature.icon className="w-5 h-5 text-stone-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-grow pt-2">
                                <h3 className="text-2xl font-serif text-stone-800 mb-3 group-hover:text-accent transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-stone-500 leading-relaxed font-light text-lg">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Infinite Ribbon with trust indicators */}
            <div className="relative py-6 bg-gradient-to-r from-secondary/50 via-secondary to-secondary/50 border-y border-border/30">
                <InfiniteRibbon duration={25} repeat={4}>
                    {ribbonItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 px-6 text-sm font-medium text-foreground/70"
                        >
                            <item.icon className="w-4 h-4 text-accent" />
                            <span>{item.text}</span>
                            <span className="text-accent/30 mx-4">✦</span>
                        </div>
                    ))}
                </InfiniteRibbon>
            </div>
        </section>
    );
}
