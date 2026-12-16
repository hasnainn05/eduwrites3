import type { PostId, PostQA } from "@/lib/blog/types";

// L'essentiel (en haut de chaque guide) et questions fréquentes (en fin de
// guide, avec données structurées FAQ).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Un mémoire de licence fait souvent 20 à 40 pages, un mémoire de M1 40 à 60 pages et un mémoire de M2 60 à 100 pages ; une thèse de doctorat 250 à 500 pages.",
      "Une page contient environ 275 mots en interligne double, 410 en interligne 1,5 et 550 en interligne simple.",
      "Répartition type : introduction 10 %, cadre théorique 20 à 30 %, méthodologie 10 à 15 %, résultats et discussion 15 à 20 % chacun, conclusion 5 à 10 %.",
      "La bibliographie, les annexes, le résumé et la page de garde ne comptent généralement pas ; le guide de votre formation fait foi.",
    ],
    faqs: [
      {
        question: "Combien de pages pour un mémoire de M2 ?",
        answer: "Le plus souvent 60 à 100 pages hors annexes, soit environ 15 000 à 30 000 mots. Certaines formations demandent moins, d'autres plus : vérifiez votre guide méthodologique.",
      },
      {
        question: "Combien de mots fait une page de mémoire ?",
        answer: "Environ 410 mots en interligne 1,5 avec une police de 12, l'interligne le plus courant en France ; environ 275 mots en interligne double.",
      },
      {
        question: "La bibliographie compte-t-elle dans le nombre de pages ?",
        answer: "En général non : la bibliographie, les annexes, le sommaire et la page de garde sont exclus. Les notes de bas de page sont souvent incluses.",
      },
      {
        question: "Peut-on dépasser le nombre de pages demandé ?",
        answer: "Une marge d'environ 10 % est souvent tolérée. Au-delà, le jury peut sanctionner : supprimez les répétitions et placez les données brutes en annexe.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "La thèse est la position que vous défendez en réponse à la problématique, formulée en une ou deux phrases.",
      "Une bonne thèse est discutable, précise et assez délimitée pour être démontrée dans le devoir.",
      "Formulez-la en trois étapes : transformer le sujet en question, y répondre en une phrase, ajouter vos raisons et vos limites.",
      "Reformulez la thèse à la fin pour qu'elle corresponde à ce que le devoir démontre vraiment.",
    ],
    faqs: [
      {
        question: "Quelle est la différence entre la problématique et la thèse ?",
        answer: "La problématique est la question que pose le sujet ; la thèse est la réponse que vous défendez à cette question.",
      },
      {
        question: "Où placer la thèse dans l'introduction ?",
        answer: "Après l'accroche, le contexte et la problématique, juste avant l'annonce du plan.",
      },
      {
        question: "La thèse peut-elle être une question ?",
        answer: "Non. La question, c'est la problématique ; la thèse doit donner votre réponse.",
      },
      {
        question: "Faut-il une thèse dans une dissertation dialectique ?",
        answer: "Oui, mais elle se construit au fil du plan thèse, antithèse, synthèse : votre position finale apparaît surtout dans la troisième partie et la conclusion.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "La méthodologie explique ce que vous avez fait pour répondre à votre problématique et pourquoi cette démarche était adaptée.",
      "Elle présente l'approche, le terrain et l'échantillon, la collecte et l'analyse des données, l'éthique et les limites.",
      "Chaque choix doit être justifié, idéalement en citant des ouvrages de méthodologie.",
      "Elle représente en général 10 à 15 % du mémoire et se rédige au passé.",
    ],
    faqs: [
      {
        question: "Quelle longueur pour la partie méthodologie ?",
        answer: "Environ 10 à 15 % du mémoire, soit 6 à 10 pages pour un mémoire de M2 de 70 pages.",
      },
      {
        question: "Quelle différence entre méthode et méthodologie ?",
        answer: "La méthode désigne les outils utilisés, comme les entretiens ou le questionnaire ; la méthodologie est la démarche d'ensemble et la justification de ces choix.",
      },
      {
        question: "Faut-il parler du RGPD dans la méthodologie ?",
        answer: "Si vous avez recueilli des données personnelles, oui : indiquez comment vous avez obtenu le consentement, anonymisé et conservé les données.",
      },
      {
        question: "Où mettre le questionnaire ou la grille d'entretien ?",
        answer: "En annexe, avec un renvoi dans la méthodologie, qui en décrit le contenu et la construction.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Choisissez la méthode d'analyse d'abord selon la question de recherche, puis selon les données, et le logiciel en dernier.",
      "Les questions de mesure ou d'effet appellent une analyse quantitative ; les questions sur les expériences et les représentations une analyse qualitative.",
      "SPSS convient aux débutants en sciences sociales, R et Python aux analyses avancées, Stata à l'économie et à la santé, NVivo au codage qualitatif.",
      "Vérifiez toujours les conditions d'un test statistique et interprétez les résultats au regard de votre question.",
    ],
    faqs: [
      {
        question: "SPSS ou R pour un mémoire ?",
        answer: "SPSS est plus simple à prendre en main et courant en psychologie et en sciences de l'éducation. R est gratuit et plus puissant, mais demande de coder. Utilisez celui de votre formation.",
      },
      {
        question: "Quelle est la méthode d'analyse qualitative la plus courante ?",
        answer: "L'analyse thématique, qui repère les thèmes récurrents dans des entretiens ou des réponses ouvertes.",
      },
      {
        question: "Faut-il NVivo pour analyser des entretiens ?",
        answer: "Non. NVivo aide à organiser le codage quand les entretiens sont nombreux, mais quelques entretiens peuvent être codés rigoureusement dans Word ou Excel.",
      },
      {
        question: "Quel test pour comparer deux groupes ?",
        answer: "Le test t de Student si les données suivent à peu près une loi normale, sinon le test de Mann-Whitney. Pour trois groupes ou plus : ANOVA ou Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Répondez à chaque commentaire des relecteurs, point par point, en recopiant le commentaire avant votre réponse.",
      "Pour chaque modification, indiquez ce qui a changé et où, avec la page et les lignes du manuscrit révisé.",
      "Vous pouvez être en désaccord avec un relecteur, mais avec courtoisie et des arguments.",
      "Gardez un ton reconnaissant et factuel : l'éditeur lit aussi votre lettre.",
    ],
    faqs: [
      {
        question: "Quelle longueur pour une lettre de réponse aux relecteurs ?",
        answer: "Celle qu'il faut pour répondre clairement à chaque remarque : quelques lignes pour un point mineur, une explication complète pour un changement important.",
      },
      {
        question: "Peut-on refuser une suggestion d'un relecteur ?",
        answer: "Oui, si vous justifiez votre choix avec des références ou des données, et si possible en ajoutant une précision au manuscrit.",
      },
      {
        question: "De combien de temps dispose-t-on pour les révisions ?",
        answer: "Souvent 30 à 90 jours pour des révisions majeures, moins pour des révisions mineures. Demandez un délai à l'éditeur avant l'échéance si nécessaire.",
      },
      {
        question: "Révisions majeures veut-il dire que l'article sera accepté ?",
        answer: "Pas automatiquement, mais la revue est intéressée. Une révision complète et bien documentée augmente fortement les chances d'acceptation.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "La problématique est la question précise, née d'un manque ou d'une tension dans les connaissances, à laquelle votre mémoire répond.",
      "On la trouve en lisant les synthèses récentes et les pistes de recherche des études de son domaine.",
      "Rédigez-la en un paragraphe : ce que l'on sait, ce qui manque, pourquoi c'est important.",
      "Formulez ensuite une question centrale ouverte et traitable, souvent avec « dans quelle mesure », « comment » ou « pourquoi ».",
    ],
    faqs: [
      {
        question: "Quelle différence entre sujet et problématique ?",
        answer: "Le sujet est le domaine étudié ; la problématique est la question précise que ce sujet pose et à laquelle le mémoire répond.",
      },
      {
        question: "Comment savoir si ma problématique est trop large ?",
        answer: "Si vous ne pouvez pas y répondre complètement dans le nombre de pages et le temps prévus, restreignez le public, le lieu ou la période.",
      },
      {
        question: "Où placer la problématique dans le mémoire ?",
        answer: "Dans l'introduction, après le contexte et avant l'annonce du plan. Elle est reprise dans la conclusion, qui y apporte une réponse.",
      },
      {
        question: "Faut-il des hypothèses en plus de la problématique ?",
        answer: "Souvent oui, surtout en démarche quantitative : les hypothèses sont des réponses provisoires que votre recherche va tester.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Une revue de littérature donne une vue d'ensemble thématique ; une revue systématique répond à une question précise en recherchant et en évaluant toutes les études pertinentes.",
      "La revue systématique suit un protocole, une recherche documentée dans plusieurs bases, des critères d'inclusion explicites et une évaluation de la qualité.",
      "Ses résultats sont souvent présentés avec un diagramme PRISMA, parfois combinés dans une méta-analyse.",
      "Pour le cadre théorique d'un mémoire, une revue de littérature suffit ; la revue systématique sert quand la revue est l'étude elle-même.",
    ],
    faqs: [
      {
        question: "Une revue systématique est-elle une revue de littérature ?",
        answer: "Oui, c'est la forme la plus rigoureuse de revue de littérature, avec une méthode définie à l'avance et reproductible.",
      },
      {
        question: "Combien de temps prend une revue systématique ?",
        answer: "Souvent plusieurs mois. Pour un mémoire, comptez en général 3 à 6 mois de travail.",
      },
      {
        question: "Qu'est-ce que PRISMA ?",
        answer: "Une recommandation pour présenter les revues systématiques. Son diagramme de flux montre combien d'études ont été trouvées, triées, exclues et retenues.",
      },
      {
        question: "Qu'est-ce qu'une revue de portée (scoping review) ?",
        answer: "Une revue qui cartographie systématiquement les recherches sur un sujet large, sans évaluer la qualité de chaque étude.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Le plan type d'un mémoire comprend un résumé, une introduction, une revue de littérature, la méthodologie, les résultats, la discussion, la conclusion, la bibliographie et les annexes.",
      "Proportions habituelles : introduction 10 %, revue de littérature 20 à 30 %, méthodologie 10 à 15 %, résultats et discussion 15 à 20 % chacun, conclusion 5 à 10 %.",
      "En lettres et sciences humaines, les parties méthodologie, résultats et discussion sont souvent remplacées par des parties thématiques.",
      "Rédigez le résumé en dernier et suivez toujours le guide de votre formation.",
    ],
    faqs: [
      {
        question: "Quelles sont les parties d'un mémoire ?",
        answer: "Le plus souvent introduction, revue de littérature, méthodologie, résultats, discussion et conclusion, précédées du résumé et suivies de la bibliographie et des annexes.",
      },
      {
        question: "Quelle différence entre résultats et discussion ?",
        answer: "Les résultats présentent ce que vous avez trouvé sans l'interpréter ; la discussion explique leur sens et les compare aux études existantes.",
      },
      {
        question: "Par quelle partie commencer la rédaction ?",
        answer: "Souvent par la revue de littérature et la méthodologie ; l'introduction, la conclusion et le résumé s'écrivent à la fin.",
      },
      {
        question: "Un mémoire en deux parties est-il possible ?",
        answer: "Oui, notamment en droit et en sciences humaines, où le plan en deux parties et deux sous-parties est classique. Suivez les usages de votre discipline.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "La revue de littérature montre ce que l'on sait sur un sujet, comment les études se répondent et où se situe le manque que votre recherche comble.",
      "Elle se rédige en six étapes : délimiter, chercher méthodiquement, évaluer, repérer thèmes et manques, choisir un plan, écrire de façon critique.",
      "Organisez-la par thèmes ou débats, pas comme une suite de résumés d'études.",
      "Dans un mémoire, elle représente généralement 20 à 30 % du total.",
    ],
    faqs: [
      {
        question: "Combien de sources pour une revue de littérature ?",
        answer: "Souvent 20 à 40 en licence, 40 à 80 en master, davantage en doctorat. La pertinence compte plus que le nombre.",
      },
      {
        question: "Quel plan pour une revue de littérature ?",
        answer: "Le plus souvent thématique, parfois chronologique ou méthodologique. Chaque partie compare les études et se termine par ce qui reste à savoir.",
      },
      {
        question: "Revue de littérature et état de l'art, est-ce la même chose ?",
        answer: "Les deux expressions désignent la synthèse des recherches existantes ; « état de l'art » est plus courant dans les projets de recherche et en sciences de l'ingénieur.",
      },
      {
        question: "Peut-on donner son avis dans une revue de littérature ?",
        answer: "Vous donnez une évaluation critique fondée sur les preuves : quelles études sont plus solides, où elles divergent, ce qui manque, plutôt qu'une opinion personnelle.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA est la norme en psychologie, sciences de l'éducation et sciences sociales ; Harvard en école de commerce ; MLA en lettres ; Chicago en histoire.",
      "La norme ISO 690 est souvent utilisée dans les universités françaises ; Vancouver et IEEE utilisent des références numérotées.",
      "Suivez la norme indiquée par votre formation et appliquez-la de façon cohérente.",
      "Un logiciel comme Zotero, Mendeley ou EndNote fait gagner du temps et évite les erreurs.",
    ],
    faqs: [
      {
        question: "Quelle norme bibliographique utiliser en France ?",
        answer: "Celle de votre formation. À défaut, APA est très répandue en sciences humaines et sociales, et ISO 690 dans de nombreuses universités.",
      },
      {
        question: "Quelle différence entre APA et Harvard ?",
        answer: "Ce sont deux styles auteur-date. APA a un manuel officiel unique (7e édition) ; Harvard existe en plusieurs versions selon les établissements.",
      },
      {
        question: "Bibliographie ou liste de références ?",
        answer: "La liste de références ne contient que les sources citées ; la bibliographie peut inclure des ouvrages lus mais non cités.",
      },
      {
        question: "Faut-il citer une idée reformulée ?",
        answer: "Oui. Toute idée, donnée ou résultat repris d'une source doit être cité, même reformulé avec vos mots.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Un projet de recherche montre que votre sujet est pertinent, original, faisable et bien planifié.",
      "Il comprend en général un titre, le contexte, les objectifs et questions de recherche, l'état de l'art, la méthodologie, l'éthique, un calendrier et une bibliographie.",
      "Un projet de mémoire fait souvent 1 000 à 2 000 mots ; un projet de thèse pour une candidature en doctorat 2 000 à 5 000 mots.",
      "Soyez précis sur la méthode et le calendrier : un plan vague est la première cause de refus.",
    ],
    faqs: [
      {
        question: "Quelle longueur pour un projet de recherche ?",
        answer: "Souvent 1 000 à 2 000 mots pour un mémoire et 2 000 à 5 000 mots (5 à 10 pages) pour un projet de thèse. Respectez la limite demandée.",
      },
      {
        question: "Quelle est la partie la plus importante du projet ?",
        answer: "La question de recherche et la méthodologie : le jury veut une question claire et une façon réaliste d'y répondre.",
      },
      {
        question: "Peut-on changer de sujet après l'acceptation du projet ?",
        answer: "Des ajustements sont normaux. Pour un changement important, parlez-en à votre directeur et expliquez-le dans la méthodologie.",
      },
      {
        question: "Faut-il une bibliographie dans le projet ?",
        answer: "Oui : elle cite les travaux clés qui montrent le manque et justifient la méthode, dans la norme de votre formation.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Une introduction de dissertation comprend une accroche, la présentation du sujet, la définition des termes clés, la problématique et l'annonce du plan.",
      "Elle représente environ 10 % de la copie : une dizaine de lignes pour un devoir court, une demi-page à une page pour un devoir long.",
      "La problématique est le cœur de l'introduction : c'est la question à laquelle tout le devoir répond.",
      "Beaucoup de rédacteurs écrivent l'introduction au propre en dernier, une fois le développement terminé.",
    ],
    faqs: [
      {
        question: "Quelles sont les étapes d'une introduction de dissertation ?",
        answer: "L'accroche, la présentation du sujet, la définition des termes, la problématique et l'annonce du plan, dans cet ordre.",
      },
      {
        question: "Quelle longueur pour une introduction ?",
        answer: "Environ 10 % du devoir : une dizaine de lignes pour une dissertation courte, jusqu'à une page pour un devoir de plusieurs pages.",
      },
      {
        question: "Comment trouver une bonne accroche ?",
        answer: "Une citation, un fait, un exemple ou une situation concrète en lien direct avec le sujet. Évitez les généralités du type « de tout temps ».",
      },
      {
        question: "Faut-il annoncer le plan dans l'introduction ?",
        answer: "Oui, dans la dissertation française l'annonce du plan est attendue à la fin de l'introduction, en une ou deux phrases.",
      },
    ],
  },
};

export default qa;
