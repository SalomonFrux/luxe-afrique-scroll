import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="font-playfair text-2xl font-bold text-primary">
          YOS Planner
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <button
            onClick={() => scrollToSection("story")}
            className="font-inter text-foreground transition-colors hover:text-primary"
          >
            À Propos
          </button>
          <button
            onClick={() => scrollToSection("collection")}
            className="font-inter text-foreground transition-colors hover:text-primary"
          >
            Collection
          </button>
          <button
            onClick={() => scrollToSection("products")}
            className="font-inter text-foreground transition-colors hover:text-primary"
          >
            Consulting
          </button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="animate-fade-in bg-background/95 backdrop-blur-md md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <button
              onClick={() => scrollToSection("story")}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              À Propos
            </button>
            <button
              onClick={() => scrollToSection("collection")}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Collection
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Consulting
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
