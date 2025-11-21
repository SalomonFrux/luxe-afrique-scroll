import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

const Header = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);
      
      // Show header when scrolling down, hide when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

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
      } ${!isVisible ? "-translate-y-full" : "translate-y-0"}`}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 py-8">
        {/* Logo */}
        <Link to="/" className={`font-playfair text-2xl font-bold transition-colors ${
          isScrolled || !isHomePage ? "text-primary" : "text-white drop-shadow-lg"
        }`}>
          YOS Planner
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className={`animated-underline font-inter transition-colors ${
              isScrolled || !isHomePage
                ? "text-foreground hover:text-primary" 
                : "text-white drop-shadow-lg hover:text-white/80"
            }`}
          >
            Accueil
          </Link>
          <Link
            to="/mon-planner"
            className={`animated-underline font-inter transition-colors ${
              isScrolled || !isHomePage
                ? "text-foreground hover:text-primary" 
                : "text-white drop-shadow-lg hover:text-white/80"
            }`}
          >
            Mon Planner
          </Link>
          <button
            onClick={() => {
              if (!isHomePage) {
                window.location.href = "/#services";
              } else {
                scrollToSection("services");
              }
            }}
            className={`animated-underline font-inter transition-colors ${
              isScrolled || !isHomePage
                ? "text-foreground hover:text-primary" 
                : "text-white drop-shadow-lg hover:text-white/80"
            }`}
          >
            Services
          </button>
          <Link
            to="/contact"
            className={`animated-underline font-inter transition-colors ${
              isScrolled || !isHomePage
                ? "text-foreground hover:text-primary" 
                : "text-white drop-shadow-lg hover:text-white/80"
            }`}
          >
            Contact
          </Link>
          <Link
            to="/checkout"
            className="relative"
          >
            <Button
              variant="ghost"
              size="icon"
              className={`hover-magnetic relative ${
                isScrolled || !isHomePage
                  ? "text-foreground hover:text-primary" 
                  : "text-white hover:text-white/80"
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <Link to="/checkout" className="relative">
            <Button
              variant="ghost"
              size="icon"
              className={`hover-magnetic relative ${isScrolled || !isHomePage ? "" : "text-white hover:text-white/80"}`}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className={`${isScrolled || !isHomePage ? "" : "text-white hover:text-white/80"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="animate-fade-in bg-background/95 backdrop-blur-md md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Accueil
            </Link>
            <Link
              to="/mon-planner"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Mon Planner
            </Link>
            <Link
              to="/#services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-inter text-left text-foreground transition-colors hover:text-primary"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
