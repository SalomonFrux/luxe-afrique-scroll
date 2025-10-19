import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const ProductCarousel = () => {
  const products = [
    {
      name: "Le Classique Noir",
      price: "89€",
      description: "Cuir pleine fleur, 240 pages ivoire",
    },
    {
      name: "Terracotta Edition",
      price: "109€",
      description: "Édition limitée, motifs africains dorés",
    },
    {
      name: "Savane Premium",
      price: "129€",
      description: "Cuir véritable, reliure artisanale",
    },
    {
      name: "Héritage Vert",
      price: "99€",
      description: "Papier recyclé, couverture éco-responsable",
    },
    {
      name: "Collection Or",
      price: "149€",
      description: "Détails dorés, édition prestige",
    },
  ];

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-playfair text-4xl font-bold text-foreground md:text-5xl">
            Nos Planificateurs
          </h2>
          <p className="mx-auto max-w-2xl font-inter text-lg text-muted-foreground">
            Découvrez notre sélection de planificateurs premium
          </p>
        </div>

        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-6 pb-4">
            {products.map((product, index) => (
              <Card
                key={product.name}
                className="inline-block w-80 flex-shrink-0 overflow-hidden border-none shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  animation: "fade-in 0.6s ease-out forwards",
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}
              >
                <div className="h-96 bg-gradient-to-br from-primary to-primary/60" />
                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="mb-2 font-playfair text-2xl font-bold text-foreground">
                      {product.name}
                    </h3>
                    <p className="font-inter text-sm text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-playfair text-3xl font-bold text-primary">
                      {product.price}
                    </span>
                    <Button className="bg-primary font-inter hover:bg-primary/90">
                      Découvrir
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  );
};

export default ProductCarousel;
