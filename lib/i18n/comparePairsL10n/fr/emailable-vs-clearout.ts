// fr emailable-vs-clearout. Translated from lib/comparePairs/batch3D.ts (2026-11-28).
// French typography: narrow no-break space in thousands (10 000), no-break space
// before the percent sign (99 %).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: 'Emailable vs Clearout : tarifs et catch-all | Giggal.ai',
  metaDescription: `Emailable vs Clearout comparés sur le prix de 10${K}000 à 1${K}000${K}000 emails, le statut catch-all, les crédits gratuits et les outils en plus, avec Giggal.ai.`,
  ogTitle: 'Emailable vs Clearout : prix, catch-all et crédits gratuits',
  intro: `Emailable est un vérificateur d'emails connu pour ses contrôles en masse rapides et environ 90 intégrations natives. Clearout est un vérificateur d'emails qui comprend aussi un outil de recherche d'emails et une validation des numéros de téléphone. Les deux vendent des crédits en paiement à l'usage qui n'expirent jamais. Cette page Emailable vs Clearout compare le prix, le traitement du catch-all, les crédits gratuits et les fonctions en plus, à partir des chiffres publiés par chaque éditeur.`,
  giggalTop: `Emailable et Clearout marquent tous les deux les adresses catch-all comme risquées sans confirmer la boîte. Giggal.ai renvoie un résultat distribuable ou non distribuable sur ces adresses, à 1 crédit chacune et 9,90 $ les 10${K}000.`,
  sections: [
    {
      heading: 'À quoi servent Emailable et Clearout',
      paragraphs: [
        `Emailable est un vérificateur d'emails pur. Il est classé parmi les outils les plus rapides en vérification en masse. Il se connecte à environ 90 autres applications par des intégrations natives.`,
        `Clearout couvre plus que la vérification. Sa suite ajoute un outil de recherche d'emails et une validation des numéros de téléphone. Il propose aussi une longue liste d'intégrations et une API bien documentée.`,
        `La différence tient au périmètre. Emailable se concentre sur le contrôle rapide des listes. Clearout ajoute la recherche et le contrôle des téléphones dans le même compte. Les deux éditeurs annoncent 99${NB}% de précision, et ce sont leurs propres chiffres.`,
      ],
    },
    {
      heading: 'Emailable vs Clearout sur les adresses catch-all',
      paragraphs: [
        `Un domaine catch-all accepte le courrier pour n'importe quel nom. Un contrôle standard ne peut pas dire si une vraie personne possède la boîte.`,
        `Emailable marque les adresses accept-all comme Risky et ne confirme pas la boîte. Clearout renvoie Catch-All comme l'un de ses quatre statuts, à côté de Valid, Invalid et Unknown. Il marque ces adresses comme risquées et ne les confirme pas non plus.`,
        `Emailable annonce aussi la détection des passerelles Proofpoint, Mimecast et Barracuda. Il signale ces adresses au lieu de les vérifier. Clearout n'annonce pas de vérification derrière les passerelles. Lisez comment fonctionne la [vérification catch-all](/catch-all-verification) si votre liste contient surtout des domaines d'entreprise.`,
      ],
      giggalEdgeLabel: 'Catch-all et passerelles sur Giggal.ai.',
      giggalEdge: `Giggal.ai renvoie distribuable ou non distribuable sur les adresses catch-all pour 1 crédit chacune. Il vérifie aussi derrière 15 secure email gateways citées par leur nom.`,
    },
    {
      heading: `Tarifs d'Emailable vs Clearout à 10${K}000, 100${K}000 et 1${K}000${K}000 emails`,
      paragraphs: [
        `Emailable affiche 60 $ pour 10${K}000 emails, 420 $ pour 100${K}000 et 2${K}100 $ pour un million. Son plus petit pack est de 5${K}000 emails pour 38 $.`,
        `Clearout affiche 65 $ pour 10${K}000 emails, 400 $ pour 100${K}000 et 1${K}400 $ pour un million. Son plus petit pack est de 5${K}000 emails pour 40 $. Son prix par crédit baisse quand le volume augmente.`,
        `Aucun des deux outils ne facture les résultats inconnus. Emailable ne facture pas non plus les doublons.`,
      ],
      giggalEdgeLabel: 'Giggal.ai aux mêmes volumes.',
      giggalEdge: `Giggal.ai affiche 9,90 $ pour 10${K}000 emails, 76 $ pour 100${K}000 et 680 $ pour un million. Il n'y a pas d'abonnement, et les résultats inconnus sont remboursés.`,
    },
    {
      heading: 'Crédits gratuits et expiration des crédits chez Emailable et Clearout',
      paragraphs: [
        `Emailable donne 250 crédits gratuits pour démarrer. Clearout donne 100 crédits gratuits. Les deux montants permettent de tester un petit échantillon avant de payer.`,
        `Les crédits payants n'expirent jamais sur aucun des deux outils. Les crédits Clearout sont aussi reportés, et Clearout propose la revérification gratuite.`,
      ],
      giggalEdgeLabel: 'Crédits gratuits sur Giggal.ai.',
      giggalEdge: `Giggal.ai donne 1${K}000 crédits gratuits sans carte. Vous pouvez les utiliser sur un import en masse, et les crédits payants n'expirent jamais.`,
    },
    {
      heading: "Emailable ou Clearout : quel vérificateur d'emails choisir",
      paragraphs: [
        `Choisissez Emailable si la vitesse en masse et une offre gratuite de 250 crédits comptent le plus. Ses quelque 90 intégrations natives aident aussi si vos listes sont dans d'autres applications.`,
        `Choisissez Clearout si vous avez aussi besoin d'un outil de recherche d'emails ou de la validation des numéros de téléphone. À 1${K}000${K}000 emails, son tarif est de 0,0014 $ par crédit.`,
        `Si vous devez seulement vérifier une liste que vous avez déjà, un simple vérificateur suffit. Dans ce cas, comparez combien de lignes chaque outil laisse en statut risqué.`,
      ],
    },
  ],
  faqs: [
    {
      q: 'Emailable est-il meilleur que Clearout ?',
      a: `Ils répondent à des besoins différents. Emailable se concentre sur les contrôles en masse rapides et donne 250 crédits gratuits. Clearout ajoute un outil de recherche d'emails et la validation des numéros de téléphone, et donne 100 crédits gratuits.`,
    },
    {
      q: `Combien coûtent Emailable et Clearout pour 10${K}000 emails ?`,
      a: `Emailable affiche 60 $ pour 10${K}000 emails et Clearout 65 $. Giggal.ai affiche 9,90 $ pour le même volume.`,
    },
    {
      q: `Combien coûtent Emailable et Clearout pour 1${K}000${K}000 emails ?`,
      a: `Emailable affiche 2${K}100 $ pour un million d'emails. Clearout affiche 1${K}400 $. Giggal.ai affiche 680 $.`,
    },
    {
      q: 'Emailable ou Clearout confirment-ils les adresses catch-all ?',
      a: `Non. Emailable les marque Risky, et Clearout les renvoie avec un statut Catch-All. Aucun des deux ne confirme si la boîte existe.`,
    },
    {
      q: 'Les crédits Emailable et Clearout expirent-ils ?',
      a: `Non. Les crédits n'expirent jamais sur aucun des deux outils, et les crédits Clearout sont reportés. Les crédits Giggal.ai n'expirent jamais non plus.`,
    },
    {
      q: `Puis-je tester Giggal.ai avec 1${K}000 crédits gratuits ?`,
      a: `Oui. Inscrivez-vous sans carte et passez une liste en masse avec les 1${K}000 crédits gratuits. Comparez ensuite les lignes catch-all avec vos résultats Emailable ou Clearout.`,
    },
  ],
}

export default content
