import { useEffect } from "react";

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-8">
          Conditions Générales de Vente
        </h1>
        
        <div className="space-y-8 font-inter text-foreground/80 leading-relaxed">
          <p className="text-sm text-muted-foreground">
            Adaptées Suisse, France, Belgique, Europe, USA, Canada
          </p>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              1. Objet
            </h2>
            <p className="mb-3">
              Les présentes Conditions Générales de Vente régissent les ventes effectuées sur le site YOS PLANNER.
            </p>
            <p className="font-semibold text-primary">
              En commandant sur notre site, vous acceptez pleinement ces conditions.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              2. Produits
            </h2>
            <p>
              Nos planners sont vendus non personnalisés et identiques pour tous les clients.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              3. Processus de commande
            </h2>
            <ol className="list-decimal ml-6 space-y-2">
              <li>Le client passe commande sur notre site.</li>
              <li>Après validation du paiement, nous transmettons les informations nécessaires à notre partenaire 
                  d'impression pour la production et la livraison.</li>
              <li>Le client reçoit un e-mail de confirmation puis un lien de suivi.</li>
            </ol>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              4. Prix
            </h2>
            <p className="mb-2">
              Les prix affichés incluent ou excluent la TVA selon le pays du client.
            </p>
            <p>
              Les frais de livraison sont indiqués avant paiement.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              5. Paiement
            </h2>
            <p className="mb-3">
              Le paiement doit être effectué avant toute production.
            </p>
            <p className="mb-3">
              <span className="font-semibold text-primary">Moyens acceptés :</span> PayPal, Visa, Mastercard, Twint, Apple Pay.
            </p>
            <p className="font-semibold text-primary">
              YOS PLANNER ne stocke aucune donnée bancaire.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              6. Livraison
            </h2>
            <p className="mb-4">
              Livraison internationale assurée par notre partenaire d'impression.
            </p>
            
            <div className="bg-muted/20 p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-primary mb-3">Délais estimés :</h3>
              <ul className="space-y-2">
                <li><span className="font-semibold">Europe :</span> 3–10 jours</li>
                <li><span className="font-semibold">International :</span> 7–20 jours</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
