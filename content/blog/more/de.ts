import type { BlogArticle } from "@/lib/blog/types";

// Ratgeber vom Dezember 2026. Links auf andere Ratgeber stehen als
// "/blog/@<id>" und erhalten die deutsche Adresse (siehe lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-length",
    slug: "wie-lang-ist-eine-bachelorarbeit-masterarbeit",
    title: "Wie lang ist eine Bachelor- oder Masterarbeit? Seitenzahlen",
    description:
      "Übliche Seitenzahlen für Bachelorarbeit, Masterarbeit und Dissertation, wie viele Wörter auf eine Seite passen und wie Sie den Umfang auf die Kapitel verteilen.",
    body: `
Eine allgemeingültige Antwort gibt es nicht, denn jede Hochschule und oft jeder Lehrstuhl legt den Umfang selbst fest. Trotzdem liegen die Seitenzahlen je nach Abschluss in recht verlässlichen Bereichen, und sobald Sie Ihren Umfang kennen, können Sie jedes Kapitel planen. Maßgeblich ist immer Ihre Prüfungsordnung oder der Leitfaden Ihres Instituts, auch bei der Frage, was mitgezählt wird.

## Üblicher Umfang nach Abschluss

An deutschen, österreichischen und Schweizer Hochschulen sind diese Bereiche verbreitet:

- **Hausarbeit:** 10 bis 20 Seiten
- **Bachelorarbeit:** 30 bis 60 Seiten, meist rund 40 Seiten Fließtext, also etwa 12.000 bis 18.000 Wörter
- **Masterarbeit:** 60 bis 100 Seiten, etwa 18.000 bis 30.000 Wörter
- **Dissertation (Promotion):** 150 bis 300 Seiten, in den Geisteswissenschaften oft mehr

In naturwissenschaftlichen und technischen Fächern sind Arbeiten meist kürzer, enthalten aber viele Tabellen und Abbildungen. In den Geistes- und Rechtswissenschaften sind sie in der Regel am längsten.

## Wie viele Wörter passen auf eine Seite?

Eine übliche Seite in Times New Roman 12 pt mit 2,5 cm Rand enthält etwa:

- **275 Wörter** bei doppeltem Zeilenabstand (2,0)
- **etwa 410 Wörter** bei 1,5-fachem Zeilenabstand, dem Standard an deutschen Hochschulen
- **etwa 550 Wörter** bei einfachem Zeilenabstand (1,0)

Überschriften, Tabellen, Abbildungen und Fußnoten verringern die Wortzahl pro Seite. Eine Bachelorarbeit mit 40 Seiten bei 1,5-fachem Abstand umfasst daher meist 12.000 bis 15.000 Wörter.

> **Tipp:** Planen Sie in Wörtern oder Zeichen statt in Seiten. Die Wortzahl ändert sich nicht, wenn Sie Schrift oder Zeilenabstand anpassen.

## Den Umfang auf die Kapitel verteilen

Für eine empirische Arbeit ist diese Aufteilung üblich:

1. Einleitung: etwa 10 %
2. Theoretischer Rahmen und Forschungsstand: 20 bis 30 %
3. Methodik: 10 bis 15 %
4. Ergebnisse: 15 bis 20 %
5. Diskussion: 15 bis 20 %
6. Fazit: 5 bis 10 %

Bei einer Masterarbeit mit 70 Seiten sind das etwa 7 Seiten Einleitung, 18 Seiten Theorie und Forschungsstand, 9 Seiten Methodik, 12 Seiten Ergebnisse, 14 Seiten Diskussion und 5 Seiten Fazit. Unser Ratgeber zur [Gliederung der Bachelor- und Masterarbeit](/blog/@dissertation-structure) erklärt, was in jedes Kapitel gehört.

## Was zählt zum Umfang?

Meist zählt der Text von der Einleitung bis zum Fazit, einschließlich Fußnoten. In der Regel nicht mitgezählt werden:

- Deckblatt, Sperrvermerk, Abstract und Danksagung
- Inhalts-, Abbildungs- und Tabellenverzeichnis
- Literaturverzeichnis
- Anhang und eidesstattliche Erklärung

Wenn der Leitfaden nichts dazu sagt, fragen Sie Ihre Betreuerin oder Ihren Betreuer, statt zu raten.

## Darf man den Umfang über- oder unterschreiten?

Oft wird eine Abweichung von etwa 10 % toleriert. Deutlich mehr kann zu Punktabzug führen, deutlich weniger wirkt meist oberflächlich. Ist Ihre Arbeit zu lang, kürzen Sie Wiederholungen im Theorieteil und verschieben Sie Rohdaten in den Anhang. Ist sie zu kurz, vertiefen Sie die Diskussion.

## Die Zeit planen

Das Schreiben selbst dauert kürzer als Lesen und Auswerten. Planen Sie bei einer Masterarbeit etwa ein Drittel der Zeit für Literatur und [Forschungsfrage](/blog/@research-problem), ein Drittel für Datenerhebung und Auswertung und ein Drittel für Schreiben und Überarbeiten. Reservieren Sie am Ende mindestens eine Woche für Korrektur, Formatierung und [Zitierweise](/blog/@citation-styles).

Wenn Sie Unterstützung bei einer ganzen Arbeit oder einzelnen Kapiteln möchten, wird unser [Service für Bachelor- und Masterarbeiten](/services/thesis) pro Seite berechnet. Den Preis für Ihren Umfang sehen Sie auf der [Preisseite](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "kernthese-formulieren",
    title: "Kernthese formulieren: die These im Essay (mit Beispielen)",
    description:
      "Was eine Kernthese ist, wie Sie sie in drei Schritten formulieren, mit schwachen und starken Beispielen für Essay, Hausarbeit und Analyse.",
    body: `
Die Kernthese ist der Satz, manchmal sind es zwei, in Ihrer Einleitung, der genau sagt, was Ihr Essay oder Ihre Hausarbeit vertritt. Jeder folgende Abschnitt soll sie stützen. Eine klare These unterscheidet einen Text, der abschweift, von einem Text, der überzeugt, und sie ist oft das Erste, worauf Prüfende achten.

## Fragestellung und These

- **Die Fragestellung** benennt, was Ihre Arbeit untersucht.
- **Die These** ist Ihre begründete Antwort darauf, die Sie im Hauptteil belegen.

In empirischen Abschlussarbeiten übernehmen Forschungsfrage und Hypothesen diese Rolle. In Essays und argumentativen Hausarbeiten wird die These dagegen in der Einleitung offen genannt.

## Was eine gute These ausmacht

Eine starke These ist:

- **strittig:** Eine vernünftige Person könnte widersprechen. „Soziale Medien sind bei Jugendlichen beliebt“ ist eine Tatsache, keine These.
- **konkret:** Sie nennt Thema, Position und möglichst die wichtigsten Gründe.
- **eingegrenzt:** Sie lässt sich im vorgegebenen Umfang vollständig belegen.
- **gut platziert:** meist am Ende der Einleitung, vor der Vorstellung des Aufbaus.

## Die These in drei Schritten formulieren

### 1. Das Thema in eine Frage verwandeln

Lautet das Thema „Homeoffice und Produktivität“, fragen Sie: *Macht Homeoffice Beschäftigte produktiver oder weniger produktiv, und warum?*

### 2. In einem Satz antworten

Beziehen Sie auf Grundlage Ihrer Lektüre Position: „Homeoffice steigert die Produktivität der meisten Wissensarbeiterinnen und Wissensarbeiter.“

### 3. Gründe und Grenzen ergänzen

„Homeoffice steigert die Produktivität der meisten Wissensarbeiterinnen und Wissensarbeiter, weil Pendelzeiten entfallen und Unterbrechungen seltener werden, sofern Ziele und Kommunikation klar geregelt sind.“

Diese Fassung nennt Position, zwei Gründe und eine Einschränkung. Damit haben Sie bereits eine Gliederung.

## Beispiele: schwache und starke Thesen

**Argumentativer Essay**

- Schwach: „Es gibt Argumente für und gegen eine Zuckersteuer.“
- Stark: „Eine Steuer auf zuckerhaltige Getränke ist eine wirksame Gesundheitsmaßnahme, weil sie den Konsum senkt und Prävention finanziert, auch wenn sich ihre Wirkung auf Übergewicht erst nach Jahren zeigt.“

**Literarische Analyse**

- Schwach: „*Die Verwandlung* handelt von Entfremdung.“
- Stark: „In *Die Verwandlung* zeigt Kafka, dass Gregors Wert für seine Familie allein in seiner Arbeitskraft lag: Mit ihr verliert er auch seinen Platz als Mensch.“

## Häufige Fehler

- **Ankündigen statt argumentieren:** „In dieser Arbeit wird ... behandelt“ nennt das Thema, nicht Ihre Position.
- **Zu breit:** „Technik hat die Gesellschaft verändert“ lässt sich auf zehn Seiten nicht belegen.
- **Zu viele Gründe:** Zwei oder drei Hauptargumente reichen.
- **Meinungswechsel unterwegs:** Wenn sich Ihre Argumentation beim Schreiben entwickelt, passen Sie die These an.

> **Tipp:** Schreiben Sie vorab eine Arbeitsthese und formulieren Sie sie neu, wenn der Text fertig ist.

## Die These in der Einleitung

Die Einleitung führt vom Allgemeinen zum Konkreten: Hinführung, Relevanz, Fragestellung, These und Aufbau. Unser Ratgeber zur [Einleitung einer Hausarbeit](/blog/@essay-introduction) zeigt das an einem vollständigen Beispiel.

Wenn Sie Unterstützung bei Ihrer Argumentation möchten, vermittelt Ihnen unser [Essay-Service](/services/essay) eine Autorin oder einen Autor aus Ihrem Fach.
`,
  },
  {
    id: "methodology-chapter",
    slug: "methodenteil-schreiben",
    title: "Methodenteil schreiben: Aufbau für Bachelor- und Masterarbeit",
    description:
      "Was in den Methodenteil einer Abschlussarbeit gehört: Forschungsdesign, Stichprobe, Datenerhebung, Auswertung, Ethik und Limitationen.",
    body: `
Der Methodenteil erklärt, wie Sie Ihre Forschungsfrage beantwortet haben und warum dieses Vorgehen das richtige war. Prüfende lesen ihn, um zu entscheiden, ob sie Ihren Ergebnissen vertrauen können. Er muss deshalb genau, begründet und ehrlich in Bezug auf Grenzen sein. Meist macht er 10 bis 15 % einer Abschlussarbeit aus.

## Was der Methodenteil leisten muss

Ein guter Methodenteil ermöglicht es Lesenden:

- genau nachzuvollziehen, was Sie getan haben, so genau, dass man es wiederholen könnte
- zu erkennen, warum jede Entscheidung zur Forschungsfrage passt
- die Güte Ihrer Ergebnisse einzuschätzen: Objektivität, Reliabilität und Validität

Beschreiben allein genügt nicht. Punkte bringt vor allem die **Begründung**, idealerweise mit Methodenliteratur.

## Aufbau des Methodenteils

### Forschungsansatz und Design

Beginnen Sie mit dem Überblick: Ist Ihre Studie qualitativ, quantitativ oder ein Mixed-Methods-Design? Handelt es sich um ein Experiment, eine Befragung, eine Fallstudie, Interviews oder eine Sekundäranalyse? Begründen Sie die Wahl: Fragen nach Erfahrungen und Deutungen sprechen für qualitative Methoden, Fragen nach Häufigkeiten und Zusammenhängen für quantitative.

### Stichprobe und Feldzugang

- Grundgesamtheit und Stichprobengröße
- Auswahlverfahren, zum Beispiel Zufallsstichprobe, gezielte Auswahl oder Schneeballverfahren
- Ein- und Ausschlusskriterien
- bei Dokumentenanalysen: welche Quellen und warum

### Datenerhebung

Beschreiben Sie Instrumente und Ablauf: den Fragebogen und woher seine Skalen stammen, den Interviewleitfaden, den Versuchsaufbau oder die durchsuchten Datenbanken, mit Zeitraum und Bedingungen. Fragebogen und Leitfaden gehören in den Anhang.

### Datenauswertung

Erklären Sie, wie aus Rohdaten Ergebnisse wurden. Nennen Sie bei quantitativen Studien die statistischen Verfahren und die Software, etwa eine Regressionsanalyse mit SPSS oder R. Nennen Sie bei qualitativen Studien das Verfahren, etwa die qualitative Inhaltsanalyse nach Mayring oder eine thematische Analyse, und gegebenenfalls Software wie MAXQDA oder NVivo. Unser Ratgeber zur [Wahl der Auswertungsmethode](/blog/@data-analysis-method) vergleicht die Optionen.

### Ethik und Datenschutz

Einwilligung, Anonymisierung, Datenspeicherung nach DSGVO und gegebenenfalls ein Ethikvotum: Wenn Menschen beteiligt sind, gehört dieser Abschnitt dazu.

### Limitationen

Jede Methode hat Schwächen: kleine Stichprobe, Selbstauskünfte, ein einziger Standort. Benennen Sie sie und erklären Sie, wie Sie ihre Wirkung begrenzt haben.

## Tipps für einen starken Methodenteil

- **Schreiben Sie im Präteritum:** „Es wurden zwölf Interviews geführt.“
- **Verknüpfen Sie jede Entscheidung mit der Forschungsfrage.**
- **Belegen Sie Ihre Entscheidungen** mit Methodenliteratur.
- **Bleiben Sie beim Exposé** oder erklären Sie, was sich geändert hat.
- **Keine Ergebnisse vorwegnehmen:** Dafür gibt es das Ergebniskapitel.

> **Tipp:** Schreiben Sie einen ersten Entwurf des Methodenteils vor der Datenerhebung. So treffen Sie Entscheidungen, die Sie später sonst aufhalten würden.

## Bezug zum Rest der Arbeit

Der [Forschungsstand](/blog/@literature-review) begründet oft Ihre Methode: Beruhen bisherige Studien auf Fragebögen, können Interviews Neues zeigen. Das Exposé enthält meist eine erste Fassung dieses Kapitels, deshalb ist unser Ratgeber zum [Exposé](/blog/@research-proposal) ein guter Ausgangspunkt.

Wenn Sie Hilfe bei Methodik oder der ganzen Arbeit möchten, arbeitet unser [Service für Bachelor- und Masterarbeiten](/services/thesis) Kapitel für Kapitel mit einer Autorin oder einem Autor aus Ihrem Fach.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-oder-r-auswertungsmethode-waehlen",
    title: "SPSS, NVivo oder R? Die richtige Auswertungsmethode wählen",
    description:
      "Quantitativ oder qualitativ auswerten, welche Verfahren zu Ihrer Forschungsfrage passen und wann SPSS, R, Stata, MAXQDA, NVivo oder Excel sinnvoll sind.",
    body: `
Die Wahl der Auswertungsmethode gehört zu den wichtigsten Entscheidungen einer Abschlussarbeit oder eines Fachartikels. Die richtige Methode hängt von drei Dingen ab: Ihrer Forschungsfrage, der Art Ihrer Daten und den Konventionen Ihres Fachs. Die Software kommt zuletzt, sie ist nur das Werkzeug.

## Schritt 1: Von der Forschungsfrage ausgehen

- Fragen nach **Häufigkeiten, Unterschieden oder Einflüssen** verlangen eine quantitative Auswertung. Beispiel: „Verbessert Online-Nachhilfe die Prüfungsnoten?“
- Fragen nach **Erfahrungen, Deutungen und Prozessen** verlangen eine qualitative Auswertung. Beispiel: „Wie erleben Erstsemester Online-Nachhilfe?“
- Brauchen Sie beides, verbindet ein **Mixed-Methods-Design** die Ansätze, etwa eine Befragung mit anschließenden Interviews.

## Schritt 2: Die Methode an die Daten anpassen

### Quantitative Daten (Zahlen)

- **Deskriptive Statistik:** Mittelwerte, Mediane, Häufigkeiten und Prozente zur Beschreibung der Stichprobe. Gehört in jede quantitative Arbeit.
- **Gruppen vergleichen:** t-Test bei zwei Gruppen, Varianzanalyse (ANOVA) bei drei oder mehr, oder nichtparametrische Verfahren wie der Mann-Whitney-U-Test, wenn keine Normalverteilung vorliegt.
- **Zusammenhänge:** Korrelation nach Pearson oder Spearman und Chi-Quadrat-Test für kategoriale Daten.
- **Einflüsse vorhersagen:** lineare Regression für metrische, logistische Regression für dichotome Zielvariablen.
- **Skalen prüfen:** Reliabilitätsanalyse (Cronbachs Alpha) und Faktorenanalyse für Fragebogenskalen.

### Qualitative Daten (Texte, Bilder, Beobachtungen)

- **Qualitative Inhaltsanalyse nach Mayring:** im deutschsprachigen Raum sehr verbreitet, regelgeleitet mit Kategoriensystem.
- **Thematische Analyse:** wiederkehrende Bedeutungsmuster in Interviews erkennen, flexibel und international anerkannt.
- **Grounded Theory:** aus den Daten eine neue Theorie entwickeln.
- **Diskurs- oder Narrationsanalyse:** Sprache und Erzählungen im Detail untersuchen.

## Schritt 3: Die Software wählen

- **SPSS:** Statistik per Menü, Standard in Psychologie, Pädagogik, Pflege und Sozialwissenschaften.
- **R:** kostenlos und sehr leistungsfähig, ideal für komplexe Modelle und Grafiken, erfordert aber Programmierung.
- **Stata:** verbreitet in Volkswirtschaft, Public Health und Epidemiologie.
- **Python:** für große Datenmengen, Textanalyse und maschinelles Lernen.
- **Excel:** genügt für deskriptive Statistik und Diagramme in kleinen Projekten.
- **MAXQDA und NVivo:** Software zum Kodieren qualitativer Daten, MAXQDA ist an deutschen Hochschulen besonders verbreitet.

> **Tipp:** Nutzen Sie die Software Ihres Lehrstuhls. Ihre Betreuung kann helfen, und Prüfende kennen die Ausgaben.

## Häufige Fehler

- **Voraussetzungen nicht prüfen:** Viele Tests setzen Normalverteilung oder Varianzhomogenität voraus.
- **Zu viele Tests:** Werten Sie aus, was Ihre Forschungsfragen beantwortet, nicht alles, was die Software kann.
- **Ausgaben ohne Interpretation:** Ein p-Wert oder eine Liste von Codes ist noch kein Ergebnis.
- **Zu kleine Stichprobe:** Schätzen Sie die nötige Größe vor der Erhebung.

## Die Auswertung darstellen

Beschreiben Sie das Verfahren im [Methodenteil](/blog/@methodology-chapter), stellen Sie die Ergebnisse mit klaren Tabellen und Abbildungen dar und interpretieren Sie sie in der Diskussion.

Wenn Ihre Daten vorliegen und eine Expertin oder ein Experte die Auswertung übernehmen soll, deckt unser [Service für Datenanalyse](/services/data-analysis) SPSS, R, Stata, Python, NVivo und Excel zum Festpreis ab.
`,
  },
  {
    id: "reviewer-response",
    slug: "auf-gutachterkommentare-antworten",
    title: "Auf Gutachterkommentare antworten: Response Letter mit Vorlage",
    description:
      "Wie Sie nach dem Peer Review auf Gutachterkommentare antworten: Aufbau des Response Letters, Ton, Umgang mit Widerspruch und eine Vorlage.",
    body: `
Eine Entscheidung mit „major revisions“ oder „minor revisions“ ist eine gute Nachricht: Die Zeitschrift möchte Ihren Artikel veröffentlichen, wenn Sie auf die Einwände der Gutachtenden eingehen. Wie Sie antworten, ist fast so wichtig wie die Änderungen selbst. Ein klarer, höflicher Response Letter, der Punkt für Punkt antwortet, erleichtert der Herausgeberin oder dem Herausgeber die Annahme.

## Bevor Sie beginnen

- **Lesen Sie die Kommentare und warten Sie einen Tag.** Die erste Reaktion auf Kritik ist selten die beste Grundlage.
- **Sortieren Sie die Kommentare** in leichte Korrekturen, größere Änderungen (neue Analysen, mehr Literatur) und Punkte, bei denen Sie widersprechen.
- **Prüfen Sie die Frist** und bitten Sie früh um Verlängerung, wenn Sie mehr Zeit brauchen.
- **Lesen Sie die Vorgaben zur Wiedereinreichung:** Viele Zeitschriften verlangen eine Fassung mit sichtbaren Änderungen, eine saubere Fassung und einen separaten Response Letter.

## Aufbau des Response Letters

1. **Ein kurzes Anschreiben an die Herausgeberschaft:** Dank an Herausgeberschaft und Gutachtende sowie eine Zusammenfassung der wichtigsten Änderungen in zwei oder drei Sätzen.
2. **Eine Antwort Punkt für Punkt:** Jeden Kommentar vollständig zitieren, die Antwort direkt darunter.
3. **Für jede Änderung den Ort angeben:** Seite und Zeilen in der überarbeiteten Fassung, kurze neue Passagen zitieren.

## Vorlage für eine Antwort

> **Gutachter 1, Kommentar 3:** „Die Stichprobengröße erscheint für die Regressionsanalyse gering.“
>
> **Antwort:** Vielen Dank für diesen Hinweis. Wir haben eine Poweranalyse ergänzt (Methoden, Seite 8, Zeilen 112–118). Sie zeigt, dass unsere Stichprobe von 184 Teilnehmenden eine Teststärke von 80 % für mittlere Effekte bietet. Diese Limitation haben wir außerdem in der Diskussion aufgenommen (Seite 15, Zeilen 301–305).

Halten Sie dieses Muster bei jedem Kommentar ein: danken, ändern, verorten.

## Umgang mit Kommentaren, denen Sie nicht zustimmen

Sie müssen nicht jeden Vorschlag annehmen, aber auf jeden eingehen.

- **Widersprechen Sie mit Belegen,** also mit Literatur oder Daten, nicht mit Emotionen.
- **Suchen Sie einen Mittelweg:** Selbst wenn Sie bei Ihrem Ansatz bleiben, können Sie ihn im Text präzisieren.
- **Bleiben Sie höflich:** „Wir sehen das anders, weil ...“ wirkt besser als „Der Gutachter hat das missverstanden“.
- **Widersprechen sich zwei Gutachtende,** erklären Sie, welchem Rat Sie gefolgt sind und warum.

## Häufige Fehler

- Vage Antworten („Wir haben das berücksichtigt“) ohne Angabe, wie und wo.
- Änderungen im Manuskript, die im Response Letter fehlen.
- Kleine Hinweise ignorieren, etwa Tippfehler oder Literaturformatierung.
- Neue, nicht verlangte Behauptungen, die eine weitere Begutachtungsrunde auslösen können.

> **Tipp:** Lassen Sie eine Koautorin oder einen Kollegen den Brief lesen, als wären sie die Gutachtenden. Jede Antwort, die sie nicht überzeugt, sollten Sie überarbeiten.

## Nach der Wiedereinreichung

Meist geht der Artikel an dieselben Gutachtenden. Bei einer gründlichen Überarbeitung werden viele Artikel nach einer Runde angenommen. Wird er abgelehnt, bleiben die Kommentare wertvoll: Nutzen Sie sie, um den Artikel vor der Einreichung bei einer anderen Zeitschrift zu stärken, und prüfen Sie deren [Zitierweise](/blog/@citation-styles) und Autorenrichtlinien.

Unser [Service für Fachartikel zur Veröffentlichung](/services/research-publication) unterstützt Forschende bei Manuskripten und Response Letters, mit einer promovierten Autorin oder einem promovierten Autor aus Ihrem Fach.
`,
  },
  {
    id: "research-problem",
    slug: "forschungsfrage-finden",
    title: "Forschungsfrage finden: so formulieren Sie die Problemstellung",
    description:
      "Wie Sie für Bachelor- oder Masterarbeit eine Forschungslücke finden, die Problemstellung formulieren und daraus eine gute Forschungsfrage machen.",
    body: `
Jede Abschlussarbeit beginnt mit einem Problem: einer Lücke, einem Widerspruch oder einer offenen Frage, die Ihre Forschung bearbeitet. Ein Thema zu wählen ist leicht, daraus eine Problemstellung und eine Forschungsfrage zu machen ist schwieriger. Genau dieser Schritt bestimmt alles Weitere, vom Forschungsstand bis zur Methodik.

## Thema, Problemstellung und Forschungsfrage

- **Thema:** der allgemeine Bereich, zum Beispiel *Homeoffice*.
- **Problemstellung:** was daran unbekannt, unklar oder widersprüchlich ist, zum Beispiel: *Studien sind sich uneinig, ob Homeoffice der Karriere junger Beschäftigter nützt oder schadet.*
- **Forschungsfrage:** die genaue Frage, die Ihre Arbeit beantwortet, zum Beispiel: *Inwiefern beeinflusst Homeoffice die Aufstiegschancen von Beschäftigten in ihren ersten drei Jahren im Unternehmen?*

## Schritt 1: Ein Thema wählen, das Sie trägt

Wählen Sie ein Gebiet, das Sie interessiert, zu Ihrem Studiengang passt und für das genug Literatur und Daten verfügbar sind. Denken Sie auch an den Feldzugang, etwa über ein Praktikum oder ein Unternehmen.

## Schritt 2: Lesen, um die Lücke zu finden

Lesen Sie aktuelle Übersichtsartikel und die Abschnitte zu Limitationen und weiterer Forschung in Studien Ihres Gebiets. Achten Sie auf:

- **widersprüchliche Ergebnisse** zwischen Studien
- **Gruppen, Länder oder Branchen,** die kaum untersucht sind, etwa der deutschsprachige Raum
- **neue Entwicklungen** wie Gesetze, Technologien oder Krisen, die ältere Forschung nicht abdeckt
- **Methoden,** die noch nicht auf die Frage angewendet wurden

Notieren Sie jede Spur beim Lesen. Unser Ratgeber zur [Literaturübersicht](/blog/@literature-review) erklärt, wie Sie die Lektüre nach Themen ordnen.

## Schritt 3: Die Problemstellung als Absatz formulieren

Eine gute Problemstellung beantwortet drei Fragen:

1. Was weiß man bereits, oder wie sollte es sein?
2. Wo liegt die Lücke, der Widerspruch oder die Schwierigkeit?
3. Warum ist das wichtig, und für wen?

**Beispiel:** „Homeoffice ist in Dienstleistungsunternehmen seit 2020 verbreitet. Studien zeigen, dass es die Produktivität steigert, doch seine Wirkung auf Berufseinsteigende ist umstritten und beruht meist auf Angaben von Führungskräften. Ohne die Sicht der jungen Beschäftigten selbst riskieren Unternehmen Regelungen, die deren Karriere bremsen.“

## Schritt 4: Die Forschungsfrage formulieren

Eine gute Forschungsfrage ist:

- **klar und eng:** eine Hauptfrage, bei Bedarf mit zwei oder drei Unterfragen
- **beantwortbar:** Sie können die Daten im vorgesehenen Zeitraum und Umfang erheben
- **offen:** Sie lässt sich nicht mit Ja oder Nein beantworten
- **relevant:** Sie trägt, auch bescheiden, zum Forschungsstand bei

Formulierungen mit *wie*, *warum* und *inwiefern* funktionieren meist am besten.

> **Tipp:** Testen Sie die Frage, indem Sie den Titel Ihrer Arbeit und den ersten Satz des Fazits schreiben. Wenn Sie sich die Form der Antwort nicht vorstellen können, ist die Frage wahrscheinlich zu vage.

## Checkliste vor dem Gespräch mit der Betreuung

- Kann ich die Problemstellung in zwei Sätzen erklären?
- Habe ich mindestens fünf aktuelle Quellen, die die Lücke zeigen?
- Ist die Frage eng genug für den Umfang? Siehe [wie lang eine Bachelor- oder Masterarbeit ist](/blog/@dissertation-length).
- Weiß ich, welche Daten ich brauche und wie ich sie bekomme?
- Passt die Frage zu den Methoden, die ich anwenden kann?

Steht die Forschungsfrage, können Sie Ihr [Exposé](/blog/@research-proposal) schreiben und die [Gliederung Ihrer Arbeit](/blog/@dissertation-structure) planen.

Wenn Sie Hilfe bei Forschungsfrage oder Arbeit möchten, vermittelt Ihnen unser [Service für Bachelor- und Masterarbeiten](/services/thesis) eine Autorin oder einen Autor aus Ihrem Fach.
`,
  },
  {
    id: "systematic-review",
    slug: "literaturuebersicht-oder-systematischer-review",
    title: "Literaturübersicht oder systematischer Review: der Unterschied",
    description:
      "Die Unterschiede zwischen narrativer Literaturübersicht und systematischem Review, wann Sie welche Form brauchen, und die Schritte nach PRISMA.",
    body: `
Eine Literaturübersicht und ein systematischer Review fassen beide vorhandene Forschung zusammen, erfüllen aber unterschiedliche Zwecke und folgen sehr unterschiedlichen Methoden. Wer früh weiß, was die Aufgabe verlangt, spart Wochen.

## Die kurze Antwort

- Eine **Literaturübersicht** (narrativer Review, Forschungsstand) gibt einen Überblick über das Wissen zu einem Thema, gegliedert nach Themen und Debatten, um die eigene Forschung einzuordnen.
- Ein **systematischer Review** beantwortet eine genaue Frage, indem er **alle** relevanten Studien nach einer vorab festgelegten, nachvollziehbaren Methode sucht und bewertet.

## Die wichtigsten Unterschiede

- **Fragestellung:** breit bei der Literaturübersicht; eng und präzise beim systematischen Review, oft nach dem PICO-Schema (Population, Intervention, Vergleich, Ergebnis).
- **Recherche:** gezielt ausgewählt bei der Literaturübersicht; in mehreren Datenbanken mit dokumentierter Suchstrategie beim systematischen Review.
- **Auswahl:** die relevantesten Studien einerseits; explizite Ein- und Ausschlusskriterien, oft mit zwei unabhängigen Prüfenden, andererseits.
- **Qualitätsbewertung:** optional bei der Literaturübersicht; Pflicht beim systematischen Review, etwa mit CASP-Checklisten oder Risk-of-Bias-Werkzeugen.
- **Synthese:** thematisch einerseits; strukturierte narrative Synthese oder Metaanalyse andererseits.
- **Reproduzierbarkeit:** gering bei der Literaturübersicht; ein systematischer Review sollte bei gleichem Protokoll zum gleichen Ergebnis führen.
- **Dauer:** einige Wochen gegenüber oft mehreren Monaten.

## Wann Sie welche Form brauchen

Eine **Literaturübersicht** passt, wenn:

- sie ein Kapitel (Forschungsstand) Ihrer Abschlussarbeit ist, das die eigene Untersuchung einleitet
- Ihr Thema breit oder neu ist und die Quellen vielfältig sind
- Sie den theoretischen Hintergrund und die Forschungslücke zeigen wollen

Ein **systematischer Review** passt, wenn:

- die Arbeit selbst ein Review ist, häufig in Pflege, Medizin, Public Health und Psychologie
- Sie wissen müssen, was die Evidenz zu einer bestimmten Frage sagt, etwa zur Wirksamkeit einer Intervention
- Ihr Studiengang PRISMA oder ein Protokoll verlangt

Dazwischen gibt es den **Scoping Review**, der die Literatur zu einem breiten Thema systematisch kartiert, ohne die Qualität zu bewerten, und den **Rapid Review**, der einzelne Schritte vereinfacht.

## Die Schritte eines systematischen Reviews

1. Eine präzise Frage formulieren, etwa mit PICO.
2. Ein Protokoll schreiben und bei größeren Reviews registrieren, zum Beispiel bei PROSPERO.
3. Eine Suchstrategie mit Schlagwörtern und Synonymen entwickeln und in mehreren Datenbanken ausführen, etwa PubMed, CINAHL, PsycINFO oder Scopus.
4. Titel und Abstracts, danach Volltexte nach den Kriterien sichten.
5. Die Qualität jeder eingeschlossenen Studie bewerten.
6. Die Daten in eine Tabelle extrahieren.
7. Die Ergebnisse narrativ oder per Metaanalyse zusammenführen.
8. Den Prozess mit einem PRISMA-Flussdiagramm darstellen.

> **Tipp:** Führen Sie ein Suchprotokoll mit Datenbank, Datum, genauem Suchstring und Trefferzahl. Sie brauchen es für den Methodenteil und das PRISMA-Diagramm.

## Beide Formen gut schreiben

Fassen Sie Studien nicht einzeln nacheinander zusammen. Vergleichen Sie sie, zeigen Sie Übereinstimmungen und Widersprüche und erklären Sie, was die Evidenz für Ihre Frage bedeutet. Unser Ratgeber zur [Literaturübersicht in 6 Schritten](/blog/@literature-review) erklärt das Vorgehen, und unser Ratgeber zum [richtigen Zitieren](/blog/@citation-styles) hilft beim Literaturverzeichnis.

Unser [Service für Literaturübersichten](/services/literature-review) umfasst narrative, Scoping- und systematische Reviews, geschrieben von Fachleuten, die die Datenbanken Ihres Fachs kennen.
`,
  },
];

export default posts;
