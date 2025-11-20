import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import heroPlanner from "@/assets/hero-planner.jpg";
import { useState } from "react";
import PaymentModal from "@/components/PaymentModal";

const MonPlanner = () => {
  const titleRef = useScrollReveal();
  const contentRef = useScrollReveal(0.15);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const features = [
    "Pages mensuelles et hebdomadaires pour structurer tes objectifs.",
    "Citations inspirantes multilingues (swahili, lingala, wolof, bambara, et plus).",
    "Espaces de réflexion personnelle pour suivre ton évolution.",
    "Outils de planification de projets simples et efficaces pour avancer avec clarté.",
    "Moments bien-être & gratitude pour rester ancré(e) tout au long de l'année.",
    "Suivi du budget mensuel pour garder une vision claire de tes finances.",
    "Section voyage pour planifier sereinement tes déplacements et projets d'aventure"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroPlanner}
            alt="YOS Planner 2026"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        </div>
        <div className="container relative z-10 mx-auto flex min-h-[60vh] items-center px-4">
          <div ref={titleRef} className="max-w-3xl text-white">
            <h1 className="mb-6 font-playfair text-5xl font-bold md:text-7xl">
              YOS PLANNER 2026
            </h1>
            <p className="font-inter text-xl md:text-2xl">
              Un planner premium conçu comme un véritable outil de transformation personnelle
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={contentRef} className="mx-auto max-w-4xl">
            <div className="mb-12">
              <p className="mb-8 font-inter text-lg leading-relaxed text-foreground">
                Le planner YOS est au cœur de notre entreprise : un planner premium conçu comme un véritable outil de transformation personnelle.
                Inspiré par la sagesse africaine, il permet d'organiser son quotidien, clarifier ses objectifs et cultiver la discipline nécessaire à la réussite.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="mb-8 font-playfair text-3xl font-bold text-foreground md:text-4xl">
                Ce que vous trouverez dans ce planner :
              </h2>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <span className="font-inter text-lg text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={() => setIsPaymentOpen(true)}
                size="lg"
                className="hover-magnetic group text-lg"
              >
                Acheter le planner
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        productName="YOS Planner 2026"
        price={49.99}
      />
    </div>
  );
};

export default MonPlanner;
