import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// French additions to the email verification API page (December 2026 update).
// Merged over the fr block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the fr block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API de vérification d’email pour les plateformes et les fournisseurs de données',
  platformsIntro:
    'Certaines équipes envoient des millions d’adresses via l’API : fournisseurs de données B2B, bases de leads, plateformes SaaS et agences qui vérifient des listes pour leurs clients. Voici ce que l’API de vérification d’email propose à ce volume.',
  platformsCards: [
    {
      title: 'Tâches en masse à gros volume',
      body: 'Une tâche en masse contient jusqu’à 50 000 adresses. Une clé API standard peut créer 30 tâches en masse toutes les 15 minutes, soit jusqu’à 1,5 million d’adresses sur chaque période.',
    },
    {
      title: 'Limites de débit plus élevées sur demande',
      body: 'La limite générale est de 300 requêtes toutes les 15 minutes par compte. Pour les comptes à gros volume, nous relevons cette limite sur votre compte. Votre code ne change pas.',
    },
    {
      title: 'Vérifiez les données avant de les vendre',
      body: 'Les fournisseurs de données peuvent vérifier les fiches avant chaque livraison ou mise à jour. Les contacts catch-all et derrière une passerelle reçoivent un résultat valide ou invalide. Les acheteurs ne reçoivent donc pas une masse de lignes risquées.',
    },
    {
      title: 'La vérification dans votre produit',
      body: 'Les plateformes SaaS peuvent appeler l’API de vérification d’email depuis leur backend quand les utilisateurs importent des contacts ou s’inscrivent. Chaque résultat revient en JSON, avec un statut, un score et des indicateurs.',
    },
    {
      title: 'Prix par volume',
      body: 'Un pack de 1 000 000 de crédits coûte 680 $. Avec l’abonnement annuel, le même volume mensuel coûte 408 $ par mois. Au-delà de 1 million de crédits par mois, nous proposons un prix sur mesure.',
    },
    {
      title: 'Revente et marque blanche sur accord',
      body: 'Nos conditions n’autorisent pas la revente de la vérification sans autorisation. Si vous voulez la revendre ou la proposer sous votre propre marque, contactez-nous d’abord et nous convenons des conditions ensemble.',
    },
  ],
  platformsNote: 'Obtenez des prix par volume, des limites plus élevées et un pool d’IP de vérification dédié sur la page [vérification d’email entreprise](/enterprise).',

  faqs: [
    {
      q: 'Existe-t-il une API de vérification d’email gratuite ?',
      a: 'Oui. Chaque nouveau compte reçoit 1 000 crédits gratuits dès l’inscription, sans carte bancaire. Vous pouvez créer une clé API dans votre tableau de bord et envoyer vos premières requêtes tout de suite. Les crédits gratuits n’expirent jamais et donnent accès à tous les endpoints, y compris la vérification complète des boîtes mail et la résolution catch-all approfondie.',
    },
    {
      q: 'Comment l’API vérifie-t-elle une adresse sans envoyer d’email ?',
      a: 'L’API vérifie si la boîte mail existe. Elle fait des requêtes DNS et MX, se connecte au serveur de messagerie de destination et contrôle si la boîte mail précise existe et peut recevoir du courrier. La connexion est fermée proprement avant l’envoi de tout message. Votre destinataire ne reçoit donc aucun email.',
    },
    {
      q: 'Comment les adresses catch-all sont-elles traitées ?',
      a: 'Sur les domaines catch-all, un serveur de messagerie standard indique que toutes les adresses sont acceptées. Les outils ordinaires renvoient alors « risqué » ou « inconnu ». Giggal vérifie si la boîte mail existe et renvoie un résultat valide ou invalide avec un catch_all_score de 0 à 100. Vous évitez ainsi de supprimer de vrais contacts.',
    },
    {
      q: 'Que signifie « inconnu », et est-ce facturé ?',
      a: 'Le statut « inconnu » apparaît quand le serveur de messagerie de destination ne donne pas de réponse claire dans notre délai, en général à cause d’un greylisting strict ou d’une panne temporaire du serveur. Les réponses non concluantes ne sont jamais facturées : les crédits de toute vérification qui renvoie le statut inconnu sont remboursés automatiquement sur votre solde.',
    },
    {
      q: 'Combien d’emails puis-je vérifier par requête ?',
      a: 'Une requête unitaire vérifie un email de façon synchrone et renvoie directement une réponse JSON. Pour les listes, notre endpoint en masse accepte jusqu’à 50 000 adresses par tâche, de façon asynchrone. Vous suivez l’avancement de la tâche et récupérez les résultats paginés à la fin du traitement.',
    },
    {
      q: 'L’API de vérification d’email peut-elle traiter des millions d’emails ?',
      a: 'Oui. Envoyez-les en tâches en masse de 50 000 adresses maximum chacune. Une clé API standard peut créer 30 tâches en masse toutes les 15 minutes. Pour des volumes plus importants ou réguliers, nous relevons la limite de débit sur votre compte et nous proposons des prix par volume.',
    },
    {
      q: 'Puis-je vérifier des emails depuis Claude, ChatGPT ou Cursor ?',
      a: 'Oui. Giggal.ai héberge un serveur MCP (Model Context Protocol) distant officiel à l’adresse https://mcp.giggal.ai/mcp. Claude et ChatGPT se connectent au serveur hébergé via OAuth, sans clé API. Pour un usage local dans Cursor, VS Code et d’autres clients, vous pouvez configurer le serveur local giggal-mcp avec votre clé API et vérifier des adresses depuis votre éditeur.',
    },
    {
      q: 'Quelle est la différence entre une API de vérification d’email et une API de validation d’email ?',
      a: 'Une API de vérification d’email contrôle si une boîte mail existe vraiment. Elle échange directement avec les serveurs de messagerie de destination, vérifie les enregistrements DNS et résout les adresses catch-all dans les listes commerciales et les bases clients. Une API de validation d’email sert surtout aux contrôles en temps réel dans les formulaires d’inscription. Elle vérifie le format, repère les domaines jetables et bloque les faux comptes à l’envoi du formulaire. Pour protéger vos formulaires, découvrez notre API de validation d’email.',
    },
    {
      q: 'Que faut-il regarder dans une API de vérification d’email ?',
      a: 'Regardez trois points : une vraie résolution des catch-all, pour ne pas perdre jusqu’à 30 % de vos contacts B2B dans la catégorie « risqué » ; une facturation transparente qui rembourse automatiquement les résultats inconnus ; un prix clair par vérification, sans frais récurrents cachés ni minimum mensuel.',
    },
  ],
}
