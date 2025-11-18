import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import plannerNoir from "@/assets/planner-noir.jpg";
import plannerTerracotta from "@/assets/planner-terracotta.jpg";
import plannerSavane from "@/assets/planner-savane.jpg";
import plannerVert from "@/assets/planner-vert.jpg";
import plannerOr from "@/assets/planner-or.jpg";

const ProductCarousel = () => {
  const titleRef = useScrollReveal();
  const carouselRef = useScrollReveal(0.1);

  const products = [
    {
      name: "Le Classique Noir",
      price: "89€",
      description: "Cuir pleine fleur, 240 pages ivoire",
      image: plannerNoir,
    },
    {
      name: "Terracotta Edition",
      price: "109€",
      description: "Édition limitée, motifs africains dorés",
      image: plannerTerracotta,
    },
    {
      name: "Savane Premium",
      price: "129€",
      description: "Cuir véritable, reliure artisanale",
      image: plannerSavane,
    },
    {
      name: "Héritage Vert",
      price: "99€",
      description: "Papier recyclé, couverture éco-responsable",
      image: plannerVert,
    },
    {
      name: "Collection Or",
      price: "149€",
      description: "Détails dorés, édition prestige",
      image: plannerOr,
    },
  ];

  return (
    <section id="products" className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="mb-12 text-center">
          <h2 className="mb-4 font-playfair text-4xl font-bold text-foreground md:text-5xl">
            Nos Planificateurs
          </h2>
          <p className="mx-auto max-w-2xl font-inter text-lg text-muted-foreground">
            Découvrez notre sélection de planificateurs premium
          </p>
        </div>

        <div ref={carouselRef}>
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-6 pb-4">
              {products.map((product) => (
                <Card
                  key={product.name}
                  className="card-bounce inline-block w-80 flex-shrink-0 overflow-hidden border-none bg-card shadow-lg"
                >
                  <div className="h-96 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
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
                      <Button className="hover-magnetic bg-primary font-inter hover:bg-primary/90">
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
      </div>
    </section>
  );
};

export default ProductCarousel;
