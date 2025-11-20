import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Vision = () => {
  const contentRef = useScrollReveal();

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div ref={contentRef} className="mx-auto max-w-4xl text-center space-y-8">
          <h2 className="font-playfair text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            Donne vie à ta vision
          </h2>
          <p className="mx-auto max-w-3xl font-inter text-lg text-muted-foreground leading-relaxed">
            YOS Planner accompagne les entrepreneurs, créateurs et porteurs de vision dans leur parcours.
            Entre inspiration, organisation et stratégie, nous vous aidons à avancer avec clarté et intention, 
            étape après étape à l'aide de nos outils et services.
          </p>
          <Button className="hover-magnetic bg-primary font-inter text-lg px-8 py-6 hover:bg-primary/90">
            Découvrir nos services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Vision;
