import type { PostId, PostQA } from "@/lib/blog/types";

const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "En engelskspråkig kandidatuppsats är oftast 8 000–12 000 ord, en masteruppsats 12 000–20 000 ord och en doktorsavhandling 70 000–100 000 ord.",
      "En sida med dubbelt radavstånd rymmer cirka 275 engelska ord, med radavstånd 1,5 cirka 410 och med enkelt radavstånd cirka 550.",
      "Planera per kapitel: ungefär 10 % inledning, 20–30 % litteraturöversikt, 10–15 % metod, 15–20 % vardera för resultat och diskussion, 5–10 % slutsats.",
      "Referenser, bilagor, sammanfattning och titelsida räknas oftast inte in i ordgränsen; dina riktlinjer avgör.",
    ],
    faqs: [
      { question: "Hur många sidor är ett arbete på 10 000 ord?", answer: "Cirka 36 sidor med dubbelt radavstånd, 24 med radavstånd 1,5 eller 18 med enkelt, plus titelsida, innehållsförteckning, referenser och bilagor." },
      { question: "Hur lång är en masteruppsats?", answer: "De flesta engelskspråkiga masteruppsatser är 12 000–20 000 ord, eller cirka 45–75 sidor med dubbelt radavstånd. Vissa program anger 10 000 eller upp till 25 000 ord, så kontrollera riktlinjerna." },
      { question: "Räknas referenslistan in i omfånget?", answer: "Oftast inte. De flesta lärosäten räknar inte referenslistan, bilagor, sammanfattning och innehållsförteckning, men räknar hänvisningar i texten." },
      { question: "Får jag gå över ordgränsen?", answer: "Många lärosäten tillåter cirka 10 % över eller under. Utöver det kan du förlora poäng, så korta ner upprepningar eller flytta rådata till bilagor." },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "En tes är en eller två meningar, oftast i slutet av inledningen, som anger textens huvudargument.",
      "En bra tes går att argumentera emot, är specifik och tillräckligt fokuserad för att försvaras inom ditt omfång.",
      "Formulera den i tre steg: gör uppgiften till en fråga, besvara den i en mening, och lägg sedan till dina huvudskäl och gränser.",
      "Justera tesen när texten är klar så att den stämmer med det resonemang du faktiskt förde.",
    ],
    faqs: [
      { question: "Hur lång ska en tes vara?", answer: "En eller två meningar. Längre texter kan ha en något längre tes, men den ska fortfarande gå att läsa i ett andetag." },
      { question: "Var placeras tesen?", answer: "Oftast i slutet av inledningen, efter kroken och sammanhanget, så att läsaren känner till ditt argument innan brödtexten börjar." },
      { question: "Kan en tes vara en fråga?", answer: "Nej. En fråga säger vad du ska utforska, men tesen måste ge ditt svar på den." },
      { question: "Vad är skillnaden mellan tes och kärnmening?", answer: "Tesen anger hela textens argument; en kärnmening anger poängen i ett enskilt stycke, som stödjer tesen." },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Metodkapitlet förklarar vad du gjorde för att besvara forskningsfrågan och varför det angreppssättet var lämpligt.",
      "Det tar upp forskningsdesign, urval, datainsamling, dataanalys, etik och begränsningar.",
      "Motivera varje val, helst med metodlitteratur; att bara beskriva räcker inte.",
      "Det utgör oftast 10–15 % av arbetet och skrivs i preteritum.",
    ],
    faqs: [
      { question: "Hur långt ska metodkapitlet vara?", answer: "Oftast 10–15 % av det totala omfånget: cirka 1 000–1 800 ord i en masteruppsats på 12 000 ord." },
      { question: "Vad är skillnaden mellan metod och metodologi?", answer: "Metoder är de specifika verktyg du använde, som intervjuer eller en enkät; metodologin är den övergripande ansatsen och motiveringen bakom valet av metoder." },
      { question: "Ska metoden skrivas i preteritum eller futurum?", answer: "I preteritum i uppsatsen, eftersom forskningen är genomförd. En forskningsplan beskriver den planerade metoden i futurum." },
      { question: "Behöver jag ta upp begränsningar i metodkapitlet?", answer: "Ja. Namnge designens viktigaste begränsningar och förklara hur du minskade deras påverkan; deras betydelse för resultaten kan du diskutera i diskussionskapitlet." },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Välj analysmetod utifrån forskningsfrågan först, sedan datatypen, och programmet sist.",
      "Frågor om hur mycket eller om en sak påverkar en annan kräver kvantitativ analys; frågor om upplevelser och meningar kräver kvalitativ analys.",
      "SPSS passar nybörjare inom samhällsvetenskap, R och Python avancerade eller stora analyser, Stata är vanligt inom nationalekonomi och hälsa, och NVivo används för att koda kvalitativa data.",
      "Kontrollera alltid ett statistiskt tests antaganden och tolka resultaten utifrån forskningsfrågan.",
    ],
    faqs: [
      { question: "Är SPSS eller R bäst för ett examensarbete?", answer: "SPSS är lättare att lära sig och standard inom psykologi, pedagogik och omvårdnad. R är gratis och kraftfullare men kräver programmering. Använd det din institution stöder." },
      { question: "Vilken kvalitativ analysmetod är vanligast?", answer: "Tematisk analys, som hittar meningsmönster i intervjuer eller öppna svar. Den är flexibel och accepterad inom de flesta ämnen." },
      { question: "Behöver jag NVivo för tematisk analys?", answer: "Nej. NVivo hjälper till att ordna koder när du har många intervjuer, men en liten studie kan kodas lika noggrant i Word eller Excel." },
      { question: "Vilket test ska jag använda för att jämföra två grupper?", answer: "Ett oberoende t-test om data är ungefär normalfördelade, annars Mann-Whitney U-test. För tre eller fler grupper, använd ANOVA eller Kruskal-Wallis." },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Svara på varje granskarkommentar punkt för punkt och citera kommentaren före ditt svar.",
      "Ange för varje ändring vad du ändrade och var, med sid- och radnummer i det reviderade manuset.",
      "Du får vara oenig med en granskare, men gör det artigt och med belägg.",
      "Håll en tacksam och saklig ton: redaktören läser ditt svarsbrev lika noga som granskarna.",
    ],
    faqs: [
      { question: "Hur långt ska svaret till granskarna vara?", answer: "Så långt som behövs för att tydligt besvara varje kommentar. Korta svar räcker för små punkter; större ändringar förtjänar en fullständig förklaring." },
      { question: "Kan jag avböja en granskares förslag?", answer: "Ja, om du förklarar varför med belägg eller litteratur. Lägg om möjligt till ett förtydligande i manuset så att invändningen ändå bemöts." },
      { question: "Hur lång tid har jag på mig att skicka in revideringen?", answer: "Tidskrifter ger oftast 30–90 dagar för större revideringar och kortare för mindre. Behöver du mer tid, be redaktören innan fristen går ut." },
      { question: "Betyder större revidering att artikeln blir antagen?", answer: "Inte automatiskt, men det betyder att tidskriften är intresserad. En grundlig och väl dokumenterad revidering ökar chansen att bli antagen betydligt." },
    ],
  },
  "research-problem": {
    takeaways: [
      "Ett forskningsproblem är den lucka, motsägelse eller obesvarade fråga din uppsats tar sig an; det är mer specifikt än ett ämne.",
      "Du hittar det genom att läsa aktuella översikter och avsnitten om vidare forskning i studier inom ditt område.",
      "Skriv problemet som ett kort stycke: vad som är känt, vad som saknas och varför det spelar roll.",
      "Gör det till en fokuserad forskningsfråga som går att undersöka, oftast med inledningen hur, varför eller i vilken utsträckning.",
    ],
    faqs: [
      { question: "Vad är skillnaden mellan forskningsproblem och forskningsfråga?", answer: "Forskningsproblemet beskriver det som är okänt eller oklart; forskningsfrågan är den precisa fråga din studie besvarar för att ta itu med problemet." },
      { question: "Hur vet jag om min forskningsfråga är för bred?", answer: "Om du inte kan besvara den fullt ut inom ditt omfång och din tid, eller om den kräver många olika metoder, är den för bred. Avgränsa grupp, plats eller period." },
      { question: "Var i uppsatsen placeras forskningsproblemet?", answer: "I inledningen, efter bakgrunden och före syfte och forskningsfrågor. Det sammanfattas också i forskningsplanen och sammanfattningen." },
      { question: "Hur många forskningsfrågor ska en uppsats ha?", answer: "Oftast en huvudfråga, ibland med två till fyra delfrågor som delar upp den." },
    ],
  },
  "systematic-review": {
    takeaways: [
      "En litteraturöversikt ger en tematisk överblick över ett ämne; en systematisk översikt besvarar en precis fråga genom att hitta och värdera alla relevanta studier.",
      "Systematiska översikter använder ett protokoll, en dokumenterad sökning i flera databaser, uttryckliga inklusionskriterier och kvalitetsgranskning.",
      "Resultaten av en systematisk översikt redovisas ofta med ett PRISMA-flödesschema och slås ibland samman i en metaanalys.",
      "Använd en litteraturöversikt för ett uppsatskapitel och en systematisk översikt när själva översikten är din studie, vanligt inom hälsovetenskap.",
    ],
    faqs: [
      { question: "Är en systematisk översikt en typ av litteraturöversikt?", answer: "Ja. Det är den mest rigorösa typen av litteraturöversikt, med en i förväg bestämd och reproducerbar metod." },
      { question: "Hur lång tid tar en systematisk översikt?", answer: "Ofta flera månader, på grund av sökning, gallring och kvalitetsgranskning. En studentöversikt för ett examensarbete planeras oftast över 3–6 månader." },
      { question: "Vad är PRISMA?", answer: "Riktlinjer för hur systematiska översikter redovisas. Flödesschemat visar hur många studier som hittades, gallrades, exkluderades och inkluderades." },
      { question: "Vad är en kartläggande översikt (scoping review)?", answer: "En översikt som kartlägger belägg inom ett brett ämne systematiskt, utan att värdera varje studies kvalitet. Användbar när ett område är nytt eller spretigt." },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Ett vanligt arbete har sammanfattning, inledning, litteraturöversikt, metod, resultat, diskussion, slutsats, referenser och bilagor.",
      "Typiska andelar: inledning 10 %, litteraturöversikt 20–30 %, metod 10–15 %, resultat 15–20 %, diskussion 15–20 %, slutsats 5–10 %.",
      "Humanistiska arbeten ersätter ofta metod, resultat och diskussion med tematiska kapitel.",
      "Skriv sammanfattningen sist, och följ alltid institutionens riktlinjer där de skiljer sig.",
    ],
    faqs: [
      { question: "Vilka kapitel har en uppsats?", answer: "Oftast inledning, litteraturöversikt, metod, resultat, diskussion och slutsats, med sammanfattningen före och referenser och bilagor efter." },
      { question: "Vad är skillnaden mellan resultat och diskussion?", answer: "Resultatkapitlet presenterar vad du kom fram till utan tolkning; diskussionen förklarar vad resultaten betyder och jämför dem med tidigare forskning." },
      { question: "Vilket kapitel ska jag skriva först?", answer: "Många studenter börjar med litteraturöversikten och metoden, skriver resultat och diskussion efter analysen och avslutar med inledning, slutsats och sammanfattning." },
      { question: "Har kandidat- och masteruppsatser samma struktur?", answer: "Ja, i de flesta länder är strukturen densamma; bara omfånget och benämningen skiljer sig mellan lärosäten." },
    ],
  },
  "literature-review": {
    takeaways: [
      "En litteraturöversikt visar vad som är känt om ett ämne, hur studierna hänger ihop och var luckan för din forskning finns.",
      "Skriv den i sex steg: avgränsa, sök systematiskt, värdera källorna, hitta teman och luckor, välj struktur, skriv kritiskt.",
      "Ordna den efter tema eller debatt, inte som en lista med sammanfattningar av enskilda studier.",
      "I ett examensarbete utgör den oftast 20–30 % av omfånget.",
    ],
    faqs: [
      { question: "Hur många källor ska en litteraturöversikt ha?", answer: "Det beror på nivån: ofta 20–40 för en kandidatuppsats, 40–80 för en masteruppsats och fler för en doktorsavhandling. Relevans är viktigare än antal." },
      { question: "Hur strukturerar jag en litteraturöversikt?", answer: "De flesta översikter är tematiska; andra är kronologiska eller metodologiska. Varje avsnitt jämför studier och avslutas med det som fortfarande är okänt." },
      { question: "Får en litteraturöversikt innehålla min egen åsikt?", answer: "Den innehåller din kritiska värdering byggd på belägg: vilka studier som är starkast, var de är oeniga och vad som saknas, snarare än personliga åsikter." },
      { question: "Vad är skillnaden mellan en litteraturöversikt och en kommenterad bibliografi?", answer: "En kommenterad bibliografi sammanfattar källor en i taget; en litteraturöversikt sammanställer dem till ett resonemang ordnat efter tema." },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA är standard inom psykologi, pedagogik, omvårdnad och samhällsvetenskap; Harvard är vanligt vid brittiska och svenska lärosäten; MLA inom litteratur och språk; Chicago inom historia.",
      "Vancouver (medicin) och IEEE (teknik) använder numrerade referenser.",
      "Följ stilen i uppgiften eller riktlinjerna och använd en stil konsekvent.",
      "Ett referenshanteringsprogram som Zotero, Mendeley eller EndNote sparar tid och förebygger fel.",
    ],
    faqs: [
      { question: "Vad är skillnaden mellan APA och Harvard?", answer: "Båda är författare–år-stilar. APA har en officiell manual (7:e upplagan) med strikta regler; Harvard finns i många lärosätesversioner, så följ ditt lärosätes guide." },
      { question: "Vilken referensstil ska jag använda om ingen anges?", answer: "Fråga läraren, eller använd den vanligaste stilen i ditt ämne: APA för samhällsvetenskap, MLA för humaniora, Vancouver för medicin, IEEE för teknik." },
      { question: "Vad är skillnaden mellan referenslista och litteraturförteckning?", answer: "En referenslista innehåller bara de källor du har hänvisat till; en litteraturförteckning kan också innehålla källor du läst men inte hänvisat till." },
      { question: "Måste jag hänvisa till idéer jag har skrivit om med egna ord?", answer: "Ja. Varje idé, fakta eller resultat från en källa kräver en hänvisning, oavsett om du citerar eller formulerar om med egna ord." },
    ],
  },
  "research-proposal": {
    takeaways: [
      "En forskningsplan visar att projektet är relevant, originellt, genomförbart och väl planerat.",
      "Den innehåller oftast titel, bakgrund, syfte och forskningsfrågor, litteraturöversikt, metod, etik, tidsplan och referenser.",
      "Planer för examensarbeten är ofta 1 000–2 000 ord; planer vid ansökan till master- och doktorandutbildning 1 500–3 000 ord.",
      "Var konkret om metod och tidsplan: vaga planer är den vanligaste orsaken till att forskningsplaner avslås.",
    ],
    faqs: [
      { question: "Hur lång är en forskningsplan?", answer: "Ofta 1 000–2 000 ord för ett examensarbete och 1 500–3 000 ord vid ansökan till master- eller doktorandutbildning. Följ alltid den angivna gränsen." },
      { question: "Vilken del av forskningsplanen är viktigast?", answer: "Forskningsfrågan och metoden: bedömarna vill se en tydlig fråga och ett realistiskt sätt att besvara den." },
      { question: "Kan jag ändra min forskning efter att planen godkänts?", answer: "Oftast ja, inom rimliga gränser. Små ändringar är normala; diskutera större ändringar med din handledare och förklara dem i metodkapitlet." },
      { question: "Behöver en forskningsplan referenser?", answer: "Ja. Den ska hänvisa till de viktigaste studierna som visar luckan och stödjer dina metoder, i den referensstil ditt program använder." },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "En inledning har tre delar: en krok, sammanhanget och en tes.",
      "Den utgör oftast cirka 10 % av texten: runt 100 ord för 1 000 ord, 200–250 ord för 2 500 ord.",
      "Avsluta med en tydlig tes och, i längre texter, en kort översikt av strukturen.",
      "Många skriver inledningen sist, när de vet vad texten argumenterar för.",
    ],
    faqs: [
      { question: "Hur lång ska inledningen vara?", answer: "Cirka 10 % av det totala omfånget, oftast ett stycke i texter under 3 000 ord." },
      { question: "Vad är en bra krok i en akademisk text?", answer: "Ett relevant faktum, en statistisk uppgift, ett kort exempel eller ett problem som leder rakt in i ämnet. Undvik ordboksdefinitioner och allmänna påståenden om historien." },
      { question: "Ska jag skriva inledningen först eller sist?", answer: "Skissa en kort version först som vägledning och skriv om den i slutet så att den stämmer med textens slutliga resonemang." },
      { question: "Får jag skriva \"jag\" i inledningen?", answer: "Det beror på ämnet och läraren. Reflekterande texter använder det ofta; de flesta argumenterande texter föredrar en opersonlig stil." },
    ],
  },
};

export default qa;
