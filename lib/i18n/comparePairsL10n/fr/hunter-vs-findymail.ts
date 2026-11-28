// fr hunter-vs-findymail. Translated from lib/comparePairs/batch3A.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: "Hunter vs Findymail : tarifs et recherche d'emails | Giggal.ai",
  metaDescription: "Hunter vs Findymail : forfaits, crédits de vérification, catch-all, crédits gratuits et règles de report de deux outils de recherche d'emails, et Giggal.ai.",
  ogTitle: 'Hunter vs Findymail : forfaits, crédits et résultats catch-all',
  intro: "Hunter et Findymail sont deux outils de recherche d'emails B2B qui vérifient ce qu'ils trouvent. Hunter est construit autour de la recherche par domaine et ajoute des campagnes de prospection à froid. Findymail trouve des emails à partir d'un nom, d'une URL LinkedIn ou d'une recherche Sales Navigator, et vérifie d'abord chacun d'eux. Cette page Hunter vs Findymail compare leurs forfaits, leurs crédits de vérification, leur traitement du catch-all et leurs crédits gratuits.",
  giggalTop: `Giggal.ai ne trouve pas d'adresses. Il vérifie une liste que vous possédez déjà, pour 9,90 $ les 10${K}000, et il n'y a pas d'abonnement.`,
  sections: [
    {
      heading: "Hunter vs Findymail : ce que fait chaque outil de recherche d'emails",
      paragraphs: [
        "Le cœur de Hunter est son outil de recherche d'emails et sa recherche par domaine. Il envoie aussi des campagnes de prospection à froid. Il a une API publique et une très longue liste d'intégrations.",
        'Findymail trouve des emails professionnels et vérifie chacun avant de vous le remettre. Il a une extension Chrome pour LinkedIn et Sales Navigator, un module complémentaire Google Sheets et une recherche de numéros de téléphone. Il se connecte entre autres à Clay, HubSpot, Salesforce, Instantly et Lemlist.',
        "Le plus de Hunter est la prospection depuis le même compte. Les plus de Findymail sont la certification SOC 2 Type 2 et l'hébergement dans l'UE.",
      ],
    },
    {
      heading: 'Comment Hunter et Findymail traitent les adresses catch-all',
      paragraphs: [
        "Sur un domaine catch-all, le serveur accepte le courrier pour n'importe quel nom. Une vérification simple ne peut alors pas dire si la personne existe.",
        'Hunter marque ces adresses comme accept-all. Il tente de les confirmer chez certains grands fournisseurs seulement.',
        `Findymail vérifie les adresses catch-all au lieu de les signaler. Il dit trouver ainsi environ 23${NB}% d'emails valides en plus, et c'est son propre chiffre. Une vérification catch-all coûte 1 crédit, comme toute autre vérification. Findymail n'annonce pas de prise en charge des secure email gateways.`,
      ],
      giggalEdgeLabel: 'Catch-all et passerelles.',
      giggalEdge: 'Giggal.ai renvoie aussi un résultat sur les adresses catch-all, à 1 crédit par adresse. Il ajoute des vérifications derrière 15 secure email gateways citées par leur nom, comme Proofpoint, Mimecast et Barracuda.',
    },
    {
      heading: 'Tarifs de Hunter vs Findymail',
      paragraphs: [
        `Le forfait Growth de Hunter couvre 10${K}000 vérifications par mois à 149 $, en facturation mensuelle. Chaque vérification utilise un demi-crédit. Les volumes plus élevés sont sur devis, en forfait Entreprise.`,
        `Le forfait Starter de Findymail, basé sur les crédits, coûte 99 $ par mois. Il comprend 5${K}000 crédits de recherche et 5${K}000 crédits de vérification. Au-delà, il faut un devis Entreprise.`,
        `Findymail vend aussi des forfaits basés sur l'usage, de 99 $ à 999 $ par mois. Ils indiquent un nombre d'utilisateurs et une taille de fichier, pas un nombre de crédits. Aucun des deux éditeurs ne publie donc de prix pour 100${K}000 ou 1${K}000${K}000 vérifications.`,
      ],
      giggalEdgeLabel: 'Comment Giggal.ai facture.',
      giggalEdge: `Giggal.ai a un prix fixe à chaque volume : 9,90 $ pour 10${K}000, 76 $ pour 100${K}000 et 680 $ pour 1${K}000${K}000. Les crédits s'achètent en une seule fois.`,
    },
    {
      heading: 'Crédits gratuits, report et remboursements chez Hunter et Findymail',
      paragraphs: [
        "Hunter a une offre gratuite de 50 crédits par mois. Findymail donne 10 crédits à l'inscription, sans carte.",
        "Chez Hunter, les crédits du forfait sont remis à zéro chaque mois. Findymail reporte les crédits non utilisés, jusqu'à deux fois le quota mensuel.",
        `Findymail dit que vous ne payez que les résultats vérifiés. Il garantit aussi un taux de rebond sous 5${NB}%, et rembourse les crédits au-delà.`,
      ],
      giggalEdgeLabel: 'Crédits gratuits sur Giggal.ai.',
      giggalEdge: `Giggal.ai donne 1${K}000 crédits gratuits sans carte, et ils fonctionnent sur un import en masse. Le crédit d'un résultat inconnu vous est rendu.`,
    },
    {
      heading: 'Hunter ou Findymail : lequel choisir',
      paragraphs: [
        'Choisissez Hunter si la recherche par domaine et les campagnes de prospection dans un seul compte comptent le plus pour votre équipe.',
        `Choisissez Findymail si vous prospectez sur LinkedIn et Sales Navigator et voulez une garantie sur le taux de rebond. Son forfait Starter convient jusqu'à 5${K}000 vérifications par mois.`,
        "Si vous avez déjà la liste et devez seulement la vérifier, un [vérificateur d'emails](/email-checker) autonome suffit.",
      ],
    },
  ],
  faqs: [
    {
      q: 'Findymail est-il meilleur que Hunter pour trouver des emails ?',
      a: "Ils partent de données différentes. Hunter cherche par domaine et par nom. Findymail part d'un nom, d'une URL LinkedIn ou d'une recherche Sales Navigator. Essayez les deux sur le même ensemble de contacts.",
    },
    {
      q: 'Combien coûtent Hunter et Findymail par mois ?',
      a: `Les forfaits Hunter démarrent à 49 $ par mois, et Growth à 149 $ couvre 10${K}000 vérifications. Findymail démarre à 99 $ par mois, avec 5${K}000 crédits de vérification sur Starter.`,
    },
    {
      q: 'Findymail vérifie-t-il les emails catch-all ?',
      a: 'Oui. Findymail vérifie les adresses catch-all à 1 crédit par adresse, au lieu de les signaler. Hunter les marque accept-all, et ne tente une confirmation que chez certains grands fournisseurs.',
    },
    {
      q: 'Les crédits Hunter ou Findymail sont-ils reportés ?',
      a: "Les crédits Hunter sont liés au mois et remis à zéro. Les crédits Findymail sont reportés, jusqu'à deux fois le quota mensuel. Les crédits Giggal.ai n'expirent jamais.",
    },
    {
      q: 'Que couvre la garantie de rebond de Findymail ?',
      a: `Findymail garantit un taux de rebond sous 5${NB}%. Si le taux dépasse ce seuil, il rembourse des crédits. C'est la politique annoncée par Findymail.`,
    },
    {
      q: 'Puis-je tester Giggal.ai sur une liste issue de Hunter ou de Findymail ?',
      a: `Oui. Giggal.ai donne 1${K}000 crédits gratuits sans carte, utilisables sur un import en masse. Vérifiez les lignes catch-all de l'un ou l'autre outil et comparez-les côte à côte.`,
    },
  ],
}

export default content
