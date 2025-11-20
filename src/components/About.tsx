import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const About = () => {
  const contentRef = useScrollReveal();

  return (
    <section className="bg-primary/5 py-20">
      <div className="container mx-auto px-4">
        <div ref={contentRef} className="mx-auto max-w-4xl space-y-8">
          <h2 className="text-center font-playfair text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            À propos de nous
          </h2>
          
          <div className="space-y-6 font-inter text-lg text-muted-foreground leading-relaxed">
            <p className="text-center">
              <strong className="text-foreground">YOS PLANNER</strong> signifie « Yope Oko Sala », 
              une expression en lingala qui veut dire : <em className="text-foreground">« Toi aussi, tu peux le faire. »</em>
            </p>
            
            <p>
              YOS PLANNER est une entreprise créative et multidisciplinaire, fondée par trois femmes d'origine africaine.
              Nous combinons organisation, créativité et excellence pour accompagner les individus et leurs projets 
              vers leur accomplissement personnel et professionnel.
            </p>
            
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="font-semibold text-foreground mb-3">Notre vision repose sur trois piliers :</p>
              <p className="text-center text-xl font-playfair text-primary">
                structure – discipline – élévation personnelle et professionnelle
              </p>
            </div>
            
            <p>
              Chaque initiative YOS PLANNER vise à soutenir celles et ceux qui souhaitent avancer 
              avec clarté, intention et confiance.
            </p>
          </div>
          
          <div className="flex justify-center pt-4">
            <Button className="hover-magnetic bg-primary font-inter text-lg px-8 py-6 hover:bg-primary/90">
              Nous contacter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
