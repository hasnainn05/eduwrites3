import type { PostId, PostQA } from "@/lib/blog/types";

// In sintesi (all'inizio di ogni guida) e domande frequenti (alla fine, con
// dati strutturati FAQ).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Una tesi triennale ha di solito 30-60 pagine, una tesi magistrale 80-150 pagine e una tesi di dottorato 200-400 pagine.",
      "Una pagina contiene circa 275 parole con interlinea doppia, 410 con interlinea 1,5 e 550 con interlinea singola.",
      "Ripartizione tipica: introduzione 10%, quadro teorico 20-30%, metodologia 10-15%, risultati e discussione 15-20% ciascuno, conclusioni 5-10%.",
      "Bibliografia, appendici, frontespizio e abstract di solito non contano; decide il regolamento del tuo corso.",
    ],
    faqs: [
      {
        question: "Quante pagine deve avere una tesi triennale?",
        answer: "Di solito 30-60 pagine esclusa la bibliografia, ma molti corsi chiedono una prova finale più breve. Controlla il regolamento del tuo corso di laurea.",
      },
      {
        question: "Quante parole ha una tesi magistrale?",
        answer: "Con 80-150 pagine a interlinea 1,5, circa 25.000-45.000 parole, a seconda di tabelle, grafici e note.",
      },
      {
        question: "Quante battute ha una pagina di tesi?",
        answer: "Una cartella standard è di circa 1.800 battute spazi inclusi; con interlinea 1,5 e corpo 12 una pagina ne contiene spesso 2.000-2.500.",
      },
      {
        question: "La bibliografia conta nel numero di pagine?",
        answer: "Di solito no: bibliografia, appendici, indice e frontespizio sono esclusi. Le note a piè di pagina invece spesso contano.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "La tesi è la posizione che il saggio sostiene, espressa in una o due frasi alla fine dell'introduzione.",
      "Una buona tesi è discutibile, precisa e abbastanza circoscritta da poter essere dimostrata.",
      "Formulala in tre passaggi: trasforma la traccia in domanda, rispondi in una frase, aggiungi ragioni e limiti.",
      "Rivedi la tesi alla fine perché corrisponda all'argomentazione che hai davvero sviluppato.",
    ],
    faqs: [
      {
        question: "Quanto deve essere lunga la tesi di un saggio?",
        answer: "Una o due frasi, che riassumano la tua posizione e le ragioni principali.",
      },
      {
        question: "Dove va la tesi?",
        answer: "Di solito alla fine dell'introduzione, dopo l'aggancio e il contesto.",
      },
      {
        question: "La tesi può essere una domanda?",
        answer: "No. La domanda presenta il problema; la tesi deve dare la tua risposta.",
      },
      {
        question: "Che differenza c'è tra tesi e argomenti?",
        answer: "La tesi è l'idea principale che sostieni; gli argomenti sono le ragioni e le prove che la sostengono nei paragrafi.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "La metodologia spiega cosa hai fatto per rispondere alla domanda di ricerca e perché quell'approccio era adatto.",
      "Comprende disegno della ricerca, campione, raccolta e analisi dei dati, etica e limiti.",
      "Ogni scelta va giustificata, possibilmente con manuali di metodologia.",
      "Occupa di solito il 10-15% della tesi e si scrive al passato.",
    ],
    faqs: [
      {
        question: "Quanto deve essere lungo il capitolo di metodologia?",
        answer: "Circa il 10-15% della tesi: 10-15 pagine in una tesi magistrale di 100 pagine.",
      },
      {
        question: "Che differenza c'è tra metodo e metodologia?",
        answer: "Il metodo è lo strumento concreto, come un questionario o le interviste; la metodologia è l'approccio complessivo e la sua giustificazione.",
      },
      {
        question: "Serve parlare di GDPR nella metodologia?",
        answer: "Se hai raccolto dati personali sì: spiega come hai ottenuto il consenso, anonimizzato e conservato i dati.",
      },
      {
        question: "Dove metto il questionario o la traccia delle interviste?",
        answer: "In appendice, con un rimando nel capitolo di metodologia, che ne descrive contenuto e costruzione.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Scegli il metodo di analisi prima in base alla domanda di ricerca, poi ai dati, e il software per ultimo.",
      "Le domande su quantità ed effetti richiedono un'analisi quantitativa; quelle su esperienze e significati un'analisi qualitativa.",
      "SPSS va bene per iniziare nelle scienze sociali, R e Python per analisi avanzate, Stata per economia e sanità, NVivo per la codifica qualitativa.",
      "Verifica sempre le condizioni di un test statistico e interpreta i risultati rispetto alla tua domanda.",
    ],
    faqs: [
      {
        question: "Meglio SPSS o R per la tesi?",
        answer: "SPSS è più facile da imparare e diffuso in psicologia e scienze dell'educazione. R è gratuito e più potente, ma richiede di programmare. Usa quello del tuo dipartimento.",
      },
      {
        question: "Qual è il metodo qualitativo più usato?",
        answer: "L'analisi tematica, che individua schemi di significato in interviste o risposte aperte.",
      },
      {
        question: "Serve NVivo per analizzare le interviste?",
        answer: "No. Aiuta a organizzare i codici quando le interviste sono molte, ma poche interviste si possono codificare con rigore anche in Word o Excel.",
      },
      {
        question: "Quale test uso per confrontare due gruppi?",
        answer: "Il test t se i dati sono approssimativamente normali, altrimenti il test di Mann-Whitney. Per tre gruppi o più, ANOVA o Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Rispondi a ogni commento dei revisori punto per punto, riportando il commento prima della risposta.",
      "Per ogni modifica indica cosa hai cambiato e dove, con pagina e righe del manoscritto rivisto.",
      "Puoi non essere d'accordo con un revisore, ma con cortesia e con prove.",
      "Mantieni un tono riconoscente e fattuale: anche l'editor legge la lettera.",
    ],
    faqs: [
      {
        question: "Quanto deve essere lunga la lettera di risposta?",
        answer: "Quanto basta per rispondere con chiarezza a ogni commento: breve per i punti minori, completa per le modifiche importanti.",
      },
      {
        question: "Posso rifiutare un suggerimento di un revisore?",
        answer: "Sì, se lo motivi con letteratura o dati e, quando possibile, aggiungi un chiarimento nel manoscritto.",
      },
      {
        question: "Quanto tempo c'è per la revisione?",
        answer: "Di solito 30-90 giorni per una major revision e meno per una minor. Se serve, chiedi una proroga prima della scadenza.",
      },
      {
        question: "Major revision significa che l'articolo sarà accettato?",
        answer: "Non automaticamente, ma la rivista è interessata. Una revisione accurata e ben documentata aumenta molto le probabilità.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "Il problema di ricerca è la lacuna o la contraddizione che la tesi affronta; è più preciso dell'argomento.",
      "Si trova leggendo rassegne recenti e le indicazioni per ricerche future negli studi del tuo ambito.",
      "Scrivilo in un paragrafo: cosa si sa, cosa manca e perché è importante.",
      "Trasformalo in una domanda di ricerca mirata e fattibile, spesso con come, perché o in che misura.",
    ],
    faqs: [
      {
        question: "Che differenza c'è tra problema e domanda di ricerca?",
        answer: "Il problema descrive ciò che non si sa o non è chiaro; la domanda è il modo preciso in cui la tesi lo affronta.",
      },
      {
        question: "Come capisco se la domanda è troppo ampia?",
        answer: "Se non puoi rispondere del tutto nei tempi e nella lunghezza previsti. Restringi popolazione, luogo o periodo.",
      },
      {
        question: "Dove va la domanda di ricerca nella tesi?",
        answer: "Nell'introduzione, dopo il contesto e il problema. Viene ripresa nelle conclusioni, che le danno una risposta.",
      },
      {
        question: "Quante domande di ricerca servono?",
        answer: "Di solito una domanda principale, con due-quattro sottodomande che la articolano.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Una revisione della letteratura offre una panoramica tematica; una revisione sistematica risponde a una domanda precisa usando tutti gli studi pertinenti.",
      "La revisione sistematica segue un protocollo con ricerca documentata in più banche dati, criteri di inclusione espliciti e valutazione della qualità.",
      "I risultati sono spesso presentati con un diagramma PRISMA e talvolta combinati in una meta-analisi.",
      "Per il capitolo teorico della tesi basta una revisione narrativa; la sistematica si usa quando la revisione è lo studio stesso.",
    ],
    faqs: [
      {
        question: "Una revisione sistematica è una revisione della letteratura?",
        answer: "Sì, è la sua forma più rigorosa, con un metodo definito in anticipo e riproducibile.",
      },
      {
        question: "Quanto tempo richiede una revisione sistematica?",
        answer: "Spesso diversi mesi. Per una tesi, sono realistici 3-6 mesi di lavoro.",
      },
      {
        question: "Cos'è PRISMA?",
        answer: "Una linea guida per riportare le revisioni sistematiche. Il suo diagramma di flusso mostra quanti studi sono stati trovati, selezionati, esclusi e inclusi.",
      },
      {
        question: "Cos'è una scoping review?",
        answer: "Una revisione che mappa in modo sistematico la ricerca su un tema ampio senza valutare la qualità dei singoli studi.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Una tesi di laurea comprende di solito abstract, introduzione, quadro teorico, metodologia, risultati, discussione, conclusioni, bibliografia e appendici.",
      "Proporzioni tipiche: introduzione 10%, quadro teorico 20-30%, metodologia 10-15%, risultati e discussione 15-20% ciascuno, conclusioni 5-10%.",
      "Nelle tesi compilative e umanistiche, metodologia, risultati e discussione sono spesso sostituiti da capitoli tematici.",
      "Scrivi l'abstract per ultimo e segui sempre le indicazioni del relatore e del regolamento.",
    ],
    faqs: [
      {
        question: "Quali sono i capitoli di una tesi di laurea?",
        answer: "Di solito introduzione, quadro teorico, metodologia, risultati, discussione e conclusioni, con abstract all'inizio e bibliografia e appendici alla fine.",
      },
      {
        question: "Che differenza c'è tra tesi compilativa e sperimentale?",
        answer: "La compilativa analizza la letteratura esistente su un tema; la sperimentale raccoglie e analizza dati nuovi con una metodologia propria.",
      },
      {
        question: "Da quale capitolo iniziare a scrivere?",
        answer: "Molti iniziano dal quadro teorico e dalla metodologia e scrivono introduzione, conclusioni e abstract alla fine.",
      },
      {
        question: "Che differenza c'è tra risultati e discussione?",
        answer: "I risultati presentano ciò che hai trovato senza interpretarlo; la discussione ne spiega il significato e lo confronta con gli studi precedenti.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "La revisione della letteratura mostra cosa si sa su un tema, come si collegano gli studi e dove si trova la lacuna della tua ricerca.",
      "Si scrive in sei passi: delimitare, cercare con metodo, valutare, individuare temi e lacune, scegliere una struttura, scrivere in modo critico.",
      "Organizzala per temi o dibattiti, non come un elenco di riassunti.",
      "In una tesi occupa di solito il 20-30% del totale.",
    ],
    faqs: [
      {
        question: "Quante fonti servono per una revisione della letteratura?",
        answer: "Spesso 20-40 per una triennale, 40-80 per una magistrale e di più per un dottorato. Conta più la pertinenza del numero.",
      },
      {
        question: "Come si struttura una revisione della letteratura?",
        answer: "Di solito per temi, a volte in ordine cronologico o metodologico. Ogni sezione confronta gli studi e termina con ciò che resta da sapere.",
      },
      {
        question: "Stato dell'arte e revisione della letteratura sono la stessa cosa?",
        answer: "Sostanzialmente sì: entrambi indicano la sintesi critica della ricerca esistente su un argomento.",
      },
      {
        question: "Posso esprimere la mia opinione?",
        answer: "Esprimi una valutazione critica basata sulle prove: quali studi sono più solidi, dove divergono e cosa manca, non un'opinione personale.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA è lo standard in psicologia, scienze dell'educazione e scienze sociali; MLA in letteratura e lingue; Chicago con note a piè di pagina in storia e materie umanistiche.",
      "Harvard è diffuso nelle business school; Vancouver e IEEE usano riferimenti numerati in medicina e ingegneria.",
      "Segui lo stile indicato dal relatore o dal corso e usalo in modo coerente.",
      "Un gestore come Zotero, Mendeley o EndNote fa risparmiare tempo ed evita errori.",
    ],
    faqs: [
      {
        question: "Quale stile di citazione si usa nelle tesi italiane?",
        answer: "Dipende dalla disciplina e dal relatore: APA nelle scienze sociali e psicologiche, note a piè di pagina in stile Chicago nelle materie umanistiche e giuridiche.",
      },
      {
        question: "Che differenza c'è tra APA e Harvard?",
        answer: "Entrambi sono stili autore-data. APA ha un manuale ufficiale unico; Harvard ha molte versioni a seconda dell'ateneo.",
      },
      {
        question: "Bibliografia o riferimenti bibliografici?",
        answer: "I riferimenti includono solo le fonti citate; la bibliografia può comprendere anche opere lette ma non citate.",
      },
      {
        question: "Devo citare anche un'idea parafrasata?",
        answer: "Sì. Ogni idea, dato o risultato preso da una fonte va citato, anche se lo riformuli con parole tue.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Un progetto di ricerca dimostra che il tuo lavoro è rilevante, originale, fattibile e ben pianificato.",
      "Include di solito titolo, contesto, obiettivi e domande, stato dell'arte, metodologia, aspetti etici, cronoprogramma e bibliografia.",
      "Un progetto di tesi è spesso di 1.000-2.000 parole; uno per l'ammissione al dottorato di 2.000-5.000 parole.",
      "Sii concreto su metodo e tempi: i piani vaghi sono la causa più comune di rifiuto.",
    ],
    faqs: [
      {
        question: "Quanto deve essere lungo un progetto di ricerca?",
        answer: "Circa 1.000-2.000 parole per una tesi e 2.000-5.000 per il dottorato. Rispetta il limite indicato.",
      },
      {
        question: "Qual è la parte più importante del progetto?",
        answer: "La domanda di ricerca e la metodologia: chi valuta vuole una domanda chiara e un modo realistico per rispondervi.",
      },
      {
        question: "Posso cambiare la tesi dopo l'approvazione del progetto?",
        answer: "Piccoli aggiustamenti sono normali. Per cambiamenti importanti parlane con il relatore e spiegali nella metodologia.",
      },
      {
        question: "Il progetto deve avere una bibliografia?",
        answer: "Sì: deve citare gli studi chiave che mostrano la lacuna e giustificano il metodo.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "L'introduzione di un saggio ha tre parti: un aggancio, il contesto e la tesi.",
      "Occupa circa il 10% del saggio: un centinaio di parole su 1.000, 200-250 su 2.500.",
      "Si chiude con una tesi chiara e, nei saggi lunghi, con una breve anticipazione della struttura.",
      "Molti autori scrivono la versione definitiva dell'introduzione alla fine.",
    ],
    faqs: [
      {
        question: "Quanto deve essere lunga l'introduzione?",
        answer: "Circa il 10% del totale, di solito un paragrafo nei saggi sotto le 3.000 parole.",
      },
      {
        question: "Come iniziare l'introduzione di un saggio?",
        answer: "Con un dato, un breve esempio o un problema legato direttamente al tema. Evita le definizioni da dizionario e le frasi troppo generiche.",
      },
      {
        question: "Scrivo l'introduzione prima o dopo?",
        answer: "Fai una bozza breve all'inizio per orientarti e riscrivila alla fine perché corrisponda all'argomentazione definitiva.",
      },
      {
        question: "Si può usare la prima persona?",
        answer: "Dipende dalla disciplina e dal docente; molti saggi accademici preferiscono uno stile impersonale.",
      },
    ],
  },
};

export default qa;
