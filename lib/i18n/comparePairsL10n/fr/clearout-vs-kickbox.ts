// fr clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
// French typography: narrow no-break space in thousands (10 000), no-break space
// before the percent sign (99 %).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '
const NB = ' '

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox : tarifs et catch-all comparés | Giggal.ai',
  metaDescription: `Clearout vs Kickbox : tarifs à 10${K}000, 100${K}000 et 1${K}000${K}000 emails, statut catch-all, crédits gratuits, expiration et outils en plus. Avec Giggal.ai.`,
  ogTitle: 'Clearout vs Kickbox : suite de vérification ou API pour développeurs',
  intro: `Clearout est un vérificateur d'emails livré avec un outil de recherche d'emails et une validation des numéros de téléphone. Kickbox est un vérificateur pur construit autour d'une API pour développeurs et de son score Sendex. Les deux vendent des crédits achetés une fois plutôt qu'un forfait mensuel. Cette page Clearout vs Kickbox compare les tarifs, les résultats catch-all, les crédits gratuits et les outils en plus de chacun.`,
  giggalTop: `Clearout renvoie un statut Catch-All et Kickbox active un signal accept_all, et aucun des deux n'annonce de vérification derrière les passerelles. Giggal.ai renvoie distribuable ou non distribuable sur ces adresses et vérifie derrière 15 passerelles citées par leur nom, dès 9,90 $ les 10${K}000.`,
  sections: [
    {
      heading: 'Clearout ajoute la recherche et le contrôle des téléphones, Kickbox reste sur la vérification',
      paragraphs: [
        `Clearout va au-delà du contrôle des emails. Il comprend aussi un outil de recherche d'emails et une validation des numéros de téléphone. Il a une longue liste d'intégrations et une API bien documentée.`,
        `Kickbox est un vérificateur pur. Il contrôle les adresses par une API en temps réel avec une documentation solide, et il ajoute un score de délivrabilité Sendex.`,
        `Clearout annonce 99${NB}% de précision et propose la revérification gratuite. Ce chiffre est celui de l'éditeur. Kickbox n'indique aucun chiffre de précision.`,
      ],
    },
    {
      heading: 'Comment Clearout et Kickbox signalent les adresses catch-all',
      paragraphs: [
        `Sur un domaine catch-all, le serveur accepte toutes les adresses. Un simple contrôle ne peut pas dire si la boîte nommée existe.`,
        `Clearout renvoie quatre statuts : Valid, Invalid, Catch-All et Unknown. Les résultats Catch-All sont marqués risqués, et la boîte n'est pas confirmée.`,
        `Kickbox renvoie un résultat de délivrabilité accompagné d'un champ accept_all. Quand ce signal est activé, la boîte n'est pas confirmée.`,
        `Aucun des deux outils n'annonce de vérification derrière les secure email gateways.`,
      ],
      giggalEdgeLabel: 'Le catch-all dans Giggal.ai.',
      giggalEdge: `Giggal.ai donne aux adresses catch-all un résultat distribuable ou non distribuable pour 1 crédit chacune. Il couvre aussi 15 passerelles citées par leur nom, comme Mimecast et Proofpoint.`,
    },
    {
      heading: 'Tarifs de Clearout vs Kickbox',
      paragraphs: [
        `Clearout fonctionne en paiement à l'usage, et son tarif baisse avec le volume. Il coûte 65 $ pour 10${K}000 emails, 400 $ pour 100${K}000 et 1${K}400 $ pour un million. Son premier pack est de 5${K}000 emails pour 40 $.`,
        `Kickbox vend des packs ponctuels à prix fixe : 70 $ pour 10${K}000 emails, 500 $ pour 100${K}000 et 2${K}999 $ pour 1${K}000${K}000. Un pack de 500 emails coûte 5 $.`,
        `Clearout et Kickbox ne facturent ni l'un ni l'autre les résultats Unknown.`,
      ],
      giggalEdgeLabel: 'Grille de prix de Giggal.ai.',
      giggalEdge: `Giggal.ai coûte 9,90 $ pour 10${K}000 emails, 76 $ pour 100${K}000 et 680 $ pour 1${K}000${K}000. Il n'y a ni abonnement ni frais mensuels.`,
    },
    {
      heading: 'Crédits gratuits et expiration : Clearout vs Kickbox',
      paragraphs: [
        `Clearout donne 100 crédits gratuits. Kickbox donne 100 vérifications gratuites, donc le montant de départ est le même.`,
        `Les crédits Clearout n'expirent jamais et sont reportés. Kickbox ne précise pas si ses crédits expirent.`,
      ],
      giggalEdgeLabel: 'Essayez Giggal.ai gratuitement.',
      giggalEdge: `Vous recevez 1${K}000 crédits gratuits sans carte, et ils fonctionnent sur un import en masse. Les crédits payants n'expirent jamais non plus.`,
    },
    {
      heading: 'Clearout ou Kickbox : lequel convient à votre équipe',
      paragraphs: [
        `Choisissez Clearout si vous voulez la recherche, la validation des téléphones et la vérification dans un seul compte.`,
        `Choisissez Kickbox si vos développeurs appelleront la vérification depuis votre application ou votre formulaire d'inscription.`,
        `Si vous avez déjà la liste et devez seulement la vérifier, un simple vérificateur suffit. La page [alternative à Kickbox](/kickbox-alternative) montre comment Giggal.ai traite les lignes accept-all.`,
      ],
    },
  ],
  faqs: [
    {
      q: 'Clearout est-il meilleur que Kickbox ?',
      a: `Clearout regroupe un outil de recherche d'emails et la validation des téléphones avec la vérification. Kickbox se concentre sur une API pour développeurs et le score Sendex. À 10${K}000 emails, Clearout coûte 65 $ et Kickbox 70 $.`,
    },
    {
      q: `Combien coûtent Clearout et Kickbox pour 1${K}000${K}000 emails ?`,
      a: `Clearout coûte 1${K}400 $ et Kickbox 2${K}999 $ pour un million d'emails. Giggal.ai coûte 680 $.`,
    },
    {
      q: 'Clearout ou Kickbox résolvent-ils les emails catch-all ?',
      a: `Aucun des deux ne confirme la boîte. Clearout renvoie un statut Catch-All marqué risqué. Kickbox active un signal accept_all.`,
    },
    {
      q: 'Les crédits Clearout et Kickbox expirent-ils ?',
      a: `Les crédits Clearout n'expirent pas, et ceux qui ne sont pas utilisés sont reportés. Kickbox n'a pas publié de règle d'expiration. Les crédits Giggal.ai n'expirent jamais.`,
    },
    {
      q: 'Combien de crédits gratuits donnent Clearout et Kickbox ?',
      a: `Clearout donne 100 crédits gratuits et Kickbox 100 vérifications gratuites. Giggal.ai en donne 1${K}000.`,
    },
    {
      q: 'Puis-je vérifier ma liste gratuitement sur Giggal.ai ?',
      a: `Oui. Giggal.ai donne 1${K}000 crédits gratuits sans carte, et ils fonctionnent sur un import en masse. Comparez ses résultats catch-all avec ce que Clearout ou Kickbox a renvoyé.`,
    },
  ],
}

export default content
