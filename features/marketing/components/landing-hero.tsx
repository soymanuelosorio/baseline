"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";

export function LandingHero() {
    const [isPending, startTransition] = useTransition();

    const handleSubscribe = async (formData: FormData) => {
        startTransition(async () => {
            // Para BAS-15, solo simulamos el éxito o lo conectamos a Supabase si las tablas existen
            const email = formData.get("email") as string;
            console.log("Subscribing:", email);
            // Dummy delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert("¡Gracias por unirte! Te avisaremos pronto.");
        });
    };

    return (
        <section className="flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 md:pt-32 md:pb-24 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6">
                    Ponle números a tu próxima <span className="text-primary">decisión laboral</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                    Calcula si esa oferta laboral realmente te alcanza para vivir. Simula escenarios financieros antes de decir "sí".
                </p>
            </motion.div>

            <motion.form
                action={handleSubscribe}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full max-w-md flex flex-col sm:flex-row gap-3"
            >
                <Input
                    name="email"
                    type="email"
                    required
                    placeholder="Tu correo electrónico"
                    className="h-12 text-base"
                />
                <Button
                    type="submit"
                    size="lg"
                    disabled={isPending}
                    className="h-12 px-8 text-base font-semibold"
                >
                    {isPending ? "Uniéndote..." : "Unirme a la lista"}
                </Button>
            </motion.form>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-6 text-sm text-muted-foreground"
            >
                3,600+ profesionales ya están esperando.
            </motion.p>
        </section>
    );
}
