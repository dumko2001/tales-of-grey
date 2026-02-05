"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote, Heart } from "lucide-react";
import { InfiniteRibbon } from "@/components/ui/infinite-ribbon";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: "Priya & Rajan",
        baby: "Baby Arjun",
        text: "The photos captured our son's first week beautifully. We were nervous about the poses, but the team made us feel completely at ease. Every image is a treasure.",
        rating: 5,
        avatar: "P",
    },
    {
        name: "Sneha M.",
        baby: "Baby Aanya",
        text: "Absolutely magical experience! The studio was so warm and welcoming. Our daughter slept through the entire session. The final photos exceeded all expectations.",
        rating: 5,
        avatar: "S",
    },
    {
        name: "Deepa & Vinod",
        baby: "Baby Kavya",
        text: "We've done milestone shoots at 3, 6, and 9 months. Each session captures her personality perfectly. The cake smash photos are now framed in our living room!",
        rating: 5,
        avatar: "D",
    },
    {
        name: "Anjali Thomas",
        baby: "Baby Noah",
        text: "Professional, patient, and incredibly talented. They waited for the perfect moments and the results speak for themselves. Highly recommend!",
        rating: 5,
        avatar: "A",
    },
    {
        name: "Meera & Karthik",
        baby: "Baby Diya",
        text: "The attention to detail is amazing. Every prop, every pose was thought through. We have the most beautiful memories of our daughter's first days.",
        rating: 5,
        avatar: "M",
    },
    {
        name: "Lakshmi R.",
        baby: "Baby Advik",
        text: "Second time booking with Tales of Grey. The consistency in quality is remarkable. They truly care about capturing genuine moments.",
        rating: 5,
        avatar: "L",
    },
];

const TestimonialCard = ({ testimonial, variant = "default" }: {
    testimonial: typeof testimonials[0];
    variant?: "default" | "featured";
}) => (
    <div
        className={`testimonial-ribbon-card rounded-2xl p-6 min-w-[320px] max-w-[380px] relative group hover:scale-[1.02] transition-transform duration-300 ${variant === "featured" ? "min-w-[380px]" : ""
            }`}
    >
        {/* Quote icon */}
        <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/10 group-hover:text-accent/20 transition-colors" />

        {/* Rating */}
        <div className="flex gap-0.5 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                />
            ))}
        </div>

        {/* Quote text */}
        <p className="text-foreground leading-relaxed mb-5 text-sm">
            &ldquo;{testimonial.text}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center text-sm font-semibold text-accent border border-accent/20">
                {testimonial.avatar}
            </div>
            <div>
                <p className="font-medium text-foreground text-sm">
                    {testimonial.name}
                </p>
                <p className="text-xs text-accent flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-accent" />
                    {testimonial.baby}
                </p>
            </div>
        </div>
    </div>
);

export default function TestimonialsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const featuredRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Header animation
        const headerChildren = headerRef.current?.children;
        if (headerChildren && headerChildren.length > 0) {
            gsap.from(headerChildren, {
                y: 40,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });
        }

        // Featured card animation
        if (featuredRef.current) {
            gsap.from(featuredRef.current, {
                y: 50,
                opacity: 0,
                scale: 0.95,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: featuredRef.current,
                    start: "top 85%",
                    once: true,
                },
            });
        }
    }, { scope: sectionRef });

    // Split testimonials into two rows
    const firstRow = testimonials.slice(0, 3);
    const secondRow = testimonials.slice(3);

    return (
        <section
            ref={sectionRef}
            className="py-20 md:py-28 bg-background relative overflow-hidden"
        >
            {/* Background decorations */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />

            {/* Gradient mesh */}
            <div className="absolute inset-0 gradient-mesh-subtle pointer-events-none" />

            <div className="container-custom relative">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 rounded-full mb-6">
                        <div className="flex -space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                            ))}
                        </div>
                        <span className="text-sm font-medium text-foreground/80">500+ Happy Families</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                        What Families Say
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto">
                        Stories from parents who trusted us with their precious moments.
                    </p>
                </div>
            </div>

            {/* Scrolling testimonials - First row */}
            <div className="mb-4">
                <InfiniteRibbon duration={35} repeat={3}>
                    {firstRow.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} />
                    ))}
                </InfiniteRibbon>
            </div>

            {/* Scrolling testimonials - Second row (reverse) */}
            <div className="mb-14">
                <InfiniteRibbon duration={40} repeat={3} reverse>
                    {secondRow.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} />
                    ))}
                </InfiniteRibbon>
            </div>

            {/* Featured testimonial removed as per request */}
        </section>
    );
}
