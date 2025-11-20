import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ServicesIntro = () => {
  const contentRef = useScrollReveal();

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div ref={contentRef} className="mx-auto max-w-4xl text-center space-y-8">
          <h2 className="font-playfair text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            Nos services d'accompagnement
          </h2>
          <p className="mx-auto max-w-3xl font-inter text-lg text-muted-foreground leading-relaxed mb-4">
            Un soutien sur mesure pour vos ambitions.
          </p>
          <p className="mx-auto max-w-3xl font-inter text-base text-muted-foreground leading-relaxed">
            Que vous ayez besoin de structurer une idée, d'organiser un projet ou de développer votre présence créative, 
            nous vous guidons dans votre progression. Accompagnement, stratégie, storytelling, branding… 
            nous créons avec vous un chemin adapté à votre vision.
          </p>
          <Button className="hover-magnetic bg-primary font-inter text-lg px-8 py-6 hover:bg-primary/90">
            Découvrir nos services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntro;
