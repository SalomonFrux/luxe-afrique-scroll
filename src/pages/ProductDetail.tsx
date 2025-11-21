import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowLeft, Check } from "lucide-react";
import { getProductById } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast } = useToast();
  const contentRef = useScrollReveal();

  const product = id ? getProductById(id) : null;

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4 font-playfair text-2xl">Produit non trouvé</h2>
          <Button onClick={() => navigate("/")}>Retour à l'accueil</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 hover-magnetic"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>

        <div ref={contentRef} className="grid gap-12 lg:grid-cols-2">
          {/* Product Image */}
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h1 className="mb-4 font-playfair text-4xl font-bold text-foreground md:text-5xl">
                {product.name}
              </h1>
              <p className="font-inter text-xl text-muted-foreground">
                {product.description}
              </p>
            </div>

            <div className="border-t border-b border-border py-6">
              <p className="font-playfair text-5xl font-bold text-primary">
                {product.price.toFixed(2)} CHF
              </p>
            </div>

            <div>
              <p className="font-inter leading-relaxed text-foreground">
                {product.fullDescription}
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-playfair text-2xl font-semibold text-foreground">
                Caractéristiques
              </h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start font-inter text-muted-foreground"
                  >
                    <Check className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 pt-6">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="hover-magnetic flex-1 bg-primary font-inter text-lg hover:bg-primary/90"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ajouter au panier
              </Button>
              <Button
                onClick={() => navigate("/checkout")}
                size="lg"
                variant="outline"
                className="hover-magnetic flex-1 font-inter text-lg"
              >
                Acheter maintenant
              </Button>
            </div>

            <p className="text-center font-inter text-sm text-muted-foreground">
              🔒 Paiement sécurisé par PayPal et Carte Bancaire
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
