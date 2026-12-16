import type { PostId, PostQA } from "@/lib/blog/types";

// Das Wichtigste in Kürze (oben im Ratgeber) und häufige Fragen (am Ende,
// mit FAQ-Strukturdaten).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Eine Bachelorarbeit umfasst meist 30 bis 60 Seiten, eine Masterarbeit 60 bis 100 Seiten und eine Dissertation 150 bis 300 Seiten.",
      "Eine Seite enthält etwa 275 Wörter bei doppeltem, 410 bei 1,5-fachem und 550 bei einfachem Zeilenabstand.",
      "Übliche Aufteilung: Einleitung 10 %, Theorie und Forschungsstand 20–30 %, Methodik 10–15 %, Ergebnisse und Diskussion je 15–20 %, Fazit 5–10 %.",
      "Verzeichnisse, Anhang, Deckblatt und Abstract zählen meist nicht zum Umfang; maßgeblich ist Ihre Prüfungsordnung.",
    ],
    faqs: [
      {
        question: "Wie viele Seiten hat eine Bachelorarbeit?",
        answer: "Meist 30 bis 60 Seiten Fließtext, häufig rund 40 Seiten bei 1,5-fachem Zeilenabstand. Die genaue Vorgabe steht in Ihrer Prüfungsordnung.",
      },
      {
        question: "Wie viele Wörter hat eine Masterarbeit?",
        answer: "Bei 60 bis 100 Seiten mit 1,5-fachem Zeilenabstand etwa 18.000 bis 30.000 Wörter, je nach Anteil von Tabellen und Abbildungen.",
      },
      {
        question: "Zählt das Literaturverzeichnis zum Umfang?",
        answer: "In der Regel nicht. Deckblatt, Verzeichnisse, Anhang und eidesstattliche Erklärung sind meist ausgenommen, Fußnoten dagegen oft eingeschlossen.",
      },
      {
        question: "Darf ich den Umfang überschreiten?",
        answer: "Oft werden etwa 10 % Abweichung toleriert. Mehr kann zu Punktabzug führen; kürzen Sie Wiederholungen und verschieben Sie Rohdaten in den Anhang.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "Die Kernthese ist Ihre begründete Antwort auf die Fragestellung, in ein bis zwei Sätzen formuliert.",
      "Eine gute These ist strittig, konkret und so eingegrenzt, dass sie sich im Umfang belegen lässt.",
      "Formulieren Sie sie in drei Schritten: Thema in eine Frage verwandeln, in einem Satz antworten, Gründe und Grenzen ergänzen.",
      "Passen Sie die These am Ende an, damit sie zur tatsächlichen Argumentation passt.",
    ],
    faqs: [
      {
        question: "Was ist der Unterschied zwischen Fragestellung und These?",
        answer: "Die Fragestellung benennt, was untersucht wird; die These ist Ihre begründete Antwort darauf.",
      },
      {
        question: "Wo steht die These in der Hausarbeit?",
        answer: "Meist am Ende der Einleitung, nach Hinführung und Fragestellung und vor der Vorstellung des Aufbaus.",
      },
      {
        question: "Kann eine These eine Frage sein?",
        answer: "Nein. Die Frage ist die Fragestellung; die These gibt Ihre Antwort.",
      },
      {
        question: "Braucht jede Hausarbeit eine These?",
        answer: "Argumentative Arbeiten und Essays ja. Rein beschreibende oder empirische Arbeiten arbeiten eher mit Forschungsfrage und Hypothesen.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Der Methodenteil erklärt, wie Sie die Forschungsfrage beantwortet haben und warum dieses Vorgehen geeignet war.",
      "Er beschreibt Forschungsdesign, Stichprobe, Datenerhebung, Auswertung, Ethik und Limitationen.",
      "Jede Entscheidung muss begründet werden, am besten mit Methodenliteratur.",
      "Er umfasst meist 10–15 % der Arbeit und wird im Präteritum geschrieben.",
    ],
    faqs: [
      {
        question: "Wie lang ist der Methodenteil?",
        answer: "Meist 10 bis 15 % der Arbeit, also etwa 4 bis 6 Seiten in einer Bachelorarbeit mit 40 Seiten.",
      },
      {
        question: "Was ist der Unterschied zwischen Methode und Methodik?",
        answer: "Die Methode ist das konkrete Werkzeug, etwa Interviews oder ein Fragebogen; die Methodik ist das gesamte Vorgehen samt Begründung.",
      },
      {
        question: "Welche Zeitform nutzt man im Methodenteil?",
        answer: "Das Präteritum, weil die Untersuchung abgeschlossen ist. Im Exposé wird das geplante Vorgehen im Futur oder Präsens beschrieben.",
      },
      {
        question: "Gehören Limitationen in den Methodenteil?",
        answer: "Ja, die wichtigsten methodischen Grenzen sollten genannt werden. Ihre Auswirkungen auf die Ergebnisse diskutieren Sie in der Diskussion.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Wählen Sie die Auswertungsmethode zuerst nach der Forschungsfrage, dann nach den Daten und die Software zuletzt.",
      "Fragen nach Häufigkeiten und Zusammenhängen verlangen quantitative, Fragen nach Erfahrungen und Deutungen qualitative Methoden.",
      "SPSS eignet sich für Einsteigende in den Sozialwissenschaften, R und Python für komplexe Analysen, Stata für Ökonomie und Gesundheit, MAXQDA und NVivo für qualitative Daten.",
      "Prüfen Sie immer die Voraussetzungen eines Tests und interpretieren Sie Ergebnisse im Hinblick auf Ihre Frage.",
    ],
    faqs: [
      {
        question: "SPSS oder R für die Abschlussarbeit?",
        answer: "SPSS ist leichter zu erlernen und Standard in Psychologie und Pädagogik. R ist kostenlos und leistungsfähiger, erfordert aber Programmierung. Nutzen Sie, was Ihr Lehrstuhl unterstützt.",
      },
      {
        question: "Was ist die qualitative Inhaltsanalyse nach Mayring?",
        answer: "Ein regelgeleitetes Verfahren, bei dem Textmaterial mit einem Kategoriensystem systematisch ausgewertet wird. Im deutschsprachigen Raum ist es sehr verbreitet.",
      },
      {
        question: "Brauche ich MAXQDA oder NVivo für Interviews?",
        answer: "Nein. Die Software hilft bei vielen Interviews, wenige Interviews lassen sich aber auch in Word oder Excel sauber kodieren.",
      },
      {
        question: "Welcher Test vergleicht zwei Gruppen?",
        answer: "Der t-Test bei annähernd normalverteilten Daten, sonst der Mann-Whitney-U-Test. Bei drei oder mehr Gruppen: Varianzanalyse oder Kruskal-Wallis-Test.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Antworten Sie auf jeden Gutachterkommentar Punkt für Punkt und zitieren Sie den Kommentar vor Ihrer Antwort.",
      "Nennen Sie bei jeder Änderung, was geändert wurde und wo, mit Seite und Zeilen der überarbeiteten Fassung.",
      "Widerspruch ist erlaubt, aber höflich und mit Belegen.",
      "Bleiben Sie dankbar und sachlich: Auch die Herausgeberschaft liest den Response Letter.",
    ],
    faqs: [
      {
        question: "Wie lang ist ein Response Letter?",
        answer: "So lang wie nötig, um jeden Kommentar klar zu beantworten: kurz bei kleinen Punkten, ausführlich bei größeren Änderungen.",
      },
      {
        question: "Darf ich einen Vorschlag der Gutachtenden ablehnen?",
        answer: "Ja, wenn Sie es mit Literatur oder Daten begründen und möglichst eine Präzisierung im Manuskript ergänzen.",
      },
      {
        question: "Wie viel Zeit habe ich für die Überarbeitung?",
        answer: "Für Major Revisions meist 30 bis 90 Tage, für Minor Revisions weniger. Bitten Sie bei Bedarf vor Ablauf der Frist um Verlängerung.",
      },
      {
        question: "Bedeutet Major Revision, dass der Artikel angenommen wird?",
        answer: "Nicht automatisch, aber die Zeitschrift ist interessiert. Eine gründliche, gut dokumentierte Überarbeitung erhöht die Chancen deutlich.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "Die Problemstellung beschreibt die Lücke oder den Widerspruch, den Ihre Arbeit bearbeitet; sie ist konkreter als das Thema.",
      "Sie finden sie in aktuellen Übersichtsartikeln und in den Hinweisen auf weitere Forschung in Studien Ihres Fachs.",
      "Formulieren Sie die Problemstellung als Absatz: was bekannt ist, was fehlt und warum es wichtig ist.",
      "Leiten Sie daraus eine enge, beantwortbare Forschungsfrage ab, oft mit wie, warum oder inwiefern.",
    ],
    faqs: [
      {
        question: "Was ist der Unterschied zwischen Problemstellung und Forschungsfrage?",
        answer: "Die Problemstellung beschreibt, was unklar oder ungelöst ist; die Forschungsfrage ist die genaue Frage, mit der Ihre Arbeit darauf antwortet.",
      },
      {
        question: "Woran erkenne ich, dass meine Forschungsfrage zu breit ist?",
        answer: "Wenn sie sich im vorgesehenen Umfang und Zeitraum nicht vollständig beantworten lässt. Grenzen Sie Zielgruppe, Ort oder Zeitraum ein.",
      },
      {
        question: "Wo steht die Forschungsfrage in der Arbeit?",
        answer: "In der Einleitung, nach Hinführung und Problemstellung. Im Fazit wird sie wieder aufgegriffen und beantwortet.",
      },
      {
        question: "Wie viele Forschungsfragen braucht eine Bachelorarbeit?",
        answer: "Meist eine Hauptfrage, gegebenenfalls mit zwei bis drei Unterfragen.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Eine Literaturübersicht gibt einen thematischen Überblick; ein systematischer Review beantwortet eine präzise Frage anhand aller relevanten Studien.",
      "Systematische Reviews folgen einem Protokoll mit dokumentierter Suche in mehreren Datenbanken, festen Einschlusskriterien und Qualitätsbewertung.",
      "Die Ergebnisse werden oft mit einem PRISMA-Flussdiagramm dargestellt und manchmal in einer Metaanalyse zusammengeführt.",
      "Für den Forschungsstand einer Abschlussarbeit genügt meist eine Literaturübersicht; ein systematischer Review ist die Studie selbst.",
    ],
    faqs: [
      {
        question: "Ist ein systematischer Review eine Literaturübersicht?",
        answer: "Ja, die strengste Form davon, mit vorab festgelegter und nachvollziehbarer Methode.",
      },
      {
        question: "Wie lange dauert ein systematischer Review?",
        answer: "Oft mehrere Monate. Für eine Abschlussarbeit sind meist 3 bis 6 Monate realistisch.",
      },
      {
        question: "Was ist PRISMA?",
        answer: "Eine Berichtsleitlinie für systematische Reviews. Das Flussdiagramm zeigt, wie viele Studien gefunden, gesichtet, ausgeschlossen und eingeschlossen wurden.",
      },
      {
        question: "Was ist ein Scoping Review?",
        answer: "Ein Review, der die Forschung zu einem breiten Thema systematisch kartiert, ohne die Qualität jeder Studie zu bewerten.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Eine typische Abschlussarbeit gliedert sich in Abstract, Einleitung, Theorie und Forschungsstand, Methodik, Ergebnisse, Diskussion, Fazit, Literaturverzeichnis und Anhang.",
      "Übliche Anteile: Einleitung 10 %, Theorie 20–30 %, Methodik 10–15 %, Ergebnisse und Diskussion je 15–20 %, Fazit 5–10 %.",
      "Geisteswissenschaftliche Arbeiten ersetzen Methodik, Ergebnisse und Diskussion oft durch thematische Kapitel.",
      "Schreiben Sie das Abstract zuletzt und folgen Sie immer dem Leitfaden Ihres Instituts.",
    ],
    faqs: [
      {
        question: "Welche Kapitel hat eine Bachelorarbeit?",
        answer: "Meist Einleitung, Theorie und Forschungsstand, Methodik, Ergebnisse, Diskussion und Fazit, ergänzt um Verzeichnisse und Anhang.",
      },
      {
        question: "Was ist der Unterschied zwischen Ergebnissen und Diskussion?",
        answer: "Die Ergebnisse stellen dar, was Sie herausgefunden haben; die Diskussion deutet die Befunde und vergleicht sie mit bisheriger Forschung.",
      },
      {
        question: "Mit welchem Kapitel fange ich an?",
        answer: "Oft mit Theorie und Methodik; Einleitung, Fazit und Abstract schreiben viele zuletzt.",
      },
      {
        question: "Wie tief darf die Gliederung sein?",
        answer: "Meist höchstens drei Ebenen, zum Beispiel 2.1.3. Jede Ebene sollte mindestens zwei Unterpunkte haben.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "Eine Literaturübersicht zeigt den Forschungsstand, wie Studien zusammenhängen und wo die Lücke für Ihre Arbeit liegt.",
      "Sie entsteht in sechs Schritten: eingrenzen, systematisch recherchieren, bewerten, Themen und Lücken erkennen, gliedern, kritisch schreiben.",
      "Gliedern Sie nach Themen oder Debatten, nicht als Aneinanderreihung von Zusammenfassungen.",
      "In einer Abschlussarbeit macht sie meist 20–30 % des Umfangs aus.",
    ],
    faqs: [
      {
        question: "Wie viele Quellen braucht eine Literaturübersicht?",
        answer: "Häufig 20 bis 40 bei einer Bachelorarbeit, 40 bis 80 bei einer Masterarbeit, mehr bei einer Promotion. Relevanz zählt mehr als Menge.",
      },
      {
        question: "Wie gliedert man eine Literaturübersicht?",
        answer: "Meist thematisch, manchmal chronologisch oder methodisch. Jeder Abschnitt vergleicht Studien und endet mit dem, was offen bleibt.",
      },
      {
        question: "Ist Forschungsstand dasselbe wie Literaturübersicht?",
        answer: "Im Wesentlichen ja: Beide bezeichnen die kritische Darstellung der vorhandenen Forschung zu Ihrem Thema.",
      },
      {
        question: "Darf ich in der Literaturübersicht meine Meinung äußern?",
        answer: "Sie geben eine kritische, belegte Bewertung ab, etwa welche Studien stärker sind und wo Widersprüche liegen, aber keine persönliche Meinung.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA ist Standard in Psychologie, Pädagogik und Sozialwissenschaften; Harvard in Wirtschaftswissenschaften; die deutsche Zitierweise mit Fußnoten in Geistes- und Rechtswissenschaften.",
      "Vancouver (Medizin) und IEEE (Technik) arbeiten mit nummerierten Quellen.",
      "Folgen Sie der Vorgabe Ihres Instituts und bleiben Sie in der ganzen Arbeit bei einer Zitierweise.",
      "Literaturverwaltung wie Citavi, Zotero oder EndNote spart Zeit und vermeidet Fehler.",
    ],
    faqs: [
      {
        question: "Was ist die deutsche Zitierweise?",
        answer: "Eine Zitierweise mit Fußnoten, in denen die Quelle angegeben wird, verbreitet in Geschichte, Jura und Geisteswissenschaften.",
      },
      {
        question: "Was ist der Unterschied zwischen APA und Harvard?",
        answer: "Beide nutzen Autor-Jahr-Angaben im Text. APA hat ein offizielles Handbuch (7. Auflage), Harvard existiert in vielen Hochschulvarianten.",
      },
      {
        question: "Welche Zitierweise nehme ich ohne Vorgabe?",
        answer: "Fragen Sie Ihre Betreuung oder nutzen Sie die in Ihrem Fach übliche: APA in den Sozialwissenschaften, Fußnoten in den Geisteswissenschaften.",
      },
      {
        question: "Muss ich auch sinngemäße Zitate belegen?",
        answer: "Ja. Jede übernommene Idee, Zahl oder Erkenntnis braucht eine Quellenangabe, auch in eigenen Worten (mit „vgl.“ in der deutschen Zitierweise).",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Ein Exposé zeigt, dass Ihr Vorhaben relevant, originell, machbar und gut geplant ist.",
      "Es enthält meist Arbeitstitel, Problemstellung, Zielsetzung und Forschungsfrage, Forschungsstand, Methodik, Zeitplan, vorläufige Gliederung und Literatur.",
      "Für Bachelor- und Masterarbeiten sind 3 bis 10 Seiten üblich, für Promotionsvorhaben oft 10 bis 20 Seiten.",
      "Seien Sie bei Methodik und Zeitplan konkret: Vage Pläne sind der häufigste Ablehnungsgrund.",
    ],
    faqs: [
      {
        question: "Wie lang ist ein Exposé?",
        answer: "Für Bachelor- und Masterarbeiten meist 3 bis 10 Seiten, für ein Promotionsvorhaben oft 10 bis 20 Seiten. Halten Sie die Vorgabe ein.",
      },
      {
        question: "Was ist der wichtigste Teil des Exposés?",
        answer: "Forschungsfrage und Methodik: Betreuende wollen eine klare Frage und einen realistischen Weg, sie zu beantworten.",
      },
      {
        question: "Darf ich nach dem Exposé noch etwas ändern?",
        answer: "Kleinere Anpassungen sind normal. Größere Änderungen besprechen Sie mit der Betreuung und begründen sie im Methodenteil.",
      },
      {
        question: "Braucht ein Exposé ein Literaturverzeichnis?",
        answer: "Ja. Es nennt die zentralen Arbeiten, die die Lücke zeigen und Ihre Methode stützen.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Eine Einleitung besteht aus Hinführung, Relevanz und Kontext, Fragestellung, Zielsetzung oder These sowie Vorgehen und Aufbau.",
      "Sie umfasst etwa 10 % der Arbeit: rund eine Seite bei einer Hausarbeit von 10 bis 15 Seiten.",
      "Die Fragestellung ist der Kern: Alle Kapitel arbeiten auf ihre Beantwortung hin.",
      "Viele schreiben die endgültige Einleitung zuletzt, wenn der Hauptteil steht.",
    ],
    faqs: [
      {
        question: "Wie lang ist die Einleitung einer Hausarbeit?",
        answer: "Etwa 10 % des Textes, also rund eine Seite bei 10 bis 15 Seiten.",
      },
      {
        question: "Was gehört in die Einleitung?",
        answer: "Hinführung zum Thema, Relevanz, Fragestellung, Zielsetzung oder These und ein kurzer Überblick über den Aufbau.",
      },
      {
        question: "Wie beginne ich die Einleitung?",
        answer: "Mit einem konkreten Beispiel, einer aktuellen Zahl oder einem Problem aus Ihrem Thema. Vermeiden Sie Allgemeinplätze und Wörterbuchdefinitionen.",
      },
      {
        question: "Darf man in der Einleitung „ich“ schreiben?",
        answer: "Das hängt vom Fach und der Betreuung ab. In vielen Fächern ist ein unpersönlicher Stil üblich, in manchen ist „ich“ inzwischen akzeptiert.",
      },
    ],
  },
};

export default qa;
