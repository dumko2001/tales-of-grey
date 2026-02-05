"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { MessageCircle, ChevronDown } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to book a newborn photography session."
);

export default function HeroSectionC() {
    const heroRef = useRef<HTMLElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Text reveal - staggered
        const textElements = textRef.current?.children;
        if (textElements) {
            tl.from(textElements, {
                y: 80,
                opacity: 0,
                rotateX: -30,
                stagger: 0.15,
                duration: 1,
            });
        }

        // Photo frame zoom in with organic movement
        tl.from(frameRef.current, {
            scale: 0.8,
            opacity: 0,
            y: 50,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)",
        }, "-=0.6");

        // Badge pop in
        tl.from(badgeRef.current, {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
        }, "-=0.4");

        // Scroll indicator
        tl.from(scrollRef.current, {
            opacity: 0,
            y: -20,
            duration: 0.6,
        }, "-=0.2");

        // Floating animation for frame
        gsap.to(frameRef.current, {
            y: -15,
            rotation: 2,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // Parallax effect on frame
        gsap.to(frameRef.current, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });

        // Text parallax (slower)
        gsap.to(textRef.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });

    }, { scope: heroRef });

    const handleBooking = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
            "_blank"
        );
    };

    const scrollToServices = () => {
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden py-20"
            style={{
                background: "linear-gradient(180deg, oklch(0.97 0.01 85) 0%, oklch(0.94 0.02 70) 100%)",
            }}
        >
            <div className="container-custom relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Text Content */}
                    <div ref={textRef} className="mb-12 perspective-1000">
                        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 font-medium">
                            Newborn Photography • Kochi
                        </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] mb-6">
                            <span className="text-foreground">Capturing the</span>
                            <br />
                            <span className="text-primary italic">First Chapter</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
                            Fine art newborn photography for families who cherish every fleeting moment.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button
                                size="lg"
                                onClick={handleBooking}
                                className="rounded-full px-10 py-7 text-base font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 transition-shadow"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" />
                                Book Your Session
                            </Button>
                        </div>
                    </div>

                    {/* Organic Photo Frame */}
                    <div className="relative">
                        <div
                            ref={frameRef}
                            className="relative w-72 h-80 md:w-96 md:h-[420px] rounded-[60px] overflow-hidden"
                            style={{
                                boxShadow: "0 30px 60px -15px oklch(0.35 0.05 55 / 0.25)",
                            }}
                        >
                            <Image
                                src="/hero-baby.jpg"
                                alt="Sleeping newborn baby"
                                fill
                                className="object-cover"
                                priority
                            />

                            {/* Organic frame border */}
                            <div
                                className="absolute inset-0 rounded-[60px] pointer-events-none"
                                style={{
                                    border: "6px solid oklch(0.97 0.01 85 / 0.5)",
                                    boxShadow: "inset 0 0 60px oklch(0.97 0.01 85 / 0.3)",
                                }}
                            />
                        </div>

                        {/* Trust Badge */}
                        <div
                            ref={badgeRef}
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur-md rounded-full px-6 py-3 shadow-lg"
                        >
                            <p className="text-sm font-medium text-foreground whitespace-nowrap">
                                Trusted by <span className="text-primary">500+</span> families
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                ref={scrollRef}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            >
                <button
                    onClick={scrollToServices}
                    className="group flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Scroll to services"
                >
                    <span className="text-xs uppercase tracking-[0.2em] font-medium">Discover</span>
                    <ChevronDown className="w-5 h-5 animate-bounce group-hover:text-primary transition-colors" />
                </button>
            </div>
        </section>
    );
}
