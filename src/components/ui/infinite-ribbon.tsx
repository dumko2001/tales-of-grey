"use client";

import { cn } from "@/lib/utils";

interface InfiniteRibbonProps {
    children: React.ReactNode;
    className?: string;
    repeat?: number;
    duration?: number;
    reverse?: boolean;
    rotation?: number;
}

export function InfiniteRibbon({
    children,
    className,
    repeat = 5,
    duration = 20,
    reverse = false,
    rotation = 0,
}: InfiniteRibbonProps) {
    return (
        <div
            className={cn("relative w-full overflow-hidden", className)}
            style={{
                transform: rotation ? `rotate(${rotation}deg)` : undefined,
                ["--ribbon-duration" as string]: `${duration}s`,
            }}
        >
            <div
                className={cn(
                    "flex w-max",
                    reverse ? "animate-infinite-ribbon-reverse" : "animate-infinite-ribbon"
                )}
            >
                {Array.from({ length: repeat }).map((_, i) => (
                    <div key={i} className="flex shrink-0 items-center gap-4 px-4">
                        {children}
                    </div>
                ))}
            </div>
        </div>
    );
}
