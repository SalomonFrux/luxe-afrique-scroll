import { useEffect } from "react";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-8">
          Politique de Confidentialité
        </h1>
        
        <div className="space-y-8 font-inter text-foreground/80 leading-relaxed">
          <p className="text-sm text-muted-foreground">
            Dernière mise à jour : [Date à compléter]
          </p>

          <section>
            <p>
              La présente Politique de confidentialité décrit comment YOS PLANNER, appartenant à YO PE OKO SALA, 
              collecte, utilise, stocke et protège vos données personnelles lorsque vous utilisez notre site internet 
              ou effectuez un achat.
            </p>
            <p className="mt-4">
              Nous respectons les lois applicables en matière de protection des données, notamment :
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>RGPD (Union Européenne)</li>
              <li>nLPD (Nouvelle Loi Suisse sur la Protection des Données)</li>
              <li>Loi belge et française sur la protection des données</li>
              <li>Laws on Privacy & Consumer Data aux États-Unis, Canada, UK</li>
            </ul>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              1. Données que nous collectons
            </h2>
            <p className="mb-4">
              Nous collectons uniquement les données nécessaires au traitement de votre commande et à l'amélioration 
              de votre expérience :
            </p>
            
            <h3 className="font-semibold text-primary mt-6 mb-3">Données personnelles</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Nom et prénom</li>
              <li>Adresse postale</li>
              <li>Adresse e-mail</li>
              <li>Numéro de téléphone</li>
              <li>Informations de livraison</li>
              <li>Informations de paiement (traitées par un prestataire externe sécurisé)</li>
            </ul>

            <h3 className="font-semibold text-primary mt-6 mb-3">Données techniques</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Adresse IP</li>
              <li>Cookies</li>
              <li>Données d'utilisation du site</li>
            </ul>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              2. Utilisation de vos données
            </h2>
            <p className="mb-3">Nous utilisons vos données pour :</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Traiter vos commandes</li>
              <li>Vous envoyer la confirmation d'achat</li>
              <li>Organiser la production et la livraison</li>
              <li>Vous informer du suivi du colis</li>
              <li>Améliorer notre site et nos services</li>
              <li>Assurer la sécurité des transactions</li>
            </ul>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              3. Transmission de données à des tiers
            </h2>
            <p className="mb-4">
              Pour la production et la livraison de votre commande, vos données sont transmises à notre partenaire d'impression :
            </p>
            
            <h3 className="font-semibold text-primary mb-3">Partenaire de production :</h3>
            <p className="mb-4">
              Une entreprise d'impression externe certifiée, basée au Royaume-Uni, spécialisée dans l'impression et 
              la livraison internationale.
            </p>

            <h3 className="font-semibold text-primary mb-3">Les données transmises :</h3>
            <ul className="list-disc ml-6 space-y-1 mb-4">
              <li>Nom</li>
              <li>Adresse</li>
              <li>E-mail</li>
              <li>Numéro de téléphone</li>
              <li>Détails nécessaires à la livraison</li>
            </ul>

            <p className="font-semibold text-primary">Nous ne transmettons aucune donnée bancaire.</p>
            <p className="mt-2">
              Nos partenaires respectent eux aussi les normes internationales de protection des données.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              4. Paiements sécurisés
            </h2>
            <p className="mb-2">
              Les paiements sont traités par un prestataire externe conforme aux normes PCI-DSS, garantissant la 
              sécurité totale de vos données bancaires.
            </p>
            <p className="font-semibold text-primary">
              Nous n'enregistrons aucune donnée de carte bancaire.
            </p>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              5. Stockage et durée de conservation
            </h2>
            <p className="mb-3">Vos données sont stockées sur des serveurs sécurisés.</p>
            <p className="mb-2 font-semibold text-primary">Durée de conservation :</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Données clients : jusqu'à 5 ans après la dernière commande (obligations comptables)</li>
              <li>Cookies : selon leur durée propre (voir Politique cookies)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-playfair text-2xl font-semibold text-primary mb-4">
              6. Vos droits
            </h2>
            <p className="mb-3">
              Conformément aux lois en vigueur (RGPD, nLPD, etc.), vous disposez des droits suivants :
            </p>
            <ul className="list-disc ml-6 space-y-1 mb-4">
              <li>Droit d'accès</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement</li>
              <li>Droit d'opposition</li>
              <li>Droit à la limitation</li>
              <li>Droit à la portabilité</li>
              <li>Droit de retirer votre consentement aux cookies</li>
            </ul>
            <p className="font-semibold text-primary">
              Pour exercer vos droits :<br />
              📩 contact@yosplanner.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
