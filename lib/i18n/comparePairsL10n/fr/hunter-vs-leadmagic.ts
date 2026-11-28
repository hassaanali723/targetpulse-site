// fr hunter-vs-leadmagic. Translated from lib/comparePairs/batch3A.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: 'Hunter vs LeadMagic : tarifs, crédits et catch-all | Giggal.ai',
  metaDescription: `Hunter vs LeadMagic comparés : forfaits pour 10${K}000 et 100${K}000 vérifications par mois, catch-all, résultats inconnus et crédits gratuits. Et Giggal.ai.`,
  ogTitle: "Hunter vs LeadMagic : outil de recherche ou plateforme d'enrichissement",
  intro: "Hunter et LeadMagic trouvent tous deux des emails B2B et les vérifient. Hunter est un outil de recherche d'emails avec recherche par domaine et campagnes de prospection à froid. LeadMagic est une plateforme de données qui vend aussi des numéros de mobile, des données d'entreprise, le suivi des changements de poste et de la veille publicitaire. Cette page Hunter vs LeadMagic compare leurs crédits de vérification, leur traitement du catch-all, leurs prix et leurs crédits gratuits.",
  giggalTop: `Giggal.ai n'a ni outil de recherche, ni numéros de téléphone, ni données de contact. Il vérifie seulement les emails que vous avez, pour 9,90 $ les 10${K}000, sans abonnement.`,
  sections: [
    {
      heading: "Hunter vs LeadMagic : un outil de recherche d'emails et une plateforme d'enrichissement",
      paragraphs: [
        "Hunter repose sur son outil de recherche d'emails et sa recherche par domaine. Vous pouvez aussi mener des campagnes de prospection à froid depuis le même compte. Une API publique et une très longue liste d'intégrations sont incluses.",
        "LeadMagic trouve des emails professionnels et des numéros de mobile, et ajoute des données d'entreprise aux fiches. Il suit aussi les changements de poste et l'activité publicitaire. Les équipes l'utilisent via une application web, une API REST, une CLI ou un serveur MCP.",
        "Dans les deux outils, la vérification partage les crédits avec les autres produits. Chez LeadMagic, une seule réserve de crédits paie chaque endpoint d'enrichissement.",
      ],
    },
    {
      heading: 'Comment Hunter et LeadMagic traitent les adresses catch-all',
      paragraphs: [
        'Un domaine catch-all répond oui à toutes les adresses. Une simple vérification de la boîte ne peut donc pas confirmer une vraie personne.',
        "Hunter applique un marquage accept-all sur ces adresses. Chez certains grands fournisseurs, il tente d'abord de les confirmer. Hunter ne publie aucun chiffre de précision pour ses vérifications.",
        `LeadMagic vend un produit séparé, Catch-All Validation, qui utilise les mêmes crédits. Il renvoie valide, invalide ou inconnu, et les résultats inconnus sont gratuits. LeadMagic annonce 99,5${NB}% de précision pour la validation, et c'est son propre chiffre.`,
        "LeadMagic a aussi publié un test catch-all en février 2026 et s'est classé premier. Lisez-le comme un test d'éditeur, pas comme une étude neutre. Giggal.ai ne faisait pas partie des outils mesurés.",
      ],
      giggalEdgeLabel: 'Giggal.ai sur le catch-all et les passerelles.',
      giggalEdge: 'Giggal.ai renvoie un résultat distribuable ou non distribuable sur les adresses catch-all, pour 1 crédit. Il vérifie aussi derrière 15 secure email gateways citées par leur nom.',
    },
    {
      heading: 'Tarifs de Hunter vs LeadMagic',
      paragraphs: [
        `Chaque vérification Hunter coûte un demi-crédit. Growth couvre 10${K}000 vérifications par mois à 149 $, en facturation mensuelle. À partir de 100${K}000 par mois, il faut un devis Entreprise.`,
        `LeadMagic facture 0,25 crédit par validation concluante. Essential coûte 99 $ par mois pour 5${K}000 crédits, ce qui couvre 20${K}000 vérifications. Professional coûte 499 $ par mois pour 50${K}000 crédits. C'est le plus petit forfait qui couvre 100${K}000 vérifications.`,
        `Un million de vérifications demande 250${K}000 crédits. C'est plus que le forfait Ultimate de LeadMagic, à 849 $ pour 100${K}000 crédits. LeadMagic offre deux mois gratuits en facturation annuelle.`,
      ],
      giggalEdgeLabel: 'Comment Giggal.ai facture.',
      giggalEdge: `Giggal.ai vend 10${K}000 vérifications pour 9,90 $ et 100${K}000 pour 76 $. Un million coûte 680 $. Il n'y a pas de facture mensuelle.`,
    },
    {
      heading: 'Crédits gratuits, résultats inconnus et report chez Hunter et LeadMagic',
      paragraphs: [
        'Hunter donne 50 crédits gratuits par mois avec son offre gratuite. LeadMagic ne donne aucun crédit gratuit, mais sa fonction Search a un essai de 14 jours.',
        'LeadMagic ne facture pas les résultats de validation inconnus. Hunter ne publie pas de règle à ce sujet.',
        "Un forfait Hunter démarre chaque mois avec un nouveau solde de crédits. LeadMagic reporte les crédits non utilisés, jusqu'à 2 fois le quota mensuel.",
      ],
      giggalEdgeLabel: 'Testez avant de payer.',
      giggalEdge: `Giggal.ai donne 1${K}000 crédits gratuits sans carte, utilisables sur un import en masse. Il rembourse aussi le crédit sur les résultats inconnus.`,
    },
    {
      heading: 'Hunter ou LeadMagic : lequel choisir',
      paragraphs: [
        'Choisissez Hunter si vous voulez trouver des emails par domaine et envoyer vos campagnes de prospection depuis un seul compte.',
        "Choisissez LeadMagic si vous avez aussi besoin de numéros de mobile, de données d'entreprise ou du suivi des changements de poste. Sa réserve unique de crédits couvre tous ces produits.",
        "Si votre équipe doit seulement vérifier une liste avant une campagne, un [vérificateur d'emails catch-all](/catch-all-verification) dédié fait ce seul travail.",
      ],
    },
  ],
  faqs: [
    {
      q: "LeadMagic est-il meilleur que Hunter pour la vérification d'emails ?",
      a: `LeadMagic renvoie un résultat sur les adresses catch-all et annonce 99,5${NB}% de précision, son propre chiffre. Hunter marque les adresses catch-all comme accept-all, sauf chez certains grands fournisseurs. Testez le même échantillon dans les deux avant de décider.`,
    },
    {
      q: `Combien coûtent Hunter et LeadMagic pour 10${K}000 vérifications ?`,
      a: `Hunter couvre 10${K}000 vérifications par mois avec Growth, à 149 $ en facturation mensuelle. LeadMagic les couvre avec Essential, à 99 $ par mois. Giggal.ai facture 9,90 $ les 10${K}000, payés une fois.`,
    },
    {
      q: 'LeadMagic a-t-il une offre gratuite comme Hunter ?',
      a: 'Non. LeadMagic ne donne aucun crédit gratuit, et sa fonction Search a un essai de 14 jours. Hunter, lui, propose une offre gratuite avec 50 crédits par mois.',
    },
    {
      q: 'Peut-on se fier au test catch-all de LeadMagic ?',
      a: "Lisez-le comme un test d'éditeur. LeadMagic l'a publié en février 2026 et s'est classé premier. Giggal.ai ne faisait pas partie des outils mesurés.",
    },
    {
      q: 'Les crédits Hunter ou LeadMagic sont-ils reportés ?',
      a: "Les crédits Hunter ne sont pas reportés, car chaque forfait est remis à zéro chaque mois. LeadMagic garde les crédits non utilisés, jusqu'à deux fois le quota mensuel. Les crédits Giggal.ai n'expirent jamais.",
    },
    {
      q: 'Puis-je tester Giggal.ai sur une liste Hunter ou LeadMagic ?',
      a: `Oui. Giggal.ai donne 1${K}000 crédits gratuits sans carte, et ils fonctionnent sur un import en masse. Passez un export Hunter ou LeadMagic et comparez les résultats catch-all.`,
    },
  ],
}

export default content
