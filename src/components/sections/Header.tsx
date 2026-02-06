"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";

const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi! I'd like to book a newborn photography session."
);

const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "FAQ", href: "#faq" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const logoRef = useRef<HTMLAnchorElement>(null);
    const navRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20); // Trigger sooner for smoother transition
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useGSAP(() => {
        // Initial header animation - subtle and smooth
        const tl = gsap.timeline({ delay: 0.2 });

        tl.from(logoRef.current, {
            y: -10,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
        });

        tl.from(navRef.current?.children || [], {
            y: -10,
            opacity: 0,
            stagger: 0.05,
            duration: 0.6,
            ease: "power3.out",
        }, "-=0.6");

        tl.from(ctaRef.current, {
            y: -10,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
        }, "-=0.4");
    }, { scope: headerRef });

    // WhatsApp Icon Component
    const WhatsAppIcon = ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );

    // Mobile menu animation
    useEffect(() => {
        if (mobileMenuRef.current) {
            if (isMobileMenuOpen) {
                gsap.fromTo(mobileMenuRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.3, ease: "power2.out" }
                );
                gsap.fromTo(mobileMenuRef.current.querySelectorAll(".mobile-link"),
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, delay: 0.1, ease: "power2.out" }
                );
            }
        }
    }, [isMobileMenuOpen]);

    const handleBooking = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
            "_blank"
        );
    };

    const scrollToSection = (href: string) => {
        setIsMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <header
                ref={headerRef}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? "bg-primary/95 backdrop-blur-md shadow-sm py-4 border-b border-primary-foreground/10"
                    : "bg-transparent py-6"
                    }`}
            >
                <div className="container-custom">
                    <nav className="flex items-center justify-between">
                        {/* Logo */}
                        <a href="/" className="relative w-40 h-14 flex items-center justify-start group">
                            <img
                                src="/TOG.png"
                                alt="Tales of Grey"
                                className="absolute -left-6 top-1/2 -translate-y-1/2 w-[170px] max-w-none h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                        </a>

                        {/* Desktop Nav */}
                        <div ref={navRef} className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href)}
                                    className={`text-sm hover:text-opacity-80 transition-colors relative group font-medium ${isScrolled ? "text-primary-foreground" : "text-white/90"}`}
                                >
                                    {link.label}
                                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? "bg-accent" : "bg-white"}`} />
                                </button>
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <div ref={ctaRef} className="hidden md:block">
                            <Button
                                size="sm"
                                onClick={handleBooking}
                                variant={isScrolled ? "secondary" : "editorial"}
                                className="rounded-full px-6 shadow-md hover:shadow-lg transition-all"
                            >
                                <WhatsAppIcon className="w-4 h-4 mr-2" />
                                Book Now
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    ref={mobileMenuRef}
                    className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl md:hidden"
                >
                    <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => scrollToSection(link.href)}
                                className="mobile-link text-2xl font-medium text-foreground hover:text-accent transition-colors"
                            >
                                {link.label}
                            </button>
                        ))}
                        <Button
                            size="lg"
                            onClick={handleBooking}
                            variant="editorial"
                            className="mobile-link rounded-full px-8 mt-4 shadow-xl"
                        >
                            <WhatsAppIcon className="w-5 h-5 mr-2" />
                            Book Your Session
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}
