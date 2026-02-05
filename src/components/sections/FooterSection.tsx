"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin, Phone, Instagram, Mail, Heart, ArrowRight, Sparkles } from "lucide-react";
import { FloatingParticles } from "@/components/ui/floating-particles";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to know more about your packages and pricing."
);
const INSTAGRAM_URL = "https://www.instagram.com/tales.of.grey/";

const locations = [
    "Kochi", "Ernakulam", "Kakkanad", "Edappally",
    "Aluva", "Angamaly", "Tripunithura", "Kottayam",
];

const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "Our Process", href: "#process" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "FAQ", href: "#faq" },
];

export default function FooterSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const footerRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        // CTA section animation
        gsap.from(ctaRef.current?.children || [], {
            y: 40,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "all", // Ensure properties are cleared after animation
            scrollTrigger: {
                trigger: ctaRef.current,
                start: "top 90%", // Trigger earlier
                once: true,
            },
        });

        // CTA button magnetic effect
        const ctaBtn = ctaRef.current?.querySelector("button");
        if (ctaBtn) {
            ctaBtn.addEventListener("mousemove", (e) => {
                const rect = ctaBtn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(ctaBtn, {
                    x: x * 0.15,
                    y: y * 0.15,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
            ctaBtn.addEventListener("mouseleave", () => {
                gsap.to(ctaBtn, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.5)",
                });
            });
        }

        // Footer columns stagger
        const columns = footerRef.current?.querySelectorAll(".footer-col");
        if (columns) {
            gsap.from(columns, {
                y: 40,
                opacity: 0,
                stagger: 0.12,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 90%",
                    once: true,
                },
            });
        }

        // Location tags wave animation
        const tags = footerRef.current?.querySelectorAll(".location-tag");
        if (tags) {
            tags.forEach((tag, index) => {
                gsap.from(tag, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.4,
                    delay: 0.5 + index * 0.05,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 90%",
                        once: true,
                    },
                });
            });
        }

        // Social icons hover effect
        const socials = footerRef.current?.querySelectorAll(".social-icon");
        socials?.forEach((icon) => {
            const iconElement = icon as HTMLElement;
            iconElement.addEventListener("mouseenter", () => {
                gsap.to(icon, {
                    scale: 1.15,
                    rotate: 10,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
            iconElement.addEventListener("mouseleave", () => {
                gsap.to(icon, {
                    scale: 1,
                    rotate: 0,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });
        });
    }, { scope: sectionRef });

    // WhatsApp Icon Component
    const WhatsAppIcon = ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );

    const handlePricingInquiry = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
            "_blank"
        );
    };

    const scrollToSection = (href: string) => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section ref={sectionRef}>
            {/* CTA Section */}
            <div
                className="py-24 md:py-32 relative overflow-hidden"
                style={{
                    background: "linear-gradient(180deg, oklch(0.96 0.01 85) 0%, oklch(0.88 0.04 75) 100%)",
                }}
            >
                {/* Floating particles */}
                <FloatingParticles
                    className="z-0"
                    particleCount={25}
                    particleColor="rgba(139, 92, 75, 0.15)"
                    particleSize={4}
                    speed={0.3}
                />

                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float-slow" />
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl animate-float-reverse" />

                <div ref={ctaRef} className="container-custom text-center relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/50 backdrop-blur-sm rounded-full border border-white/50 mb-6">
                        <Sparkles className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium text-foreground/80">Limited Slots Available</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-5 tracking-tight">
                        Ready to Capture Your Story?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
                        Our packages start from <span className="font-semibold text-foreground">₹8,000</span>.
                        No hidden costs, just beautiful memories that last forever.
                    </p>

                    <Button
                        size="lg"
                        onClick={handlePricingInquiry}
                        className="rounded-full px-12 py-7 text-lg font-medium bg-stone-900 text-white hover:bg-stone-800 shadow-2xl hover:shadow-3xl transition-all group"
                    >
                        <WhatsAppIcon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                        Get Pricing on WhatsApp
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    {/* Trust indicators */}
                    <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4 text-accent" />
                            <span>500+ Happy Families</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span>Quick Response</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span>Flexible Packages</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer
                ref={footerRef}
                className="py-16 md:py-20 relative overflow-hidden"
                style={{
                    background: "oklch(0.20 0.04 55)",
                }}
            >
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />

                <div className="container-custom relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="footer-col lg:col-span-1">
                            <h3 className="text-2xl font-medium text-white/95 mb-4 tracking-tight">
                                Tales of Grey
                            </h3>
                            <p className="text-sm text-white/60 leading-relaxed mb-6">
                                Professional newborn and baby photography studio in Kochi. Capturing the first chapter of your baby&apos;s story with love and care.
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href={INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a
                                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:bg-accent hover:text-white transition-all"
                                    aria-label="WhatsApp"
                                >
                                    <WhatsAppIcon className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-col">
                            <h4 className="text-sm uppercase tracking-wider text-white/50 mb-5 font-medium">
                                Quick Links
                            </h4>
                            <ul className="space-y-3">
                                {quickLinks.map((link) => (
                                    <li key={link.href}>
                                        <button
                                            onClick={() => scrollToSection(link.href)}
                                            className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2 group"
                                        >
                                            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                            {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer-col">
                            <h4 className="text-sm uppercase tracking-wider text-white/50 mb-5 font-medium">
                                Contact
                            </h4>
                            <ul className="space-y-4 text-sm text-white/70">
                                <li>
                                    <a
                                        href={`tel:+91${WHATSAPP_NUMBER.slice(2)}`}
                                        className="flex items-center gap-3 hover:text-white transition-colors"
                                    >
                                        <Phone className="w-4 h-4 text-accent" />
                                        <span>+91 98765 43210</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="mailto:hello@talesofgrey.in"
                                        className="flex items-center gap-3 hover:text-white transition-colors"
                                    >
                                        <Mail className="w-4 h-4 text-accent" />
                                        <span>hello@talesofgrey.in</span>
                                    </a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 mt-0.5 text-accent" />
                                    <span>Studio in Kochi, Kerala<br />India</span>
                                </li>
                            </ul>
                        </div>

                        {/* Locations */}
                        <div className="footer-col">
                            <h4 className="text-sm uppercase tracking-wider text-white/50 mb-5 font-medium">
                                Serving Families In
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {locations.map((location) => (
                                    <span
                                        key={location}
                                        className="location-tag text-xs text-white/60 bg-white/5 px-3 py-1.5 rounded-lg hover:bg-white/10 hover:text-white/80 transition-colors cursor-default border border-white/5"
                                    >
                                        {location}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-white/40">
                            © {new Date().getFullYear()} Tales of Grey. All rights reserved.
                        </p>
                        <p className="text-xs text-white/40 flex items-center gap-1">
                            Made with <Heart className="w-3 h-3 text-accent fill-accent" /> in Kochi
                        </p>
                    </div>
                </div>
            </footer>
        </section>
    );
}
