// fr millionverifier-vs-clearout. Translated from lib/comparePairs/batch3D.ts (2026-11-28).
// French typography: narrow no-break space in thousands (10 000), no-break space
// before the percent sign (99 %).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: 'MillionVerifier vs Clearout : tarifs au volume | Giggal.ai',
  metaDescription: `MillionVerifier vs Clearout : un vérificateur pour gros volumes face à un outil avec recherche intégrée. Prix jusqu'à 1${K}000${K}000 emails, catch-all et Giggal.ai.`,
  ogTitle: 'MillionVerifier vs Clearout : vérificateur pour gros volumes ou suite tout-en-un',
  intro: `MillionVerifier se concentre sur une seule tâche : vérifier de grosses listes d'emails à un tarif bas par crédit. Clearout associe son vérificateur d'emails à un outil de recherche d'emails et à une validation des numéros de téléphone. Les crédits n'expirent jamais sur aucun des deux outils. Cette page MillionVerifier vs Clearout compare les tarifs à trois volumes, les résultats catch-all, les crédits gratuits et les fonctions en plus.`,
  giggalTop: `MillionVerifier et Clearout n'annoncent pas de vérification derrière les passerelles. Giggal.ai vérifie les adresses derrière 15 passerelles citées par leur nom, dont Proofpoint et Mimecast, à 9,90 $ les 10${K}000.`,
  sections: [
    {
      heading: 'Ce que font MillionVerifier et Clearout',
      paragraphs: [
        `MillionVerifier est un vérificateur pur conçu pour les gros volumes. Un million de contrôles coûte 449 $. L'entreprise est certifiée ISO 27001.`,
        `Clearout est une suite plus large. En plus de la vérification, il comprend un outil de recherche d'emails et une validation des numéros de téléphone. Il a aussi une longue liste d'intégrations et une API bien documentée.`,
        `Si vous avez seulement besoin de nettoyer des listes, MillionVerifier reste sur cette seule tâche. Si vous construisez aussi des listes, Clearout couvre la recherche et la vérification dans un seul compte.`,
      ],
    },
    {
      heading: 'MillionVerifier vs Clearout sur les résultats catch-all',
      paragraphs: [
        `Les serveurs catch-all acceptent toutes les adresses du domaine. Un contrôle normal ne peut donc pas confirmer la personne derrière l'adresse.`,
        `MillionVerifier fait passer ces adresses par son Catch-All Verifier. Cette étape en résout 30 à 40${NB}% et renvoie le reste en Risky. Dans un test de LeadMagic de février 2026, il en a résolu 5${NB}%. LeadMagic vend un vérificateur concurrent, donc c'est un test d'éditeur.`,
        `Clearout renvoie les adresses catch-all avec leur propre statut Catch-All. Il les marque comme risquées et ne confirme pas la boîte. La page [alternative à Clearout](/clearout-alternative) montre comment Giggal.ai traite ces lignes.`,
      ],
      giggalEdgeLabel: 'Ce que Giggal.ai renvoie sur le catch-all.',
      giggalEdge: `Giggal.ai donne à chaque adresse catch-all un résultat distribuable ou non distribuable. Le contrôle coûte 1 crédit, comme pour toute autre adresse.`,
    },
    {
      heading: 'Tarifs de MillionVerifier vs Clearout',
      paragraphs: [
        `MillionVerifier affiche 39 $ pour 10${K}000 emails, 149 $ pour 100${K}000 et 449 $ pour 1${K}000${K}000. Son plus petit pack est de 10${K}000 crédits.`,
        `Clearout affiche 65 $ pour 10${K}000 emails, 400 $ pour 100${K}000 et 1${K}400 $ pour 1${K}000${K}000. Son pack d'entrée est de 5${K}000 crédits pour 40 $.`,
        `Aucun des deux outils ne facture les résultats inconnus. MillionVerifier ne facture pas non plus les lignes risquées et catch-all.`,
      ],
      giggalEdgeLabel: 'Les mêmes volumes sur Giggal.ai.',
      giggalEdge: `Giggal.ai coûte 9,90 $ pour 10${K}000, 76 $ pour 100${K}000 et 680 $ pour 1${K}000${K}000. Vous payez une fois par pack, sans abonnement.`,
    },
    {
      heading: 'Crédits gratuits et expiration : MillionVerifier et Clearout',
      paragraphs: [
        `Les deux outils donnent 100 crédits gratuits aux nouveaux utilisateurs. Les crédits payants n'expirent jamais sur aucun des deux, et les crédits Clearout sont reportés.`,
        `MillionVerifier annonce plus de 99${NB}% de précision et propose un remboursement si le taux de hard bounce dépasse 4${NB}%. Clearout annonce 99${NB}% de précision et propose la revérification gratuite. Ce sont des chiffres annoncés par les éditeurs, pas des résultats indépendants.`,
      ],
      giggalEdgeLabel: 'Tester sur Giggal.ai.',
      giggalEdge: `Giggal.ai vous donne 1${K}000 crédits gratuits pour démarrer et ne demande pas de carte. Ils fonctionnent sur un import en masse, donc vous pouvez tester un vrai échantillon.`,
    },
    {
      heading: "MillionVerifier ou Clearout : quel vérificateur d'emails convient à votre liste",
      paragraphs: [
        `Choisissez MillionVerifier quand vous vérifiez de très grosses listes et voulez un tarif bas à 1${K}000${K}000 emails.`,
        `Choisissez Clearout quand vous devez aussi trouver des adresses ou valider des numéros de téléphone. Garder ces tâches dans un seul outil évite un second compte.`,
        `Quand votre liste existe déjà et doit seulement être vérifiée, un simple vérificateur suffit. Comparez alors comment chaque outil signale les lignes catch-all et celles derrière une passerelle.`,
      ],
    },
  ],
  faqs: [
    {
      q: 'MillionVerifier ou Clearout : lequel est meilleur pour les grosses listes ?',
      a: `À 1${K}000${K}000 emails, MillionVerifier affiche 449 $ et Clearout 1${K}400 $. Giggal.ai affiche 680 $. Comparez aussi les résultats catch-all, car chaque outil les signale différemment.`,
    },
    {
      q: `Combien MillionVerifier et Clearout facturent-ils pour 100${K}000 emails ?`,
      a: `MillionVerifier affiche 149 $ pour 100${K}000 emails. Clearout affiche 400 $. Giggal.ai affiche 76 $ pour ce volume.`,
    },
    {
      q: 'Clearout trouve-t-il des adresses email en plus de les vérifier ?',
      a: `Oui. Clearout comprend un outil de recherche d'emails et une validation des numéros de téléphone à côté de son vérificateur. MillionVerifier est un vérificateur pur.`,
    },
    {
      q: 'Comment MillionVerifier et Clearout signalent-ils les emails catch-all ?',
      a: `MillionVerifier en résout 30 à 40${NB}% avec son Catch-All Verifier et marque le reste Risky. Clearout les renvoie avec un statut Catch-All et ne les confirme pas.`,
    },
    {
      q: 'Les crédits MillionVerifier ou Clearout expirent-ils ?',
      a: `Non. Les crédits payants n'expirent jamais, ni sur MillionVerifier ni sur Clearout. Les crédits Giggal.ai n'expirent pas non plus.`,
    },
    {
      q: 'Puis-je vérifier ma liste gratuitement sur Giggal.ai ?',
      a: `Oui. Vous recevez 1${K}000 crédits gratuits sans carte, utilisables sur un import en masse. Importez un échantillon de votre liste MillionVerifier ou Clearout et comparez les résultats.`,
    },
  ],
}

export default content
