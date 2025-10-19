import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ShoppingBag } from "lucide-react";
import heroImage1 from "@/assets/hero-planner.jpg";
import heroImage2 from "@/assets/hero-planner-2.jpg";
import heroImage3 from "@/assets/hero-planner-3.jpg";
import heroImage4 from "@/assets/hero-planner-4.jpg";

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [heroImage1, heroImage2, heroImage3, heroImage4];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const scrollToCollection = () => {
    const collectionSection = document.getElementById("collection");
    collectionSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`YOS Planner - Élégance Africaine ${index + 1}`}
            className={`absolute h-full w-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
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
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            onClick={scrollToCollection}
            size="lg"
            className="animate-fade-in bg-secondary font-inter text-lg font-medium hover:bg-secondary/90"
            style={{ animationDelay: "0.4s" }}
          >
            Découvrir la Collection
          </Button>
          <Button
            onClick={scrollToCollection}
            size="lg"
            variant="outline"
            className="animate-fade-in border-2 border-background bg-transparent font-inter text-lg font-medium text-background hover:bg-background hover:text-primary"
            style={{ animationDelay: "0.5s" }}
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Acheter Maintenant
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce" style={{ animationDelay: "1s" }}>
          <ChevronDown className="h-8 w-8 text-background/70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
