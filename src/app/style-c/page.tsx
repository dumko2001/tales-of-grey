import Header from "@/components/sections/Header";
import HeroSectionC from "@/components/sections/HeroSectionC";
import TrustSection from "@/components/sections/TrustSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import FAQSection from "@/components/sections/FAQSection";
import FooterSection from "@/components/sections/FooterSection";

export default function StyleCPage() {
    return (
        <>
            <Header />
            <main>
                <HeroSectionC />
                <TrustSection />
                <ServicesSection />
                <ProcessSection />
                <PortfolioSection />
                <FAQSection />
                <FooterSection />
            </main>
        </>
    );
}
