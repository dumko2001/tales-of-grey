"use client";

import { InfiniteRibbon } from "@/components/ui/infinite-ribbon";
import ExpandableGallery from "@/components/ui/expandable-gallery";

export default function PortfolioSection() {
    return (
        <section
            id="portfolio"
            className="py-20 md:py-28 bg-background relative overflow-hidden"
        >
            {/* Top decorative ribbon */}
            <div className="absolute top-0 left-0 right-0 z-10 opacity-70">
                <InfiniteRibbon duration={45} repeat={5} className="bg-accent/5 backdrop-blur-sm border-y border-accent/10 py-3">
                    <span className="text-sm font-medium text-accent uppercase tracking-[0.2em] mx-8">Newborn</span>
                    <span className="text-sm font-medium text-accent uppercase tracking-[0.2em] mx-8">Maternity</span>
                    <span className="text-sm font-medium text-accent uppercase tracking-[0.2em] mx-8">Family</span>
                    <span className="text-sm font-medium text-accent uppercase tracking-[0.2em] mx-8">Milestone</span>
                    <span className="text-sm font-medium text-accent uppercase tracking-[0.2em] mx-8">Cake Smash</span>
                </InfiniteRibbon>
            </div>

            <div className="container-custom relative pt-16">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <div className="w-12 h-0.5 bg-accent mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 tracking-tight">
                        Our Portfolio
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto mb-12">
                        A glimpse into the beautiful stories we&apos;ve helped tell.
                    </p>
                </div>

                {/* Expandable Gallery Component */}
                <div className="w-full">
                    <ExpandableGallery />
                </div>
            </div>
        </section>
    );
}
