# Roadmap de publication — KilleurUSD

> Source de vérité opérationnelle pour remettre le site complet en ligne.  
> Statut au 25 novembre 2026 : **répartition SEO validée, réécriture de l’accueil FR prête pour relecture**.  
> Règle : aucune mise en production sans validation des critères de la phase 7.

## 1. Objectif

Présenter une offre de coaching claire, précise et crédible, et rendre ses pages faciles à trouver via les moteurs de recherche et leurs réponses génératives. Les textes, les visuels et les pages légales forment le premier lot. L’action proposée au lancement reste la prise de rendez-vous téléphonique. La vente en ligne est reportée après le lancement.

## 2. État actuel

| Élément | État | Preuve / décision |
|---|---|---|
| Domaine public | Maintenance active | `proxy.ts` et `vercel.json` renvoient vers `public/maintenance.html`. |
| Code complet | Disponible localement | Les pages de contenu, les formulaires, le blog et les API sont disponibles. |
| Données légales factuelles | Intégrées localement | FR/EN : RAYSS RESEARCH LLC, adresse, Vercel et `killeurusd@gmail.com`. |
| Validation juridique | À faire | Relire les pages légales pour le coaching présenté et la collecte de données liée à la prise de rendez-vous. |
| Copywriting et SEO/GEO | Priorité numéro un | Première recherche et brouillon d’accueil disponibles. Réécriture complète à faire. |
| Photos et visuels | À sélectionner | Portrait du fondateur, graphiques annotés et illustrations utiles. |
| Demande de rendez-vous téléphonique | Intégrée en version B | « Rejoindre » ouvre le formulaire de coaching existant en français et en anglais. Le créneau est convenu après réception. |
| Paiement en ligne | Reporté | Stripe et le checkout relèvent d’une évolution après le lancement. |
| Cohorte | À confirmer si affichée | Le code local indique « 1er décembre », 5 places. |
| Analytics | À configurer | Dépend de `NEXT_PUBLIC_GA_ID` et du consentement. |
| Lint | En échec | 189 erreurs et 9 avertissements lors du contrôle du 22 novembre 2026. |

## 3. Roadmap priorisée

### Phase 1 — Copywriting, mots-clés, SEO et GEO

- [x] Consolider 50 requêtes hors marque dans neuf familles éditoriales, avec 48 estimations mensuelles positives dans au moins un marché. [Liste et chiffres par marché](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#sélection-de-50-mots-clés-hors-marque).
- [x] Valider la répartition des mots-clés par page et l’ordre des premiers contenus. [Répartition SEO](#répartition-des-mots-clés-par-page).
- [x] Préparer le protocole de recherche pour la francophonie, une liste d’idées à vérifier et un premier test d’intention. [Protocole et test](RECHERCHE_MOTS_CLES_FRANCOPHONIE.md) · [Brouillon d’accueil provisoire](MOTS_CLES_SEO_GEO.md).
- [x] Lancer un premier relevé des suggestions Google hors marque. 98 formulations distinctes obtenues avec 8 points de départ et 12 paramètres pays. [Relevé et premiers formats](RECHERCHE_MOTS_CLES_FRANCOPHONIE.md#premier-relevé-de-suggestions-google-hors-marque).
- [x] Mesurer un premier échantillon hors marque en France, au Canada et en Belgique, avec un test au Maroc, puis définir les priorités éditoriales provisoires. [Volumes, relevés Google et priorités](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md).
- [x] Étendre les volumes et relever la page Google pour « apprendre le trading » en Côte d’Ivoire, au Sénégal et au Cameroun. Ajouter « comment trader » et une fiche pratique PDF au brief du guide. [Complément du 23 novembre](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#complément-côte-divoire-sénégal-et-cameroun--23-novembre).
- [x] Comparer les formulations du guide principal dans Google Trends par marché et les confronter aux volumes et résultats Google. Titre recommandé « Comment trader quand on débute ? Le guide pas à pas ». Intégrer « apprendre le trading » dans l’introduction. [Comparaison et choix du titre](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#formulation-du-titre-du-guide-principal).
- [x] Évaluer les formulations Price Action à partir du relevé Google Trends mondial, des suggestions et des données locales disponibles. Titre recommandé « Price Action en trading : définition et graphique annoté ». [Résultats et couverture](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#formulation-du-titre-de-larticle-price-action).
- [x] Comparer les formulations du journal de trading et la demande pour Excel et PDF. Titre recommandé « Journal de trading gratuit : modèle Excel et fiche PDF ». [Relevés et choix des formats](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#titre-et-formats-du-journal-de-trading).
- [ ] Créer la page du journal de trading, un classeur Excel `.xlsx` avec un exemple rempli et une fiche PDF imprimable pour le bilan de séance.
- [x] Comparer les intentions de recherche sur l’analyse technique et la lecture de graphique. Prévoir deux pages, avec le guide « Analyse technique en trading : les bases pour débuter » en premier, puis le tutoriel « Comment lire un graphique de trading ? Un exemple pas à pas ». [Comparaison et proposition](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#analyse-technique-et-lecture-dun-graphique).
- [x] Évaluer « trading forex débutant ». Les résultats Google en français ont été relevés dans douze pays et la demande mensuelle a été chiffrée dans cinq. Un guide pédagogique dédié en français rejoint le plan éditorial. [Décision et données](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#trading-forex-débutant--23-novembre).
- [ ] Rédiger le guide Forex et le relier au guide principal d’initiation. Confirmer la présence du Forex dans le programme avant de le présenter dans l’offre de coaching.
- [ ] Compléter les volumes dans les marchés encore sans chiffres et élargir les relevés Google aux autres requêtes prioritaires avant de décider de pages régionales.
- [ ] Préciser le profil visé et le contenu réel du coaching. Confirmer ce que la personne travaille, ce que Rayane apporte et les éléments qui distinguent l’offre.
- [x] Préparer la première version complète de l’accueil FR autour du coaching individuel. [Texte de l’accueil](MOTS_CLES_SEO_GEO.md#accueil-fr--version-du-25-novembre-2026).
- [ ] Relire et intégrer la réécriture de l’accueil FR, vérifier le niveau d’entrée et les modalités avant publication.
- [ ] Aligner les textes FR et EN, les titres SEO, les descriptions, les titres de page et les données structurées sur l’offre présentée. Confirmer la durée, le tarif et les disponibilités si ces éléments sont affichés.
- [ ] Renforcer les articles sur le Price Action, la gestion du risque et la routine de trading. Ajouter des exemples originaux et relier chaque article à la partie pertinente de l’offre.
- [ ] Répondre directement aux questions sur le niveau requis, la méthode, le suivi et le premier appel. Identifier l’auteur des contenus et sourcer les chiffres.
- [ ] Relire les affirmations liées au trading. Présenter le caractère éducatif de l’offre et les risques de perte, et corriger les chiffres ou promesses insuffisamment étayés.

**Critère de sortie.** Un visiteur comprend dès le premier écran ce que propose KilleurUSD, à qui le coaching s’adresse et ce qu’il peut y travailler. Chaque page principale répond à une intention de recherche claire.

#### Répartition des mots-clés par page

Répartition validée le 25 novembre 2026 pour le site francophone. L’ordre 1 à 7 indique les premières pages à travailler. Le mot-clé principal guide le titre SEO et le titre visible. Les variantes alimentent les sections qui répondent à ces recherches. [Volumes estimés et limites par pays](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#classement-des-50-requêtes-par-volume-mensuel-estimé).

| Ordre | Page | Requête principale | Variantes et sujets à intégrer |
|---:|---|---|---|
| 1 | Accueil `/` | Coaching trading individuel | Coaching trading, mentorat trading, accompagnement personnalisé. Présenter le suivi et le premier appel. Le choix repose sur l’intention commerciale. Le volume de la formulation exacte reste à confirmer. |
| 2 | Guide débutant, à rédiger | Comment trader | Apprendre le trading dès l’introduction, trading débutant, c’est quoi le trading, compte démo. Couvrir la requête PDF si la fiche est disponible. |
| 3 | Téléchargement du journal, à créer | Journal de trading gratuit | Journal de trading, modèle Excel, fiche PDF gratuite, exemple rempli. |
| 4 | Article Price Action `/blog/mecanique-price-action-institutionnel` | Price Action en trading | Price action, price action trading, c’est quoi le price action, comprendre le price action, structure de marché et liquidité. |
| 5 | Guide Forex, à rédiger | Trading Forex débutant | Forex débutant, c’est quoi le Forex, comment trader le Forex, apprendre le Forex, pip et spread. |
| 6 | Guide d’analyse technique, à rédiger | Analyse technique en trading | Analyse technique trading, analyse graphique, supports et résistances, figures chartistes, limites de la méthode. |
| 7 | Tutoriel de lecture de graphique, à rédiger | Comment lire un graphique de trading | Bougies de trading, chandeliers japonais, lecture d’un chandelier et unités de temps. |
|  | Article Gestion du risque `/blog/gestion-du-risque-la-variable-que-tu-controles` | Gestion du risque en trading | Calcul de la taille de position, stop loss, take profit, money management, effet de levier. |
|  | Article Routine `/blog/routine-execution-impermeable` | Routine de trading | Checklist, préparation, exécution et revue du journal. |
|  | Ressource Plan de trading, à créer | Plan de trading | Exemple de plan, comment faire un plan, modèle PDF. |
|  | Article Psychologie, refonte de `/blog/pourquoi-90-pourcent-des-traders-echouent` | Psychologie du trading | FOMO trading dans un sous-titre, overtrading, revenge trading. |
|  | Blog `/blog` | Guides de trading KilleurUSD | Orienter les lecteurs vers les guides et ressources. |
|  | Vision `/vision` | Vision KilleurUSD | Présenter Rayane et la démarche pédagogique. |
|  | Contact `/contact` et Accès anciens élèves `/acces-anciens` | Contact KilleurUSD et accès anciens élèves KilleurUSD | Libellés de navigation et d’assistance. |
|  | Pages légales FR | Titres descriptifs | Mentions légales, confidentialité et conditions de vente. |

### Phase 2 — Photos, visuels et preuves

- [ ] Sélectionner un portrait réel de Rayane et les visuels utiles à l’accueil.
- [ ] Préparer un graphique annoté et, si disponible, un exemple de revue de journal anonymisé pour illustrer le déroulement du coaching.
- [ ] Sélectionner les couvertures et illustrations utiles aux articles prioritaires. Préparer les légendes, les textes alternatifs et les versions pour mobile.
- [ ] Vérifier l’authenticité, l’autorisation et le contexte des témoignages et des captures de résultats. Retirer les éléments non vérifiables.

**Critère de sortie.** Les visuels destinés à la publication sont choisis et prêts à intégrer. Les preuves commerciales sont vérifiées et contextualisées.

### Phase 3 — Pages légales et confidentialité

À préparer en parallèle du copywriting et des visuels.

- [x] Renseigner les coordonnées factuelles de l’exploitant et de l’hébergeur en FR/EN.
- [ ] Faire relire les pages légales pour la présentation du coaching et la prise de rendez-vous dans les pays ciblés.
- [ ] Confirmer les outils utilisés au lancement, notamment la réservation, Google Sheets, Gmail, le PDF et GA4 si retenu.
- [ ] Ajuster les informations de confidentialité et de cookies aux traitements réellement utilisés.

**Critère de sortie.** Les pages légales FR/EN correspondent au parcours public et aux outils du lancement.

### Phase 4 — Demande de rendez-vous téléphonique

- [x] Faire pointer « Rejoindre » et les anciens boutons d’achat vers le formulaire de demande d’appel en français et en anglais.
- [x] Retirer les écrans de paiement et de confirmation. Rediriger leurs anciennes URL vers les formulaires.
- [ ] Vérifier la réception des demandes FR et EN et le processus de rappel pour convenir d’un créneau.

**Critère de sortie.** Une demande d’appel est enregistrée depuis chaque langue. L’équipe peut recontacter la personne pour convenir d’un créneau.

### Phase 5 — Intégrations et qualité technique

- [ ] Fiabiliser les confirmations des formulaires. Vérifier sur un test la réception dans Google Sheets et l’envoi de l’e-mail avec le lien PDF.
- [ ] Configurer `NEXT_PUBLIC_GA_ID` si GA4 est retenu, vérifier le chargement après consentement et mesurer les actions utiles, dont les clics de réservation. Suivre les réservations confirmées via l’outil de réservation.
- [ ] Corriger les erreurs ESLint et valider le build de la version de lancement.
- [ ] Mesurer la performance mobile et les Core Web Vitals. Tester l’accessibilité, le clavier, les liens, les formulaires et le menu sur mobile, tablette et ordinateur.
- [ ] Décider si le contact anglais intégré à l’accueil suffit et si l’accès anciens élèves doit être proposé en anglais.
- [ ] Synchroniser `RESTE-A-FAIRE.md` avec la roadmap.

**Critère de sortie.** Build et lint passent. Les formulaires et le parcours principal sont vérifiés sur les tailles d’écran prévues.

### Phase 6 — Preview de release

- [ ] Créer une préproduction sans les règles de routage de maintenance dans `proxy.ts` et `vercel.json`.
- [ ] Tester sur cette préproduction le parcours accueil → « Rejoindre » → formulaire → confirmation de la demande, en FR et EN et sur mobile.
- [ ] Tester séparément les formulaires conservés et leurs confirmations.
- [ ] Vérifier les titres, les descriptions, les canonicals, les alternances FR/EN, les données structurées et les réponses de `robots.txt` et du sitemap. Confirmer les conditions d’indexation de la version publique.
- [ ] Confirmer qu’aucun secret, placeholder, URL de test ou donnée erronée n’est visible.

**Critère de sortie :** preview validée humainement et techniquement.

### Phase 7 — Publication contrôlée

- [ ] Valider explicitement la checklist des phases 1 à 6.
- [ ] Vérifier que les deux règles de maintenance sont désactivées dans la version approuvée.
- [ ] Déployer la version validée.
- [ ] Vérifier sur le domaine public le rendu, le parcours de rendez-vous, les formulaires, le mobile, `robots.txt`, le sitemap et les en-têtes.
- [ ] Suivre dans Search Console les premières impressions et les clics sur les requêtes génériques, par page et par pays.
- [ ] Consigner le commit, l’URL de déploiement et les résultats dans le journal ci-dessous.

**Critère de sortie :** le site complet répond publiquement et le parcours de conversion validé fonctionne réellement.

### Après le lancement — Paiement en ligne

Quand la vente en ligne sera retenue, définir le parcours d’achat et de livraison, configurer Stripe, vérifier le paiement côté serveur avant toute confirmation d’achat ou remise d’accès, puis tester le parcours en mode test. Revoir les CGV et les modalités de remboursement, de rétractation et d’accès au contenu pour ce parcours.

## 4. Décisions à ne pas prendre sans validation explicite

- Déployer ou modifier le domaine public.
- Effectuer un vrai achat / paiement, remboursement ou charge Stripe.
- Modifier des données ou secrets Vercel, Google ou Gmail.
- Afficher une date de cohorte, une rareté, une preuve client ou une promesse de résultat non confirmée.
- Déclarer les documents juridiques « conformes » sans revue professionnelle.

## 5. Journal d’exécution — append-only

> Ajouter les nouvelles entrées à la fin. Ne jamais modifier une entrée passée : en cas de correction, ajouter une nouvelle entrée qui la rectifie.

### 2026-09-13 — Audit initial et préparation publication

- **Action :** identification du projet local `C:\Users\Personnel\Desktop\Bureau\03_Projets_Code\site-KILLEURUSD\killeurusd`.
- **Constat :** le domaine public renvoie une page de maintenance ; le code du site complet est toujours présent.
- **Action :** audit du site complet et de la production publique.
- **Résultat :** code complet évalué à 64/100 (conditionnel) ; production maintenance évaluée à 34/100.
- **Bloqueurs relevés :** routage maintenance, cohorte obsolète, Stripe non confirmé, analytics non configuré, lint en échec, documents juridiques incomplets.
- **Action :** intégration des données factuelles dans les six pages juridiques FR/EN : RAYSS RESEARCH LLC, adresse de Reno, Vercel et `killeurusd@gmail.com`.
- **Vérification :** aucun placeholder juridique détecté dans les six pages modifiées ; `git diff --check` ne remonte pas de défaut d’espacement.
- **Limite :** `npm run lint` échoue avec 198 erreurs réparties dans l’application ; aucune publication n’a été effectuée.
- **Décision :** statut global maintenu à `A_CORRIGER` jusqu’à validation des phases 1 à 7.

### 2026-09-13 — Cohorte actualisée

- **Action :** date de cohorte mise à jour dans `app/_site/offer.ts`.
- **Valeur :** 1er décembre / December 1st ; nombre de places inchangé à 5.
- **Vérification :** cette source unique alimente les pages d’accueil, le bandeau et les checkouts FR/EN.

### 2026-09-13 — Inventaire de complétude des pages

- **Constat :** aucun Lorem ipsum, image cassée ou placeholder actif n’a été détecté dans les pages principales ou les six documents juridiques.
- **Éléments à compléter / décider :** photo réelle du fondateur ; pages anglaises Contact et Accès anciens élèves ; visuels éditoriaux additionnels pour le blog ; validation des témoignages et captures de résultats.
- **Documentation :** `RESTE-A-FAIRE.md` contient encore des tâches légales désormais réalisées et doit être synchronisé avec cette roadmap.

### 2026-11-22 — Lancement avec rendez-vous téléphonique

- Décision validée : le site sera lancé avec la prise de rendez-vous téléphonique de coaching comme action principale.
- Stripe, le checkout et le parcours de confirmation de paiement sont reportés après le lancement.
- La recette de publication porte sur la réservation d’un créneau et sa confirmation en français et en anglais.

### 2026-11-22 — Priorité au contenu, au référencement et aux visuels

- Le copywriting et la recherche de mots-clés SEO et GEO passent en phase 1 et commencent par l’accueil.
- La préparation des photos, des visuels et des pages légales fait partie du premier lot.
- Le rendez-vous téléphonique reste l’action proposée au lancement. Son intégration suit le travail sur le contenu.

### 2026-11-23 — Requêtes hors marque et guide Forex

- Les volumes et résultats Google pour « apprendre le trading » en Côte d’Ivoire, au Sénégal et au Cameroun ont affiné le brief du guide d’initiation. Il intègre « comment trader » et prévoit une fiche PDF pratique.
- Le relevé Google pour « trading forex débutant » a couvert douze pays. La demande chiffrée dans cinq pays et les résultats observés justifient un guide pédagogique dédié en français. [Relevé et décision](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#trading-forex-débutant--23-novembre).

### 2026-11-23 — Titre du guide principal

- Comparaison de quatre formulations dans Google Trends sur quinze marchés, complétée par les estimations mensuelles et sept relevés Google pour « comment trader ». « Comment trader quand on débute ? Le guide pas à pas » est le titre recommandé. [Résultats par marché](PRIORITES_SEO_HORS_MARQUE_2026-11-22.md#formulation-du-titre-du-guide-principal).

### 2026-11-25 — Répartition SEO et réécriture de l’accueil FR

- Répartition par page validée. L’accueil cible « coaching trading individuel ». Le guide débutant, le journal et le Price Action ouvrent la production éditoriale. [Répartition SEO](#répartition-des-mots-clés-par-page).
- Première version complète de l’accueil rédigée. Le premier écran présente le coaching et le parcours explique le rendez-vous téléphonique. Le texte est à relire avant intégration dans le site. [Texte de l’accueil](MOTS_CLES_SEO_GEO.md#accueil-fr--version-du-25-novembre-2026).

### Révision des Markdown après arbitrage copywriting

- L’[accueil révisé](copywriting/accueil.md) présente le coaching individuel avec l’exemple de séance et les trois piliers Lecture, Risque, Revue. La [page Vision](copywriting/vision.md) conserve son ouverture et prévoit un passage à écrire après confirmation d’un fait du parcours de Rayane.
- Les ressources et guides comportent des exemples, des repères visuels en Markdown et des liens de lecture supplémentaires. Les pages Contact et Accès anciens élèves proposent des formulaires simplifiés. Les pages juridiques comportent des points de relecture dans leurs notes internes.
- À préparer ou valider pour la publication : contenu final de l’offre, portrait, épisode biographique, preuves autorisées, fichiers Excel et PDF, destination de réservation, réception effective des formulaires et revue juridique. L’inscription et le paiement restent dans le lot prévu après le lancement.

### 2026-12-05 — Conservation des versions pour la revue finale

- Les deux versions de l’accueil FR sont consignées avec leurs noms permanents, leurs dossiers sources et leurs liens locaux individuels dans le [registre des versions](REGISTRE_VERSIONS_KILLEURUSD.md).
- Chaque nouvelle proposition aura sa propre entrée. Les versions seront conservées jusqu’à la revue finale des pages.


### 2026-12-05 — Roadmap de référence et branche de sauvegarde

- Ce fichier est la roadmap de référence de KilleurUSD. La copie historique dans le dossier du site principal est un état antérieur.
- Les deux versions sont repérées par le [registre des versions](REGISTRE_VERSIONS_KILLEURUSD.md). Les textes et les priorités SEO sont rangés dans [docs/seo](docs/seo/).
- La branche de sauvegarde est réservée à la revue. Le déploiement automatique Vercel est désactivé pour cette branche.

### 2026-12-05 — Vision & Fondateur FR

- Version B intégrée d’après le texte fourni. La page conserve sa carte fondateur, sa citation et sa mise en page. Elle présente Rayane, ajoute la section sur l’apprentissage et renvoie vers trois articles et le programme. Lors des prochaines intégrations, utiliser Rayane comme nom public et conserver la dénomination juridique dans les pages qui la nécessitent.
- Contrôles locaux effectués sur ordinateur, tablette et mobile. Texte, titres, métadonnées, sitemap et liens vérifiés. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Avant publication, valider la photo du fondateur, le parcours et la durée d’expérience, la transmission depuis 2019, la référence littéraire, la citation et les disponibilités de la cohorte.

### 2026-12-05 — Blog & Analyses FR

- Version B intégrée d’après le texte fourni. La grille conserve les quatre articles, leurs URL, leurs dates et leurs vignettes. Ajout de l’introduction, des quatre piliers pédagogiques et des deux liens de fin de page.
- Texte, hiérarchie des titres, métadonnées, sitemap et liens vérifiés en local. Rendu contrôlé sur ordinateur, tablette et mobile. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Ajouter les futures ressources après création et validation de chaque destination. Revoir les durées de lecture après réécriture des articles et confirmer les disponibilités de la cohorte avant publication.

### 2026-12-06 — Contact FR

- Version B avec nouvelle présentation, formulaire existant, réassurance, trois ressources et métadonnées SEO. L’écran de confirmation attend un retour d’enregistrement de l’API. Les coordonnées et les valeurs techniques existantes sont conservées.
- Le délai de 24 heures ouvrées et les quatre nouvelles valeurs de qualification sont en attente de confirmation. Vérifier la réception email, le compte Telegram, le stockage CRM et les automatisations sur un environnement autorisé avant publication. Contrôler aussi les traitements déclarés, les champs obligatoires et le consentement au regard de la procédure de contact réelle.
- Contrôles locaux effectués sur ordinateur, tablette et mobile. Validation des champs, consentement, indicatif au clavier, conservation des saisies après échec et confirmation après succès vérifiés avec réponses simulées.
- Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).

### 2026-12-06 — Article Price Action institutionnel FR

- Version B intégrée d’après le texte fourni. Date originale du 28 septembre 2023, graphiques et composant auteur conservés. Signature « Rayane », schéma des trois structures de marché, exemple hypothétique et nouveaux liens intégrés. Durée de lecture estimée à 6 minutes sur l’article et la carte du blog.
- Texte, deux visuels pédagogiques, liens, métadonnées et sitemap vérifiés en local sur quatre largeurs d’écran. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Avant publication, valider la cohérence des explications avec la méthode enseignée, le portrait et le bandeau de cohorte. Ajouter les liens vers l’analyse technique, le guide débutant et le plan de trading PDF après création et validation de ces ressources.

### 2026-12-06 — Article Gestion du risque FR

- Version B d’après le ZIP fourni. Texte, trois tableaux, trois schémas SVG, calculateur Forex et simulateur de drawdown intégrés. Date du 20 juin 2026 et signature Rayane. Titre, résumé et durée de 11 minutes synchronisés sur la carte du blog.
- Vérification locale des formules, des résultats des dix pertes et des huit seuils de drawdown, du calculateur (exemple, arrondi inférieur, valeurs invalides, devise, volume sous le minimum), des liens et du rendu à quatre largeurs. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Avant publication, valider les explications et illustrations avec la méthode enseignée, le portrait et les disponibilités de la cohorte. Ajouter les liens vers les futurs guides et outils une fois les destinations disponibles.

### 2026-12-06 — Article Routine de trading FR

- Version B d’après le ZIP fourni. Texte, schéma du cycle, frise des quatre étapes, checklist interactive de dix points et cinq questions de FAQ intégrés. Date du 15 septembre 2023 et signature Rayane. Titre, résumé et durée de 9 minutes synchronisés sur la carte du blog.
- Vérification locale du texte, de la copie des dix états, de la réinitialisation, de la FAQ au clavier, des liens, du sitemap et du rendu à quatre largeurs. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Avant publication, valider les durées indicatives et la checklist avec la méthode enseignée, ainsi que la présentation du coaching et les disponibilités de la cohorte. Ajouter les futurs liens vers le journal, le plan de trading PDF et le guide débutant après création de ces pages.

### 2026-12-06 — Article Psychologie du trading FR

- Version B d’après le ZIP fourni. Statistique non sourcée retirée du texte, URL et date du 12 octobre 2023 conservées. Signature Rayane, tableau, deux visuels, auto-évaluation locale et six FAQ intégrés. Titre, résumé et durée de 15 minutes synchronisés sur la carte du blog.
- Vérification locale du texte, de l’exemple fictif, des métadonnées, du sitemap, des liens et du rendu à quatre largeurs. Les cas de l’auto-évaluation, la copie, la réinitialisation et l’absence de requête liée aux réponses ont été testés. Les deux versions sont dans le [registre](REGISTRE_VERSIONS_KILLEURUSD.md).
- Avant publication, valider les explications, la citation et les observations avec la méthode enseignée, ainsi que la présentation du coaching et les disponibilités de la cohorte. Ajouter les liens des futures ressources après création des destinations.

### 2026-12-06 — Guide Apprendre le trading FR

- Nouvelle page B avec le texte du ZIP, sommaire de dix ancres, deux tableaux, visuels, dix FAQ et carte Blog de 16 minutes. Le parcours local compte vingt objectifs. Les deux dernières actions de la quatrième semaine partagent une case pour respecter les cinq objectifs par semaine. Les actions restent détaillées dans le texte.
- PDF gratuit A4 de douze pages et six liens cliquables, téléchargé en local sur ordinateur et mobile. Navigation, copie du bilan, progression, réinitialisation, rendu et sitemap vérifiés. [Registre](REGISTRE_VERSIONS_KILLEURUSD.md)
- Avant publication, valider l’attribution à Rayane et le contenu du guide, puis renseigner la date réelle. Ajouter les liens contextuels entrants sur les pages existantes après publication et les liens vers les pages 15 à 18 après leur création.

### 2026-12-06 — Guide Apprendre le Forex FR

- Nouvelle page B avec le texte du ZIP, sommaire de treize ancres, cinq tableaux, cinq schémas, deux calculateurs locaux et dix FAQ. Carte Blog de 16 minutes. La frise des sessions indique leur succession, sans horaires fixes.
- Métadonnées, canonical, sitemap et liens vers les ressources existantes vérifiés en local. Références externes contrôlées auprès de l’AMF, de REGAFI et de CME Group. [Registre](REGISTRE_VERSIONS_KILLEURUSD.md)
- Calculs de pips et de spread, devises de cotation, saisies invalides, réinitialisation et absence de transmission des saisies vérifiés dans le navigateur. Les treize ancres et le rendu sur quatre largeurs ont été testés.
- Avant publication, valider le contenu et l’attribution à Rayane et renseigner la date réelle. Ajouter les liens contextuels depuis les pages existantes après publication et les liens vers les pages 16 à 18 après création des destinations.


### 2026-12-06 — Guide Analyse technique FR

- Nouvelle page B avec le texte du ZIP, sommaire de seize ancres, cinq tableaux, 23 schémas répartis en huit ensembles, simulateur de chandeliers OHLC, quiz et dix FAQ. Carte ajoutée au blog. [Registre](REGISTRE_VERSIONS_KILLEURUSD.md)
- Vérification locale du rendu à quatre largeurs, du sommaire, de la FAQ au clavier, des schémas et des dix destinations internes disponibles. La nouvelle URL figure dans le sitemap de B et renvoie une 404 dans la version A.
- Avant publication, valider le contenu, l’attribution à Rayane et les huit questions et réponses rédigées à partir des thèmes du ZIP. Renseigner la date réelle. Ajouter les liens vers le journal et le plan de trading PDF quand ils seront disponibles, puis les liens contextuels entrants après publication.

### 2026-12-07 — Demande d’appel au lancement

- « Rejoindre » ouvre le formulaire de coaching sur `/contact#formulaire` en français et `/en#contact` en anglais. L’équipe propose un créneau après réception de la demande.
- Les anciennes URL de paiement et de confirmation redirigent temporairement vers le formulaire correspondant. Stripe reste prévu après le lancement.
- Sur l’aperçu local, clics et envois simulés vérifiés en français et en anglais à 390 et 1440 px, ainsi que les quatre redirections. La réception réelle reste à vérifier.
