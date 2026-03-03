import { LandingHero } from "@/features/marketing/components/landing-hero";
import { BenefitsSection } from "@/features/marketing/components/benefits-section";

export default function MarketingPage() {
    return (
        <main className="min-h-screen bg-background">
            <LandingHero />
            <BenefitsSection />

            {/* Simple Footer */}
            <footer className="py-12 px-6 border-t border-border mt-12 text-center text-sm text-muted-foreground transition-all duration-300">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <p>© 2026 Baseline. Todos los derechos reservados.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-foreground transition-colors">Privacidad</a>
                        <a href="#" className="hover:text-foreground transition-colors">Términos</a>
                        <a href="#" className="hover:text-foreground transition-colors">Contacto</a>
                    </div>
                </div>
            </footer>
        </main>
    );
}
