import { useEffect } from "react";

const CookiePolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-8">
          Politique Cookies
        </h1>
        
        <div className="space-y-8 font-inter text-foreground/80 leading-relaxed">
          <section>
            <p className="mb-4">
              Notre site utilise des cookies pour améliorer votre expérience, analyser la navigation et sécuriser 
              votre parcours sur notre boutique.
            </p>

            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              Types de cookies utilisés :
            </h2>
            <ol className="list-decimal ml-6 space-y-2">
              <li><span className="font-semibold text-primary">Cookies essentiels</span> (fonctionnement du site)</li>
              <li><span className="font-semibold text-primary">Cookies analytiques</span> (Google Analytics, statistiques)</li>
              <li><span className="font-semibold text-primary">Cookies marketing</span> (Facebook Pixel, si utilisé)</li>
              <li><span className="font-semibold text-primary">Cookies de performance</span></li>
            </ol>
          </section>

          <section className="bg-muted/20 p-6 rounded-lg border border-border">
            <h3 className="font-semibold text-primary mb-4">Vous pouvez :</h3>
            <ul className="space-y-2">
              <li>✔ Accepter</li>
              <li>✔ Refuser</li>
              <li>✔ Personnaliser</li>
            </ul>
            <p className="mt-4">vos préférences depuis notre bannière cookies.</p>
          </section>

          <section>
            <p className="text-muted-foreground">
              La durée varie de 1 mois à 24 mois selon le cookie.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
