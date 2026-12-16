import type { BlogArticle } from "@/lib/blog/types";

// Guide aggiunte a dicembre 2026. I link ad altre guide si scrivono
// "/blog/@<id>" e prendono l'indirizzo italiano (vedi lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-length",
    slug: "quante-pagine-tesi-di-laurea",
    title: "Quante pagine deve avere una tesi di laurea?",
    description:
      "Lunghezza tipica di tesi triennale, magistrale e di dottorato, quante parole stanno in una pagina e come ripartire le pagine tra i capitoli.",
    body: `
Non esiste una risposta unica: ogni ateneo, e spesso ogni relatore, stabilisce la propria lunghezza. Le cifre però sono abbastanza prevedibili in base al livello, e una volta nota la tua puoi pianificare ogni capitolo. Il regolamento del tuo corso di laurea ha sempre l'ultima parola, anche su cosa conta e cosa no.

## Lunghezza tipica per livello

In Italia le fasce più comuni sono:

- **Tesi triennale (prova finale):** 30 a 60 pagine, circa 9.000 a 18.000 parole
- **Tesi magistrale:** 80 a 150 pagine, circa 25.000 a 45.000 parole
- **Tesi di dottorato:** 200 a 400 pagine, a seconda della disciplina

Nelle discipline scientifiche le tesi sono spesso più brevi nel testo ma ricche di tabelle e grafici; in giurisprudenza e nelle materie umanistiche sono di solito le più lunghe.

## Quante parole stanno in una pagina?

Una pagina standard in Times New Roman 12 con margini di 2,5 cm contiene circa:

- **275 parole** con interlinea doppia (2,0)
- **circa 410 parole** con interlinea 1,5, la più diffusa nelle tesi italiane
- **circa 550 parole** con interlinea singola (1,0)

Molti atenei misurano le pagine in battute (caratteri spazi inclusi): una cartella standard è di circa 1.800 battute, cioè 250-300 parole. Titoli, tabelle, figure e note riducono le parole per pagina.

> **Consiglio:** pianifica in parole o battute, non in pagine. Il conteggio non cambia se modifichi il carattere o l'interlinea.

## Come ripartire la lunghezza tra i capitoli

Per una tesi empirica, una ripartizione comune è:

1. Introduzione: circa 10%
2. Quadro teorico e revisione della letteratura: 20-30%
3. Metodologia: 10-15%
4. Risultati: 15-20%
5. Discussione: 15-20%
6. Conclusioni: 5-10%

Per una tesi magistrale di 100 pagine significa circa 10 pagine di introduzione, 25 di quadro teorico, 12 di metodologia, 18 di risultati, 20 di discussione e 7 di conclusioni. La nostra guida su [come strutturare una tesi di laurea](/blog/@dissertation-structure) spiega cosa va in ogni capitolo.

## Cosa conta nella lunghezza?

Di solito conta il testo dall'introduzione alle conclusioni, note comprese. In genere sono esclusi:

- frontespizio, dedica, ringraziamenti e abstract
- indice ed elenchi di tabelle e figure
- bibliografia e sitografia
- appendici

Se il regolamento non lo dice, chiedi al relatore invece di indovinare.

## Si può superare la lunghezza?

Spesso è tollerato uno scarto del 10% in più o in meno. Oltre, la commissione può penalizzare un testo troppo lungo o troppo scarno. Se sei troppo lungo, elimina le ripetizioni nel quadro teorico e sposta i dati grezzi in appendice; se sei troppo corto, approfondisci la discussione.

## Organizzare il tempo

Scrivere richiede meno tempo di leggere e analizzare. Per una tesi magistrale, dedica circa un terzo del tempo alle letture e alla [domanda di ricerca](/blog/@research-problem), un terzo alla raccolta e analisi dei dati e un terzo alla scrittura e revisione. Tieni almeno una settimana finale per impaginazione e [stile di citazione](/blog/@citation-styles).

Se ti serve supporto per una tesi completa o un singolo capitolo, il nostro [servizio per tesi di laurea](/services/thesis) ha un prezzo a pagina, e puoi vedere il costo per la tua lunghezza nella [pagina dei prezzi](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "come-scrivere-la-tesi-di-un-saggio",
    title: "Come scrivere la tesi di un saggio argomentativo (con esempi)",
    description:
      "Cos'è la tesi di un saggio, come formularla in tre passaggi, con esempi di tesi deboli e forti per saggi argomentativi, analitici ed espositivi.",
    body: `
La tesi è la frase, o le due frasi, dell'introduzione che dicono esattamente cosa sostiene il tuo saggio. Ogni paragrafo successivo deve sostenerla. Una tesi chiara fa la differenza tra un saggio che divaga e uno che convince, ed è spesso la prima cosa che cerca chi corregge.

## Cosa rende buona una tesi

Una tesi solida è:

- **discutibile:** una persona ragionevole potrebbe non essere d'accordo. «I social network sono popolari tra gli adolescenti» è un fatto, non una tesi.
- **precisa:** indica l'argomento, la tua posizione e, se possibile, le ragioni principali.
- **circoscritta:** si può dimostrare per intero nella lunghezza richiesta.
- **ben collocata:** di solito alla fine dell'introduzione.

## Come formulare la tesi in tre passaggi

### 1. Trasforma la traccia in una domanda

Se la traccia è «Smart working e produttività», chiediti: *lo smart working rende i lavoratori più o meno produttivi, e perché?*

### 2. Rispondi in una frase

Prendi posizione in base alle tue letture: «Lo smart working aumenta la produttività della maggior parte dei lavoratori d'ufficio.»

### 3. Aggiungi ragioni e limiti

«Lo smart working aumenta la produttività della maggior parte dei lavoratori d'ufficio, perché elimina gli spostamenti e riduce le interruzioni, a condizione che obiettivi e comunicazione siano ben definiti.»

Questa versione indica la tua posizione, due ragioni e una precisazione: hai già la scaletta del saggio.

## Esempi: tesi deboli e tesi forti

**Saggio argomentativo**

- Debole: «Ci sono argomenti a favore e contro la tassa sullo zucchero.»
- Forte: «Una tassa sulle bevande zuccherate è una misura di salute pubblica efficace, perché ne riduce il consumo e finanzia la prevenzione, anche se il suo effetto sull'obesità richiede anni per manifestarsi.»

**Saggio di analisi letteraria**

- Debole: «*I Malavoglia* parla della famiglia.»
- Forte: «Nei *Malavoglia*, Verga mostra che chi abbandona i valori della famiglia e del lavoro, come 'Ntoni, finisce escluso dalla comunità: l'ideale dell'ostrica è insieme protezione e condanna.»

## Errori da evitare

- **Annunciare invece di argomentare:** «In questo saggio si parlerà di...» indica l'argomento, non la tua posizione.
- **Essere troppo generici:** «La tecnologia ha cambiato la società» non si dimostra in 2.000 parole.
- **Elencare troppe ragioni:** due o tre argomenti principali bastano.
- **Cambiare idea a metà:** se l'argomentazione evolve, riscrivi la tesi perché introduzione e conclusione coincidano.

> **Consiglio:** scrivi una tesi provvisoria prima di iniziare e riformulala alla fine. La tesi definitiva deve descrivere il saggio che hai davvero scritto.

## Dove va la tesi

L'introduzione va dal generale al particolare: un aggancio, il contesto e la tesi. La nostra guida su [come scrivere l'introduzione di un saggio](/blog/@essay-introduction) mostra questa struttura con un esempio completo. Nei lavori lunghi, come la tesi di laurea, questo ruolo lo svolgono l'obiettivo e le domande di ricerca.

Se vuoi aiuto per costruire la tua argomentazione, il nostro [servizio di scrittura di saggi](/services/essay) ti affianca un autore della tua materia.
`,
  },
  {
    id: "methodology-chapter",
    slug: "come-scrivere-la-metodologia-della-tesi",
    title: "Come scrivere il capitolo di metodologia della tesi",
    description:
      "Cosa inserire nel capitolo di metodologia di una tesi: disegno della ricerca, campione, raccolta e analisi dei dati, etica e limiti.",
    body: `
Il capitolo di metodologia spiega come hai risposto alla domanda di ricerca e perché quell'approccio era quello giusto. La commissione lo legge per capire se può fidarsi dei tuoi risultati, quindi deve essere preciso, motivato e onesto sui limiti. Di solito occupa il 10-15% della tesi.

## A cosa serve la metodologia

Una buona metodologia permette al lettore di:

- capire esattamente cosa hai fatto, con dettagli sufficienti per ripeterlo
- vedere perché ogni scelta è adatta alla domanda di ricerca
- valutare l'affidabilità e la validità dei risultati

Descrivere non basta: il voto dipende dalla capacità di **giustificare** le scelte, possibilmente citando manuali di metodologia.

## La struttura del capitolo

### Approccio e disegno della ricerca

Parti dal quadro generale: la ricerca è qualitativa, quantitativa o mista? Si tratta di un esperimento, di un questionario, di un caso di studio, di interviste o di un'analisi di dati secondari? Spiega perché: le domande su esperienze e significati richiedono metodi qualitativi, quelle su quantità e relazioni tra variabili metodi quantitativi.

### Partecipanti, campione o fonti

- popolazione e dimensione del campione
- tipo di campionamento (casuale, stratificato, ragionato, a valanga)
- criteri di inclusione ed esclusione
- per una ricerca d'archivio o documentale, quali fonti e perché

### Raccolta dei dati

Descrivi strumenti e procedura: il questionario e da dove vengono le sue scale, la traccia dell'intervista, il disegno sperimentale o le banche dati consultate, con tempi e condizioni. Metti questionario e traccia in appendice.

### Analisi dei dati

Spiega come sei passato dai dati grezzi ai risultati. Nella ricerca quantitativa, indica i test statistici e il software, per esempio una regressione con SPSS o R. Nella qualitativa, indica l'approccio, come l'analisi tematica, e l'eventuale software come NVivo. La nostra guida per [scegliere il metodo di analisi](/blog/@data-analysis-method) confronta le opzioni.

### Aspetti etici

Consenso informato, anonimato, riservatezza, conservazione dei dati nel rispetto del GDPR e, se necessario, il parere del comitato etico.

### Limiti

Ogni metodo ha punti deboli: campione ridotto, dati autodichiarati, un solo contesto. Indicali e spiega come ne hai ridotto l'effetto.

## Consigli per una metodologia solida

- **Scrivi al passato:** «Sono state condotte dodici interviste.»
- **Collega ogni scelta alla domanda di ricerca.**
- **Cita manuali di metodologia** a sostegno delle scelte.
- **Resta coerente con il progetto di tesi,** oppure spiega cosa è cambiato.
- **Non anticipare i risultati:** hanno il loro capitolo.

> **Consiglio:** scrivi una prima bozza della metodologia prima di raccogliere i dati. Ti costringe a prendere decisioni che altrimenti ti rallenterebbero dopo.

## Il legame con il resto della tesi

La [revisione della letteratura](/blog/@literature-review) giustifica spesso il metodo: se gli studi precedenti usano questionari, le interviste possono offrire qualcosa di nuovo. Il progetto di tesi contiene di solito una prima versione di questo capitolo; la nostra guida su [come scrivere un progetto di ricerca](/blog/@research-proposal) è un buon punto di partenza.

Se ti serve aiuto con la metodologia o con tutta la tesi, il nostro [servizio per tesi di laurea](/services/thesis) procede capitolo per capitolo con un autore della tua area.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-o-r-scegliere-il-metodo-di-analisi",
    title: "SPSS, NVivo o R? Come scegliere il metodo di analisi dei dati",
    description:
      "Analisi quantitativa o qualitativa, quali test scegliere in base alla domanda di ricerca e quando usare SPSS, R, Stata, NVivo o Excel nella tesi.",
    body: `
Scegliere come analizzare i dati è una delle decisioni più importanti di una tesi o di un articolo. Il metodo giusto dipende da tre cose: la domanda di ricerca, il tipo di dati e le consuetudini della tua disciplina. Il software viene per ultimo: è solo lo strumento del metodo.

## Passo 1: parti dalla domanda di ricerca

- Le domande su **quanto, quanto spesso o se una cosa influenza un'altra** richiedono un'analisi quantitativa. Esempio: «Il tutoraggio online migliora i voti agli esami?»
- Le domande su **esperienze, significati e processi** richiedono un'analisi qualitativa. Esempio: «Come vivono il tutoraggio online gli studenti del primo anno?»
- Se ti servono entrambe, un **disegno misto** le combina, per esempio un questionario seguito da interviste.

## Passo 2: adatta il metodo ai dati

### Dati quantitativi (numeri)

- **Statistica descrittiva:** medie, mediane, frequenze e percentuali per descrivere il campione. Necessaria in ogni studio quantitativo.
- **Confrontare gruppi:** test t per due gruppi, ANOVA per tre o più, oppure test non parametrici come Mann-Whitney se i dati non sono distribuiti normalmente.
- **Relazioni tra variabili:** correlazione di Pearson o Spearman e test del chi quadrato per variabili categoriali.
- **Prevedere un esito:** regressione lineare per variabili continue, regressione logistica per variabili sì/no.
- **Misurare costrutti:** affidabilità (alfa di Cronbach) e analisi fattoriale per le scale di un questionario.

### Dati qualitativi (parole, immagini, osservazioni)

- **Analisi tematica:** individuare schemi di significato in interviste o risposte aperte. Flessibile e molto accettata.
- **Analisi del contenuto:** categorizzare e contare in modo sistematico, per esempio in articoli di giornale.
- **Grounded theory:** costruire una teoria a partire dai dati attraverso il confronto costante.
- **Analisi del discorso o narrativa:** studiare a fondo linguaggio e racconti.

## Passo 3: scegli il software

- **SPSS:** statistica con menu, standard in psicologia, scienze dell'educazione, infermieristica e scienze sociali.
- **R:** gratuito e molto potente, ideale per modelli avanzati e grafici, ma richiede di programmare.
- **Stata:** diffuso in economia, sanità pubblica ed epidemiologia.
- **Python:** per grandi quantità di dati, analisi dei testi e machine learning.
- **Excel:** sufficiente per statistiche descrittive e grafici nei piccoli progetti.
- **NVivo** (o ATLAS.ti e MAXQDA): per codificare dati qualitativi quando le interviste sono molte.

> **Consiglio:** usa il software del tuo dipartimento o del relatore. Potrà aiutarti, e la commissione ne conosce i risultati.

## Errori frequenti

- **Scegliere un test senza verificarne le condizioni:** normalità, omogeneità delle varianze, numerosità.
- **Fare troppi test:** analizza ciò che risponde alle tue domande, non tutto ciò che il software permette.
- **Copiare l'output senza interpretarlo:** un valore p o un elenco di codici non è un risultato.
- **Un campione troppo piccolo:** stima la numerosità necessaria prima di raccogliere i dati.

## Presentare l'analisi

Descrivi il metodo nel [capitolo di metodologia](/blog/@methodology-chapter), presenta i risultati con tabelle e grafici chiari e interpretali nella discussione.

Se hai già i dati e vuoi che un esperto esegua e scriva l'analisi, il nostro [servizio di analisi dei dati](/services/data-analysis) copre SPSS, R, Stata, Python, NVivo ed Excel a prezzo fisso.
`,
  },
  {
    id: "reviewer-response",
    slug: "rispondere-ai-revisori",
    title: "Come rispondere ai commenti dei revisori (con modello)",
    description:
      "Come scrivere la risposta ai revisori dopo la peer review: struttura, tono, gestione dei disaccordi e un modello punto per punto.",
    body: `
Ricevere una decisione di «major revision» o «minor revision» è una buona notizia: la rivista vuole pubblicare il tuo articolo se rispondi alle osservazioni dei revisori. Il modo in cui rispondi conta quasi quanto le modifiche. Una lettera chiara, cortese e punto per punto rende facile all'editor accettare il manoscritto rivisto.

## Prima di iniziare

- **Leggi i commenti e aspetta un giorno.** La prima reazione a una critica raramente è la base migliore per rispondere.
- **Classifica i commenti** in correzioni semplici, modifiche sostanziali (nuove analisi, più letteratura) e punti su cui non sei d'accordo.
- **Controlla la scadenza** e chiedi presto una proroga all'editor se serve.
- **Leggi le istruzioni per il reinvio:** molte riviste chiedono una versione con revisioni visibili, una pulita e una lettera di risposta separata.

## La struttura della lettera di risposta

1. **Una breve nota all'editor:** ringrazia editor e revisori e riassumi le modifiche principali in due o tre frasi.
2. **Una risposta punto per punto:** copia ogni commento per intero e scrivi la risposta subito sotto.
3. **Indica dove si trova ogni modifica:** pagina e righe del manoscritto rivisto, citando il nuovo testo se è breve.

## Un modello punto per punto

> **Revisore 1, commento 3:** «La dimensione del campione sembra ridotta per l'analisi di regressione.»
>
> **Risposta:** Ringraziamo il revisore per l'osservazione. Abbiamo aggiunto un'analisi della potenza (Metodi, pagina 8, righe 112-118), che mostra che il nostro campione di 184 partecipanti offre una potenza dell'80% per rilevare un effetto medio. Abbiamo inoltre aggiunto questo limite alla discussione (pagina 15, righe 301-305).

Ripeti lo schema per ogni commento: ringraziare, intervenire, indicare dove.

## Come gestire un disaccordo

Non devi accettare ogni suggerimento, ma devi rispondere a tutti.

- **Dissenti con le prove,** con letteratura o dati, mai con l'emotività.
- **Cerca una soluzione intermedia:** anche se mantieni il tuo approccio, puoi aggiungere una frase che lo chiarisca.
- **Resta cortese:** «Ci permettiamo di non concordare, perché...» funziona molto meglio di «Il revisore ha frainteso».
- **Se due revisori si contraddicono,** spiega quale consiglio hai seguito e perché.

## Errori frequenti

- Rispondere in modo vago («Abbiamo tenuto conto del commento») senza dire come e dove.
- Modificare il manoscritto senza indicarlo nella lettera.
- Ignorare i commenti minori, come refusi o formato dei riferimenti.
- Aggiungere affermazioni nuove non richieste, che possono portare a un altro giro di revisione.

> **Consiglio:** chiedi a un coautore di leggere la lettera come se fosse il revisore. Se una risposta non lo convincerebbe, riscrivila.

## Dopo il reinvio

L'articolo di solito torna agli stessi revisori. Con una revisione accurata, molti articoli vengono accettati dopo un solo giro. In caso di rifiuto, i commenti restano preziosi: usali per migliorare l'articolo prima di inviarlo a un'altra rivista, verificandone lo [stile di citazione](/blog/@citation-styles) e le istruzioni per gli autori.

Il nostro [servizio di articoli scientifici per pubblicazione](/services/research-publication) aiuta i ricercatori a preparare manoscritti e risposte ai revisori, con un autore dottore di ricerca nella tua area.
`,
  },
  {
    id: "research-problem",
    slug: "come-trovare-la-domanda-di-ricerca",
    title: "Come trovare la domanda di ricerca della tesi (con esempi)",
    description:
      "Come passare dall'argomento al problema e alla domanda di ricerca della tesi di laurea, passo dopo passo, con esempi e una checklist.",
    body: `
Ogni tesi parte da un problema: una lacuna, una contraddizione o una domanda ancora aperta a cui la tua ricerca risponde. Scegliere un argomento è facile; trasformarlo in un problema di ricerca è più difficile, ed è il passo che condiziona tutto il resto, dal quadro teorico alla metodologia.

## Argomento, problema e domanda di ricerca

- **Argomento:** l'area generale, per esempio *lo smart working*.
- **Problema di ricerca:** ciò che non si sa, non è chiaro o è contraddittorio, per esempio: *gli studi non concordano sul fatto che lo smart working favorisca o penalizzi la carriera dei giovani dipendenti*.
- **Domanda di ricerca:** la domanda precisa a cui risponde la tesi, per esempio: *in che misura lo smart working influisce sulle possibilità di avanzamento dei dipendenti nei primi tre anni in azienda?*

## Passo 1: scegli un argomento che ti accompagni per mesi

Scegli un'area che ti interessa, coerente con il tuo corso e con abbastanza letteratura e dati disponibili. Pensa anche all'accesso al campo: tirocinio, aziende o persone da intervistare.

## Passo 2: leggi per trovare la lacuna

Leggi articoli di rassegna recenti e le sezioni «limiti» e «ricerche future» degli studi del tuo ambito. Cerca:

- **risultati contraddittori** tra gli studi
- **popolazioni, paesi o settori** poco studiati, per esempio il contesto italiano
- **novità recenti** (una legge, una tecnologia, una crisi) che la ricerca precedente non copre
- **metodi** non ancora applicati alla domanda

Annota ogni spunto. La nostra guida su [come scrivere la revisione della letteratura](/blog/@literature-review) spiega come organizzare le letture per temi.

## Passo 3: scrivi il problema in un paragrafo

Un buon enunciato del problema risponde a tre domande:

1. Cosa si sa già, o quale sarebbe la situazione ideale?
2. Qual è la lacuna, la tensione o la difficoltà?
3. Perché è importante, e per chi?

**Esempio:** «Lo smart working si è diffuso nelle aziende di servizi dal 2020. Gli studi mostrano che migliora la produttività, ma il suo effetto sui dipendenti a inizio carriera è discusso e si basa soprattutto sul parere dei manager. Senza il punto di vista dei giovani stessi, le aziende rischiano di adottare politiche che ne frenano la crescita.»

## Passo 4: formula la domanda di ricerca

Una buona domanda è:

- **chiara e mirata:** una domanda principale, con due o tre sottodomande se necessario
- **fattibile:** puoi raccogliere i dati nei tempi e nella lunghezza previsti
- **aperta:** non si risponde con un sì o un no
- **rilevante:** aggiunge qualcosa, anche di modesto, a ciò che si sa

Le domande con *come*, *perché* e *in che misura* funzionano di solito meglio.

> **Consiglio:** metti alla prova la domanda scrivendo il titolo della tesi e la prima frase delle conclusioni. Se non riesci a immaginare la forma della risposta, la domanda è troppo vaga.

## Checklist prima dell'incontro con il relatore

- Riesco a spiegare il problema in due frasi?
- Ho trovato almeno cinque fonti recenti che mostrano la lacuna?
- La domanda è abbastanza circoscritta per la lunghezza? Vedi [quante pagine deve avere una tesi](/blog/@dissertation-length).
- So quali dati mi servono e come ottenerli?
- La domanda è adatta ai metodi che posso usare?

Con problema e domanda chiari, puoi scrivere il [progetto di ricerca](/blog/@research-proposal) e pianificare la [struttura della tesi](/blog/@dissertation-structure).

Se ti serve aiuto per definire la domanda di ricerca o scrivere la tesi, il nostro [servizio per tesi di laurea](/services/thesis) ti affianca un autore della tua area.
`,
  },
  {
    id: "systematic-review",
    slug: "revisione-della-letteratura-o-revisione-sistematica",
    title: "Revisione della letteratura o sistematica: le differenze",
    description:
      "Le differenze tra revisione narrativa della letteratura e revisione sistematica, quando usare ciascuna e le fasi di una revisione sistematica con PRISMA.",
    body: `
Una revisione della letteratura e una revisione sistematica riassumono entrambe la ricerca esistente, ma rispondono a esigenze diverse e seguono metodi molto diversi. Sapere quale richiede la tua tesi ti fa risparmiare settimane.

## La risposta breve

- Una **revisione della letteratura** (o narrativa) offre una panoramica di ciò che si sa su un argomento, organizzata per temi e dibattiti, per collocare la tua ricerca.
- Una **revisione sistematica** risponde a una domanda precisa cercando e valutando **tutti** gli studi pertinenti con un metodo definito in anticipo e riproducibile.

## Le principali differenze

- **Domanda:** ampia nella revisione narrativa; stretta e mirata in quella sistematica, spesso con lo schema PICO (popolazione, intervento, confronto, esito).
- **Ricerca:** selettiva da un lato; in più banche dati con una strategia documentata dall'altro.
- **Selezione:** gli studi più pertinenti contro criteri espliciti di inclusione ed esclusione, spesso con due revisori indipendenti.
- **Valutazione della qualità:** facoltativa nella narrativa; obbligatoria nella sistematica, con strumenti come le checklist CASP o le scale di rischio di bias.
- **Sintesi:** per temi contro una sintesi narrativa strutturata o una meta-analisi.
- **Riproducibilità:** bassa nella narrativa; la sistematica deve dare lo stesso risultato a chi segue lo stesso protocollo.
- **Tempi:** settimane contro, spesso, diversi mesi.

## Quando usare l'una o l'altra

Usa una **revisione della letteratura** quando:

- è il capitolo teorico della tesi che introduce la tua ricerca
- l'argomento è ampio o recente, con fonti varie
- devi mostrare il contesto teorico e la lacuna che il tuo studio colma

Usa una **revisione sistematica** quando:

- la tesi stessa è una revisione, frequente in infermieristica, medicina, sanità pubblica e psicologia
- devi sapere cosa dicono le evidenze su una domanda precisa, come l'efficacia di un intervento
- il tuo corso richiede PRISMA o un protocollo

Esistono anche forme intermedie: la **scoping review** mappa in modo sistematico la ricerca su un tema ampio senza valutarne la qualità, e la **rapid review** semplifica alcune fasi.

## Le fasi di una revisione sistematica

1. Definire una domanda mirata, per esempio con PICO.
2. Scrivere un protocollo e, per le revisioni più ampie, registrarlo (per esempio su PROSPERO).
3. Costruire una stringa di ricerca con parole chiave e sinonimi e lanciarla in più banche dati come PubMed, CINAHL, PsycINFO o Scopus.
4. Selezionare titoli e abstract, poi i testi completi, secondo i criteri.
5. Valutare la qualità di ogni studio incluso.
6. Estrarre i dati in una tabella.
7. Sintetizzare i risultati in forma narrativa o con una meta-analisi.
8. Presentare il processo con un diagramma di flusso PRISMA.

> **Consiglio:** tieni un registro di ogni ricerca con banca dati, data, stringa esatta e numero di risultati. Ti servirà per la metodologia e il diagramma PRISMA.

## Scrivere bene entrambe

Evita di riassumere gli studi uno per uno. Confrontali, mostra dove concordano e dove no, e spiega cosa significano le evidenze per la tua domanda. La nostra guida su [come scrivere la revisione della letteratura](/blog/@literature-review) lo spiega in sei passi, e quella sugli [stili di citazione](/blog/@citation-styles) ti aiuta con la bibliografia.

Il nostro [servizio di revisione della letteratura](/services/literature-review) copre revisioni narrative, scoping e sistematiche, scritte da uno specialista che conosce le banche dati del tuo campo.
`,
  },
];

export default posts;
