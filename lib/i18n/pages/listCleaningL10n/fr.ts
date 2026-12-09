import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// French additions to the email list cleaning page (December 2026 update).
// Merged over the fr block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the fr block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Service de vérification de liste email pour les grandes listes',
  largeParas: [
    'Chaque fichier importé peut contenir jusqu’à 50 000 adresses. Un compte standard peut mettre 2 fichiers en file d’attente à la fois, donc une liste de 500 000 contacts s’importe en 10 fichiers. Les résultats arrivent fichier par fichier, et vous pouvez télécharger chacun d’eux en CSV, Excel ou JSON.',
    'Pour les listes qui changent chaque jour, utilisez l’API plutôt que des fichiers. Une tâche en masse contient jusqu’à 50 000 adresses, et une clé API standard peut lancer 30 tâches en masse toutes les 15 minutes.',
    'À gros volume, le prix par adresse baisse. Un pack de 1 000 000 de crédits coûte 680 $. Avec l’abonnement annuel, le même volume mensuel coûte 408 $ par mois, soit environ 0,41 $ pour 1 000 emails.',
    'Vous nettoyez plus de 1 million d’emails par mois, ou vous gérez une agence ou une entreprise de données ? Nos offres de [vérification d’email entreprise](/enterprise) ajoutent des prix sur mesure selon le volume, des limites d’API plus élevées, plus de fichiers à la fois et un pool d’IP de vérification dédié.',
  ],

  chooseTitle: 'Comment choisir le meilleur service de nettoyage de liste email',
  chooseIntro:
    'Chaque service de nettoyage de liste email annonce une grande précision. Ces sept critères montrent les vraies différences. Testez deux ou trois services sur le même échantillon de votre propre liste avant d’acheter.',
  chooseCols: ['Ce qu’il faut vérifier', 'Pourquoi c’est important', 'Giggal.ai'],
  chooseRows: [
    ['Résultats catch-all', 'Dans les listes B2B, beaucoup d’adresses sont sur des domaines catch-all. Un service qui les marque comme risquées vous laisse deviner.', 'Valide ou invalide sur chaque adresse catch-all'],
    ['Résultats pour les adresses derrière une passerelle de messagerie sécurisée', 'Proofpoint, Mimecast et les passerelles similaires cachent la boîte mail. Beaucoup de services renvoient « inconnu » pour ces adresses.', 'Valide ou invalide, avec 15 passerelles détectées'],
    ['Prix par adresse à votre volume', 'Comparez le coût pour la taille réelle de votre liste, pas pour le plus petit pack.', 'De 0,0017 $ à 0,0007 $ par crédit'],
    ['Coût supplémentaire pour les adresses difficiles', 'Certains services facturent plus de crédits pour les contrôles catch-all.', '1 crédit pour chaque adresse'],
    ['Expiration des crédits', 'Des crédits qui expirent vous obligent à racheter pour la liste suivante.', 'Les crédits n’expirent jamais'],
    ['Taille et formats de fichier', 'Les grandes listes demandent de gros fichiers ou une API.', 'CSV ou Excel jusqu’à 50 000 adresses par fichier, plus une API'],
    ['Test gratuit', 'Vous devriez tester sur vos propres données avant de payer.', '1 000 crédits gratuits, sans carte'],
  ],

  removesRows: [
    {
      result: 'Invalide',
      meaning: 'La boîte mail ou le domaine n’existe pas. Un envoi vers cette adresse provoque un hard bounce.',
      action: 'Retirer',
    },
    {
      result: 'Jetable',
      meaning: 'Une boîte temporaire d’un service comme Mailinator ou 10MinuteMail. Elle disparaîtra bientôt.',
      action: 'Retirer',
    },
    {
      result: 'Générique',
      meaning: 'Une boîte partagée comme info@, sales@ ou support@. Elle appartient rarement à un vrai décideur.',
      action: 'Retirer pour la prospection, garder pour les listes de support',
    },
    {
      result: 'En double',
      meaning: 'La même adresse apparaît plusieurs fois.',
      action: 'Garder une seule copie',
    },
    {
      result: 'Catch-all, résolu',
      meaning: 'Le domaine accepte toutes les adresses. Giggal vérifie la boîte mail qui se trouve derrière.',
      action: 'Garder si valide, retirer si invalide',
    },
    {
      result: 'Messagerie gratuite',
      meaning: 'Une adresse personnelle Gmail, Outlook ou Yahoo, pas une adresse professionnelle.',
      action: 'Garder pour les listes B2C, revoir pour la prospection B2B',
    },
  ],

  faqs: [
    {
      q: 'Que fait un service de nettoyage de liste email ?',
      a: 'Il vérifie chaque adresse de votre liste et retire celles qui rebondiraient ou nuiraient à votre délivrabilité : les adresses invalides, jetables, en double et génériques. Giggal résout aussi les adresses catch-all en valide ou invalide, au lieu de les marquer comme risquées.',
    },
    {
      q: 'Combien coûte le nettoyage d’une liste email ?',
      a: 'Un crédit par adresse, contrôles catch-all compris. 10 000 adresses coûtent 9,90 $, et vos 1 000 premiers crédits sont gratuits. Les crédits n’expirent jamais.',
    },
    {
      q: 'Puis-je nettoyer ma liste email gratuitement ?',
      a: 'Oui, jusqu’à 1 000 adresses. Chaque nouveau compte reçoit 1 000 crédits gratuits, sans carte, et ils n’expirent jamais. Ensuite, 10 000 adresses coûtent 9,90 $.',
    },
    {
      q: 'Combien de temps prend le nettoyage d’une liste email ?',
      a: 'La plupart des listes sont prêtes en quelques minutes.',
    },
    {
      q: 'Mes contacts vont-ils recevoir un email ?',
      a: 'Non. Les contrôles échangent avec le serveur de messagerie du destinataire et s’arrêtent avant l’envoi de tout message. Vos contacts ne voient rien.',
    },
    {
      q: 'Que deviennent les adresses catch-all ?',
      a: 'Chacune est vérifiée et renvoyée comme valide ou invalide, pour le même crédit. Vous gardez les vrais contacts et retirez les adresses mortes.',
    },
    {
      q: 'Quels fichiers puis-je importer ?',
      a: 'CSV ou Excel, jusqu’à 50 000 adresses par fichier. Vous téléchargez la liste nettoyée au format CSV.',
    },
    {
      q: 'L’email scrubbing est-il la même chose que le nettoyage de liste email ?',
      a: 'Oui. Email scrubbing, nettoyage de liste et hygiène de liste email désignent le même travail : retirer les adresses qui ne recevront pas vos emails.',
    },
    {
      q: 'Pouvez-vous nettoyer une liste de 1 million d’emails ?',
      a: 'Oui. Importez-la en fichiers de 50 000 adresses maximum, ou envoyez-la via l’API en tâches en masse de la même taille. Pour plus de 1 million d’emails par mois, consultez nos offres entreprise pour les prix par volume et des limites plus élevées.',
    },
    {
      q: 'Quel est le meilleur service de nettoyage de liste email ?',
      a: 'Le meilleur est celui qui donne des résultats clairs sur votre propre liste, à un prix adapté à votre volume. Regardez comment il traite les adresses catch-all et les adresses derrière une passerelle, si les crédits expirent, et le coût pour la taille de votre liste. Testez ensuite deux ou trois services sur le même échantillon.',
    },
  ],
}
