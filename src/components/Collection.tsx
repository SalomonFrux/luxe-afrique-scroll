import { Card } from "@/components/ui/card";
import collectionImage from "@/assets/collection-planners.jpg";

const Collection = () => {
  const collections = [
    {
      title: "Classique",
      description: "Intemporel et élégant, pour l'essentiel quotidien",
      color: "from-primary to-primary/80",
    },
    {
      title: "Cuir Premium",
      description: "Artisanat africain, luxe authentique",
      color: "from-secondary to-accent",
    },
    {
      title: "Saisonniers",
      description: "Éditions limitées inspirées par l'Afrique",
      color: "from-accent to-secondary/80",
    },
  ];

  return (
    <section id="collection" className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-playfair text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            Nos Collections
          </h2>
          <p className="mx-auto max-w-2xl font-inter text-lg text-muted-foreground">
            Chaque planificateur YOS est une œuvre d'art, conçue avec passion et précision
          </p>
        </div>

        {/* Full-bleed Collection Image */}
        <div className="relative mb-16 h-[60vh] w-full overflow-hidden rounded-2xl">
          <img
            src={collectionImage}
            alt="Collection YOS Planners"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        </div>

        {/* Collection Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {collections.map((collection, index) => (
            <Card
              key={collection.title}
              className="group cursor-pointer overflow-hidden border-none bg-card shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                animation: "slide-up 0.8s ease-out forwards",
                animationDelay: `${index * 0.2}s`,
                opacity: 0,
              }}
            >
              <div className={`h-48 bg-gradient-to-br ${collection.color} p-8 transition-all duration-300 group-hover:h-52`}>
                <h3 className="font-playfair text-3xl font-bold text-background">
                  {collection.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="font-inter text-muted-foreground">
                  {collection.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
