import plannerNoir from "@/assets/planner-noir.jpg";
import plannerTerracotta from "@/assets/planner-terracotta.jpg";
import plannerSavane from "@/assets/planner-savane.jpg";
import plannerVert from "@/assets/planner-vert.jpg";
import plannerOr from "@/assets/planner-or.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  fullDescription: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "classique-noir",
    name: "Le Classique Noir",
    price: 89,
    description: "Cuir pleine fleur, 240 pages ivoire",
    image: plannerNoir,
    fullDescription:
      "Le planificateur classique noir incarne l'élégance intemporelle. Fabriqué avec du cuir pleine fleur de première qualité, il offre 240 pages de papier ivoire premium pour capturer vos pensées et organiser votre vie.",
    features: [
      "Couverture en cuir pleine fleur",
      "240 pages de papier ivoire 100g/m²",
      "Pages mensuelles et hebdomadaires",
      "Citations inspirantes multilingues",
      "Section budget et bien-être",
    ],
  },
  {
    id: "terracotta-edition",
    name: "Terracotta Edition",
    price: 109,
    description: "Édition limitée, motifs africains dorés",
    image: plannerTerracotta,
    fullDescription:
      "Une édition limitée célébrant les couleurs chaudes de l'Afrique. Ornée de motifs africains traditionnels en dorure, cette édition terracotta est une véritable œuvre d'art.",
    features: [
      "Édition limitée numérotée",
      "Motifs africains dorés gravés",
      "Cuir véritable couleur terracotta",
      "280 pages premium",
      "Signets en tissu wax",
    ],
  },
  {
    id: "savane-premium",
    name: "Savane Premium",
    price: 129,
    description: "Cuir véritable, reliure artisanale",
    image: plannerSavane,
    fullDescription:
      "Le summum du luxe artisanal. Chaque Savane Premium est relié à la main par des artisans africains, utilisant des techniques ancestrales de maroquinerie.",
    features: [
      "Reliure artisanale faite main",
      "Cuir véritable tanné végétalement",
      "320 pages papier recyclé premium",
      "Pochette intérieure en tissu",
      "Certificat d'authenticité",
    ],
  },
  {
    id: "heritage-vert",
    name: "Héritage Vert",
    price: 99,
    description: "Papier recyclé, couverture éco-responsable",
    image: plannerVert,
    fullDescription:
      "Pour les consciences éco-responsables. L'Héritage Vert utilise uniquement des matériaux durables et recyclés, sans compromis sur la qualité ou l'élégance.",
    features: [
      "100% matériaux recyclés",
      "Papier certifié FSC",
      "Couverture en cuir végétal",
      "Encres végétales",
      "Programme de recyclage inclus",
    ],
  },
  {
    id: "collection-or",
    name: "Collection Or",
    price: 149,
    description: "Détails dorés, édition prestige",
    image: plannerOr,
    fullDescription:
      "L'excellence absolue. La Collection Or représente le nec plus ultra des planificateurs YOS, avec des détails en or véritable et une finition exceptionnelle.",
    features: [
      "Détails en or 24 carats",
      "Cuir italien premium",
      "400 pages papier japonais",
      "Coffret de présentation en bois",
      "Service de personnalisation inclus",
    ],
  },
];

export const getProductById = (id: string) => {
  return products.find((product) => product.id === id);
};
