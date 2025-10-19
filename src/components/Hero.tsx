import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-planner.jpg";

const Hero = () => {
  const scrollToCollection = () => {
    const collectionSection = document.getElementById("collection");
    collectionSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="YOS Planner - Élégance Africaine"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-6 animate-fade-in font-playfair text-5xl font-bold text-background md:text-7xl lg:text-8xl">
          Écrivez Votre Héritage
        </h1>
        <p className="mb-8 max-w-2xl animate-fade-in font-inter text-lg text-background/90 md:text-xl" style={{ animationDelay: "0.2s" }}>
          L'élégance africaine dans chaque page. Des planificateurs de luxe conçus pour capturer vos moments les plus précieux.
        </p>
        <Button
          onClick={scrollToCollection}
          size="lg"
          className="animate-fade-in bg-secondary font-inter text-lg font-medium hover:bg-secondary/90"
          style={{ animationDelay: "0.4s" }}
        >
          Découvrir la Collection
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce" style={{ animationDelay: "1s" }}>
          <ChevronDown className="h-8 w-8 text-background/70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
