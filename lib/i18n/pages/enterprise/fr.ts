import type { EnterpriseStrings } from './types'

// French. Translated from en.ts, which is the binding source.
// "vous", terms as the French list cleaning and API pages: valide / invalide / risquée /
// inconnue, jetable, générique, messagerie gratuite, tâche en masse, limite de débit,
// passerelle de messagerie sécurisée (SEG), pack, abonnement mensuel / annuel, RGPD.
export const fr: EnterpriseStrings = {
  metaTitle: 'Vérification d’email entreprise pour gros volumes | Giggal.ai',
  description:
    'Vérification d’email entreprise pour agences, fournisseurs de données et équipes de vente. Valide ou invalide sur les emails catch-all et SEG, prix par volume.',
  ogTitle: 'Vérification d’email entreprise pour gros volumes | Giggal.ai',
  ogAlt: 'Vérification d’email entreprise Giggal.ai',
  crumb: 'Entreprise',

  h1Lead: 'Vérification d’email entreprise pour les',
  h1Highlight: 'listes à gros volume',
  heroIntro:
    'Giggal.ai vérifie de grandes listes B2B pour les agences, les fournisseurs de données, les plateformes SaaS et les équipes commerciales. La plupart des vérificateurs marquent les adresses catch-all comme risquées et les adresses derrière une passerelle de messagerie sécurisée comme inconnues. Giggal renvoie un résultat valide ou invalide pour les deux, à 1 crédit par adresse.',
  ctaQuote: 'Obtenir un devis pour votre volume',
  ctaFree: 'Tester 1 000 emails gratuitement',
  heroChecks: [
    '98,5 % de précision sur les listes professionnelles',
    '15 passerelles de messagerie sécurisées détectées',
    '1 crédit par adresse, catch-all compris',
    'Les crédits n’expirent jamais',
  ],

  teamsTitle: 'Qui utilise la vérification d’email à gros volume',
  teamsIntro: 'Les offres volume de Giggal.ai sont conçues pour quatre types d’équipes. Chacune vérifie de grandes listes à intervalles réguliers.',
  teams: [
    {
      title: 'Agences de génération de leads et de cold email',
      body: 'Vous nettoyez des listes pour de nombreux clients chaque semaine. Vérifiez la liste de chaque client avant qu’elle n’arrive sur un domaine d’envoi, pour qu’une seule mauvaise liste ne nuise pas à ce domaine. Les crédits n’expirent jamais, donc un mois calme ne vous coûte rien.',
    },
    {
      title: 'Fournisseurs de données B2B et bases de leads',
      body: 'Vos clients jugent vos données à leur taux de rebond. Vérifiez les fiches avant de les vendre ou de les mettre à jour. L’API accepte des tâches en masse de 50 000 adresses maximum chacune.',
    },
    {
      title: 'Plateformes SaaS',
      body: 'Contrôlez les adresses à l’inscription ou dans votre propre produit avec l’API REST. Chaque appel renvoie un statut, un score de 0 à 100 et des indicateurs sur la boîte mail dans une seule réponse JSON.',
    },
    {
      title: 'Équipes commerciales et marketing avec un grand CRM',
      body: 'Gardez des données exactes dans une grande base de contacts. Vérifiez vos contacts HubSpot directement, ou connectez Salesforce et d’autres outils via Zapier ou n8n.',
    },
  ],

  whyTitle: 'Pourquoi les résultats catch-all et SEG comptent à gros volume',
  whyParas: [
    'Un vérificateur standard demande au serveur de messagerie du destinataire si une boîte mail existe. Un domaine catch-all répond oui pour toutes les adresses, réelles ou fausses. Une passerelle de messagerie sécurisée, comme Proofpoint, Mimecast ou Barracuda, accepte toutes les adresses à l’entrée et filtre le courrier ensuite.',
    'La plupart des vérificateurs marquent donc les adresses catch-all comme risquées ou accept-all, et les adresses derrière une passerelle comme inconnues. Dans une liste B2B, ce sont souvent des adresses d’entreprise, les contacts que les équipes commerciales veulent le plus.',
    'Avec une petite liste, vous pouvez vérifier ces contacts à la main. Avec un million de contacts, vous avez deux mauvais choix. Vous pouvez leur écrire et risquer des hard bounces, ou les supprimer et perdre de vrais acheteurs.',
    'Giggal.ai vérifie aussi ces adresses et renvoie un résultat valide ou invalide. Découvrez comment cela fonctionne pour la [vérification catch-all](/catch-all-verification) et pour les [adresses derrière une passerelle de messagerie sécurisée](/seg-email-verification).',
  ],

  pricingTitle: 'Tarifs de la vérification d’email entreprise par volume',
  pricingIntro:
    'Ces prix viennent de notre grille tarifaire publique. Les abonnements mensuels ont une remise de {monthlyPct} % sur le prix du pack. Les abonnements annuels ont une remise de {yearlyPct} %, et les crédits des 12 mois sont ajoutés en une seule fois.',
  pricingCols: ['Crédits par mois', 'Pack en achat unique', 'Abonnement mensuel', 'Abonnement annuel, par mois', 'Prix pour 1 000 emails en annuel'],
  customRowLabel: 'Plus de 1 000 000',
  customRowText: 'Offre sur mesure.',
  customRowLink: 'Obtenir un devis pour votre volume',
  pricingNote: 'Prix en dollars américains. Chaque offre inclut la vérification catch-all et SEG. Voir tous les packs sur la [page des tarifs](/pricing).',

  includedTitle: 'Ce que reçoivent les comptes à gros volume',
  includedIntro: 'Chaque fonction est disponible dans chaque offre. Les grands comptes ont aussi un volume sur mesure, des limites plus élevées et un pool d’IP dédié.',
  included: [
    {
      title: 'Volume de crédits sur mesure',
      body: 'Des offres au-delà de la grille tarifaire publique, adaptées à votre volume mensuel. Indiquez-nous le volume et nous vous proposons un prix.',
    },
    {
      title: 'Pool d’IP de vérification dédié',
      body: 'Les comptes à gros volume peuvent avoir un pool séparé d’adresses IP de vérification, mis en place sur demande.',
    },
    {
      title: 'Limites de débit de l’API plus élevées',
      body: 'Une clé API standard permet 300 requêtes toutes les 15 minutes. Pour les comptes à gros volume, nous relevons cette limite sur votre compte en fonction de votre trafic.',
    },
    {
      title: 'Intégrations',
      body: 'Une intégration HubSpot directe, Zapier, n8n et un serveur MCP pour Claude, ChatGPT, Cursor et VS Code.',
    },
    {
      title: 'Les crédits n’expirent jamais',
      body: 'Les crédits restent sur votre compte jusqu’à ce que vous les utilisiez, dans chaque offre. Achetez une fois et utilisez-les sur plusieurs mois ou plusieurs années.',
    },
    {
      title: 'Plus d’imports en masse à la fois',
      body: 'Un compte standard peut mettre 2 imports en masse en file d’attente à la fois dans l’application. Les comptes à gros volume peuvent traiter plus de fichiers en parallèle. Chaque fichier contient jusqu’à 50 000 adresses.',
    },
  ],
  apiNote: 'Vous intégrez la vérification dans votre propre produit ? Lisez la page [API de vérification d’email](/email-verification-api).',

  stepsTitle: 'Comment vérifier une grande liste email avec Giggal.ai',
  steps: [
    {
      title: 'Testez sur vos propres données',
      body: 'Créez un compte et recevez 1 000 crédits gratuits, sans carte. Vérifiez un échantillon de votre vraie liste, contacts catch-all compris.',
    },
    {
      title: 'Importez ou connectez',
      body: 'Importez des fichiers CSV ou Excel, envoyez des tâches en masse via l’API ou vérifiez vos contacts dans HubSpot.',
    },
    {
      title: 'Lisez les résultats',
      body: 'Chaque ligne reçoit un résultat valide ou invalide, avec des indicateurs pour les adresses catch-all, jetables, génériques et de messagerie gratuite.',
    },
    {
      title: 'Exportez ou synchronisez',
      body: 'Téléchargez un fichier CSV, Excel ou JSON, ou lisez les résultats dans les propriétés de contact Giggal de HubSpot.',
    },
  ],

  dataTitle: 'Comment nous traitons vos données',
  dataIntro: 'Les gros acheteurs demandent souvent comment leurs listes sont traitées avant de signer. Voici ce qui s’applique aujourd’hui à chaque compte.',
  dataItems: [
    'Giggal.ai est exploité par TargetPulse Ltd. Notre politique de confidentialité précise la base légale du traitement au titre du RGPD.',
    'Les données sont chiffrées en transit et au repos.',
    'Les paiements par carte passent par Stripe. Nous ne stockons pas les données de carte.',
    'Nous ne conservons les données personnelles que le temps nécessaire aux finalités décrites dans la politique de confidentialité. Ensuite, nous les supprimons ou les anonymisons.',
    'Si votre équipe sécurité a un questionnaire, envoyez-le avec le formulaire de devis ci-dessous.',
  ],
  dataNote: 'Tous les détails figurent dans la [politique de confidentialité](/privacy-policy).',

  quoteTitle: 'Obtenez un devis pour votre volume d’emails',
  quoteIntro: 'Indiquez-nous combien d’emails vous vérifiez chaque mois et comment vous travaillez. Nous vous répondons par email avec une offre et un prix.',
  quoteItems: [
    'Prix sur mesure au-delà de 1 million de crédits par mois',
    'Limites de débit de l’API plus élevées et plus d’imports en masse à la fois',
    'Pool d’IP de vérification dédié sur demande',
    'Une configuration pour les imports en masse, l’API ou HubSpot',
    'Des réponses pour votre équipe sécurité',
  ],

  faqTitle: 'Questions sur la vérification d’email entreprise',
  faqs: [
    {
      q: 'Qu’est-ce que la vérification d’email entreprise ?',
      a: 'C’est la vérification d’email pour des volumes importants et réguliers, souvent des centaines de milliers ou des millions d’adresses par mois. Elle s’accompagne en général de prix sur mesure, d’un accès à l’API à grande échelle et d’un contact direct chez le fournisseur.',
    },
    {
      q: 'Combien coûte la vérification d’email à gros volume chez Giggal.ai ?',
      a: 'Un pack de 1 000 000 de crédits coûte {pay} en achat unique. Avec l’abonnement annuel, le même volume mensuel coûte {yearMonthly} par mois, soit {perThousand} pour 1 000 emails. Au-delà de 1 million de crédits par mois, nous proposons un prix sur mesure.',
    },
    {
      q: 'Les adresses catch-all et protégées par une SEG coûtent-elles plus cher ?',
      a: 'Non. Dans l’application et pour les vérifications unitaires via l’API, chaque adresse coûte 1 crédit, y compris les adresses catch-all, accept-all et protégées par une SEG. Dans les tâches en masse de l’API, les adresses catch-all sont vérifiées dans une deuxième tâche, à 1 crédit par adresse catch-all.',
    },
    {
      q: 'Pouvons-nous vérifier de grandes listes via l’API ?',
      a: 'Oui. L’API REST accepte des tâches en masse de 50 000 adresses maximum chacune. Vous envoyez une tâche en un seul appel et vous consultez son statut jusqu’à ce qu’elle soit terminée. Des vérifications unitaires en temps réel sont aussi disponibles.',
    },
    {
      q: 'Quelles sont les limites de débit de l’API ?',
      a: 'Une clé API standard permet 300 requêtes toutes les 15 minutes. Elle peut aussi créer 30 tâches en masse et faire 600 contrôles de statut de tâche toutes les 15 minutes. Chaque tâche en masse contient jusqu’à 50 000 adresses. Pour les comptes à gros volume, nous relevons la limite de requêtes du compte en fonction de votre trafic.',
    },
    {
      q: 'Combien d’imports en masse pouvons-nous lancer à la fois ?',
      a: 'Un compte standard peut mettre 2 imports en masse en file d’attente à la fois dans l’application, avec jusqu’à 50 000 adresses par fichier. Les comptes à gros volume peuvent traiter plus de fichiers à la fois. Les tâches en masse envoyées via l’API ont leur propre limite de 30 tâches toutes les 15 minutes.',
    },
    {
      q: 'Les crédits expirent-ils ?',
      a: 'Non. Les crédits restent sur votre compte jusqu’à ce que vous les utilisiez, avec les packs en achat unique, les abonnements mensuels et les abonnements annuels.',
    },
    {
      q: 'Pouvons-nous tester Giggal.ai avant d’acheter une offre volume ?',
      a: 'Oui. Chaque nouveau compte reçoit 1 000 crédits gratuits, sans carte, et ils fonctionnent sur un import en masse. Utilisez-les sur un échantillon de votre propre liste.',
    },
    {
      q: 'Proposez-vous un pool d’IP de vérification dédié ?',
      a: 'Oui, pour les comptes à gros volume, sur demande. Indiquez-le dans le formulaire de devis et nous l’ajoutons à votre offre.',
    },
  ],

  ctaHeadline: 'Testez d’abord Giggal.ai sur votre propre liste',
  ctaSupporting: '1 000 crédits gratuits, aucune carte requise. Ils fonctionnent sur un import en masse.',
  ctaButton: 'Commencer avec 1 000 crédits gratuits',

  form: {
    name: 'Nom *',
    email: 'Email professionnel *',
    company: 'Entreprise *',
    volume: 'Volume mensuel *',
    volumeChoose: 'Choisissez une tranche',
    volumes: [
      'Moins de 100 000 emails par mois',
      'De 100 000 à 500 000 emails par mois',
      'De 500 000 à 1 million d’emails par mois',
      'De 1 million à 5 millions d’emails par mois',
      'Plus de 5 millions d’emails par mois',
    ],
    team: 'Votre équipe *',
    teamChoose: 'Choisissez une option',
    teams: [
      'Agence de génération de leads ou de cold email',
      'Fournisseur de données B2B ou base de leads',
      'Plateforme SaaS (contrôles à l’inscription ou vérification intégrée)',
      'Équipe commerciale ou marketing',
      'Autre',
    ],
    verifier: 'Vérificateur d’email actuel',
    verifierPlaceholder: 'Par exemple, aucun ou un autre outil',
    tools: 'CRM ou outil d’envoi',
    toolsPlaceholder: 'Par exemple, HubSpot ou Salesforce',
    notes: 'De quoi avez-vous besoin ?',
    notesPlaceholder: 'Limites d’API plus élevées, plus d’imports en masse à la fois, un pool d’IP dédié, facturation annuelle',
    submit: 'Demander un devis',
    sending: 'Envoi en cours',
    error: 'Le formulaire n’a pas été envoyé. Veuillez réessayer, ou utilisez la page de contact.',
    sentTitle: 'Merci, nous avons bien reçu votre demande',
    sentBody: 'Nous vous répondrons par email avec une offre adaptée à votre volume. Vous pouvez commencer vos tests dès maintenant avec 1 000 crédits gratuits.',
  },
}
