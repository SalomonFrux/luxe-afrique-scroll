import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ShoppingBag } from "lucide-react";
import { gsap } from "gsap";
import FloatingBlob from "./FloatingBlob";
import heroImage1 from "@/assets/hero-planner.jpg";
import heroImage2 from "@/assets/hero-planner-2.jpg";
import heroImage3 from "@/assets/hero-planner-3.jpg";
import heroImage4 from "@/assets/hero-planner-4.jpg";

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [heroImage1, heroImage2, heroImage3, heroImage4];
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 80, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.6"
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      );

    // Floating animation for images
    gsap.to(imageRef.current, {
      y: -20,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }, []);

  const scrollToCollection = () => {
    const collectionSection = document.getElementById("collection");
    collectionSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div ref={imageRef} className="absolute inset-0">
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

      {/* Floating Blob */}
      <FloatingBlob />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1
          ref={titleRef}
          className="mb-6 font-playfair text-5xl font-bold text-background md:text-7xl lg:text-8xl"
        >
          Écrivez Votre Héritage
        </h1>
        <p
          ref={subtitleRef}
          className="mb-8 max-w-2xl font-inter text-lg text-background/90 md:text-xl"
        >
          L'élégance africaine dans chaque page. Des planificateurs de luxe conçus pour capturer vos moments les plus précieux.
        </p>
        <div ref={buttonsRef} className="flex flex-col gap-4 sm:flex-row">
          <Button
            onClick={scrollToCollection}
            size="lg"
            className="hover-magnetic bg-secondary font-inter text-lg font-medium hover:bg-secondary/90"
          >
            Découvrir la Collection
          </Button>
          <Button
            onClick={scrollToCollection}
            size="lg"
            variant="outline"
            className="hover-magnetic border-2 border-background bg-transparent font-inter text-lg font-medium text-background hover:bg-background hover:text-primary"
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Acheter Maintenant
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown className="h-8 w-8 text-background/70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
