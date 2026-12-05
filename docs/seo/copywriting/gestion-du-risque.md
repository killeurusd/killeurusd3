---
statut: "Proposition à relire"
url: "/blog/gestion-du-risque-la-variable-que-tu-controles"
mot_cle_principal: "gestion du risque en trading"
titre_seo: "Gestion du risque en trading et taille de position | KilleurUSD"
meta_description: "Apprends à calculer une taille de position en démo et à distinguer le risque prévu de la perte réelle. Exemple chiffré, stop loss et effet de levier."
---

# Gestion du risque en trading et taille de position

Avant un ordre, trois chiffres comptent : l’écart jusqu’au seuil prévu, la taille de la position et les frais. Dans l’exemple ci-dessous, un écart d’un point à l’exécution fait passer la perte de 30 à 37 unités monétaires.

La gestion du risque commence avant l’ordre. Écris ce qui invaliderait ton scénario, estime la perte jusqu’à ce niveau et vérifie la taille compatible avec ta limite. Le montant calculé constitue un repère pour décider. L’exécution et les frais peuvent modifier le résultat.

## Que faut-il déterminer avant de simuler un ordre ?

- **Le seuil d’invalidation.** Indique le prix auquel ton hypothèse cesse de tenir dans cet exercice.
- **La perte théorique retenue.** Fixe une limite pour cette position et tiens compte des autres positions déjà ouvertes.
- **La taille et les frais.** Vérifie combien représente un point de variation pour chaque unité de position, puis ajoute l’estimation des coûts.

Le *money management* englobe ces décisions de taille, d’exposition et de limites de séance. Pour les noter avant d’agir, utilise le [modèle de plan de trading](plan-de-trading.md). [Calcul de taille de position — CME Group](https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size)

## Exemple de calcul de taille de position

Dans une simulation fictive, l’entrée est à 100 et le seuil d’invalidation à 96. L’exercice suppose qu’un point de variation vaut une unité monétaire pour chaque unité de position et que les frais de l’aller-retour sont estimés à 2 unités monétaires pour les tailles comparées. La limite de perte théorique choisie pour l’exercice est 30.

| Taille simulée | Perte si la sortie se fait à 96 | Total avec les frais estimés |
|---|---:|---:|
| 6 unités | 24 | 26 |
| 7 unités | 28 | 30 |
| 8 unités | 32 | 34 |

Sept unités atteignent exactement la limite dans cette simulation. Si l’ordre est exécuté à 95, la même position perd 35 unités avant frais, soit 37 avec les frais supposés. Le contrat, le pas de taille et les frais réels déterminent les calculs à faire pour un instrument donné.

### Du risque prévu à la perte constatée

| Même position de 7 unités | Sortie prévue à 96 | Sortie simulée à 95 |
|---|---:|---:|
| Perte sur le prix | 28 | 35 |
| Frais supposés | 2 | 2 |
| Total | **30** | **37** |

L’écart de **7** vient du point supplémentaire perdu sur chacune des sept unités.

### Checklist avant une décision en démo

- J’ai écrit le prix d’entrée envisagé et le niveau d’invalidation.
- J’ai vérifié la valeur d’un point, la taille et les frais de l’exercice.
- J’ai comparé le total à ma limite et vérifié ce qui changerait si la sortie s’écartait du seuil.

## Stop loss, take profit et effet de levier

Un *stop loss* ordinaire déclenche un ordre lorsque son seuil est atteint selon les règles du produit. Il peut être exécuté ailleurs que prévu. Un *take profit* prévoit une clôture si certaines conditions de prix sont atteintes. Vérifie le type d’ordre proposé et ses conditions d’exécution. [Ordres stop sur actions — Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15)

Avec l’effet de levier, la variation de prix s’applique à une exposition supérieure à la marge mobilisée. Une petite variation du cours peut donc peser fortement sur cette marge. Regarde le nominal de la position, les frais et les conditions de clôture du produit. [Effet de levier et risques des CFD — AMF](https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/produits-complexes/cfd)

## L’exercice à refaire en démo

Sur un ticket fictif, note le prix d’entrée, le seuil du stop et la valeur d’un point. Calcule la perte théorique pour deux tailles. Change ensuite le prix de sortie d’un point dans ton calcul et compare les résultats. Dans ton [journal de trading](journal-de-trading-gratuit.md), garde deux champs distincts pour le risque prévu et le résultat constaté.

## Questions fréquentes

### Dois-je changer le stop pour augmenter la taille ?

Dans cet exercice, le seuil découle du scénario. Si la taille disponible dépasse ta limite au seuil retenu, tu peux réduire l’exposition ou rester en observation.

### Existe-t-il un pourcentage de risque adapté à tout le monde ?

La limite dépend du produit, du capital exposé et de la situation de la personne. Les chiffres de cette page servent uniquement à vérifier un calcul en simulation.

## Revoir ta règle de risque

Apporte un exemple où le risque à l’entrée ou la taille de position t’a posé problème. Au premier appel, tu peux expliquer à Rayane ce que tu souhaites mieux comprendre. **Prendre rendez-vous pour un appel**

<!-- Intégration. Conserver l’URL de l’article et associer le bouton à la destination validée. -->
