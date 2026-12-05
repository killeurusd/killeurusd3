---
statut: "Proposition à relire"
url_proposee: "/blog/plan-de-trading"
mot_cle_principal: "plan de trading"
titre_seo: "Plan de trading, modèle et exemple rempli | KilleurUSD"
meta_description: "Rédige un plan de trading avec un modèle à remplir et un exemple en démo. Précise tes critères, tes limites de risque et ta revue de séance."
---

# Comment faire un plan de trading ? Modèle et exemple rempli

Ton plan dit « j’attends une confirmation ». Le prix accélère et tu dois décider sur le moment ce que « confirmation » veut dire. Tu peux régler ce problème avant la séance en écrivant une condition observable et le cas où tu resteras en observation.

## D’une règle vague à une règle vérifiable

| Règle vague | Règle vérifiable pour un exercice en démo |
|---|---|
| J’attends que le prix casse la zone. | Je relève la borne avant la séance et j’attends une clôture de 15 minutes strictement au-dessus de cette borne. |
| Je sors si le scénario ne tient plus. | J’écris le niveau d’invalidation avant la simulation et je précise le moment où je mettrai fin à l’exercice. |

Sur une capture, tu peux ensuite identifier le niveau, l’heure et la décision. Les mêmes critères te serviront à faire le bilan.

## Les décisions à prendre avant la séance

| Décision | Question à te poser |
|---|---|
| Marché et période | Quel instrument, quelle unité de temps et quel créneau vais-je observer ? |
| Configuration | Quel comportement observable du prix doit apparaître avant toute décision ? |
| Invalidation | Quel fait me fera abandonner mon hypothèse ? |
| Risque | Quelle perte théorique par position, quelle exposition totale et quelle limite de séance ai-je fixées pour l’exercice ? |
| Cas où j’attends | Dans quelles conditions vais-je rester en observation ? |
| Revue | Comment vérifierai-je après coup si j’ai appliqué mes règles ? |

Le plan distingue la limite retenue pour décider d’agir de la perte qui pourrait réellement survenir. Un stop ordinaire donne un seuil de déclenchement. Le prix d’exécution peut s’en écarter, particulièrement quand le marché bouge vite. Prévois aussi les frais. [Gestion du risque dans un plan — CME Group](https://www.cmegroup.com/education/courses/building-a-trade-plan/risk-management-and-your-trade-plan) · [Fonctionnement des ordres stop sur actions — Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15)

## Exemple de plan rempli pour une séance en démo

Cet exemple fictif sert à apprendre à écrire une règle et à la vérifier. Les seuils sont ceux de l’exercice.

| Rubrique | Exemple rempli |
|---|---|
| Instrument et période | Instrument A en simulation, graphique de 15 minutes. Je fixe une plage de 45 minutes avant d’ouvrir le graphique. |
| Contexte | Le cours a déjà réagi deux fois près d’une même zone. Je la marque avant la séance. |
| Condition | J’observe une clôture au-dessus de la zone et je conserve une capture de la bougie clôturée. |
| Invalidation avant décision | Si la bougie échoue à clôturer au-dessus de la zone, je reste en observation. |
| Risque et sortie | Une seule position de démo au maximum. Avant de la simuler, j’écris où mon scénario serait invalidé et comment je clôturerais la position à la fin de la fenêtre prévue. |
| Revue | Je note l’heure de la décision et je vérifie si j’ai bien attendu la clôture. |

Pour illustrer le calcul de taille, suppose que l’exercice fixe une perte théorique de 12 unités monétaires, frais estimés compris. Si l’écart entre le prix d’entrée simulé et le seuil du stop représente 3 unités monétaires par unité de position et que les frais de la position sont estimés à 2, une taille de 3 unités donne un risque théorique de 3 × 3 + 2 = 11. Une taille de 4 donnerait 14 dans les mêmes hypothèses. Si le produit impose des tailles minimales ou des frais variables, utilise les valeurs du ticket de simulation. [Calcul de la taille de position — CME Group](https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size)

## Modèle de plan de trading à recopier

| À renseigner | Ton plan |
|---|---|
| Date ou version | |
| Instrument, unité de temps, créneau | |
| Configuration que j’observe | |
| Condition que j’attends avant de décider | |
| Ce qui invalide mon hypothèse | |
| Règles de sortie de la position | |
| Perte théorique maximale par position et limite de séance | |
| Exposition maximale et frais à vérifier | |
| Cas où je reste en observation | |
| Capture ou chiffres à conserver pour la revue | |

**Télécharger le modèle de plan de trading en PDF**

<!-- Intégration. Afficher le bouton et un aperçu du modèle quand le PDF a été généré et vérifié. Le tableau ci-dessus constitue le contenu du modèle. -->

## Comment tester ton plan ?

Utilise la même version sur plusieurs séances de démo. Après chaque séance, compte les occasions où tes critères s’appliquaient et celles où tu les as respectés. Si la règle est trop vague pour que tu puisses la vérifier sur une capture, reformule-la. Si elle est claire et que tu l’as enfreinte, note le contexte et choisis un exercice ciblé. Conserve tes observations dans le [journal de trading](journal-de-trading-gratuit.md).

## Questions fréquentes

### Un plan de trading peut-il tenir sur une page ?

Oui. Commence par le modèle ci-dessus et ajoute une règle quand elle change une décision. Ton plan doit rester rapide à relire pendant la préparation.

### Quelle différence entre un plan et une stratégie de trading ?

Une stratégie décrit la configuration que tu veux tester et les conditions de décision. Le plan l’inscrit dans ta pratique, avec des horaires, des limites de risque, des cas où tu restes en observation et une routine de revue.

### Quand modifier une règle ?

Modifie-la pendant ta revue, à partir d’exemples documentés. Change un élément à la fois et date la nouvelle version pour comparer les exercices dans des conditions lisibles.

## Faire le point sur tes règles

Apporte la règle telle qu’elle est écrite et une capture où tu as hésité. Au premier appel avec Rayane, tu peux expliquer ce qui t’a fait changer de décision et voir quel exercice pourrait clarifier ton plan. **Prendre rendez-vous pour un appel**

Pour continuer, utilise la [routine de trading](routine-de-trading.md) afin de savoir quand relire chaque règle ou reprends l’[exercice de gestion du risque](gestion-du-risque.md).

<!-- Intégration. Relier le CTA à la destination validée. Activer les liens quand leurs routes sont accessibles. -->
