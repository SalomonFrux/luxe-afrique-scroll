import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary py-12 text-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-playfair text-3xl font-bold">YOS</h3>
            <p className="font-inter text-sm text-background/80">
              L'élégance africaine dans chaque page
            </p>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h4 className="font-inter text-lg font-semibold">Collections</h4>
            <ul className="space-y-2 font-inter text-sm text-background/80">
              <li className="animated-underline cursor-pointer hover:text-background">Classique</li>
              <li className="animated-underline cursor-pointer hover:text-background">Cuir Premium</li>
              <li className="animated-underline cursor-pointer hover:text-background">Saisonniers</li>
              <li className="animated-underline cursor-pointer hover:text-background">Éditions Limitées</li>
            </ul>
          </div>

          {/* À Propos */}
          <div className="space-y-4">
            <h4 className="font-inter text-lg font-semibold">À Propos</h4>
            <ul className="space-y-2 font-inter text-sm text-background/80">
              <li className="animated-underline cursor-pointer hover:text-background">Notre Histoire</li>
              <li className="animated-underline cursor-pointer hover:text-background">Artisanat</li>
              <li className="animated-underline cursor-pointer hover:text-background">Durabilité</li>
              <li>
                <Link to="/contact" className="animated-underline cursor-pointer hover:text-background">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-inter text-lg font-semibold">Suivez-nous</h4>
            <div className="flex gap-4">
              <Instagram className="h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-110 hover:text-secondary" />
              <Facebook className="h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-110 hover:text-secondary" />
              <Mail className="h-6 w-6 cursor-pointer transition-all duration-300 hover:scale-110 hover:text-secondary" />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-inter text-sm text-background/60">
              © 2025 YOS Planner. Tous droits réservés.
            </p>
            <div className="flex gap-6 font-inter text-sm text-background/80">
              <Link to="/privacy-policy" className="animated-underline hover:text-background">
                Politique de confidentialité
              </Link>
              <Link to="/cookie-policy" className="animated-underline hover:text-background">
                Cookies
              </Link>
              <Link to="/terms-conditions" className="animated-underline hover:text-background">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
