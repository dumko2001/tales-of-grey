"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface BlurRevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
}

export function BlurReveal({
    children,
    className,
    delay = 0,
    duration = 1,
}: BlurRevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        element.style.animationPlayState = "running";
                        observer.unobserve(element);
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={cn("blur-reveal", className)}
            style={{
                ["--blur-delay" as string]: `${delay}s`,
                ["--blur-duration" as string]: `${duration}s`,
                animationPlayState: "paused",
            }}
        >
            {children}
        </div>
    );
}
