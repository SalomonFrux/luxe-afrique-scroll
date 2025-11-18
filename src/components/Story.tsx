import { useScrollReveal } from "@/hooks/useScrollReveal";
import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const Story = () => {
  const contentRef = useScrollReveal();
  const statsRef = useScrollReveal(0.1);

  return (
    <section id="story" className="relative min-h-screen overflow-hidden bg-secondary py-20">
      {/* Parallax Background */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${craftsmanshipImage})`,
            backgroundAttachment: "fixed",
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <div ref={contentRef} className="space-y-6 text-background">
            <h2 className="font-playfair text-4xl font-bold md:text-5xl lg:text-6xl">
              L'Âme Africaine
            </h2>
            <div className="space-y-4 font-inter text-lg leading-relaxed">
              <p>
                Chaque planificateur YOS est né de la passion pour l'artisanat africain et le désir de créer des outils qui inspirent l'excellence.
              </p>
              <p>
                Nos artisans sélectionnent méticuleusement les meilleurs cuirs, papiers et matériaux, transformant chaque pièce en un héritage durable.
              </p>
              <p>
                De Dakar à Johannesburg, nos ateliers perpétuent des traditions ancestrales tout en embrassant l'innovation moderne.
              </p>
            </div>
            <div ref={statsRef} className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="mb-2 font-playfair text-4xl font-bold">100%</div>
                <div className="font-inter text-sm uppercase tracking-wider">Artisanal</div>
              </div>
              <div className="text-center">
                <div className="mb-2 font-playfair text-4xl font-bold">15+</div>
                <div className="font-inter text-sm uppercase tracking-wider">Ans d'Excellence</div>
              </div>
              <div className="text-center">
                <div className="mb-2 font-playfair text-4xl font-bold">∞</div>
                <div className="font-inter text-sm uppercase tracking-wider">Héritage</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-[600px] overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={craftsmanshipImage}
              alt="Artisanat YOS"
              className="floating h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Decorative Pattern Overlay */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Story;
