import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, BarChart3, Target } from "lucide-react";

const benefits = [
    {
        title: "Diagnóstico Real",
        description: "Analizamos tu situación financiera actual para entender tu punto de partida.",
        icon: Target,
    },
    {
        title: "Simulación de Escenarios",
        description: "Compara múltiples ofertas laborales y cómo afectan tu capacidad de ahorro y calidad de vida.",
        icon: Calculator,
    },
    {
        title: "Comparador Inteligente",
        description: "Visualiza de forma clara qué opción te acerca más a tus metas personales en 2026.",
        icon: BarChart3,
    },
];

export function BenefitsSection() {
    return (
        <section className="py-16 px-6 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => (
                    <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow bg-background/50">
                        <CardHeader>
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                <benefit.icon className="w-6 h-6 text-primary" />
                            </div>
                            <CardTitle className="text-xl font-bold">{benefit.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">
                                {benefit.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
