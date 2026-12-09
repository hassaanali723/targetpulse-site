import type { CrmCleaningStrings } from './types'

// French. Translated from en.ts, which is the binding source.
// "vous". Keyword: nettoyage des données CRM, hygiène CRM. HubSpot labels in French
// (Tous les contacts, contacts marketing / non marketing, listes actives, transactions,
// phase du cycle de vie); property names stay in English. Salesforce labels in French
// with the English name once in parentheses.
export const fr: CrmCleaningStrings = {
  metaTitle: 'Nettoyage des données CRM : guide de l’hygiène CRM | Giggal.ai',
  description:
    'Nettoyage des données CRM en 7 étapes : repérez les mauvaises fiches, vérifiez chaque email, gardez les contacts catch-all et planifiez l’hygiène CRM.',
  ogTitle: 'Nettoyage des données CRM : guide de l’hygiène CRM',
  ogAlt: 'Giggal.ai, nettoyage des données CRM et hygiène CRM',
  crumb: 'Nettoyage des données CRM',

  softwareName: 'Giggal.ai Nettoyage des données CRM',
  softwareSubCategory: 'Nettoyage des données CRM et vérification d’email',
  softwareDescription:
    'Vérifiez chaque adresse email de votre CRM. Nettoyez vos contacts HubSpot directement, ou Salesforce et d’autres CRM via CSV, Zapier ou n8n. Les adresses catch-all reçoivent un résultat valide ou invalide.',
  softwareFeatures: [
    'Intégration HubSpot directe qui inscrit les résultats dans cinq propriétés de contact',
    'Import CSV et Excel pour les exports de Salesforce, Pipedrive et d’autres CRM',
    'Résultats valide ou invalide sur les adresses catch-all et protégées par une SEG',
    'Indicateurs pour les adresses jetables, génériques et de messagerie gratuite',
    'Zapier, n8n et API REST pour contrôler les nouvelles fiches',
    '1 000 crédits gratuits, sans carte',
  ],

  h1Lead: 'Nettoyage des données CRM et',
  h1Highlight: 'hygiène CRM',
  heroIntro:
    'Le nettoyage des données CRM consiste à trouver et corriger les mauvaises fiches de votre CRM : adresses email mortes, doublons, formats incohérents et champs vides. Ce guide présente le nettoyage complet, étape par étape. Giggal.ai se charge de la partie email : il vérifie chaque adresse dans HubSpot, Salesforce ou un fichier CSV, contacts catch-all compris.',
  ctaPrimary: 'Nettoyer un export CRM gratuitement',
  ctaSteps: 'Voir les 7 étapes',
  heroChecks: [
    'Intégration HubSpot directe',
    'Salesforce via CSV, Zapier ou n8n',
    'Les contacts catch-all reçoivent un résultat valide ou invalide',
    '1 000 crédits gratuits, sans carte',
  ],

  defTitle: 'Qu’est-ce que le nettoyage des données CRM ?',
  defParas: [
    'Le nettoyage des données CRM consiste à trouver dans votre CRM les fiches fausses, obsolètes, en double ou incomplètes, puis à les corriger ou à les supprimer. On parle aussi de nettoyage de CRM, de nettoyage de base CRM ou de grand nettoyage du CRM.',
    'Un grand nettoyage du CRM est en général un projet unique, comme le nettoyage de la base avant une migration ou une grande campagne. L’hygiène CRM est la routine qui suit. Elle empêche les nouvelles données erronées d’entrer et contrôle les anciennes fiches selon un calendrier.',
    'Le nettoyage n’est pas la même chose que l’enrichissement de données. Le nettoyage corrige ou supprime les mauvaises données. L’enrichissement ajoute les données manquantes, comme un intitulé de poste ou la taille de l’entreprise. La plupart des équipes ont besoin des deux, dans cet ordre : nettoyer d’abord, puis enrichir les fiches qui valent la peine d’être gardées.',
    'Les données CRM se dégradent d’elles-mêmes. Les gens changent d’emploi, les entreprises ferment ou changent de nom, et les formulaires enregistrent des fautes de frappe. Une fiche correcte l’an dernier peut provoquer un rebond aujourd’hui, même si personne ne l’a modifiée.',
  ],

  badTitle: 'Les 6 types de mauvaises données CRM',
  badIntro: 'Chacun demande une correction différente. Giggal.ai traite les trois problèmes liés aux emails. Les trois autres se corrigent dans votre CRM.',
  badBadgeGiggal: 'Giggal le vérifie',
  badBadgeCrm: 'À corriger dans votre CRM',
  bad: [
    {
      title: 'Adresses email invalides',
      body: 'Fautes de frappe, adresses inventées et domaines sans serveur de messagerie. Chaque envoi vers ces adresses provoque un hard bounce.',
      fix: 'La vérification d’email les repère.',
    },
    {
      title: 'Contacts qui ont quitté l’entreprise',
      body: 'Quand une personne part, l’entreprise ferme en général sa boîte mail. La fiche semble correcte dans votre CRM, mais l’adresse rebondit désormais.',
      fix: 'La vérification d’email repère les boîtes mail fermées.',
    },
    {
      title: 'Contacts catch-all et derrière une passerelle, sans statut clair',
      body: 'La plupart des vérificateurs marquent les adresses catch-all comme risquées ou accept-all, et les adresses derrière une passerelle de messagerie sécurisée comme inconnues. Les équipes doivent alors deviner.',
      fix: 'Giggal renvoie un résultat valide ou invalide pour les deux.',
    },
    {
      title: 'Fiches en double',
      body: 'La même personne enregistrée deux fois, souvent via un formulaire et un import de liste. Les doublons dispersent l’historique d’activité et gonflent le nombre de contacts.',
      fix: 'Fusionnez-les avec l’outil de doublons de votre CRM.',
    },
    {
      title: 'Formats incohérents',
      body: 'Un même pays écrit de trois façons, des numéros de téléphone avec ou sans indicatif, des intitulés de poste en texte libre. Les filtres et les rapports ne trouvent pas certaines fiches.',
      fix: 'Créez des listes de sélection et corrigez les valeurs dans votre CRM.',
    },
    {
      title: 'Champs manquants',
      body: 'Pas d’entreprise, pas d’intitulé de poste ou pas de phase du cycle de vie. Ces fiches ne peuvent pas être attribuées, notées ou segmentées.',
      fix: 'Rendez les champs clés obligatoires, ou enrichissez-les.',
    },
  ],

  stepsTitle: 'Comment nettoyer les données CRM en 7 étapes',
  stepsIntro:
    'L’ordre compte. Fusionnez les doublons avant de vérifier, pour ne pas payer deux fois la vérification de la même adresse. Vérifiez avant d’enrichir, pour ne pas payer l’enrichissement de contacts morts.',
  steps: [
    {
      title: '1. Exportez une sauvegarde',
      body: 'Exportez tous les contacts, leads et comptes avant de modifier quoi que ce soit. Si une fusion ou un import se passe mal, vous pouvez restaurer les anciennes valeurs.',
    },
    {
      title: '2. Écrivez vos règles',
      body: 'Décidez ce qui compte comme un doublon, quels champs chaque fiche doit avoir et ce que deviennent les adresses invalides. Écrivez-le dans un court document, pour que les équipes commerciales, marketing et opérations suivent les mêmes règles.',
    },
    {
      title: '3. Fusionnez les fiches en double',
      body: 'Utilisez l’outil de doublons intégré à votre CRM. HubSpot propose un outil de gestion des doublons, et Salesforce utilise des règles de correspondance et des règles de doublons (matching rules et duplicate rules). Gardez la fiche qui a le plus d’historique d’activité.',
    },
    {
      title: '4. Corrigez les formats',
      body: 'Choisissez un seul format pour les pays, les régions, les numéros de téléphone et les noms d’entreprise. Transformez les champs en texte libre en listes de sélection quand c’est possible, pour que les nouvelles fiches suivent ce format.',
    },
    {
      title: '5. Vérifiez chaque adresse email',
      body: 'C’est l’étape qui protège votre domaine d’envoi. Dans HubSpot, connectez l’[intégration HubSpot de Giggal.ai](/integrations/hubspot), choisissez une liste et vérifiez-la. Le résultat est inscrit dans cinq propriétés Giggal sur chaque contact. Pour Salesforce, Pipedrive ou tout autre CRM, exportez un fichier CSV et importez-le dans le [vérificateur d’emails en masse](/bulk-email-verifier). Chaque fichier peut contenir jusqu’à 50 000 adresses.',
    },
    {
      title: '6. Agissez selon les résultats',
      body: 'Excluez les adresses invalides de vos envois, ou définissez-les comme contacts non marketing. Ne supprimez pas une fiche qui a des transactions, des appels ou des notes. Gardez les contacts catch-all vérifiés comme valides. Le tableau ci-dessous indique quoi faire pour chaque résultat.',
    },
    {
      title: '7. Empêchez les nouvelles données erronées d’entrer',
      body: 'Contrôlez chaque nouvelle adresse quand elle entre dans le CRM. Connectez vos formulaires et vos imports de listes à l’[API de vérification d’email](/email-verification-api), ou utilisez Zapier ou n8n si vous n’écrivez pas de code. Suivez ensuite le calendrier présenté plus bas sur cette page.',
    },
  ],

  resultsTitle: 'Que faire de chaque résultat de vérification d’email dans votre CRM',
  resultsIntro: 'Giggal.ai donne à chaque adresse un résultat valide ou invalide, avec des indicateurs sur le type d’adresse.',
  resultsCols: ['Résultat', 'Ce que cela signifie', 'Que faire dans le CRM'],
  resultRows: [
    ['Valide', 'La boîte mail existe et accepte le courrier.', 'Gardez le contact. Vous pouvez lui écrire sans risque.'],
    ['Invalide', 'La boîte mail ou le domaine n’existe pas.', 'Arrêtez de lui écrire. Excluez-le de vos envois ou définissez-le comme non marketing. Gardez la fiche si elle a un historique de transactions.'],
    ['Catch-all, vérifié valide', 'Le domaine accepte tout le courrier, et Giggal a confirmé que cette boîte mail existe.', 'Gardez-le. La plupart des outils l’auraient marqué comme risqué.'],
    ['Catch-all, vérifié invalide', 'Le domaine accepte tout le courrier, mais cette boîte mail n’existe pas.', 'Traitez-le comme invalide.'],
    ['Jetable', 'Un service de boîte mail temporaire. L’adresse cessera bientôt de fonctionner.', 'Ne l’utilisez pas pour le suivi commercial. Demandez un email professionnel.'],
    ['Générique', 'Une boîte partagée comme info@ ou sales@, pas une personne.', 'Gardez-la pour le support ou la facturation. Ne l’ajoutez pas aux séquences commerciales nominatives.'],
    ['Messagerie gratuite', 'Une adresse personnelle Gmail, Outlook ou Yahoo.', 'Gardez-la, mais marquez-la comme personnelle si vous vendez aux entreprises.'],
  ],
  resultsNote: 'Pourquoi les contacts catch-all posent problème aux autres outils : [la vérification catch-all expliquée](/catch-all-verification).',

  scheduleTitle: 'Un calendrier d’hygiène CRM à suivre',
  scheduleIntro: 'Un nettoyage ponctuel ne dure pas. Ces six tâches gardent le CRM propre ensuite.',
  scheduleCols: ['Tâche', 'Fréquence', 'Outil'],
  scheduleRows: [
    ['Vérifier chaque nouveau lead quand il entre dans le CRM', 'Chaque nouvelle fiche', 'API Giggal, Zapier ou n8n sur vos formulaires et vos imports'],
    ['Vérifier un segment avant de lui écrire', 'Avant chaque campagne ou séquence', 'Intégration HubSpot ou import CSV'],
    ['Vérifier toute la base de données', 'Chaque trimestre (notre suggestion)', 'Intégration HubSpot ou import CSV'],
    ['Fusionner les fiches en double', 'Chaque mois', 'L’outil de doublons de votre CRM'],
    ['Revoir les fiches où des champs clés manquent', 'Chaque mois', 'Un rapport ou une vue enregistrés dans le CRM'],
    ['Exclure les adresses qui ont provoqué un hard bounce', 'Après chaque envoi', 'Votre CRM ou votre plateforme d’emailing'],
  ],

  crmsTitle: 'Nettoyage des données CRM dans HubSpot, Salesforce et les autres CRM',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Connectez Giggal.ai une fois, choisissez « Tous les contacts » ou une liste, et lancez la vérification. Chaque contact reçoit cinq propriétés Giggal, comme « Giggal email status » et « Giggal verified at ». Utilisez-les dans vos filtres et vos listes actives.',
        'Deux règles de HubSpot rendent ce nettoyage utile. Avec les offres payantes de Marketing Hub, vous payez pour les contacts marketing. Définir les adresses invalides comme contacts non marketing vous fait donc économiser de l’argent. La base de connaissances de HubSpot indique aussi qu’un taux de hard bounce de 5 % sur un mois peut entraîner la suspension de vos emails marketing.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Créez un rapport de contacts ou de leads et exportez-le en CSV. Importez le fichier dans Giggal.ai, puis réimportez la colonne de résultat, par exemple avec l’Assistant d’importation de données (Data Import Wizard). Créez une vue de liste qui masque les adresses invalides.',
        'Pour contrôler les nouveaux leads dès leur arrivée, connectez Salesforce à Giggal.ai via Zapier ou n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho et autres CRM',
      paras: [
        'Tout CRM qui exporte en CSV fonctionne. Exportez, importez, téléchargez les résultats en CSV, Excel ou JSON, puis réimportez le champ de résultat.',
        'Pour des contrôles continus, l’[intégration Zapier](/integrations/zapier) connecte Giggal.ai à Pipedrive et à de nombreuses autres applications.',
      ],
    },
  ],

  servicesTitle: 'Services ou logiciel de nettoyage des données CRM ?',
  servicesParas: [
    'Vous pouvez nettoyer les données CRM de deux façons. Un service ou une société de nettoyage des données CRM fait le travail pour vous, en général sous forme de projet payant. Un logiciel permet à votre propre équipe de le faire, et de le refaire quand vous en avez besoin.',
    'Un service est utile pour un nettoyage ponctuel qui demande beaucoup de décisions manuelles, comme la fusion de deux CRM après une fusion d’entreprises. Un logiciel est utile pour l’hygiène, car les contrôles reviennent chaque mois et à chaque campagne.',
    'Giggal.ai est un logiciel pour la partie email de ce travail. Pour les grandes bases, avec des centaines de milliers ou des millions de contacts, consultez nos offres de [vérification d’email entreprise](/enterprise). Elles incluent des prix par volume, des limites d’API plus élevées et une aide à la configuration.',
  ],

  faqTitle: 'Questions sur le nettoyage des données CRM',
  faqs: [
    {
      q: 'Qu’est-ce que l’hygiène CRM ?',
      a: 'L’hygiène CRM est l’habitude continue de garder les fiches du CRM exactes et complètes. Elle comprend la vérification des adresses email, la fusion des doublons, la correction des formats et le remplissage des champs clés. C’est une routine que l’on répète, pas un projet unique.',
    },
    {
      q: 'Quelle est la différence entre le nettoyage des données CRM et un grand nettoyage du CRM ?',
      a: 'Les deux ont presque le même sens. Le nettoyage des données CRM est le processus qui consiste à trouver et corriger les mauvaises fiches. Un grand nettoyage du CRM désigne en général un projet unique pour nettoyer toute la base en une fois. L’hygiène CRM est la routine qui garde ensuite la base propre.',
    },
    {
      q: 'À quelle fréquence faut-il nettoyer les données CRM ?',
      a: 'Vérifiez les nouvelles fiches quand elles entrent dans le CRM et contrôlez chaque segment avant de lui écrire. Vérifiez ensuite toute la base à intervalles réguliers. Nous suggérons une fois par trimestre pour une équipe commerciale B2B active.',
    },
    {
      q: 'Le nettoyage des données CRM peut-il réduire notre facture HubSpot ?',
      a: 'C’est possible. Avec les offres payantes de Marketing Hub, HubSpot facture les contacts marketing, c’est-à-dire les contacts à qui vous envoyez des emails marketing. HubSpot vous permet de stocker gratuitement des contacts non marketing, jusqu’à 15 millions de contacts au total. Quand vous définissez les adresses invalides comme non marketing, vous arrêtez de payer pour elles.',
    },
    {
      q: 'Giggal.ai fusionne-t-il les fiches CRM en double ?',
      a: 'Non. Giggal.ai vérifie les adresses email. Quand vous importez un fichier, il retire les adresses email en double dans ce fichier avant la vérification. La fusion des fiches de contact en double se fait dans votre CRM, avec son propre outil de doublons.',
    },
    {
      q: 'Giggal.ai supprime-t-il des contacts de notre CRM ?',
      a: 'Non. Giggal.ai ne crée et ne supprime jamais de contacts. Dans HubSpot, il inscrit le résultat dans cinq propriétés Giggal sur chaque contact. Vous décidez quoi faire de chaque résultat.',
    },
    {
      q: 'Comment nettoyer les données Salesforce avec Giggal.ai ?',
      a: 'Exportez vos contacts ou vos leads dans un fichier CSV et importez-le dans Giggal.ai. Réimportez ensuite la colonne de résultat dans Salesforce, par exemple avec l’Assistant d’importation de données, et filtrez sur cette colonne. Pour contrôler les nouveaux leads dès leur arrivée, connectez Salesforce via Zapier ou n8n.',
    },
    {
      q: 'Proposez-vous des services de nettoyage des données CRM pour les grandes bases ?',
      a: 'Giggal.ai est un logiciel, et vous menez le nettoyage vous-même. Pour les bases de centaines de milliers ou de millions de contacts, nous proposons des prix par volume, des limites plus élevées et une aide à la mise en place du nettoyage. Faites votre demande sur la page entreprise.',
    },
  ],

  ctaHeadline: 'Nettoyez un segment de votre CRM gratuitement',
  ctaSupporting: 'Importez un export HubSpot ou Salesforce avec 1 000 crédits gratuits. Aucune carte requise.',
  ctaButton: 'Lancer le nettoyage de votre CRM',
}
