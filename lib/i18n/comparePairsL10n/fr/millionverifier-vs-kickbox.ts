// fr millionverifier-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
// French typography: narrow no-break space in thousands (10 000), no-break space
// before the percent sign (5 %).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: 'MillionVerifier vs Kickbox : tarifs et catch-all | Giggal.ai',
  metaDescription: `MillionVerifier vs Kickbox : prix en masse jusqu'à 1${K}000${K}000 emails, catch-all, garantie sur les rebonds, crédits gratuits et API. Avec Giggal.ai.`,
  ogTitle: 'MillionVerifier vs Kickbox : prix au volume ou API pour développeurs',
  intro: `MillionVerifier est un vérificateur d'emails pour gros volumes, avec un tarif affiché bas et une garantie sur les rebonds. Kickbox est un vérificateur pensé d'abord pour les développeurs, avec une API en temps réel et un score Sendex. Les deux vendent des crédits ponctuels et ne facturent pas les résultats inconnus. Cette page MillionVerifier vs Kickbox compare le prix, le traitement du catch-all, les crédits gratuits et les règles des crédits.`,
  giggalTop: `Ni MillionVerifier ni Kickbox n'annonce de vérification derrière les secure email gateways. Giggal.ai vérifie derrière 15 passerelles citées par leur nom et renvoie distribuable ou non distribuable sur les adresses catch-all, pour 1 crédit chacune.`,
  sections: [
    {
      heading: 'MillionVerifier vise le volume, Kickbox vise les développeurs',
      paragraphs: [
        `MillionVerifier vend la vérification à un tarif publié bas, 449 $ pour un million d'emails. Il est certifié ISO 27001. Il annonce une précision de 99${NB}% ou plus, et c'est son propre chiffre.`,
        `Kickbox a un autre objectif. Son endpoint en temps réel et sa documentation sont conçus pour les développeurs. Chaque adresse reçoit un score Sendex, et les intégrations couvrent SendGrid, Mailchimp et ActiveCampaign.`,
        `Kickbox ne publie pas de chiffre de précision, donc il n'y a aucun chiffre d'éditeur à comparer avec celui de MillionVerifier.`,
      ],
    },
    {
      heading: 'MillionVerifier vs Kickbox sur les adresses catch-all',
      paragraphs: [
        `Un serveur catch-all accepte le courrier pour toutes les adresses de son domaine. On ne peut donc pas savoir si la vraie boîte existe.`,
        `MillionVerifier a un Catch-All Verifier à part. Selon sa description, il résout environ 30 à 40${NB}% de ces adresses et marque le reste Risky. Il ne facture pas les résultats risqués ou catch-all.`,
        `Dans le test de LeadMagic de février 2026, MillionVerifier a résolu 5${NB}% des adresses catch-all, le chiffre le plus bas mesuré. LeadMagic vend un vérificateur concurrent, donc c'est un test d'éditeur.`,
        `Kickbox signale ces adresses avec un champ accept_all et ne les résout pas. Aucun des deux éditeurs n'annonce de vérification derrière les passerelles.`,
      ],
      giggalEdgeLabel: 'Giggal.ai sur le catch-all et les passerelles.',
      giggalEdge: `Giggal.ai renvoie distribuable ou non distribuable sur les adresses catch-all à 1 crédit chacune. Il vérifie derrière 15 passerelles citées par leur nom, dont Barracuda et Mimecast.`,
    },
    {
      heading: 'Tarifs de MillionVerifier vs Kickbox',
      paragraphs: [
        `MillionVerifier coûte 39 $ pour 10${K}000 emails, 149 $ pour 100${K}000 et 449 $ pour un million. Son plus petit pack est celui de 10${K}000.`,
        `Kickbox affiche 70 $ à 10${K}000 emails, 500 $ à 100${K}000 et 2${K}999 $ à un million. Vous pouvez démarrer avec 500 emails pour 5 $.`,
        `Les résultats inconnus sont gratuits sur les deux outils. MillionVerifier ne facture pas non plus les résultats risqués et catch-all.`,
      ],
      giggalEdgeLabel: 'Prix de Giggal.ai.',
      giggalEdge: `Giggal.ai facture 9,90 $ pour 10${K}000 emails, 76 $ pour 100${K}000 et 680 $ pour 1${K}000${K}000. Les adresses catch-all reçoivent un vrai résultat, au même prix de 1 crédit.`,
    },
    {
      heading: 'Crédits gratuits, expiration et garantie sur les rebonds de MillionVerifier',
      paragraphs: [
        `MillionVerifier donne 100 crédits gratuits, et ses crédits n'expirent jamais. Kickbox offre 100 vérifications gratuites aux nouveaux utilisateurs.`,
        `Kickbox n'a pas de règle publiée sur l'expiration des crédits. MillionVerifier propose une garantie de remboursement si votre taux de hard bounce dépasse 4${NB}%.`,
      ],
      giggalEdgeLabel: 'Crédits gratuits de Giggal.ai.',
      giggalEdge: `Giggal.ai donne 1${K}000 crédits gratuits sans carte, utilisables sur un import en masse. Les crédits n'expirent jamais.`,
    },
    {
      heading: 'MillionVerifier ou Kickbox : lequel choisir',
      paragraphs: [
        `Choisissez MillionVerifier si vous vérifiez de grosses listes et que le prix par email compte le plus pour vous.`,
        `Choisissez Kickbox si vos développeurs ont besoin d'une API en temps réel documentée et d'un score pour chaque adresse.`,
        `Pour les listes B2B, regardez la part d'adresses que chaque outil renvoie en Risky ou accept-all. La page [alternative à MillionVerifier](/millionverifier-alternative) explique comment cette part change le coût par contact utilisable.`,
      ],
    },
  ],
  faqs: [
    {
      q: 'MillionVerifier est-il meilleur que Kickbox ?',
      a: `Ils servent des acheteurs différents. MillionVerifier affiche 449 $ pour un million d'emails et propose une garantie sur les rebonds. Kickbox affiche 2${K}999 $ pour un million et se concentre sur son API pour développeurs.`,
    },
    {
      q: `Combien coûtent MillionVerifier et Kickbox pour 10${K}000 emails ?`,
      a: `MillionVerifier coûte 39 $ et Kickbox 70 $ pour 10${K}000 emails. Giggal.ai coûte 9,90 $.`,
    },
    {
      q: 'Comment MillionVerifier et Kickbox traitent-ils les emails catch-all ?',
      a: `MillionVerifier utilise un Catch-All Verifier, tandis que Kickbox signale ces adresses avec un champ accept_all. Dans un test de LeadMagic, un éditeur concurrent, MillionVerifier a résolu 5${NB}% des adresses catch-all.`,
    },
    {
      q: 'MillionVerifier ou Kickbox facturent-ils les résultats inconnus ?',
      a: `Aucun des deux ne facture les résultats inconnus. MillionVerifier ne facture pas non plus les résultats risqués ou catch-all.`,
    },
    {
      q: 'Les crédits MillionVerifier et Kickbox expirent-ils ?',
      a: `Les crédits MillionVerifier n'expirent jamais. Pour Kickbox, aucune règle d'expiration n'est publiée. Les crédits Giggal.ai n'expirent jamais.`,
    },
    {
      q: `Puis-je essayer Giggal.ai gratuitement sur 1${K}000 emails ?`,
      a: `Oui. Giggal.ai donne 1${K}000 crédits gratuits sans carte, utilisables sur un import en masse. Importez un échantillon B2B et comparez ses résultats catch-all avec MillionVerifier ou Kickbox.`,
    },
  ],
}

export default content
