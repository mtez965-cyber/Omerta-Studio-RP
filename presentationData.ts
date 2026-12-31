export type SceneId =
  | 'intro'
  | 'concept'
  | 'architecture'
  | 'charges'
  | 'store-cars'
  | 'store-houses'
  | 'store-businesses'
  | 'store-scripts'
  | 'subscription'
  | 'outro';

export interface SceneMeta {
  id: SceneId;
  chapter: string;
  shortLabel: string;
  title: string;
  durationSec: number;
  subtitleFr: string;
  narrationFr: string;
  narrationDerja: string;
}

export interface CostItem {
  id: string;
  label: string;
  role: string;
  category: 'Humain' | 'Infrastructure' | 'Croissance';
  monthlyEur: number;
  description: string;
}

export interface StoreShowcase {
  id: 'store-cars' | 'store-houses' | 'store-businesses' | 'store-scripts';
  kicker: string;
  title: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  priceRange: string;
  catalogCount: string;
  highlights: {
    name: string;
    detail: string;
    price: string;
  }[];
}

export interface RoleCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  examples: string;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  priceEur: number;
  cadence: string;
  target: string;
  perks: string[];
  featured?: boolean;
}

export const STORE_ASSETS = {
  cars: '/assets/aistudio/Gemini_Generated_Image_e9d9274a8a5a473b_c22fe37a.jpeg',
  houses: '/assets/aistudio/Gemini_Generated_Image_94cc602420cc2dd7_6be33f5e.jpeg',
  businesses: '/assets/aistudio/Gemini_Generated_Image_f07db58a390755ec_c63e0a93.jpeg',
  scripts: '/assets/aistudio/SCRIPTS_6fd6b6eb.jpeg',
} as const;

export const PRESENTER_SCENES: SceneMeta[] = [
  {
    id: 'intro',
    chapter: 'Introduction',
    shortLabel: 'Intro',
    title: 'OMERTA STUDIO RP',
    durationSec: 12,
    subtitleFr:
      'Présentation du projet de fin d’études à Madame Soumaya — conception, charges et modèle économique d’un serveur GTA V Roleplay.',
    narrationFr:
      "Bonjour Madame Soumaya. Aujourd’hui, je vais vous présenter mon projet de fin d’études intitulé Omerta Studio RP : la création et la monétisation d’un serveur GTA V Roleplay basé sur la plateforme FiveM.",
    narrationDerja:
      "Salam Madame Soumaya. Lyoum bech nfasserlek projet de fin d'études mte3i esmou Omerta Studio RP : serveur GTA V Roleplay 3la plateforme FiveM, kifech yekhdem, chnowa les charges mte3ou w kifech nerb7ou mennou flous.",
  },
  {
    id: 'concept',
    chapter: 'Concept RP',
    shortLabel: 'Concept',
    title: 'C’est quoi un serveur GTA V Roleplay ?',
    durationSec: 18,
    subtitleFr:
      'Chaque joueur incarne un personnage unique et vit son histoire au sein d’une ville virtuelle régie par des lois et une économie réelle.',
    narrationFr:
      "Un serveur Roleplay transforme GTA V en une ville vivante où chaque joueur incarne un personnage précis. Il peut choisir de rejoindre la police, mener une vie de civil avec un métier légal, intégrer un gang criminel ou intervenir comme médecin EMS. L’ensemble crée un écosystème social et économique permanent.",
    narrationDerja:
      "El principe mta3 serveur RP houwa ennou koll joueur yet9ames cha5siya mou3ayna w y3ich beha fi mdina virtuelle. Najjem tkoun Police t7afedh 3la l'ordre, Civil b métier légal, Gangster fi faction criminelle, walla EMS tsobb el 3bed w tdawehom.",
  },
  {
    id: 'architecture',
    chapter: 'Architecture',
    shortLabel: 'Écosystème',
    title: 'Architecture technique de la plateforme',
    durationSec: 15,
    subtitleFr:
      'Quatre briques connectées assurent la fluidité des sessions, la sécurité anti-triche et la synchronisation automatique des achats.',
    narrationFr:
      "Sur le plan technique, le joueur se connecte via le client FiveM à notre machine dédiée protégée contre les attaques. Le serveur exécute nos scripts personnalisés reliés à une base de données SQL, tandis que la boutique web et les abonnements attribuent automatiquement les accès et les objets en jeu.",
    narrationDerja:
      "Technique-ment, el joueur yodkhol men FiveM lel machine dédiée mte3na. El serveur yekhdem bel scripts personnalisés w base de données, w koll achat walla abonnement men site web yet7at automatiquement fel compte mta3ou fel jeu.",
  },
  {
    id: 'charges',
    chapter: 'Charges',
    shortLabel: 'Charges',
    title: 'Structure des charges du projet',
    durationSec: 20,
    subtitleFr:
      'Budget prévisionnel mensuel couvrant l’équipe technique, l’infrastructure serveur, le design visuel et la publicité.',
    narrationFr:
      "Pour lancer et maintenir Omerta Studio RP à un niveau professionnel, nous devons financer six postes de charges essentiels : les développeurs pour l’architecture du serveur, les programmeurs pour les scripts sur mesure, l’hébergement sécurisé, la machine dédiée performante, le graphic designer pour l’identité visuelle et enfin la publicité pour attirer et fidéliser les joueurs.",
    narrationDerja:
      "Bech el serveur yekhdem b qualité behya, 3andna 6 charges principales : les développeurs, les programmeurs elli ya3mlou les scripts, el host, el machine dédiée, el graphic designer lel logo w UI w l'identité visuelle, wel publicité bech njibou joueurs.",
  },
  {
    id: 'store-cars',
    chapter: 'Monétisation',
    shortLabel: 'Voitures',
    title: 'Revenus boutique — Voitures personnalisées',
    durationSec: 14,
    subtitleFr:
      'Catalogue de 42 véhicules optimisés (sportives, hypercars, police, SUV) vendus à l’unité sur la boutique officielle.',
    narrationFr:
      "Passons maintenant aux sources de revenus. Le premier pilier est notre boutique de véhicules personnalisés : des modèles optimisés avec conduite et sons sur mesure, proposés autour de 24,99 euros par véhicule additionnel.",
    narrationDerja:
      "Tawa kifech nerb7ou flous : awel source hiya bi3 el krahb personnalisées fel boutique. 3andna 42 modèle optimisés (sportives, hypercars, police, SUV) yetbe3ou b 24,99 € el ka3ba.",
  },
  {
    id: 'store-houses',
    chapter: 'Monétisation',
    shortLabel: 'Maisons',
    title: 'Revenus boutique — Maisons & intérieurs MLO',
    durationSec: 14,
    subtitleFr:
      '32 propriétés exclusives (villas, penthouses, maisons côtières et repaires de gang) avec intérieurs meublés et garages.',
    narrationFr:
      "Deuxième levier : la vente de maisons et d’intérieurs MLO entièrement meublés. Des villas de Vinewood aux penthouses panoramiques, chaque joueur ou groupe peut acquérir sa propre propriété pour 24,99 euros.",
    narrationDerja:
      "Thani source : nbi3ou diyar w intérieurs MLO meublés kima villas, penthouses w planques lel gangs. 3andna 32 propriété fel catalogue b 24,99 €.",
  },
  {
    id: 'store-businesses',
    chapter: 'Monétisation',
    shortLabel: 'Businesses',
    title: 'Revenus boutique — Businesses & entreprises',
    durationSec: 14,
    subtitleFr:
      '24 établissements interactifs générant du jeu économique (casino, concessionnaire, garage, café, discothèque, banque).',
    narrationFr:
      "Troisième levier à forte valeur : les businesses. Les joueurs peuvent acheter des établissements commerciaux complets comme le casino, le concessionnaire automobile, un garage mécanique ou un nightclub, entre 64,99 et 149,99 euros.",
    narrationDerja:
      "Thaleth source — elli fiha akber marge : el businesses. Najjem joueur yechri casino, concessionnaire, garage, café walla nightclub kima fi tswira, men 64,99 € hatta 149,99 €.",
  },
  {
    id: 'store-scripts',
    chapter: 'Monétisation',
    shortLabel: 'Scripts',
    title: 'Revenus boutique — Scripts & systèmes RP',
    durationSec: 14,
    subtitleFr:
      '38 scripts et plugins optimisés : braquages multi-étapes, métiers légaux, MDT police et systèmes de progression.',
    narrationFr:
      "Enfin, nous commercialisons également nos propres scripts et plugins développés en interne : systèmes de braquage, tablettes MDT pour la police, ou métiers légaux comme la logistique et la pêche, entre 32,99 et 79,99 euros.",
    narrationDerja:
      "Raba3 source : nbi3ou zeda les scripts mte3na (braquages, MDT police, métiers légaux kima camionneur w sayada). El prix mta3 script bin 32,99 € w 79,99 €.",
  },
  {
    id: 'subscription',
    chapter: 'Abonnement',
    shortLabel: 'Abonnement',
    title: 'Accès par abonnement mensuel & rentabilité',
    durationSec: 20,
    subtitleFr:
      'L’accès au serveur repose sur un abonnement mensuel récurrent qui couvre les charges fixes et stabilise le chiffre d’affaires.',
    narrationFr:
      "Au-delà des ventes ponctuelles, l’accès au serveur Omerta Studio RP fonctionne par abonnement mensuel. Ce modèle assure un revenu récurrent prévisible chaque mois, qui s’ajoute aux ventes de la boutique. Grâce au simulateur interactif ci-dessous, on peut vérifier immédiatement le seuil de rentabilité par rapport aux charges.",
    narrationDerja:
      "El haja el mouhemma barcha ennou el d5oul lel serveur yet3adda par abonnement mensuel. Ya3ni koll chahr 3andna mad5oul thabet men 3and les abonnés, yezid 3la bi3 el boutique. Najjmou nbadlou el ar9am fel simulateur bech nchoufou wa9tech nghattiw les charges w narb7ou.",
  },
  {
    id: 'outro',
    chapter: 'Conclusion',
    shortLabel: 'Merci',
    title: 'Merci de votre attention, Madame Soumaya',
    durationSec: 12,
    subtitleFr:
      'Un projet complet mêlant ingénierie logicielle, game design, identité de marque et modèle économique durable.',
    narrationFr:
      "En résumé, Omerta Studio RP réunit une architecture technique solide, une gestion maîtrisée des charges et un modèle économique hybride associant boutique digitale et abonnements mensuels. Merci Madame Soumaya pour votre accompagnement et je reste à votre disposition pour vos questions.",
    narrationDerja:
      "En résumé, Omerta Studio RP projet complet yejma3 technique, design w business model rentable (boutique + abonnement mensuel). Ya3tik el sa7a Madame Soumaya w marhba b ay so2el.",
  },
];

export const RP_ROLES: RoleCard[] = [
  {
    id: 'police',
    title: 'Police & forces de l’ordre',
    subtitle: 'LSPD · Sheriff · Enquêtes',
    description:
      'Maintien de l’ordre, patrouilles, poursuites, enquêtes judiciaires et gestion des interventions via tablette MDT.',
    examples: 'Interceptions · Rapports · Dispatch GPS',
  },
  {
    id: 'civilian',
    title: 'Civils & métiers légaux',
    subtitle: 'Économie · Services · Social',
    description:
      'Vie quotidienne des citoyens qui animent l’économie : conducteurs logistiques, mécaniciens, restaurateurs ou entrepreneurs.',
    examples: 'Concessionnaire · Café · Pêche · Livraison',
  },
  {
    id: 'gangster',
    title: 'Gangsters & factions',
    subtitle: 'Territoires · Braquages',
    description:
      'Organisations criminelles structurées qui planifient des opérations complexes, gèrent des territoires et négocient avec les civils.',
    examples: 'Banques · Bijouterie · Convois blindés',
  },
  {
    id: 'ems',
    title: 'EMS & secours médicaux',
    subtitle: 'Urgences · Hôpital RP',
    description:
      'Intervention rapide sur les scènes d’accident, réanimation, suivi hospitalier et coordination continue avec la police.',
    examples: 'Ambulances · Diagnostic · Urgences',
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    step: '01',
    title: 'Client FiveM',
    detail: 'Connexion des joueurs avec authentification Discord et streaming des véhicules, MLO et scripts optimisés.',
    metric: 'Voix · Rôles · Accès',
  },
  {
    step: '02',
    title: 'Machine dédiée & Host',
    detail: 'Serveur haute fréquence avec protection anti-DDoS permanente pour maintenir une latence basse même à forte affluence.',
    metric: 'Protection DDoS · NVMe',
  },
  {
    step: '03',
    title: 'Scripts & Base de données',
    detail: 'Logique métier sur mesure (Lua / JS / TypeScript) et persistance SQL des inventaires, biens immobiliers et comptes.',
    metric: 'Économie · Métiers · MDT',
  },
  {
    step: '04',
    title: 'Boutique & Abonnement',
    detail: 'Portail web automatisé relié au serveur pour gérer les abonnements mensuels et livrer voitures, maisons et businesses.',
    metric: 'MRR · Livraison auto',
  },
];

export const DEFAULT_COSTS: CostItem[] = [
  {
    id: 'developers',
    label: 'Développeurs',
    role: 'Architecture serveur & intégration',
    category: 'Humain',
    monthlyEur: 600,
    description: 'Mise en place du framework RP, configuration de l’économie, des permissions et de la stabilité.',
  },
  {
    id: 'programmers',
    label: 'Programmeurs',
    role: 'Scripts sur mesure & optimisation',
    category: 'Humain',
    monthlyEur: 550,
    description: 'Développement de scripts exclusifs (braquages, MDT police, métiers), sécurité anti-cheat et SQL.',
  },
  {
    id: 'machine',
    label: 'Machine dédiée',
    role: 'Serveur physique haute performance',
    category: 'Infrastructure',
    monthlyEur: 180,
    description: 'Processeur haute fréquence, RAM dédiée et stockage NVMe pour supporter de nombreux joueurs simultanés.',
  },
  {
    id: 'host',
    label: 'Hébergement (Host)',
    role: 'Réseau, anti-DDoS & site boutique',
    category: 'Infrastructure',
    monthlyEur: 90,
    description: 'Protection réseau anti-DDoS, hébergement web de la boutique, nom de domaine et sauvegardes automatiques.',
  },
  {
    id: 'designer',
    label: 'Graphic Designer',
    role: 'Identité visuelle, UI & visuels',
    category: 'Croissance',
    monthlyEur: 280,
    description: 'Logo Omerta, maquettes HUD, livrées de véhicules, visuels boutique et affiches pour les réseaux.',
  },
  {
    id: 'marketing',
    label: 'Publicité',
    role: 'Acquisition & lancement communauté',
    category: 'Croissance',
    monthlyEur: 300,
    description: 'Campagnes réseaux sociaux, partenariats streamers GTA RP et promotion d’ouverture du serveur.',
  },
];

export const STORE_SHOWCASES: StoreShowcase[] = [
  {
    id: 'store-cars',
    kicker: 'Boutique · Véhicules additionnels',
    title: 'Cars & Vehicles',
    summary:
      'Modèles 3D optimisés avec conduite réaliste, sonorités moteur dédiées et pièces de personnalisation pour tous les styles de RP.',
    imagePath: STORE_ASSETS.cars,
    imageAlt: 'Boutique Omerta Roleplay affichant le catalogue des véhicules et voitures à 24,99 EUR',
    priceRange: '24,99 € / unité',
    catalogCount: '42 véhicules',
    highlights: [
      { name: 'Vapid Dominator GT', detail: 'Sports / Muscle · Custom V8 Audio', price: '24,99 €' },
      { name: 'Overflod Entity R-Spec', detail: 'Hypercar · Physique réaliste', price: '24,99 €' },
      { name: 'Vapid Interceptor Police', detail: 'Emergency · Sirènes & MDT ready', price: '24,99 €' },
      { name: 'Annis Elegy Retro Custom', detail: 'JDM / Tuner · Kit carrosserie', price: '24,99 €' },
    ],
  },
  {
    id: 'store-houses',
    kicker: 'Boutique · Immobilier & intérieurs',
    title: 'Houses & MLOs',
    summary:
      'Résidences de luxe, penthouses panoramiques et planques de gang entièrement meublées avec garages et coffres sécurisés.',
    imagePath: STORE_ASSETS.houses,
    imageAlt: 'Boutique Omerta Roleplay affichant le catalogue des maisons et MLOs à 24,99 EUR',
    priceRange: '24,99 € / propriété',
    catalogCount: '32 propriétés',
    highlights: [
      { name: 'Vinewood Luxury Villa MLO', detail: '2 étages meublés · Garage multi-voitures', price: '24,99 €' },
      { name: 'Vespucci Beachfront Modern', detail: 'Terrasse vue mer · Intérieur interactif', price: '24,99 €' },
      { name: 'Rockford Hills Estate MLO', detail: '10+ pièces · Entrée sécurisée', price: '24,99 €' },
      { name: 'Eclipse Towers Penthouse', detail: 'Vue panoramique 360° · Bar privé', price: '24,99 €' },
    ],
  },
  {
    id: 'store-businesses',
    kicker: 'Boutique · Entreprises interactives',
    title: 'Businesses & Enterprises',
    summary:
      'Lieux commerciaux stratégiques qui permettent aux joueurs de créer des emplois, fixer des tarifs et animer l’économie de la ville.',
    imagePath: STORE_ASSETS.businesses,
    imageAlt: 'Boutique Omerta Roleplay affichant les businesses et entreprises de 64,99 à 149,99 EUR',
    priceRange: '64,99 € – 149,99 €',
    catalogCount: '24 businesses',
    highlights: [
      { name: 'Diamond Luxury Casino MLO', detail: 'Tables de jeu · Machines · Bar', price: '149,99 €' },
      { name: 'Maze Bank Downtown Branch', detail: 'Coffre blindé · Compatible braquage', price: '129,99 €' },
      { name: 'PDM Luxury Car Dealership', detail: 'Showroom interactif · Bureaux', price: '119,99 €' },
      { name: 'Galaxy Nightclub & Lounge', detail: 'Son & lumières · DJ booth · VIP', price: '89,99 €' },
    ],
  },
  {
    id: 'store-scripts',
    kicker: 'Boutique · Ingénierie logicielle',
    title: 'Scripts & Plugins',
    summary:
      'Systèmes programmés en interne pour enrichir le gameplay et monétiser aussi notre savoir-faire technique auprès d’autres serveurs.',
    imagePath: STORE_ASSETS.scripts,
    imageAlt: 'Boutique Omerta Roleplay affichant les scripts et plugins de 32,99 à 79,99 EUR',
    priceRange: '32,99 € – 79,99 €',
    catalogCount: '38 scripts',
    highlights: [
      { name: 'Diamond Casino Heist', detail: 'Infiltration & assaut · Alarmes synchro', price: '79,99 €' },
      { name: 'Ultimate Bank & Vault Heist', detail: 'Mini-jeux hack · Thermite · Cooldown', price: '74,99 €' },
      { name: 'Advanced Police MDT', detail: 'GPS direct · Dossiers · 0.01 ms', price: '59,99 €' },
      { name: 'Logistics & Trucker Job', detail: 'Dépôts · Progression · Gestion société', price: '39,99 €' },
    ],
  },
];

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'standard',
    name: 'Accès Citoyen',
    priceEur: 9.99,
    cadence: '/ mois',
    target: 'Entrée mensuelle au serveur',
    perks: [
      'Accès complet au serveur OMERTA STUDIO RP',
      '1 personnage actif & métiers légaux',
      'Synchronisation Discord & support standard',
    ],
  },
  {
    id: 'priority',
    name: 'Pass Prioritaire',
    priceEur: 19.99,
    cadence: '/ mois',
    target: 'Joueurs réguliers',
    featured: true,
    perks: [
      'File d’attente prioritaire aux heures de pointe',
      '2 emplacements de personnages',
      'Avantages mensuels en jeu & support rapide',
    ],
  },
  {
    id: 'vip',
    name: 'VIP Fondateur',
    priceEur: 34.99,
    cadence: '/ mois',
    target: 'Soutiens & créateurs',
    perks: [
      'Priorité maximale sur le serveur',
      'Remise boutique véhicules, maisons & MLO',
      'Rôle fondateur Discord & accès avant-première',
    ],
  },
];

export const TOTAL_DURATION_SEC = PRESENTER_SCENES.reduce(
  (sum, scene) => sum + scene.durationSec,
  0
);

export function formatTimecode(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
