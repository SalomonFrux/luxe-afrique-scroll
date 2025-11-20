import { useScrollReveal } from "@/hooks/useScrollReveal";

const WhyPlanner = () => {
  const contentRef = useScrollReveal();

  return (
    <section className="bg-secondary/10 py-20">
      <div className="container mx-auto px-4">
        <div ref={contentRef} className="mx-auto max-w-4xl text-center space-y-6">
          <h2 className="font-playfair text-4xl font-bold text-foreground md:text-5xl">
            Un outil inspirant pour rythmer votre année
          </h2>
          <p className="mx-auto max-w-3xl font-inter text-lg text-muted-foreground leading-relaxed">
            Conçu pour vous aider à rester motivé, organisé et connecté à ce qui compte vraiment, 
            ce planner est une célébration de la richesse culturelle africaine et de son art de vivre. 
            Chaque détail a été pensé pour vous offrir une année structurée, créative et pleine de sens.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyPlanner;
