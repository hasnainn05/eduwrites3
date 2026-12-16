import type { BlogArticle } from "@/lib/blog/types";

// Guides ajoutés en décembre 2026. Les liens vers d'autres guides s'écrivent
// "/blog/@<id>" et prennent l'adresse française (voir lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-length",
    slug: "combien-de-pages-pour-un-memoire",
    title: "Combien de pages pour un mémoire ? Longueur par niveau",
    description:
      "Nombre de pages et de mots d'un mémoire de licence, de master et d'une thèse, nombre de mots par page et répartition par chapitre.",
    body: `
Il n'existe pas de réponse unique : chaque université, chaque master et parfois chaque directeur de mémoire fixe sa propre consigne. Les longueurs restent pourtant assez prévisibles selon le niveau, et une fois le volume connu, vous pouvez planifier chaque partie. Le guide méthodologique de votre formation a toujours le dernier mot, y compris sur ce qui compte ou non dans la limite.

## Longueur habituelle selon le niveau

En France et dans les pays francophones, les fourchettes courantes sont :

- **Mémoire de licence ou rapport de recherche :** 20 à 40 pages, soit environ 6 000 à 12 000 mots
- **Mémoire de master (M1) :** 40 à 60 pages
- **Mémoire de master (M2) :** 60 à 100 pages, soit environ 15 000 à 30 000 mots
- **Thèse de doctorat :** 250 à 500 pages selon les disciplines

Les mémoires en sciences et en gestion sont souvent plus courts en texte mais riches en tableaux et en figures. En lettres, en histoire et en droit, ils sont généralement plus longs.

## Combien de mots tient une page ?

Une page standard en Times New Roman 12 avec des marges de 2,5 cm contient environ :

- **275 mots** en interligne double (2,0)
- **environ 410 mots** en interligne 1,5, l'interligne le plus courant en France
- **environ 550 mots** en interligne simple (1,0)

Les titres, tableaux, figures et citations longues réduisent le nombre de mots par page. Un mémoire de 60 pages en interligne 1,5 compte donc souvent entre 18 000 et 22 000 mots.

> **Conseil :** raisonnez en mots plutôt qu'en pages. Le nombre de mots ne change pas quand vous modifiez la police ou l'interligne.

## Répartir la longueur entre les parties

Pour un mémoire empirique, une répartition fréquente est :

1. Introduction : environ 10 %
2. Revue de littérature ou cadre théorique : 20 à 30 %
3. Méthodologie : 10 à 15 %
4. Résultats : 15 à 20 %
5. Discussion : 15 à 20 %
6. Conclusion : 5 à 10 %

Pour un mémoire de M2 de 70 pages, cela représente environ 7 pages d'introduction, 18 pages de cadre théorique, 9 pages de méthodologie, 12 pages de résultats, 14 pages de discussion et 5 pages de conclusion. Notre guide sur [le plan du mémoire chapitre par chapitre](/blog/@dissertation-structure) détaille le contenu de chaque partie.

## Qu'est-ce qui compte dans la longueur ?

La plupart des consignes comptent le texte de l'introduction à la conclusion, notes de bas de page comprises. Sont généralement exclus :

- la page de garde, les remerciements et le résumé
- le sommaire et les listes de tableaux et de figures
- la bibliographie
- les annexes

Si la consigne est muette, demandez à votre directeur de mémoire plutôt que de deviner.

## Peut-on dépasser la longueur demandée ?

Une marge de 10 % en plus ou en moins est souvent tolérée. Au-delà, le jury peut sanctionner un texte trop long ou trop mince. Si vous êtes trop long, supprimez les répétitions du cadre théorique et placez les données brutes en annexe. Si vous êtes trop court, approfondissez la discussion en comparant vos résultats à davantage d'études.

## Organiser son temps

L'écriture prend moins de temps que la lecture et l'analyse. Pour un mémoire de master, comptez environ un tiers du temps pour les lectures et la [problématique](/blog/@research-problem), un tiers pour la collecte et l'analyse des données, et un tiers pour la rédaction et la relecture. Gardez au moins une semaine à la fin pour la mise en page et [les normes bibliographiques](/blog/@citation-styles).

Pour être accompagné sur un mémoire complet ou un seul chapitre, notre [service de rédaction de mémoire](/services/dissertation) est facturé à la page, et vous voyez le prix pour votre longueur sur la [page des tarifs](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "comment-formuler-sa-these-dans-une-dissertation",
    title: "Comment formuler sa thèse dans une dissertation ou un essai",
    description:
      "Ce qu'est la thèse d'une dissertation ou d'un essai, comment la formuler en trois étapes, avec des exemples de thèses faibles et solides.",
    body: `
La thèse est la phrase, ou les deux phrases, de votre introduction qui disent exactement ce que votre devoir défend. Chaque partie qui suit doit la soutenir. Une thèse claire fait la différence entre un devoir qui s'éparpille et un devoir qui convainc, et c'est souvent la première chose que cherche le correcteur.

## Thèse, problématique et sujet

En France, on distingue :

- **le sujet :** la question ou la citation donnée par l'enseignant
- **la problématique :** la question précise que le sujet pose, souvent une tension ou un paradoxe
- **la thèse :** la réponse que vous défendez à cette problématique

Dans une dissertation dialectique, la thèse se construit au fil du plan, mais l'essai et le devoir argumentatif annoncent généralement leur position dès l'introduction.

## Ce qui fait une bonne thèse

Une thèse solide est :

- **discutable :** une personne raisonnable pourrait la contester. « Les réseaux sociaux sont populaires chez les adolescents » est un fait, pas une thèse.
- **précise :** elle nomme le sujet, votre position et, idéalement, vos principales raisons.
- **délimitée :** elle peut être démontrée dans le nombre de pages demandé.
- **bien placée :** en fin d'introduction, juste avant l'annonce du plan.

## Formuler sa thèse en trois étapes

### 1. Transformer le sujet en question

Si le sujet est « Le télétravail et la productivité », demandez-vous : *le télétravail rend-il les salariés plus ou moins productifs, et pourquoi ?*

### 2. Répondre en une phrase

Prenez position à partir de vos lectures : « Le télétravail augmente la productivité de la plupart des salariés du tertiaire. »

### 3. Ajouter les raisons et les limites

« Le télétravail augmente la productivité de la plupart des salariés du tertiaire, car il supprime les trajets et réduit les interruptions, à condition que les objectifs et la communication soient clairement définis. »

Cette version donne votre position, deux raisons et une nuance : vous avez déjà l'ossature de votre plan.

## Exemples : thèses faibles et thèses solides

**Essai argumentatif**

- Faible : « Il existe des arguments pour et contre une taxe sur le sucre. »
- Solide : « Une taxe sur les boissons sucrées est une mesure de santé publique efficace, car elle réduit leur consommation et finance la prévention, même si son effet sur l'obésité met des années à apparaître. »

**Commentaire ou analyse littéraire**

- Faible : « *Madame Bovary* parle de l'ennui. »
- Solide : « Dans *Madame Bovary*, Flaubert montre que l'ennui naît du décalage entre les rêves romanesques d'Emma et la réalité provinciale, décalage que le style indirect libre rend visible. »

## Les erreurs à éviter

- **Annoncer au lieu d'argumenter :** « Nous allons étudier... » donne le sujet, pas votre position.
- **Viser trop large :** « La technologie a changé la société » ne se démontre pas en dix pages.
- **Multiplier les raisons :** deux ou trois arguments principaux suffisent.
- **Changer d'avis en cours de route :** si votre réflexion évolue, réécrivez la thèse pour que l'introduction annonce bien la conclusion.

> **Conseil :** écrivez une thèse provisoire avant de commencer, puis reformulez-la une fois le devoir terminé.

## La place de la thèse dans l'introduction

L'introduction va du général au particulier : une accroche, le contexte, la problématique, la thèse et l'annonce du plan. Notre guide sur [comment faire une introduction de dissertation](/blog/@essay-introduction) montre cette structure avec un exemple complet.

Pour être aidé à construire votre argumentation, notre [service de rédaction de dissertation et d'essai](/services/essay) vous met en relation avec un rédacteur de votre discipline.
`,
  },
  {
    id: "methodology-chapter",
    slug: "comment-rediger-la-methodologie-memoire",
    title: "Comment rédiger la partie méthodologie d'un mémoire",
    description:
      "Ce que doit contenir la méthodologie d'un mémoire ou d'une thèse : approche, échantillon, collecte et analyse des données, éthique et limites.",
    body: `
La méthodologie explique comment vous avez répondu à votre problématique et pourquoi cette démarche était la bonne. Le jury la lit pour savoir s'il peut se fier à vos résultats : elle doit donc être précise, justifiée et honnête sur ses limites. Elle représente en général 10 à 15 % d'un mémoire.

## À quoi sert la méthodologie

Une bonne partie méthodologique permet au lecteur :

- de comprendre exactement ce que vous avez fait, avec assez de détails pour le refaire
- de voir pourquoi chaque choix correspond à votre question de recherche
- d'évaluer la fiabilité et la validité de vos résultats

Décrire ne suffit pas : les points viennent de la **justification** de vos choix, idéalement appuyée sur des ouvrages de méthodologie.

## Le plan de la partie méthodologie

### Approche et type d'étude

Commencez par la vue d'ensemble. Votre recherche est-elle qualitative, quantitative ou mixte ? S'agit-il d'une enquête par questionnaire, d'entretiens, d'une étude de cas, d'une observation ou d'une analyse de documents ? Expliquez pourquoi ce choix répond à votre problématique : une question sur des expériences ou des représentations appelle plutôt une démarche qualitative, une question de mesure ou de fréquence une démarche quantitative.

### Terrain, population et échantillon

Précisez qui ou quoi vous avez étudié et comment vous l'avez choisi :

- le terrain et la population étudiée
- la taille de l'échantillon et la méthode d'échantillonnage
- les critères d'inclusion et d'exclusion
- pour une recherche documentaire, les sources retenues et pourquoi

### Collecte des données

Décrivez vos outils et votre déroulé : le questionnaire, la grille d'entretien, le protocole d'observation ou les bases de données consultées, avec les dates et les conditions de collecte. Placez le questionnaire et la grille d'entretien en annexe.

### Analyse des données

Expliquez comment vous êtes passé des données brutes aux résultats. En quantitatif, nommez les tests statistiques et le logiciel (SPSS, R, Excel). En qualitatif, nommez la méthode, par exemple l'analyse thématique ou l'analyse de contenu, et le logiciel éventuel comme NVivo. Notre guide pour [choisir sa méthode d'analyse](/blog/@data-analysis-method) compare les options.

### Éthique

Consentement éclairé, anonymat, confidentialité, conservation des données et respect du RGPD : si votre étude implique des personnes, le jury attend cette partie.

### Limites

Toute méthode a ses faiblesses : petit échantillon, données déclaratives, terrain unique. Nommez-les et expliquez comment vous les avez limitées. Reconnaître les limites montre votre maturité scientifique.

## Conseils pour une méthodologie solide

- **Rédigez au passé composé** pour ce que vous avez fait : « Douze entretiens ont été menés. »
- **Reliez chaque choix à la problématique.**
- **Citez des ouvrages de méthodologie** pour appuyer vos choix.
- **Restez cohérent avec votre projet de recherche,** ou expliquez ce qui a changé.
- **Ne présentez pas encore les résultats :** ils ont leur propre partie.

> **Conseil :** rédigez une première version de la méthodologie avant la collecte des données. Cela vous oblige à prendre des décisions qui vous feraient perdre du temps plus tard.

## Le lien avec le reste du mémoire

Votre [revue de littérature](/blog/@literature-review) justifie souvent votre méthode : si les études précédentes reposent sur des questionnaires, des entretiens peuvent apporter un regard neuf. Votre projet de recherche contient en général une première version de cette partie ; notre guide sur [comment rédiger un projet de recherche](/blog/@research-proposal) est un bon point de départ.

Pour être accompagné sur la méthodologie ou sur tout votre travail, notre [service de rédaction de thèse](/services/thesis) avance chapitre par chapitre avec un rédacteur de votre discipline.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-ou-r-choisir-sa-methode-analyse",
    title: "SPSS, NVivo ou R ? Choisir sa méthode d'analyse de données",
    description:
      "Analyse quantitative ou qualitative, quels tests selon votre question de recherche, et quand utiliser SPSS, R, Stata, NVivo ou Excel pour votre mémoire.",
    body: `
Choisir comment analyser ses données est l'une des décisions les plus importantes d'un mémoire ou d'un article. La bonne méthode dépend de trois choses : votre question de recherche, le type de données dont vous disposez et les usages de votre discipline. Le logiciel vient en dernier : ce n'est qu'un outil au service de la méthode.

## Étape 1 : partir de la question de recherche

- Les questions de **mesure, de fréquence ou d'effet** (« combien ? », « est-ce que X influence Y ? ») appellent une analyse quantitative. Exemple : « Le tutorat en ligne améliore-t-il les notes aux examens ? »
- Les questions sur les **expériences, les représentations et les processus** appellent une analyse qualitative. Exemple : « Comment les étudiants de première année vivent-ils le tutorat en ligne ? »
- Si vous avez besoin des deux, une **méthode mixte** les combine, par exemple un questionnaire suivi d'entretiens.

## Étape 2 : adapter la méthode aux données

### Données quantitatives (chiffres)

- **Statistiques descriptives :** moyennes, médianes, fréquences et pourcentages pour décrire l'échantillon. Indispensables dans toute étude quantitative.
- **Comparer des groupes :** test t de Student pour deux groupes, ANOVA pour trois ou plus, ou tests non paramétriques comme Mann-Whitney si les données ne suivent pas une loi normale.
- **Relations entre variables :** corrélation (Pearson ou Spearman) et test du khi-deux pour les variables qualitatives.
- **Expliquer un résultat :** régression linéaire pour une variable continue, régression logistique pour une variable oui/non.
- **Mesurer des concepts :** fiabilité (alpha de Cronbach) et analyse factorielle pour les échelles de questionnaire.

### Données qualitatives (mots, images, observations)

- **Analyse thématique :** repérer les thèmes récurrents dans des entretiens ou des réponses ouvertes. Souple et largement acceptée.
- **Analyse de contenu :** catégoriser et compter systématiquement, par exemple dans des articles de presse.
- **Théorisation ancrée :** construire une théorie à partir des données par comparaison constante.
- **Analyse de discours ou de récit :** étudier finement le langage et les récits.

## Étape 3 : choisir le logiciel

- **SPSS :** statistiques en menus, très utilisé en psychologie, sciences de l'éducation, sciences infirmières et sciences sociales.
- **R :** gratuit et très puissant, idéal pour les modèles avancés et les graphiques, mais il faut coder.
- **Stata :** apprécié en économie, en santé publique et en épidémiologie.
- **Python :** pour les gros volumes de données, l'analyse de texte et l'apprentissage automatique.
- **Excel :** suffisant pour des statistiques descriptives et des graphiques dans un petit projet.
- **NVivo** (ou ATLAS.ti, MAXQDA) : pour coder des données qualitatives quand les entretiens sont nombreux.

> **Conseil :** utilisez le logiciel de votre laboratoire ou de votre directeur de mémoire. Il pourra vous aider, et le jury connaît ses résultats.

## Les erreurs fréquentes

- **Choisir un test sans vérifier ses conditions :** normalité, égalité des variances, taille des effectifs.
- **Multiplier les tests :** analysez ce qui répond à vos questions, pas tout ce que le logiciel permet.
- **Recopier les sorties sans les interpréter :** une valeur p ou une liste de codes n'est pas un résultat.
- **Un échantillon trop petit :** estimez la taille nécessaire avant de collecter les données.

## Présenter son analyse

Décrivez la méthode dans votre [partie méthodologie](/blog/@methodology-chapter), présentez les résultats avec des tableaux et des figures clairs, puis interprétez-les dans la discussion.

Si vos données sont collectées et que vous voulez qu'un expert réalise et rédige l'analyse, notre [service d'analyse de données](/services/data-analysis) couvre SPSS, R, Stata, Python, NVivo et Excel à prix fixe.
`,
  },
  {
    id: "reviewer-response",
    slug: "repondre-aux-commentaires-des-relecteurs",
    title: "Répondre aux commentaires des relecteurs (avec modèle)",
    description:
      "Comment rédiger la réponse aux relecteurs après une évaluation par les pairs : structure, ton, désaccords, et un modèle point par point.",
    body: `
Recevoir une décision de « révisions majeures » ou « mineures » est une bonne nouvelle : la revue souhaite publier votre article si vous répondez aux remarques des relecteurs. La manière de répondre compte presque autant que les modifications elles-mêmes. Une réponse claire, courtoise et point par point facilite l'acceptation par l'éditeur.

## Avant de commencer

- **Lisez les commentaires, puis attendez un jour.** La première réaction à une critique est rarement la meilleure base de réponse.
- **Classez les remarques :** corrections faciles, changements importants (nouvelle analyse, littérature supplémentaire) et points de désaccord.
- **Vérifiez le délai** et demandez une prolongation à l'éditeur dès que possible si nécessaire.
- **Lisez les consignes de resoumission :** beaucoup de revues demandent une version avec les modifications apparentes, une version propre et une lettre de réponse séparée.

## La structure de la lettre de réponse

1. **Un court message à l'éditeur :** remerciez l'éditeur et les relecteurs, et résumez les principales modifications en deux ou trois phrases.
2. **Une réponse point par point :** recopiez chaque commentaire en entier, puis votre réponse juste en dessous.
3. **Pour chaque modification, indiquez où elle se trouve :** page et lignes du manuscrit révisé, avec le nouveau texte cité s'il est court.

## Un modèle point par point

> **Relecteur 1, commentaire 3 :** « La taille de l'échantillon semble faible pour l'analyse de régression. »
>
> **Réponse :** Nous remercions le relecteur pour cette remarque. Nous avons ajouté une analyse de puissance (Méthodes, page 8, lignes 112 à 118), qui montre que notre échantillon de 184 participants offre une puissance de 80 % pour détecter un effet moyen. Nous avons également ajouté cette limite à la discussion (page 15, lignes 301 à 305).

Gardez ce schéma pour chaque commentaire : remercier, agir, localiser.

## Gérer un désaccord

Vous n'êtes pas obligé d'accepter chaque suggestion, mais vous devez répondre à chacune.

- **Argumentez avec des preuves,** des références ou des données, jamais avec de l'émotion.
- **Cherchez une solution partielle :** même en gardant votre approche, ajoutez une phrase qui la précise ou mentionne l'alternative.
- **Restez courtois :** « Nous nous permettons de ne pas partager cet avis, car... » fonctionne bien mieux que « Le relecteur a mal compris ».
- **Si deux relecteurs se contredisent,** expliquez quel conseil vous avez suivi et pourquoi.

## Les erreurs fréquentes

- Répondre de façon vague (« Nous avons tenu compte de cette remarque ») sans dire comment ni où.
- Modifier le manuscrit sans le signaler dans la lettre.
- Ignorer les petites remarques, comme les coquilles ou le format des références.
- Ajouter de nouvelles affirmations non demandées, qui peuvent provoquer un nouveau tour d'évaluation.

> **Conseil :** demandez à un coauteur de lire votre lettre comme s'il était le relecteur. Si une réponse le laisserait insatisfait, retravaillez-la.

## Après la resoumission

L'article repart généralement chez les mêmes relecteurs. Si votre révision est complète, beaucoup d'articles sont acceptés après un seul tour. En cas de refus, les commentaires restent précieux : utilisez-les pour renforcer l'article avant de le soumettre à une autre revue, en vérifiant ses [normes bibliographiques](/blog/@citation-styles) et ses consignes aux auteurs.

Notre [service de rédaction d'articles scientifiques pour publication](/services/research-publication) aide les chercheurs à préparer leurs manuscrits et leurs réponses aux relecteurs, avec un rédacteur titulaire d'un doctorat dans votre domaine.
`,
  },
  {
    id: "research-problem",
    slug: "memoire-comment-trouver-sa-problematique",
    title: "Mémoire : comment trouver sa problématique (avec exemples)",
    description:
      "Comment passer du sujet à la problématique d'un mémoire, étape par étape : trouver la question de recherche, la formuler, avec exemples et checklist.",
    body: `
Tout mémoire repose sur une problématique : la question précise, souvent née d'une tension ou d'un manque dans les connaissances, à laquelle votre recherche répond. Choisir un sujet est facile ; en tirer une problématique est plus difficile, et c'est l'étape qui conditionne tout le reste, du plan à la méthodologie. Voici comment faire.

## Sujet, problématique et question de recherche

Ces notions sont souvent confondues :

- **Le sujet :** le domaine général, par exemple *le télétravail*.
- **La problématique :** ce qui pose question dans ce sujet, ce qui reste flou, contradictoire ou peu étudié. Par exemple : *les études ne s'accordent pas sur l'effet du télétravail sur la carrière des jeunes salariés*.
- **La question de recherche :** la question précise que le mémoire traite, par exemple : *dans quelle mesure le télétravail influence-t-il les perspectives de promotion des salariés au cours de leurs trois premières années en entreprise ?*

En pratique, la problématique se formule souvent sous la forme de cette question centrale, accompagnée de deux ou trois sous-questions ou hypothèses.

## Étape 1 : choisir un sujet qui vous tiendra plusieurs mois

Choisissez un domaine qui vous intéresse, qui correspond à votre master et pour lequel il existe assez de sources et de données. Pensez aussi à votre terrain : stage, entreprise, association ou accès à des personnes à interroger.

## Étape 2 : lire pour repérer le manque

Lisez des articles de synthèse récents et les parties « limites » et « pistes de recherche » des études de votre domaine. Cherchez :

- des **résultats contradictoires** entre études
- des **publics, pays ou secteurs** peu étudiés, par exemple le contexte français
- des **évolutions récentes** (loi, technologie, crise) que les recherches plus anciennes ne couvrent pas
- des **méthodes** pas encore appliquées à la question

Notez chaque piste au fil de vos lectures. Notre guide sur [comment rédiger une revue de littérature](/blog/@literature-review) explique comment organiser ces lectures par thème.

## Étape 3 : rédiger le problème en un paragraphe

Un bon énoncé de problématique répond à trois questions :

1. Que sait-on déjà, ou quelle est la situation attendue ?
2. Quel est le manque, la tension ou la difficulté ?
3. Pourquoi est-ce important, et pour qui ?

**Exemple :** « Le télétravail s'est généralisé dans les entreprises de services depuis 2020. Les études montrent qu'il améliore la productivité, mais son effet sur les salariés en début de carrière reste discuté et repose surtout sur l'avis des managers. Sans le point de vue des jeunes salariés eux-mêmes, les entreprises risquent de concevoir des politiques qui freinent leur progression. »

## Étape 4 : formuler la question centrale

Une bonne problématique est :

- **claire et ciblée :** une question centrale, éventuellement déclinée en sous-questions
- **traitable :** vous pouvez réunir les données pour y répondre dans le temps et le nombre de pages prévus
- **ouverte :** elle ne se règle pas par oui ou par non
- **utile :** elle apporte quelque chose, même modeste, aux connaissances existantes

Les formulations « dans quelle mesure », « comment » et « pourquoi » fonctionnent généralement bien.

> **Conseil :** testez votre problématique en écrivant le titre de votre futur mémoire et la première phrase de sa conclusion. Si vous n'imaginez pas la forme de la réponse, la question est sans doute trop vague.

## Checklist avant le rendez-vous avec votre directeur

- Puis-je expliquer ma problématique en deux phrases ?
- Ai-je trouvé au moins cinq sources récentes qui montrent le manque ?
- La question est-elle assez restreinte pour la longueur demandée ? Voir [combien de pages pour un mémoire](/blog/@dissertation-length).
- Ai-je identifié les données nécessaires et la façon de les obtenir ?
- La question correspond-elle aux méthodes que je peux mettre en œuvre ?

Une fois la problématique claire, vous pouvez rédiger votre [projet de recherche](/blog/@research-proposal) et bâtir [le plan de votre mémoire](/blog/@dissertation-structure).

Si vous souhaitez être accompagné pour définir votre problématique ou rédiger votre mémoire, notre [service de rédaction de mémoire](/services/dissertation) vous met en relation avec un rédacteur de votre discipline.
`,
  },
  {
    id: "systematic-review",
    slug: "revue-de-litterature-ou-revue-systematique",
    title: "Revue de littérature ou revue systématique : quelle différence ?",
    description:
      "Les différences entre revue de littérature narrative et revue systématique, quand utiliser chacune, et les étapes d'une revue systématique avec PRISMA.",
    body: `
Une revue de littérature et une revue systématique résument toutes deux les recherches existantes, mais elles répondent à des besoins différents et suivent des méthodes très différentes. Savoir laquelle votre devoir ou votre mémoire exige vous fera gagner des semaines.

## La réponse courte

- Une **revue de littérature** (ou revue narrative) donne une vue d'ensemble de ce que l'on sait sur un sujet, organisée par thèmes et débats, pour situer votre propre recherche.
- Une **revue systématique** répond à une question précise en recherchant et en évaluant **toutes** les études pertinentes, selon une méthode définie à l'avance et reproductible.

## Les principales différences

- **Question :** large pour une revue de littérature ; étroite et ciblée pour une revue systématique, souvent formulée avec le modèle PICO (population, intervention, comparaison, résultat).
- **Recherche :** sélective pour une revue de littérature ; dans plusieurs bases de données avec une stratégie documentée pour une revue systématique.
- **Sélection :** les études les plus pertinentes d'un côté ; des critères d'inclusion et d'exclusion explicites de l'autre, souvent avec deux évaluateurs indépendants.
- **Évaluation de la qualité :** facultative dans une revue de littérature ; obligatoire dans une revue systématique, avec des grilles comme CASP ou des outils d'évaluation des biais.
- **Synthèse :** par thèmes d'un côté ; synthèse narrative structurée ou méta-analyse statistique de l'autre.
- **Reproductibilité :** faible pour une revue de littérature ; une revue systématique doit donner le même résultat si quelqu'un suit le même protocole.
- **Durée :** quelques semaines contre souvent plusieurs mois.

## Quand utiliser l'une ou l'autre

Choisissez une **revue de littérature** quand :

- c'est le chapitre ou le cadre théorique d'un mémoire qui introduit votre propre recherche
- votre sujet est large ou récent, avec des sources variées
- vous devez montrer le contexte théorique et le manque que votre étude comble

Choisissez une **revue systématique** quand :

- le mémoire est lui-même une revue, fréquent en sciences infirmières, médecine, santé publique et psychologie
- vous devez établir ce que disent les preuves sur une question précise, par exemple l'efficacité d'une intervention
- votre formation demande PRISMA ou un protocole

Il existe aussi des formes intermédiaires : la **revue de portée** (scoping review) cartographie systématiquement les recherches sur un sujet large sans évaluer leur qualité, et la **revue rapide** simplifie certaines étapes.

## Les étapes d'une revue systématique

1. Définir une question ciblée, par exemple avec PICO.
2. Rédiger un protocole et, pour les revues importantes, l'enregistrer (par exemple sur PROSPERO).
3. Construire une équation de recherche avec mots-clés et synonymes, et l'exécuter dans plusieurs bases comme PubMed, CINAHL, PsycINFO, Cairn ou Scopus.
4. Trier les titres et résumés, puis les textes intégraux, selon vos critères.
5. Évaluer la qualité de chaque étude retenue.
6. Extraire les données dans un tableau.
7. Synthétiser les résultats, de façon narrative ou par méta-analyse.
8. Présenter le processus avec un diagramme de flux PRISMA.

> **Conseil :** tenez un journal de chaque recherche : base, date, équation exacte et nombre de résultats. Il vous servira pour la méthodologie et le diagramme PRISMA.

## Bien rédiger l'une ou l'autre

Dans les deux cas, évitez de résumer les études une par une. Comparez-les, montrez où elles convergent et divergent, et expliquez ce que cela signifie pour votre question. Notre guide sur [comment rédiger une revue de littérature](/blog/@literature-review) détaille la démarche en six étapes, et notre guide des [normes bibliographiques](/blog/@citation-styles) vous aide pour la bibliographie.

Notre [service de rédaction de revue de littérature](/services/literature-review) couvre les revues narratives, de portée et systématiques, rédigées par un spécialiste qui connaît les bases de données de votre domaine.
`,
  },
];

export default posts;
