import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Target, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesCards = () => {
  const titleRef = useScrollReveal();
  const cardsRef = useScrollReveal(0.15);

  const services = [
    {
      icon: Target,
      title: "Accompagnement Projet",
      description: [
        "la structuration de leurs idées,",
        "la planification et l'organisation,",
        "la définition d'objectifs concrets,",
        "le passage de l'intention à l'action.",
      ],
      intro: "Nous accompagnons les entrepreneurs, créateurs et porteurs de vision dans :",
      footer: "Nous offrons un cadre clair et pratique pour aider chaque projet à devenir réalisable.",
    },
    {
      icon: Megaphone,
      title: "Marketing & Communication",
      description: [
        "branding et identité visuelle,",
        "création de contenu,",
        "storytelling,",
        "stratégie digitale et communication.",
      ],
      intro: "YOS PLANNER propose également des services en :",
      footer: "Notre objectif est d'aider chaque projet à rayonner de manière professionnelle, authentique et alignée avec sa vision.",
    },
  ];

  return (
    <section className="bg-secondary/5 py-20">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 font-playfair text-4xl font-bold text-foreground md:text-5xl">
            Besoin d'aide pour planifier vos projets ?
          </h2>
          <p className="mx-auto max-w-3xl font-inter text-lg text-muted-foreground">
            Vous souhaitez aller plus loin dans votre organisation personnelle ou professionnelle ? 
            Nous proposons un accompagnement personnalisé pour vous guider dans la construction, 
            le suivi ou la mise en œuvre de vos projets.
          </p>
        </div>

        <div ref={cardsRef} className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
          {services.map((service) => (
            <Card
              key={service.title}
              className="card-bounce overflow-hidden border-none bg-card shadow-lg"
            >
              <div className="p-8 space-y-6">
                {/* Icon */}
                <div className="flex justify-center">
                  <div className="rounded-full bg-accent/20 p-4">
                    <service.icon className="h-10 w-10 text-accent" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-center font-playfair text-3xl font-bold text-foreground uppercase tracking-wide">
                  {service.title}
                </h3>

                {/* Content */}
                <div className="space-y-4">
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                    {service.intro}
                  </p>
                  <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                    {service.description.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed italic">
                    {service.footer}
                  </p>
                </div>

                {/* Button */}
                <div className="flex justify-center pt-4">
                  <Link to="/contact">
                    <Button className="hover-magnetic bg-accent text-accent-foreground font-inter hover:bg-accent/90">
                      Prendre un rendez-vous
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCards;
