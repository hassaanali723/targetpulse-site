---
title: "Meilleure API de vérification d'email en 2026 : 11 API comparées sur le prix, les limites et les catch-all"
seoTitle: "Meilleure API de vérification d'email : 11 comparées"
description: "Comparez 11 API de vérification d'email : prix pour 1 000 vérifications, limites de débit, taille des lots, catch-all et inconnus, d'après leur documentation."
slug: meilleure-api-verification-email
date: 2026-12-10
updated: 2026-12-10
keyword: meilleure API de vérification d'email
image: /blog/covers/fr/meilleure-api-verification-email.webp
imageAlt: "Couverture du comparatif de la meilleure API de vérification d'email : 11 API, de 0,45 $ à 3,20 $ pour 1 000 vérifications à 1 million, faits vérifiés en décembre 2026"
cta: "Testez l'API de vérification d'email de Giggal.ai avec 1 000 crédits gratuits"
---

La meilleure API de vérification d'email dépend de ce que vous y faites passer. Un formulaire d'inscription a besoin de vérifications unitaires rapides. Une équipe de cold email a besoin de réponses sur les adresses catch-all. Un fournisseur de données a besoin de limites de débit élevées et d'un prix bas sur des millions de vérifications. Aucune API ne gagne sur ces trois points à la fois.

Ce guide compare 11 API de vérification d'email sur les faits qu'un développeur ou un acheteur peut vérifier : le prix à 10 000, 100 000 et 1 million de vérifications, les limites de débit, la taille des lots, la façon dont les résultats en masse reviennent, les SDK, le traitement des catch-all et la facturation ou non des résultats inconnus. Chaque fait vient de la documentation API et de la page de tarifs de chaque fournisseur, lues les 9 et 10 décembre 2026.

Deux choses à savoir avant de lire. D'abord, Giggal.ai édite l'une de ces API, donc nous la listons aussi. Nous indiquons ses points faibles aussi clairement que ses points forts. Ensuite, nous n'avons pas fait de test de précision, et nous ne reprenons pas les annonces de précision des fournisseurs. Chaque fournisseur mesure la précision à sa façon, donc ces chiffres ne sont pas comparables. La dernière section explique comment tester la précision vous-même sur vos propres données.

## La meilleure API de vérification d'email pour chaque besoin

Ces choix viennent directement des tableaux ci-dessous. Chacun indique le fait sur lequel il repose.

- **Prix le plus bas à 10 000 et 100 000 vérifications :** Giggal.ai, à 9,90 $ et 76 $. Reoon suit à 11,90 $ et 116,40 $.
- **Prix le plus bas à 1 million de vérifications :** MillionVerifier, à 449 $. DeBounce est à 750 $ et Giggal.ai à 680 $.
- **Limite de débit publiée la plus haute :** ZeroBounce, à 80 000 requêtes toutes les 10 secondes sur son endpoint validate.
- **Le plus de SDK officiels :** ZeroBounce, avec des bibliothèques pour 13 langages et plateformes.
- **Le plus grand lot unique :** Kickbox, jusqu'à 1 million d'adresses par requête de lot.
- **Valid ou invalid sur les adresses catch-all :** Giggal.ai et BounceBan. BounceBan facture 1 crédit. Giggal.ai facture 1 crédit sur les vérifications unitaires, et 1 crédit de plus par adresse catch-all dans les tâches par lots. La plupart des autres API renvoient plutôt un statut catch-all ou risky.
- **Résultats en masse envoyés à votre serveur par callback :** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer et BounceBan. Avec les autres, vous devez interroger l'API pour obtenir les résultats (polling).

## Ce que fait une API de vérification d'email

Une API de vérification d'email contrôle si une adresse email peut recevoir du courrier. Votre code envoie une adresse, et l'API renvoie un statut comme valid, invalid ou unknown, plus des indicateurs qui décrivent l'adresse.

La vérification se fait par étapes. L'API vérifie d'abord la syntaxe. Puis elle consulte les enregistrements MX du domaine pour trouver son serveur de messagerie. Puis elle se connecte à ce serveur et demande si la boîte mail existe. Elle ferme la connexion avant l'envoi de tout email, donc la personne ne reçoit jamais rien.

La plupart des API proposent deux façons de les appeler :

- **Vérifications unitaires (en temps réel).** Vous envoyez une adresse et recevez le résultat dans la même réponse. Cela convient aux formulaires d'inscription, aux formulaires de capture de leads et aux imports CRM de quelques fiches.
- **Tâches en masse ou par lots.** Vous envoyez une liste en une seule requête. L'API la traite en arrière-plan, et vous récupérez les résultats plus tard. Cela convient au nettoyage de listes et aux gros imports.

## API de vérification d'email ou API de validation d'email

Les gens utilisent les deux noms pour la même chose. Les fournisseurs les mélangent aussi. ZeroBounce appelle son produit une « email validation API » (API de validation d'email), tandis que Kickbox appelle le même type de produit une « verification API » (API de vérification).

Quand on fait une différence, la voici. La validation désigne souvent des contrôles qui n'ont pas besoin du serveur de messagerie, comme la syntaxe, le domaine et la détection des domaines jetables. Ils sont rapides, donc ils conviennent aux formulaires. La vérification désigne le contrôle complet, y compris la connexion au serveur de messagerie pour confirmer que la boîte mail existe. Toutes les API de ce guide font le contrôle complet. Si votre besoin principal est de contrôler les adresses pendant que les utilisateurs les saisissent, consultez notre [API de validation d'email](/email-validation-api) pour les contrôles de formulaire.

## Comment choisir une API de vérification d'email : 9 points à comparer

### 1. Les statuts de résultat

Chaque API renvoie un statut principal. Les noms diffèrent. Kickbox, Emailable, Bouncer et BounceBan utilisent deliverable, undeliverable, risky et unknown. ZeroBounce utilise valid, invalid, catch-all, unknown, spamtrap, abuse et do_not_mail. NeverBounce utilise valid, invalid, disposable, catchall et unknown.

Lisez la documentation de chaque statut avant d'écrire du code. Votre code a besoin d'une règle pour chacun : envoyer, supprimer ou vérifier de nouveau plus tard.

### 2. Le traitement des adresses catch-all

Un domaine catch-all accepte le courrier pour toutes les adresses, réelles ou non. Une vérification normale ne peut donc pas distinguer une vraie boîte mail d'une faute de frappe. La plupart des API renvoient pour ces adresses un statut comme catch-all, accept-all ou risky, et vous laissent la décision.

Cela compte surtout pour les listes B2B. Beaucoup de domaines d'entreprise fonctionnent en catch-all, donc une grande partie d'une liste commerciale peut revenir sans réponse claire. Certaines API vont plus loin : elles vérifient si la boîte mail existe, puis renvoient valid ou invalid. Vérifiez deux points dans la documentation : l'API renvoie-t-elle une réponse nette pour les adresses catch-all, et cela coûte-t-il plus cher ? Notre guide sur [ce qu'est une adresse email catch-all](/blog/what-is-a-catch-all-email-address) explique le mécanisme.

### 3. Les résultats inconnus coûtent-ils un crédit ?

Un résultat inconnu signifie que le serveur de messagerie n'a pas donné de réponse claire. La plupart des API de ce guide ne le facturent pas, ou remboursent le crédit. Quelques-unes ne le précisent pas. Si votre liste contient beaucoup de résultats inconnus, cela change votre coût réel par réponse utile.

### 4. Le prix à votre volume

Le prix pour 1 000 vérifications baisse quand vous achetez plus, et il baisse à un rythme différent chez chaque fournisseur. L'écart est grand. À 1 million de vérifications, les API de ce guide vont de 449 $ à 3 199 $. Comparez le prix au volume que vous utiliserez vraiment, pas le prix d'entrée.

### 5. Les limites de débit

Les limites de débit plafonnent le nombre de requêtes que vous pouvez envoyer dans une fenêtre de temps. Un formulaire d'inscription n'a besoin que de quelques requêtes par seconde. Une plateforme qui vérifie des millions de fiches par jour a besoin de beaucoup plus. Vérifiez séparément la limite des vérifications unitaires et celle des tâches par lots, car beaucoup d'API les fixent à part. Demandez si le fournisseur relève les limites pour les comptes à gros volume.

### 6. La taille des lots et le retour des résultats

Dans ce guide, les tailles de lot publiées vont de 50 000 à 1 million d'adresses par requête, et l'API de fichiers de ZeroBounce n'indique aucune limite. Les résultats reviennent de l'une de deux façons. Avec un callback (aussi appelé webhook), l'API envoie les résultats à une URL de votre serveur quand la tâche se termine. Avec le polling, votre code demande à l'API le statut de la tâche à quelques secondes d'intervalle, jusqu'à ce qu'elle soit terminée. Les callbacks demandent moins de code. Le polling ne demande aucune URL publique de votre côté.

### 7. Les SDK et l'authentification

Un SDK officiel vous évite d'écrire le code HTTP. ZeroBounce en liste 13. Plusieurs API n'en listent aucun, et vous les appelez comme de simples endpoints REST. Ce n'est pas difficile, mais vérifiez comment la clé API est envoyée. Certaines API la prennent dans la chaîne de requête de l'URL. Les clés placées dans les URL peuvent finir dans les logs du serveur, donc un en-tête est plus sûr.

### 8. Les crédits gratuits et un mode test

La plupart des fournisseurs donnent de 100 à 1 000 crédits gratuits. Certains proposent aussi une sandbox ou une clé de test qui ne consomme aucun crédit. Une clé de test vous permet de construire et de tester votre intégration sans payer chaque exécution.

### 9. Les crédits expirent-ils ?

La plupart des fournisseurs de ce guide indiquent que leurs crédits à l'usage n'expirent jamais. Les crédits NeverBounce expirent 12 mois après l'achat. Cela compte si vous achetez un gros pack pour obtenir un prix plus bas pour 1 000.

## Comparatif des prix des API de vérification d'email

Prix normaux à l'usage relevés sur la page de tarifs de chaque fournisseur, les 9 et 10 décembre 2026. Ce sont des packs de crédits achetés une seule fois, pas des abonnements mensuels. Les prix promotionnels limités dans le temps ne sont pas inclus.

| API | 10 000 vérifications | 100 000 vérifications | 1 000 000 vérifications | Pour 1 000 à 1 M | Plus petit achat |
|---|---|---|---|---|---|
| Giggal.ai | 9,90 $ | 76 $ | 680 $ | 0,68 $ | 3 000 crédits pour 5 $ |
| MillionVerifier | 39 $ | 149 $ | 449 $ | 0,45 $ | 10 000 crédits pour 39 $ |
| DeBounce | 25 $ | 135 $ | 750 $ | 0,75 $ | 5 000 crédits pour 15 $ |
| Reoon | 11,90 $ | 116,40 $ | 972 $ | 0,97 $ | 10 000 crédits pour 11,90 $ |
| Clearout | 65 $ | 400 $ | 1 400 $ | 1,40 $ | 5 000 crédits pour 40 $ |
| BounceBan | environ 40 $ | environ 300 $ | environ 1 700 $ | environ 1,70 $ | 10 000 crédits |
| Bouncer | 60 $ | 400 $ | 2 000 $ | 2,00 $ | 1 000 crédits pour 8 $ |
| Emailable | 60 $ | 420 $ | 2 100 $ | 2,10 $ | 5 000 crédits |
| NeverBounce | 50 $ | 400 $ | 2 500 $ | 2,50 $ | 1 000 crédits pour 8 $ |
| Kickbox | 70 $ | 500 $ | 2 999 $ | 3,00 $ | 500 crédits pour 5 $ |
| ZeroBounce | 129 $ | 649 $ | 3 199 $ | 3,20 $ | 2 000 crédits pour 39 $ |

BounceBan publie un prix par crédit pour chaque volume sur un curseur, donc ses totaux ci-dessus sont notre propre calcul à partir de ces tarifs. Clearout affiche ses prix avec la mention « onwards » (à partir de). Quand la documentation le précise, une vérification API standard coûte 1 crédit, comme dans l'application web du fournisseur.

## Comparatif du traitement des catch-all et de la facturation des inconnus

Ce tableau montre ce que chaque API renvoie pour une adresse catch-all et si vous payez les résultats inconnus, tel que l'indiquent la documentation et la page de tarifs de chaque fournisseur.

| API | Ce que l'API renvoie pour une adresse catch-all | Résultats inconnus |
|---|---|---|
| Giggal.ai | Valid ou invalid, avec un score catch-all de 0 à 100. Inclus dans le coût de 1 crédit des vérifications unitaires. Les tâches par lots vérifient les adresses catch-all dans une deuxième tâche, à 1 crédit chacune. | Remboursés |
| BounceBan | Vérifie par défaut les adresses catch-all et protégées par une passerelle, pour 1 crédit. Vous pouvez désactiver cette option, et ces adresses renvoient alors unknown pour 0 crédit. | Remboursés sur les vérifications en masse ; les vérifications unitaires coûtent 1 crédit |
| ZeroBounce | Un statut catch-all. Une option Verify+ distincte lance une deuxième phase sur les lignes catch-all des fichiers en masse ; son prix n'est pas indiqué dans la documentation. | Non facturés |
| Clearout | Un statut catch-all. Sa fonction Deep Verify peut indiquer si l'envoi est sûr (safe to send) par oui ou non, à 5 crédits pour un oui ou un non et 1 crédit pour risky. | Non facturés |
| MillionVerifier | Un résultat catch_all. Sa page d'accueil indique que la vérification des catch-all est incluse sans surcoût. | Remboursés |
| Kickbox | Risky, avec un indicateur accept_all | Non facturés |
| Emailable | Risky, avec un champ accept_all. Le contrôle accept-all est désactivé par défaut. | Remboursés à la fin du traitement de la liste |
| Bouncer | Risky, avec un champ acceptAll | Non facturés |
| NeverBounce | Un statut catchall | Non précisé |
| Reoon | Un statut catch_all, facturé 1 crédit | Remboursés |
| DeBounce | Une option gsuite détecte l'accept-all sur les domaines Google Workspace. Sa page de tarifs indique la validation des catch-all à 10 crédits par adresse. | Non précisé |

## Comparatif des limites de débit, des tâches par lots et des SDK

| API | Limite de débit publiée | Taille de lot | Résultats en masse | SDK officiels |
|---|---|---|---|---|
| ZeroBounce | 80 000 requêtes par 10 secondes sur validate | Aucune limite indiquée sur l'API de fichiers | Callback ou polling | 13, dont Python, JavaScript, Java, PHP, Go, C# et Ruby |
| Kickbox | 8 000 requêtes par minute, et 25 requêtes parallèles par IP | Jusqu'à 1 million d'adresses | Callback ou polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 par seconde sur verify, 5 par seconde sur batch | 50 000 adresses | Callback ou polling | Ruby, Node.js, Python, et une CLI |
| Bouncer | 1 000 par minute sur les vérifications en temps réel | 100 000 adresses | Callback ou polling | Java |
| BounceBan | 25 par seconde sur les vérifications unitaires, 3 par seconde en masse | Environ 500 000 adresses recommandées ; CSV jusqu'à 25 Mo | Webhooks ou polling | Aucun |
| NeverBounce | 10 tâches à la fois et 50 exécutions par jour ; limite par seconde non précisée | 25 Mo par requête | Callback ou polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 à 190 requêtes par minute, selon la taille du pack | Non précisée | Polling | Node.js |
| DeBounce | 5 appels à la fois | 200 000 adresses, une tâche en masse à la fois | Polling | Aucun indiqué |
| Reoon | 5 threads à la fois sur les vérifications unitaires | 50 000 adresses, une tâche à la fois | Polling | Aucun |
| MillionVerifier | Non précisée | Non précisée | Polling | Aucun |
| Giggal.ai | 300 requêtes par 15 minutes ; 30 tâches par lots par 15 minutes ; relevée par compte sur demande | 50 000 adresses | Polling | Aucun ; un serveur MCP, Zapier et n8n |

## Les 11 API de vérification d'email, une par une

### Giggal.ai

Giggal.ai est notre propre produit. Son [API de vérification d'email](/email-verification-api) a un endpoint pour les vérifications unitaires et un endpoint de lots qui accepte jusqu'à 50 000 adresses par tâche. Sur les adresses catch-all et protégées par une passerelle, elle vérifie si la boîte mail existe et renvoie valid ou invalid avec un score, au lieu d'un statut risky. Les résultats inconnus sont remboursés, et les crédits n'expirent jamais. Les nouveaux comptes reçoivent 1 000 crédits gratuits, sans carte.

Ses points faibles sont les limites de débit et l'outillage. La limite standard de 300 requêtes toutes les 15 minutes est la plus basse de ce guide. Elle est relevée par compte pour les gros volumes, mais il faut la demander. Il n'y a ni SDK officiel ni callback pour les lots, donc votre code interroge l'API pour obtenir les résultats. Les résultats des lots sont conservés 48 heures.

**Bon choix pour :** les listes B2B de vente et de cold email avec beaucoup d'adresses catch-all, et les acheteurs qui veulent un prix bas de 10 000 à 1 million de vérifications.

### ZeroBounce

ZeroBounce a la limite de débit publiée la plus haute et le plus de SDK de ce guide. Son endpoint unitaire accepte un timeout de 3 à 60 secondes. Son API de fichiers n'indique aucune limite de taille de liste et peut envoyer les résultats à une URL de callback. ZeroBounce renvoie catch-all comme un statut à part. Une option Verify+ vérifie les lignes catch-all dans une deuxième phase sur les fichiers en masse. Il ne facture pas les résultats inconnus. C'est aussi l'API la plus chère de ce guide à chaque volume comparé.

**Bon choix pour :** les équipes qui veulent une longue liste de SDK et de très gros volumes de requêtes, et qui peuvent les payer.

### NeverBounce

NeverBounce propose des vérifications unitaires et des tâches en masse avec une URL de callback, plus des SDK pour 7 langages. Sa documentation limite les comptes à 10 tâches à la fois et 50 exécutions par jour. Les adresses catch-all reviennent avec un statut catchall. Ses crédits expirent 12 mois après l'achat, ce qui est inhabituel dans ce groupe.

**Bon choix pour :** les équipes qui travaillent dans l'un des langages de ses SDK et utilisent leurs crédits en moins d'un an.

### Kickbox

Kickbox accepte jusqu'à 1 million d'adresses dans une seule requête de lot, le maximum de ce guide. Son endpoint unitaire a un timeout par défaut de 6 secondes, que vous pouvez porter à 30. Il renvoie les adresses catch-all en risky avec un indicateur accept_all. Les résultats inconnus ne consomment pas de crédits, et les clés sandbox permettent de tester sans en dépenser.

**Bon choix pour :** les grosses tâches par lots et les équipes qui veulent une sandbox gratuite pour leurs tests.

### Emailable

L'endpoint unitaire d'Emailable accepte un timeout de 2 à 10 secondes. Si la vérification n'est pas terminée à temps, il renvoie un code de statut qui vous indique de réessayer, donc votre formulaire ne reste pas bloqué. Les tâches par lots contiennent 50 000 adresses, et des lots plus grands sont disponibles pour les comptes entreprise. Le contrôle accept-all est désactivé par défaut parce qu'il ralentit les réponses. Les clés de test ne consomment aucun crédit, et les crédits n'expirent jamais.

**Bon choix pour :** les formulaires d'inscription où un temps de réponse rapide et prévisible compte le plus.

### MillionVerifier

MillionVerifier est l'API la moins chère de ce guide à 1 million de vérifications, à 449 $. Son endpoint unitaire accepte un timeout de 2 à 60 secondes. Les vérifications en masse passent par l'envoi d'un fichier CSV, et vous interrogez l'API pour obtenir le rapport. Il renvoie les adresses catch-all en catch_all. Il ne liste aucun SDK ni aucune limite de débit publiée.

**Bon choix pour :** le nettoyage de listes à gros volume, quand le prix pour 1 000 compte plus que l'outillage.

### Bouncer

Bouncer accepte des lots jusqu'à 100 000 adresses et peut envoyer les résultats à une URL de callback. Il recommande des lots de 1 000 à 10 000 adresses. Il renvoie les adresses catch-all en risky avec un champ acceptAll. Il ne facture pas les résultats inconnus, et une sandbox permet de tester gratuitement. Il liste un SDK Java.

**Bon choix pour :** le travail par lots de taille moyenne avec callbacks.

### Clearout

La limite de débit de Clearout augmente avec la taille du pack acheté, de 45 requêtes par minute sur un pack de 10 000 à 190 sur un pack de 1 million. Sa fonction Deep Verify peut indiquer si l'envoi est sûr (safe to send) par oui ou non sur les adresses catch-all, à 5 crédits pour une réponse nette. La limite de liste de Deep Verify est de 1 000 adresses par défaut. Il liste un SDK Node.js.

**Bon choix pour :** les équipes qui ont besoin de réponses nettes sur un ensemble plus réduit d'adresses catch-all et qui acceptent pour celles-ci un coût plus élevé par vérification.

### Reoon

Reoon a le deuxième prix le plus bas à 10 000 et 100 000 vérifications. Il a deux modes unitaires. Le quick mode (mode rapide) répond en moins d'une demi-seconde. Le power mode (mode complet) fait la vérification complète et peut prendre de quelques secondes à plus d'une minute. Les tâches par lots contiennent 50 000 adresses et s'exécutent l'une après l'autre. Les adresses catch-all reviennent en catch_all et coûtent 1 crédit. Son API en production nécessite d'abord un examen du compte.

**Bon choix pour :** les petits budgets, et les formulaires qui n'ont besoin que du quick mode, le plus rapide.

### DeBounce

DeBounce accepte des listes jusqu'à 200 000 adresses, mais n'exécute qu'une tâche en masse à la fois par compte. Les vérifications unitaires autorisent 5 appels simultanés. La validation des catch-all figure sur sa page de tarifs à 10 crédits par adresse. Sa documentation ne dit pas comment les résultats inconnus sont facturés.

**Bon choix pour :** des vérifications à bas coût sur des listes qui n'ont pas besoin de réponses sur les catch-all.

### BounceBan

BounceBan vérifie par défaut les adresses catch-all et protégées par une passerelle, au tarif normal de 1 crédit. Vous pouvez désactiver cela avec un seul paramètre, et ces adresses renvoient alors unknown sans frais. Son endpoint unitaire standard attend 15 secondes, puis passe à un résultat asynchrone. Il envoie les résultats par webhook ou vous laisse interroger l'API. Il n'a aucun SDK, et les crédits de test sont accordés sur demande par email.

**Bon choix pour :** les listes B2B avec beaucoup d'adresses catch-all, pour les équipes qui n'ont pas besoin de SDK.

## Quelle API de vérification d'email pour votre usage

### Formulaires d'inscription et de capture de leads

Il vous faut un endpoint unitaire rapide, avec un timeout que vous contrôlez. Un formulaire ne doit jamais attendre 30 secondes. Kickbox (6 secondes par défaut) et Emailable (2 à 10 secondes, avec un code pour réessayer) le documentent clairement. Vérifiez aussi la présence d'indicateurs pour les adresses jetables et les adresses génériques (role-based), afin de bloquer les adresses à usage unique.

### Cold email et listes de vente B2B

Il vous faut des réponses sur les adresses catch-all, car beaucoup de domaines d'entreprise sont en catch-all. Une API qui renvoie risky pour ces adresses vous laisse deviner, ou supprimer de vrais acheteurs. Comparez ce que chaque API renvoie pour les adresses catch-all et ce que cela coûte, avec le tableau des catch-all ci-dessus.

### Nettoyage de CRM et imports de données

Il vous faut des tâches par lots, et des résultats que vous pouvez rattacher à vos fiches. Un callback vous évite le code de polling. Vérifiez combien de temps les résultats sont conservés, pour que votre tâche de synchronisation puisse les récupérer à temps. Si votre CRM est HubSpot ou Salesforce, cherchez une intégration prête à l'emploi avant d'écrire du code.

### Fournisseurs de données et plateformes SaaS

Il vous faut des limites de débit élevées, de grands lots et un prix bas sur des millions de vérifications. Demandez par écrit des prix par volume et une limite de débit plus haute avant de développer. Si vous prévoyez de revendre les résultats ou de les afficher dans votre produit, vérifiez les conditions du fournisseur. Certains, dont nous, n'autorisent pas la revente sans accord. Pour les prix par volume et les limites plus hautes de Giggal.ai, consultez notre page [vérification d'email entreprise](/enterprise).

## Comment tester une API de vérification d'email avant de vous engager

Les annonces de précision des fournisseurs ne sont pas comparables, donc testez sur vos propres données.

1. **Inscrivez-vous pour obtenir des crédits gratuits** auprès de deux ou trois API des tableaux ci-dessus.
2. **Constituez une liste de test de 100 à 200 adresses** dont vous connaissez déjà la réponse. Prenez des adresses qui ont rebondi lors de campagnes passées, des adresses qui ont répondu, et un ensemble d'adresses sur des domaines d'entreprise que vous savez en catch-all. N'utilisez que des données que vous avez le droit de traiter.
3. **Passez la même liste dans chaque API.** Utilisez le même type d'appel qu'en production, unitaire ou par lots.
4. **Comptez les résultats.** Pour chaque API, comptez combien d'adresses connues comme bonnes sont revenues valid, combien de rebonds connus sont revenus invalid, et combien d'adresses sont revenues unknown, risky ou catch-all.
5. **Chronométrez les vérifications unitaires.** Notez la réponse la plus lente, pas seulement la moyenne. Un formulaire subit les réponses lentes.
6. **Vérifiez les crédits consommés.** Comparez les crédits dépensés au nombre de réponses utiles. Une API moins chère par crédit, mais qui renvoie beaucoup de résultats peu clairs, peut coûter plus cher par réponse utile.

## Questions fréquentes sur les API de vérification d'email

### Existe-t-il une API de vérification d'email gratuite ?

La plupart des API de ce guide donnent des crédits gratuits pour commencer, en général de 100 à 1 000. Giggal.ai donne 1 000 crédits gratuits, sans carte. Kickbox, Emailable et Bouncer proposent aussi des clés de test ou une sandbox qui ne consomment aucun crédit. Aucun fournisseur de ce guide ne propose de vérifications gratuites illimitées par l'API.

### Combien coûte une API de vérification d'email ?

À 10 000 vérifications, les API de ce guide coûtent de 9,90 $ à 129 $. À 1 million de vérifications, elles coûtent de 449 $ à 3 199 $, soit de 0,45 $ à 3,20 $ pour 1 000. La plupart facturent 1 crédit par adresse. Certaines facturent en plus les vérifications catch-all, et certaines ne facturent pas les résultats inconnus.

### Quelle est la vitesse d'une API de vérification d'email ?

Cela dépend du serveur de messagerie vérifié, pas seulement de l'API. La documentation de ZeroBounce indique qu'une vérification unitaire prend de 1 à 30 secondes. Le quick mode de Reoon répond en moins d'une demi-seconde, mais il saute la vérification complète de la boîte mail. Pour les formulaires, fixez un timeout et décidez quoi faire quand il expire.

### Une API de vérification d'email peut-elle vérifier les adresses catch-all ?

La plupart des API détectent les domaines catch-all et renvoient un statut catch-all, accept-all ou risky. Moins nombreuses sont celles qui vérifient la boîte mail elle-même et renvoient valid ou invalid. Dans ce guide, BounceBan le fait pour 1 crédit. Giggal.ai le fait pour 1 crédit sur les vérifications unitaires, et pour 1 crédit de plus par adresse catch-all dans les tâches par lots. Clearout le fait avec Deep Verify, à 5 crédits par réponse nette.

### La vérification d'email garantit-elle zéro rebond ?

Non. Une boîte mail peut être supprimée après votre vérification, et certains serveurs acceptent le courrier puis le renvoient en rebond plus tard. La vérification retire la plupart des mauvaises adresses avant l'envoi. Vérifiez de nouveau vos listes avant chaque gros envoi, car les adresses se dégradent avec le temps.

### Est-il sûr d'envoyer des adresses email à une API de vérification ?

Vous envoyez des données personnelles à une autre entreprise, donc vérifiez sa politique de confidentialité, l'endroit où elle traite les données et la durée pendant laquelle elle conserve les résultats. Au titre du RGPD, demandez si le fournisseur signe un accord de traitement des données. N'envoyez que les adresses à vérifier, et gardez votre clé API sur votre serveur, jamais dans le code du navigateur.
