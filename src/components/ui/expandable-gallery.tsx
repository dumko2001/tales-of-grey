"use client";

import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import React, { useState, useId, useRef } from "react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Local images mapped to stack layout
const PHOTOS = [
    {
        id: "photo-1",
        src: "/gallery-images/img-1.jpeg",
        alt: "Portfolio Highlight 1",
        rotation: -15,
        x: -90,
        y: 10,
        zIndex: 10,
    },
    {
        id: "photo-2",
        src: "/gallery-images/img-2.jpeg",
        alt: "Portfolio Highlight 2",
        rotation: -3,
        x: -10,
        y: -15,
        zIndex: 20,
    },
    {
        id: "photo-3",
        src: "/gallery-images/img-3.jpeg",
        alt: "Portfolio Highlight 3",
        rotation: 12,
        x: 75,
        y: 5,
        zIndex: 30,
    },
    {
        id: "photo-4",
        src: "/gallery-images/img-4.jpeg",
        alt: "Portfolio Image 4",
    },
    {
        id: "photo-5",
        src: "/gallery-images/img-5.jpeg",
        alt: "Portfolio Image 5",
    },
    {
        id: "photo-6",
        src: "/gallery-images/img-6.jpeg",
        alt: "Portfolio Image 6",
    },
    {
        id: "photo-7",
        src: "/gallery-images/img-7.jpeg",
        alt: "Portfolio Image 7",
    },
    {
        id: "photo-8",
        src: "/gallery-images/img-8.jpeg",
        alt: "Portfolio Image 8",
    },
    {
        id: "photo-9",
        src: "/gallery-images/img-9.jpeg",
        alt: "Portfolio Image 9",
    },
    {
        id: "photo-10",
        src: "/gallery-images/img-10.jpeg",
        alt: "Portfolio Image 10",
    },
    {
        id: "photo-11",
        src: "/gallery-images/img-11.jpeg",
        alt: "Portfolio Image 11",
    },
    {
        id: "photo-12",
        src: "/gallery-images/img-12.jpeg",
        alt: "Portfolio Image 12",
    },
];

const transition = {
    type: "spring",
    stiffness: 160,
    damping: 18,
    mass: 1,
} as const;

export default function ExpandableGallery() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const layoutGroupId = useId();
    const containerRef = useRef<HTMLDivElement>(null);

    useOutsideClick(containerRef, () => {
        if (isExpanded) {
            setIsExpanded(false);
        }
    });

    return (
        <div className={cn(
            "relative w-full px-4 md:px-8 bg-background flex flex-col items-center justify-start overflow-visible transition-all duration-700 ease-in-out",
            isExpanded ? "min-h-[800px]" : "min-h-[500px]"
        )}>
            <LayoutGroup id={layoutGroupId}>
                <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
                    <div className="w-full h-12 flex items-center justify-between px-4 mb-2">
                        <AnimatePresence>
                            {isExpanded && (
                                <motion.button
                                    key="back-button"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    onClick={() => setIsExpanded(false)}
                                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all group z-50"
                                >
                                    <div className="p-2 rounded-full bg-muted group-hover:bg-accent transition-colors text-foreground">
                                        <HugeiconsIcon
                                            icon={ArrowLeft01Icon}
                                            width={20}
                                            height={20}
                                        />
                                    </div>
                                    <span className="font-medium">Go back</span>
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>

                    <motion.div
                        ref={containerRef}
                        layout
                        className={cn(
                            "relative w-full",
                            isExpanded
                                ? "grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4"
                                : "flex flex-col items-center justify-start pt-10"
                        )}
                        transition={transition}
                    >
                        <div
                            className={cn(
                                "relative",
                                isExpanded
                                    ? "contents"
                                    : "h-[350px] w-full flex items-center justify-center mb-8"
                            )}
                        >
                            {PHOTOS.map((photo, index) => {
                                const isPrimary = index < 3;
                                if (!isPrimary && !isExpanded) return null;

                                return (
                                    <motion.div
                                        key={`card-${photo.id}`}
                                        layoutId={`card-container-${photo.id}`}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                            rotate: !isExpanded ? photo.rotation || 0 : 0,
                                            x: !isExpanded ? photo.x || 0 : 0,
                                            y: !isExpanded ? photo.y || 0 : 0,
                                            zIndex: !isExpanded ? photo.zIndex || index : 10,
                                        }}
                                        transition={transition}
                                        whileHover={
                                            !isExpanded
                                                ? {
                                                    scale: 1.05,
                                                    y: (photo.y || 0) - 15,
                                                    rotate: (photo.rotation || 0) * 0.8,
                                                    zIndex: 50,
                                                    transition: {
                                                        type: "spring",
                                                        stiffness: 400,
                                                        damping: 25,
                                                    },
                                                }
                                                : { scale: 1.02 }
                                        }
                                        className={cn(
                                            "cursor-pointer overflow-hidden bg-muted",
                                            isExpanded
                                                ? "relative aspect-square rounded-[2rem] md:rounded-[3rem] border-4 md:border-[6px] border-background shadow-lg"
                                                : "absolute w-44 h-44 md:w-60 md:h-60 rounded-[2.5rem] md:rounded-[3rem] border-[6px] border-background shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                                        )}
                                        onClick={() => {
                                            if (!isExpanded) {
                                                setIsExpanded(true);
                                            } else {
                                                setLightboxIndex(index);
                                            }
                                        }}
                                    >
                                        <motion.div
                                            layoutId={`image-inner-${photo.id}`}
                                            layout="position"
                                            className="w-full h-full relative"
                                            transition={transition}
                                        >
                                            <Image
                                                src={photo.src}
                                                alt={photo.alt}
                                                fill
                                                className="object-cover select-none pointer-events-none"
                                                sizes={
                                                    isExpanded
                                                        ? "(max-width: 1024px) 50vw, 33vw"
                                                        : "240px"
                                                }
                                                priority={isPrimary}
                                            />
                                        </motion.div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <AnimatePresence>
                            {!isExpanded && (
                                <motion.div
                                    key="stack-content"
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center max-w-2xl space-y-8"
                                >
                                    <h2 className="text-2xl md:text-4xl font-normal tracking-tight text-foreground/90 leading-tight">
                                        Families don&apos;t fall in love with photos.{" "}
                                        <br className="hidden md:block" />
                                        They fall in love with how a moment felt.
                                    </h2>

                                    <div className="flex justify-center">
                                        <Button
                                            variant="default"
                                            onClick={() => setIsExpanded(true)}
                                            className="rounded-full cursor-pointer py-6 px-8 border-border/40 font-normal group bg-accent text-accent-foreground hover:bg-accent/90"
                                        >
                                            Explore Our Portfolio
                                            <HugeiconsIcon
                                                icon={ArrowRight01Icon}
                                                className="transition-transform group-hover:translate-x-1"
                                                width={20}
                                                height={20}
                                            />
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </LayoutGroup>

            {/* Lightbox Modal */}
            <Dialog open={lightboxIndex !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
                <DialogContent
                    className="max-w-[100vw] h-[100vh] p-0 bg-black/95 border-none flex items-center justify-center outline-none"
                    aria-describedby={undefined}
                >
                    <VisuallyHidden>
                        <DialogTitle>Portfolio Image View</DialogTitle>
                    </VisuallyHidden>

                    {/* Close button */}
                    <button
                        onClick={() => setLightboxIndex(null)}
                        className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {/* Navigation */}
                    {lightboxIndex !== null && (
                        <>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightboxIndex((prev) => (prev === 0 ? PHOTOS.length - 1 : (prev as number) - 1));
                                }}
                                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm group"
                            >
                                <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightboxIndex((prev) => (prev === PHOTOS.length - 1 ? 0 : (prev as number) + 1));
                                }}
                                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm group"
                            >
                                <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <div className="relative w-full h-full max-w-7xl max-h-[85vh] p-4 flex items-center justify-center">
                                <Image
                                    src={PHOTOS[lightboxIndex].src}
                                    alt={PHOTOS[lightboxIndex].alt}
                                    fill
                                    className="object-contain"
                                    sizes="100vw"
                                    priority
                                    quality={100}
                                />
                            </div>
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-white/90 pointer-events-none">
                                <p className="font-medium text-lg tracking-wide">{PHOTOS[lightboxIndex].alt}</p>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
