import type { BlogArticle } from "@/lib/blog/types";

// Swedish: all 12 guides. Links to other guides use "/blog/@<id>" (see lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-structure",
    slug: "uppsatsens-struktur",
    title: "Så strukturerar du en uppsats eller avhandling: kapitel för kapitel",
    description:
      "Den vanliga strukturen för examensarbeten och avhandlingar förklarad kapitel för kapitel, med typiskt omfång och vad examinatorn tittar efter i varje del.",
    body: `
De flesta examensarbeten och avhandlingar följer samma grundstruktur, oavsett om du skriver en kandidatuppsats, en masteruppsats eller en doktorsavhandling. När du vet vad som hör hemma i varje kapitel och ungefär hur långt det ska vara blir hela projektet lättare att planera. Kontrollera alltid institutionens riktlinjer först: där de skiljer sig från den här guiden gäller riktlinjerna.

## Den vanliga strukturen

Ett typiskt empiriskt arbete består av följande delar, i den här ordningen:

1. Titelsida
2. Sammanfattning (abstract)
3. Förord (valfritt)
4. Innehållsförteckning, figur- och tabellförteckning
5. Inledning
6. Litteraturöversikt
7. Metod
8. Resultat
9. Diskussion
10. Slutsats
11. Referenslista
12. Bilagor

Humanistiska arbeten ersätter ofta metod-, resultat- och diskussionskapitlen med tematiska kapitel som vart och ett utvecklar en del av argumentationen. Inledning, slutsats och referenser är desamma.

## Sammanfattning

Sammanfattningen återger hela arbetet på 150–300 ord. Den anger forskningsfrågan, hur du undersökte den, de viktigaste resultaten och vad de betyder. Skriv den sist, när du vet exakt vad du kom fram till.

## Inledning (cirka 10 % av omfånget)

Inledningen berättar för läsaren vad du har undersökt och varför det är viktigt. Den brukar innehålla:

- bakgrund och sammanhang
- forskningsproblemet eller kunskapsluckan
- syfte samt forskningsfrågor eller hypoteser
- studiens betydelse
- en kort översikt över kapitlen som följer

> **Tips:** avsluta inledningen med en mening om varje kapitel. Examinatorn använder den här vägvisaren för att kontrollera att arbetet levererar det som utlovas.

## Litteraturöversikt (cirka 20–30 %)

Litteraturöversikten visar vad som redan är känt och var din studie passar in. En stark översikt är ordnad efter teman eller debatter, inte som en lista med sammanfattningar, och avslutas med att peka ut den lucka din forskning ska fylla. Vår guide [så skriver du en litteraturöversikt](/blog/@literature-review) förklarar det steg för steg.

## Metod (cirka 10–15 %)

Metodkapitlet förklarar hur du besvarade din forskningsfråga och varför det angreppssättet var lämpligt. Ta upp forskningsdesign (kvalitativ, kvantitativ eller mixad), deltagare eller källor och hur de valdes, datainsamling, dataanalys och etiska överväganden. Motivera varje val och erkänn dess begränsningar, så att examinatorn kan bedöma hur tillförlitliga dina resultat är.

## Resultat (cirka 15–20 %)

Presentera vad du kom fram till, utan att tolka det ännu. Använd tabeller och figurer där de gör datan tydligare, och hänvisa till var och en i texten. I kvalitativ forskning ordnas kapitlet ofta efter teman, med citat som belägg.

## Diskussion (cirka 15–20 %)

Diskussionen tolkar dina resultat. Förklara vad de betyder, hur de förhåller sig till studierna i litteraturöversikten, vad som överraskade dig och varför, och vilka begränsningar studien har. Det är oftast här de högsta betygen vinns eller förloras, eftersom kapitlet visar om du kan tänka kritiskt om ditt eget arbete.

## Slutsats (cirka 5–10 %)

Slutsatsen besvarar forskningsfrågan direkt och sammanfattar de viktigaste resultaten. Förklara sedan studiens bidrag och ge praktiska rekommendationer eller förslag på vidare forskning. Presentera inga nya data här.

## Referenser och bilagor

Lista alla källor du har hänvisat till, i den referensstil institutionen kräver (se vår guide om [APA, Harvard, MLA och Chicago](/blog/@citation-styles)). Bilagorna innehåller material som stödjer arbetet men skulle avbryta huvudtexten: enkäter, intervjuguider, samtyckesblanketter, rådata eller extra tabeller.

## Hur långt ska varje kapitel vara?

För en masteruppsats på 10 000 ord är en vanlig fördelning:

- Inledning: 1 000 ord
- Litteraturöversikt: 2 500 ord
- Metod: 1 500 ord
- Resultat: 2 000 ord
- Diskussion: 2 000 ord
- Slutsats: 1 000 ord

Sammanfattning, referenser och bilagor räknas oftast inte in i ordgränsen, men kontrollera dina riktlinjer.

## Vanliga misstag att undvika

- En litteraturöversikt som beskriver studier en i taget i stället för att jämföra dem.
- Att blanda resultat och tolkning i samma kapitel (om inte institutionen kräver ett sammanslaget kapitel).
- En slutsats som aldrig faktiskt besvarar forskningsfrågan.
- Att lämna sammanfattningen och inledningen till sista natten: det är dem examinatorn läser först.

Om du behöver stöd med ett kapitel eller hela arbetet har våra skribenter master- och doktorsexamen inom ditt område. Se hur vår [avhandlingstjänst](/services/dissertation) fungerar.
`,
  },
  {
    id: "literature-review",
    slug: "sa-skriver-du-en-litteraturoversikt",
    title: "Så skriver du en litteraturöversikt i 6 steg",
    description:
      "En guide steg för steg: hitta källor, ordna dem efter tema, skriv kritiskt och visa forskningsluckan.",
    body: `
En litteraturöversikt är en kritisk sammanställning av den forskning som redan finns om ditt ämne. Den kan vara en egen uppgift eller ett kapitel i ett examensarbete eller en avhandling. Uppgiften är inte att räkna upp allt du har läst, utan att visa läsaren vad som är känt, vad som diskuteras och vad som fortfarande saknas, så att din egen forskning får en tydlig plats.

## Vad en bra litteraturöversikt gör

En stark litteraturöversikt:

- kartlägger de viktigaste teorierna, resultaten och debatterna om ämnet
- jämför och värderar studier i stället för att sammanfatta dem en i taget
- pekar ut en lucka, motsägelse eller svaghet i forskningen
- förklarar hur din studie ska fylla luckan

## Steg 1: Avgränsa

Utgå från din forskningsfråga och bestäm vad översikten måste täcka. Sätt tydliga gränser: vilka år, vilka länder eller grupper, vilka typer av studier. En snäv och väldefinierad avgränsning ger en skarpare översikt än ett försök att täcka allt.

## Steg 2: Sök källor systematiskt

Använd akademiska databaser i stället för vanliga sökmotorer. Bra startpunkter är Google Scholar, bibliotekets katalog och ämnesdatabaser som PubMed (hälsa), PsycINFO (psykologi), ERIC (utbildning), Scopus eller Web of Science; för svenska arbeten även DiVA och SwePub. Skriv ner dina sökord och kombinera dem med AND, OR och NOT. Gå igenom referenslistorna i de mest relevanta artiklarna för att hitta fler källor.

> **Tips:** för en enkel tabell med författare, år, syfte, metod, viktigaste resultat och begränsningar för varje källa. Den sparar dig timmar när du börjar skriva.

## Steg 3: Värdera det du hittar

Alla källor väger inte lika tungt. Prioritera referentgranskade artiklar och akademiska böcker, kontrollera hur aktuell varje studie är och titta på urvalsstorlek och metod. Notera begränsningarna: det är ofta där forskningsluckan syns.

## Steg 4: Identifiera teman, debatter och luckor

Läs dina anteckningar och gruppera studierna. Leta efter:

- **teman** som återkommer i många studier
- **debatter** där forskare är oeniga
- **trender** i hur ämnet har studerats över tid
- **luckor**: grupper, sammanhang eller frågor som inte har studerats tillräckligt

## Steg 5: Välj struktur

Det finns tre vanliga sätt att ordna en litteraturöversikt:

- **Tematiskt:** ett avsnitt per tema eller debatt. Det vanligaste och oftast bästa valet.
- **Kronologiskt:** hur forskningen om ämnet har utvecklats över tid.
- **Metodologiskt:** studierna grupperas efter vilka metoder de använt.

Vad du än väljer, lägg till en kort inledning som anger översiktens avgränsning och en avslutning som sammanfattar luckan.

## Steg 6: Skriv kritiskt, inte beskrivande

Skillnaden mellan godkänt och ett högt betyg är kritiskt skrivande. Jämför den här beskrivande meningen:

*Smith (2019) fann att distansarbete ökade produktiviteten.*

med en kritisk:

*Även om Smith (2019) rapporterade högre produktivitet bland distansarbetare byggde studien på självrapporterade data från ett enda företag, och senare forskning med objektiva mått har gett blandade resultat (Lee och Park, 2022).*

Den andra meningen värderar belägget, kopplar ihop två studier och pekar mot en lucka. Sträva efter att de flesta av dina stycken fungerar så.

## Systematisk eller narrativ översikt?

En **narrativ översikt** ger en bred, tematisk bild av forskningen och är det vanliga valet i uppsatser och kapitel i examensarbeten. En **systematisk översikt** följer en i förväg bestämd sökstrategi och inklusionskriterier, redovisas ofta med ett PRISMA-flödesschema och är vanlig inom hälsovetenskap. Kontrollera vilken din uppgift kräver. Läs mer i guiden [litteraturöversikt eller systematisk översikt](/blog/@systematic-review).

## Hur lång ska en litteraturöversikt vara?

I ett examensarbete brukar litteraturöversikten utgöra 20–30 % av det totala omfånget: cirka 2 000–3 000 ord i en masteruppsats på 10 000 ord. Fristående översikter varierar mycket, så följ din uppgift.

## Checklista före inlämning

- Kopplar varje avsnitt tillbaka till din forskningsfråga?
- Har du jämfört och värderat studierna, inte bara sammanfattat dem?
- Är forskningsluckan tydligt formulerad i slutet?
- Är alla källor korrekt angivna i den stil som krävs?

Om du vill att en expert skriver eller förbättrar din översikt drivs vår [tjänst för litteraturöversikter](/services/literature-review) av skribenter med master- och doktorsexamen. Hur översikten passar in i helheten läser du i [så strukturerar du en uppsats](/blog/@dissertation-structure).
`,
  },
  {
    id: "citation-styles",
    slug: "referensstilar-apa-harvard-mla-chicago",
    title: "APA, Harvard, MLA eller Chicago? Referensstilar förklarade",
    description:
      "De vanligaste referensstilarna jämförda, med exempel på hänvisningar i texten och referenslistor för APA 7, Harvard, MLA 9 och Chicago, och vilka ämnen som använder dem.",
    body: `
En referensstil är en uppsättning regler för att visa var din information kommer ifrån: hur du hänvisar till en källa i texten och hur du anger den i referenslistan. Att använda rätt stil konsekvent är ett enkelt sätt att vinna poäng, och att göra fel är ett enkelt sätt att förlora dem. Det är institutionen eller tidskriften som bestämmer stilen, så kontrollera alltid uppgiften först.

## De vanligaste referensstilarna i korthet

- **APA (7:e upplagan):** psykologi, pedagogik, omvårdnad, företagsekonomi och samhällsvetenskap. Mycket vanlig vid svenska lärosäten.
- **Harvard:** spridd i Storbritannien, Australien och i Sverige inom många ämnen. Det finns ingen enda officiell version, så följ ditt lärosätes guide.
- **MLA (9:e upplagan):** litteratur, språk och humaniora.
- **Chicago:** historia och vissa humanistiska ämnen (fotnoter och litteraturförteckning), eller naturvetenskap och samhällsvetenskap (författare–år).
- **Vancouver:** medicin och hälsovetenskap, med numrerade referenser.
- **IEEE:** teknik och datavetenskap, också numrerad.
- **OSCOLA:** juridik i Storbritannien, med fotnoter.

## APA, 7:e upplagan

APA anger författarens efternamn och år i texten.

- I texten: (Smith, 2020) eller Smith (2020) menar att...
- Direktcitat: (Smith, 2020, s. 45)
- Bok: Smith, J. (2020). *Title of the book*. Publisher.
- Tidskriftsartikel: Smith, J., & Lee, K. (2021). Title of the article. *Journal Name, 12*(3), 45–60. https://doi.org/...

## Harvard

Harvard är också en författare–år-stil, men interpunktionen varierar mellan lärosäten.

- I texten: (Smith 2020) eller (Smith 2020, s. 45)
- Bok: Smith, J. (2020) *Title of the book*. London: Publisher.
- Tidskriftsartikel: Smith, J. and Lee, K. (2021) 'Title of the article', *Journal Name*, 12(3), pp. 45–60.

## MLA, 9:e upplagan

MLA anger författarens efternamn och sidnummer, utan år.

- I texten: (Smith 45)
- Bok: Smith, John. *Title of the Book*. Publisher, 2020.
- Tidskriftsartikel: Smith, John, and Kim Lee. "Title of the Article." *Journal Name*, vol. 12, no. 3, 2021, pp. 45–60.

Källförteckningen kallas "Works Cited".

## Chicago

Chicago har två system. I systemet med **fotnoter och litteraturförteckning** hänvisar du i numrerade fotnoter:

- Fotnot: 1. John Smith, *Title of the Book* (London: Publisher, 2020), 45.
- Litteraturförteckning: Smith, John. *Title of the Book*. London: Publisher, 2020.

I systemet **författare–år** ser hänvisningen i texten ut så här: (Smith 2020, 45), likt Harvard.

## Numrerade stilar: Vancouver och IEEE

I numrerade stilar får varje källa ett nummer i den ordning den först nämns, till exempel [1] eller (1), och referenslistan ordnas efter numren i stället för alfabetiskt. De är kompakta, och därför föredras de inom medicin och teknik.

## Så väljer du rätt stil

1. Följ uppgiftsbeskrivningen eller kursens riktlinjer.
2. Om inget anges, fråga läraren eller använd den stil som är vanligast i ditt ämne.
3. Använd en stil konsekvent genom hela arbetet.

## Tips för felfria referenser

- Anteckna fullständiga uppgifter (författare, år, titel, tidskrift, volym, sidor, DOI) så fort du hittar en källa.
- Använd ett referenshanteringsprogram som Zotero, Mendeley eller EndNote, men kontrollera resultatet: automatisk formatering blir ofta lite fel.
- Varje hänvisning i texten måste finnas i referenslistan, och varje referens måste hänvisas till i texten.
- Var noga med detaljer: kursivering, versaler och elementens ordning påverkar bedömningen.

Varje arbete våra skribenter levererar refereras i den stil du väljer, från APA och Harvard till OSCOLA och IEEE. Se vår [tjänst för forskningsartiklar](/services/research) eller läs guiden [så skriver du en litteraturöversikt](/blog/@literature-review).
`,
  },
  {
    id: "research-proposal",
    slug: "sa-skriver-du-en-forskningsplan",
    title: "Så skriver du en forskningsplan: struktur och exempel",
    description:
      "Vad en forskningsplan för master, doktorandansökan eller finansiering ska innehålla, avsnitt för avsnitt, med tips för att göra den övertygande.",
    body: `
En forskningsplan (research proposal) beskriver vad du vill undersöka, varför det är viktigt och hur du ska göra det. Du kan behöva den för att söka en doktorandtjänst, få ditt uppsatsämne godkänt eller söka forskningsmedel. En bra plan övertygar läsaren om att frågan är värd att besvara och att planen är realistisk.

## Vad en forskningsplan måste visa

Oavsett längd måste planen övertyga läsaren om tre saker:

- **Relevans:** frågan är viktig och har inte besvarats fullt ut.
- **Sammanhang:** du känner till den befintliga forskningen om ämnet.
- **Genomförbarhet:** dina metoder och din tidsplan kan realistiskt besvara frågan.

## Forskningsplanens struktur

De flesta planer följer den här strukturen, även om lärosäten och finansiärer ofta har egna mallar.

## 1. Titel

En tydlig och specifik arbetstitel som anger ämne och fokus. Till exempel: "Distansarbetets påverkan på medarbetares välbefinnande i små teknikföretag".

## 2. Inledning och bakgrund

Presentera ämnet och dess sammanhang, förklara problemet och visa varför det är viktigt just nu. Avsluta avsnittet med en kort problemformulering: en eller två meningar om exakt vad som ännu inte är känt.

## 3. Syfte, mål och forskningsfrågor

Ange studiens övergripande syfte och bryt sedan ner det i specifika mål eller forskningsfrågor. Bra forskningsfrågor är fokuserade, möjliga att undersöka och går att besvara inom din tid och dina resurser. I kvantitativa studier kan du formulera hypoteser i stället.

## 4. Litteraturöversikt

Sammanfatta de viktigaste studierna och teorierna, visa var de är eniga och oeniga, och peka ut den lucka din forskning ska fylla. I en forskningsplan är avsnittet kortare än i en avhandling: fokusera på det som ligger närmast din fråga. Vår guide [så skriver du en litteraturöversikt](/blog/@literature-review) förklarar hur du gör den kritisk snarare än beskrivande.

## 5. Metod

Förklara hur du ska besvara dina forskningsfrågor:

- forskningsdesign (kvalitativ, kvantitativ eller mixad) och varför den passar
- deltagare, data eller källor och hur du väljer dem
- datainsamlingsmetoder (enkäter, intervjuer, experiment, dokument)
- analysmetoder (till exempel statistiska test eller tematisk analys)
- praktiska begränsningar och hur du hanterar dem

## 6. Etiska överväganden

Om forskningen omfattar människor, förklara hur du inhämtar informerat samtycke, skyddar anonymiteten och förvarar data säkert. Ange om du behöver etikprövning.

## 7. Tidsplan

En realistisk tidsplan visar att du kan bli klar i tid. En enkel tabell eller lista med faser fungerar bra, till exempel: litteraturöversikt (månad 1–3), datainsamling (månad 4–6), analys (månad 7–8), skrivande (månad 9–12).

## 8. Betydelse och förväntade resultat

Förklara vad din forskning bidrar med: ny kunskap, bättre förståelse av ett problem eller praktiska rekommendationer. Var säker men realistisk.

## 9. Referenser

Lista alla källor du hänvisar till, i den referensstil som krävs. Om du är osäker på vilken du ska använda, se vår guide om [referensstilar](/blog/@citation-styles).

## Hur lång är en forskningsplan?

Det beror på syftet. En plan för ett examensarbete är ofta 1 000–2 000 ord, en plan vid ansökan till master- eller doktorandutbildning 1 500–3 000 ord, och en ansökan om finansiering kan vara längre. Håll dig exakt inom ordgränsen: att gå över hjälper sällan.

## Tips för en övertygande plan

- Håll frågan snäv. En fokuserad fråga är lättare att besvara väl.
- Koppla varje metod till en forskningsfråga.
- Visa luckan tydligt. Bedömarna vill veta vad som är nytt.
- Skriv tydligt och undvik jargong. Läsaren är kanske inte expert på just ditt ämne.
- Be din handledare eller en kollega läsa den innan du lämnar in.

Behöver du hjälp att göra din idé till en stark forskningsplan? Vår [tjänst för forskningsplaner](/services/research-proposal) drivs av skribenter med doktorsexamen inom ditt område. När planen är godkänd hjälper guiden [så strukturerar du en uppsats](/blog/@dissertation-structure) dig att planera nästa steg.
`,
  },
  {
    id: "essay-introduction",
    slug: "sa-skriver-du-en-inledning",
    title: "Så skriver du en inledning till en uppsats (med exempel)",
    description:
      "Så skriver du en stark inledning i tre delar: en krok, sammanhanget och en tydlig tes, med exempel och vanliga misstag.",
    body: `
Inledningen är det första den som bedömer läser, och den formar hur resten av texten läses. En stark inledning säger precis vad texten ska argumentera för och hur. Den goda nyheten är att de flesta bra inledningar följer samma enkla mönster.

## Inledningens tre delar

En tydlig inledning går från det allmänna till det specifika i tre steg:

1. **Kroken:** en första mening som drar in läsaren i ämnet.
2. **Sammanhanget:** den bakgrund läsaren behöver, inklusive nyckelbegrepp.
3. **Tesen:** ditt huvudargument, följt av en kort översikt av texten.

## Steg 1: Börja med en relevant krok

Kroken ska ha med din fråga att göra, inte vara dramatisk för dramatikens skull. Effektiva akademiska krokar är ett slående faktum eller en statistisk uppgift, en kort beskrivning av en debatt eller ett tydligt påstående om varför ämnet är viktigt.

*Svagt:* "Sedan tidernas begynnelse har människor arbetat."

*Bättre:* "Sedan 2020 har andelen anställda som arbetar på distans minst en dag i veckan ökat kraftigt i många länder, vilket har förändrat hur organisationer leder sin personal."

> **Tips:** om du använder statistik, ange källan, precis som i resten av texten.

## Steg 2: Ge sammanhanget

Ge sedan läsaren den bakgrund som behövs för att följa ditt resonemang. Förklara ämnet kort, definiera nyckelbegrepp och visa den debatt eller det problem texten handlar om. Håll det kort: en till tre meningar räcker oftast. Den detaljerade diskussionen hör hemma i brödtexten.

## Steg 3: Skriv en tydlig tes

Tesen är den viktigaste meningen i inledningen. Den anger din hållning i frågan och säger vad du ska argumentera för. En bra tes är specifik, går att argumentera emot och besvarar frågan direkt. Fler exempel finns i guiden [så formulerar du en tes](/blog/@thesis-statement).

*Svagt:* "Den här uppsatsen handlar om distansarbete."

*Bättre:* "Den här uppsatsen hävdar att distansarbete ökar produktiviteten i individuella uppgifter men försvagar samarbete och introduktion av nyanställda, och att hybridmodeller därför är det mest effektiva alternativet för de flesta organisationer."

## Steg 4: Beskriv strukturen

Avsluta inledningen med en eller två meningar om hur texten är upplagd: "Först undersöker uppsatsen ... Därefter behandlas ... Slutligen argumenteras för ..." En sådan vägvisare är särskilt användbar i längre texter och förväntas i många universitetsuppgifter.

## Ett komplett exempel

*Sedan 2020 har andelen anställda som arbetar på distans minst en dag i veckan ökat kraftigt i många länder, vilket har förändrat hur organisationer leder sin personal. Förespråkare menar att distansarbete ökar produktiviteten och välbefinnandet, medan kritiker varnar för att det försvagar lagarbete och företagskultur. Den här uppsatsen hävdar att distansarbete ökar produktiviteten i individuella uppgifter men försvagar samarbete och introduktion av nyanställda, och att hybridmodeller därför är det mest effektiva alternativet för de flesta organisationer. Först granskas belägg för produktiviteten, därefter effekterna på samarbetet, och slutligen bedöms hybridarbete som en kompromiss.*

## Hur lång ska inledningen vara?

Som tumregel bör inledningen vara cirka 10 % av texten: runt 100 ord i en text på 1 000 ord, eller 200–250 ord i en text på 2 500 ord.

## Vanliga misstag att undvika

- Att börja med en ordboksdefinition eller ett alltför allmänt påstående.
- Att upprepa frågan utan att besvara den.
- En tes som bara presenterar ämnet i stället för att argumentera.
- Detaljerade belägg som hör hemma i brödtextens stycken.
- Att lova punkter som texten aldrig tar upp.

> **Tips:** många studenter skriver inledningen sist. När du vet exakt vad texten argumenterar för är tesen och översikten mycket lättare att skriva.

## Snabb checklista

- Har den första meningen direkt koppling till frågan?
- Har du förklarat sammanhanget och definierat nyckelbegreppen?
- Besvarar tesen frågan och tar tydligt ställning?
- Stämmer översikten med ordningen på brödtextens stycken?

Om du vill att en expert skriver eller förbättrar din text matchar vår [uppsatstjänst](/services/essay) dig med en skribent i ditt ämne. För längre projekt, se guiden [så strukturerar du en uppsats](/blog/@dissertation-structure).
`,
  },
  {
    id: "dissertation-length",
    slug: "hur-lang-ar-en-uppsats",
    title: "Hur lång är en uppsats eller avhandling? Ord och sidor per nivå",
    description:
      "Typisk längd på kandidat- och masteruppsatser och doktorsavhandlingar, hur många ord som ryms på en sida och hur du fördelar omfånget på kapitlen.",
    body: `
Det finns inget enda svar, eftersom varje lärosäte sätter sin egen gräns. Men längden hamnar i ganska förutsägbara intervall beroende på nivå och land, och när du vet ditt omfång kan du planera varje kapitel. Institutionens riktlinjer har alltid sista ordet: om de anger en gräns, följ den, inklusive reglerna för om referenser och bilagor räknas.

## Typisk längd per nivå

Det här är vanliga intervall i Storbritannien och stora delar av Europa (för engelskspråkiga arbeten):

- **Kandidatuppsats:** 8 000–12 000 ord, cirka 30–45 sidor med dubbelt radavstånd
- **Masteruppsats:** 12 000–20 000 ord, cirka 45–75 sidor
- **Doktorsavhandling:** 70 000–100 000 ord, cirka 250–350 sidor

I USA är en masteruppsats ofta 40–80 sidor och en doktorsavhandling 150–300 sidor, med stora skillnader mellan ämnen. Naturvetenskapliga och tekniska arbeten är ofta kortare i ord men rika på tabeller och figurer; humanistiska arbeten är oftast längst. I Sverige är en kandidatuppsats ofta 25–40 sidor och en masteruppsats 40–80 sidor.

## Hur många ord ryms på en sida?

En vanlig akademisk sida med Times New Roman 12 punkter och 2,5 cm marginaler rymmer ungefär:

- **275 engelska ord** med dubbelt radavstånd (2.0)
- **cirka 410 ord** med radavstånd 1,5
- **cirka 550 ord** med enkelt radavstånd (1.0)

Rubriker, tabeller, figurer och blockcitat minskar antalet ord per sida, så ett arbete på 10 000 ord med flera figurer kan lätt bli 40 sidor eller mer.

> **Tips:** planera i ord, inte sidor. Antalet ord ändras inte när du byter typsnitt eller radavstånd, och de flesta lärosäten anger gränsen i ord.

## Så fördelar du omfånget på kapitlen

För ett empiriskt arbete är en vanlig fördelning:

1. Inledning: cirka 10 %
2. Litteraturöversikt: 20–30 %
3. Metod: 10–15 %
4. Resultat: 15–20 %
5. Diskussion: 15–20 %
6. Slutsats: 5–10 %

För en masteruppsats på 12 000 ord blir det ungefär 1 200 ord inledning, 3 000 litteraturöversikt, 1 500 metod, 2 200 resultat, 2 500 diskussion och 900 slutsats. Guiden [så strukturerar du en uppsats](/blog/@dissertation-structure) förklarar vad som hör hemma i varje kapitel.

## Vad räknas in i ordgränsen?

De flesta lärosäten räknar allt från inledningens första ord till slutsatsens sista, inklusive hänvisningar i texten och fotnoter med diskussion. Oftast räknas inte:

- titelsida, sammanfattning och förord
- innehållsförteckning och figurförteckningar
- referenslistan
- bilagor

Tabeller och figurtexter varierar: vissa institutioner räknar dem, andra inte. Om riktlinjerna inte säger något, fråga din handledare i stället för att gissa.

## Kan man gå över eller under gränsen?

Många lärosäten tillåter en marginal på 10 % åt båda hållen. Att gå längre över kan kosta poäng eller betyda att examinatorn slutar läsa vid gränsen; att hamna klart under tyder oftast på att analysen är för tunn. Om du ligger långt över, korta ner upprepningar i litteraturöversikten och flytta rådata till bilagor. Om du ligger under, fördjupa diskussionen: jämför dina resultat med fler studier och förklara vad de innebär.

## Planera din tid

En användbar tumregel är att skrivandet tar kortare tid än läsningen och analysen. För en masteruppsats, avsätt ungefär en tredjedel av tiden till läsning och planering, en tredjedel till datainsamling och analys och en tredjedel till skrivande och redigering. Lämna minst en vecka i slutet till korrekturläsning och [referenser](/blog/@citation-styles).

Om du behöver stöd med ett helt arbete eller ett enskilt kapitel prissätts vår [avhandlingstjänst](/services/dissertation) per sida, och du ser kostnaden för ditt omfång direkt på [prissidan](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "sa-formulerar-du-en-tes",
    title: "Så formulerar du en tes (med exempel)",
    description:
      "Vad en tes är, hur du formulerar den i tre steg, och svaga och starka exempel för argumenterande, analyserande och förklarande texter.",
    body: `
En tes är de en eller två meningar i inledningen som berättar exakt vad texten argumenterar för. Varje stycke som följer ska stödja den. En tydlig tes är skillnaden mellan en text som vandrar och en text som övertygar, och det är oftast det första den som bedömer letar efter.

## Det här gör en tes bra

En stark tes är:

- **Möjlig att argumentera emot:** en rimlig person skulle kunna hålla med eller inte. "Sociala medier är populära bland tonåringar" är ett faktum, inte en tes.
- **Specifik:** den anger ämnet, din hållning och helst de viktigaste skälen.
- **Fokuserad:** den går att försvara fullt ut inom ditt omfång.
- **Tydligt placerad:** oftast som inledningens sista mening.

## Så formulerar du en tes i tre steg

### 1. Gör uppgiften till en fråga du kan besvara

Om uppgiften är "Diskutera distansarbetets påverkan på produktiviteten", fråga dig själv: *har distansarbete gjort anställda mer eller mindre produktiva, och varför?*

### 2. Skriv ditt svar i en mening

Ta ställning utifrån de belägg du har läst: "Distansarbete har ökat produktiviteten för de flesta kunskapsarbetare."

### 3. Lägg till skäl och gränser

Precisera påståendet genom att lägga till varför det stämmer och var det slutar stämma: "Distansarbete har ökat produktiviteten för de flesta kunskapsarbetare eftersom det tar bort pendlingstid och minskar avbrott, även om vinsterna förutsätter tydlig kommunikation och väldefinierade mål."

Den här versionen visar din hållning, dina två huvudskäl och det förbehåll texten ska diskutera, och ger dig en färdig disposition.

## Exempel: svaga och starka teser

**Argumenterande text**

- Svag: "Det finns många argument för och emot en sockerskatt."
- Stark: "En sockerskatt är en effektiv folkhälsoåtgärd eftersom den minskar konsumtionen av sötade drycker och finansierar förebyggande program, även om effekten på fetma tar år att synas."

**Analyserande text**

- Svag: "*Macbeth* handlar om ärelystnad."
- Stark: "I *Macbeth* framställer Shakespeare ärelystnaden som självdestruktiv: varje steg Macbeth tar mot makten ökar hans isolering och skuld."

**Förklarande text**

- Svag: "Klimatförändringarna påverkar jordbruket."
- Stark: "Klimatförändringarna hotar livsmedelsproduktionen på tre huvudsakliga sätt: stigande temperaturer, förändrade nederbördsmönster och spridning av skadedjur."

## Vanliga misstag att undvika

- **Att presentera i stället för att argumentera:** "Den här uppsatsen ska diskutera..." anger ämnet, inte din hållning.
- **För brett:** "Tekniken har förändrat samhället" går inte att belägga på 2 000 ord.
- **För många skäl:** två eller tre huvudpunkter räcker för de flesta texter.
- **Att byta åsikt halvvägs:** om ditt resonemang utvecklas medan du skriver, gå tillbaka och justera tesen så att inledningen stämmer med slutsatsen.

> **Tips:** skriv en arbetstes innan du börjar och skriv om den när texten är klar. Den slutliga tesen ska beskriva den text du faktiskt har skrivit.

## Tesens plats i inledningen

Inledningen går oftast från det allmänna till det specifika: en krok, lite sammanhang, sedan tesen. Guiden [så skriver du en inledning](/blog/@essay-introduction) visar strukturen med ett fullständigt exempel. I längre arbeten, som examensarbeten, fyller syftet och forskningsfrågorna samma roll.

Om du vill att en expert hjälper dig att forma ditt resonemang matchar vår [uppsatstjänst](/services/essay) dig med en skribent som har läst ditt ämne.
`,
  },
  {
    id: "methodology-chapter",
    slug: "sa-skriver-du-metodkapitlet",
    title: "Så skriver du metodkapitlet i en uppsats eller avhandling",
    description:
      "Vad metodkapitlet ska innehålla, avsnitt för avsnitt: forskningsdesign, datainsamling, urval, analys, etik och begränsningar.",
    body: `
Metodkapitlet förklarar hur du besvarade din forskningsfråga och varför det angreppssättet var rätt. Examinatorn läser det för att avgöra om resultaten går att lita på, så det måste vara precist, motiverat och ärligt om begränsningarna. Det utgör oftast 10–15 % av arbetet.

## Vad metodkapitlet måste åstadkomma

Ett bra metodkapitel låter läsaren:

- förstå exakt vad du gjorde, så detaljerat att det går att upprepa
- se varför varje val passar din forskningsfråga
- bedöma hur tillförlitliga och giltiga resultaten är

Att beskriva metoden räcker inte. Poängen kommer från att **motivera** den, oftast med hänvisning till metodlitteratur.

## Metodkapitlets struktur

### Ansats och forskningsdesign

Börja med helheten. Är studien kvalitativ, kvantitativ eller mixad? Är det ett experiment, en enkätstudie, en fallstudie, en etnografi eller en analys av sekundärdata? Förklara varför designen passar dina forskningsfrågor: "hur"- eller "varför"-frågor om upplevelser kräver oftast kvalitativa metoder, medan frågor om "hur mycket" eller "hur ofta" kräver kvantitativa.

### Deltagare, urval eller källor

Ange vem eller vad du studerade och hur urvalet gjordes:

- population och urvalsstorlek
- urvalsmetod (slumpmässigt, stratifierat, strategiskt, snöboll)
- inklusions- och exklusionskriterier
- vid dokument- eller arkivstudier: vilka källor och varför

### Datainsamling

Beskriv instrument och tillvägagångssätt: enkäten och var frågorna kommer ifrån, intervjuguiden, försöksupplägget eller databaserna du sökte i. Ange när och hur data samlades in. Lägg fullständiga enkäter och intervjuguider i en bilaga och hänvisa till dem.

### Dataanalys

Förklara hur rådata blev resultat. För kvantitativ forskning, ange de statistiska testen och programmet, till exempel regressionsanalys i SPSS eller R. För kvalitativ forskning, ange ansatsen, som tematisk analys eller grundad teori, och programmet om du använde ett, som NVivo. Vår guide [så väljer du dataanalysmetod](/blog/@data-analysis-method) jämför de vanligaste alternativen.

### Etiska överväganden

Ta upp informerat samtycke, anonymitet och konfidentialitet, datalagring och eventuell etikprövning. Om studien omfattar människor förväntar sig examinatorn det här avsnittet.

### Begränsningar

Alla metoder har svagheter: små urval, självrapporterade data, en enda miljö. Namnge dem och förklara hur du minskade deras påverkan. Att erkänna begränsningar visar mognad; att dölja dem kostar poäng.

## Tips för ett starkare metodkapitel

- **Skriv i preteritum** om det du gjorde: "Tolv deltagare intervjuades."
- **Koppla varje val till forskningsfrågan.** Om du inte kan förklara varför du valde något, tänk om.
- **Hänvisa till metodlitteratur.** Läroböcker i forskningsmetod stödjer dina val.
- **Var konsekvent med forskningsplanen,** eller förklara vad som ändrats och varför.
- **Håll resultaten utanför.** Metoden säger vad du gjorde; resultatkapitlet vad du kom fram till.

> **Tips:** skissa metoden tidigt, helst innan du samlar in data. Det tvingar dig att fatta beslut som annars skulle bromsa dig senare.

## Metodens koppling till resten av arbetet

Din [litteraturöversikt](/blog/@literature-review) motiverar ofta metoden: om tidigare studier byggde på enkäter kan intervjuer avslöja något nytt. Forskningsplanen innehåller oftast en första version av kapitlet, så guiden [så skriver du en forskningsplan](/blog/@research-proposal) är en bra startpunkt.

Om du behöver hjälp att utforma eller skriva metoden arbetar vår [tjänst för examensarbeten](/services/thesis) kapitel för kapitel med en skribent från ditt område.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-eller-r-valj-dataanalysmetod",
    title: "SPSS, NVivo eller R? Så väljer du dataanalysmetod",
    description:
      "Så väljer du mellan kvantitativ och kvalitativ analys, vilka test som passar din forskningsfråga och när du ska använda SPSS, R, Stata, NVivo eller Excel.",
    body: `
Att välja hur du ska analysera dina data är ett av de viktigaste besluten i ett examensarbete eller en forskningsartikel. Rätt metod beror på tre saker: din forskningsfråga, vilken typ av data du har och vad ditt ämne förväntar sig. Programmet kommer sist; det är bara ett verktyg för den metod du väljer.

## Steg 1: Utgå från forskningsfrågan

- Frågor om **hur mycket, hur ofta eller om en sak påverkar en annan** kräver kvantitativ analys. Exempel: "Förbättrar handledning online tentamensresultaten?"
- Frågor om **upplevelser, meningar och processer** kräver kvalitativ analys. Exempel: "Hur upplever förstaårsstudenter handledning online?"
- Behöver du båda kombinerar en **mixad design** dem, till exempel en enkät följd av intervjuer.

## Steg 2: Matcha metoden med dina data

### Kvantitativa data (siffror)

Vanliga tekniker:

- **Beskrivande statistik:** medelvärden, medianer, frekvenser och andelar som sammanfattar urvalet. Behövs i varje kvantitativ studie.
- **Jämföra grupper:** t-test för två grupper, ANOVA för tre eller fler, eller icke-parametriska alternativ som Mann-Whitney när data inte är normalfördelade.
- **Samband mellan variabler:** korrelation (Pearson eller Spearman) och chi-tvåtest för kategoriska data.
- **Förutsäga ett utfall:** linjär regression för kontinuerliga utfall, logistisk regression för ja/nej-utfall.
- **Mäta begrepp:** reliabilitetsanalys (Cronbachs alfa) och faktoranalys för enkätskalor.

### Kvalitativa data (ord, bilder, observationer)

Vanliga ansatser:

- **Tematisk analys:** att hitta meningsmönster i intervjuer eller öppna svar. Flexibel och allmänt accepterad.
- **Innehållsanalys:** att systematiskt räkna och kategorisera innehåll, till exempel i medietexter.
- **Grundad teori:** att bygga ny teori ur data genom ständig jämförelse.
- **Diskurs- eller narrativ analys:** att granska språk och berättelser i detalj.
- **Tolkande fenomenologisk analys (IPA):** att utforska levd erfarenhet i små urval, vanlig inom psykologi.

## Steg 3: Välj program

- **SPSS:** statistik med peka-och-klicka, standard inom psykologi, pedagogik, omvårdnad och samhällsvetenskap. Lätt att lära sig och vanligt i undervisningen.
- **R:** gratis och mycket kraftfullt, med utmärkt grafik. Idealiskt för avancerade modeller och reproducerbar analys, men kräver programmering.
- **Stata:** populärt inom nationalekonomi, folkhälsa och epidemiologi, starkt för paneldata och regression.
- **Python:** flexibelt för stora datamängder, textanalys och maskininlärning.
- **Excel:** räcker för beskrivande statistik och diagram i små projekt, men begränsat för inferentiella test.
- **NVivo** (eller ATLAS.ti, MAXQDA): program för att koda kvalitativa data, användbart när du har många intervjuer eller dokument.

> **Tips:** använd det program som din institution eller handledare använder. De kan hjälpa dig, och examinatorn är van vid utdata från det.

## Vanliga misstag

- **Att välja test utan att kontrollera antagandena:** många test förutsätter normalfördelning eller lika varianser. Kontrollera först.
- **Att köra för många test:** analysera det som besvarar dina forskningsfrågor, inte allt programmet tillåter.
- **Att redovisa utdata utan tolkning:** ett p-värde eller en lista med koder är inget resultat. Förklara vad det betyder för din fråga.
- **För litet urval:** för statistiska test, uppskatta hur stort urval du behöver innan du samlar in data.

## Redovisa din analys

Beskriv metoden i [metodkapitlet](/blog/@methodology-chapter), presentera resultaten med tydliga tabeller och figurer och tolka dem i diskussionen. Följ ditt ämnes redovisningsstil, till exempel APA för statistik inom psykologi.

Om du har samlat in dina data och behöver en expert som genomför och skriver fram analysen täcker vår [tjänst för dataanalys](/services/data-analysis) SPSS, R, Stata, Python, NVivo och Excel till fast pris.
`,
  },
  {
    id: "reviewer-response",
    slug: "sa-svarar-du-pa-granskarnas-kommentarer",
    title: "Så svarar du på tidskriftsgranskarnas kommentarer (med mall)",
    description:
      "Så skriver du ett svar till granskarna efter referentgranskning: struktur, ton, hur du hanterar oenighet och en mall punkt för punkt som du kan återanvända.",
    body: `
Att få beslutet "större revidering" eller "mindre revidering" är goda nyheter: tidskriften vill publicera din artikel om du tar hand om granskarnas invändningar. Hur du svarar är nästan lika viktigt som själva ändringarna. Ett tydligt, artigt svar punkt för punkt gör det lätt för redaktören att godta ditt reviderade manus.

## Innan du börjar

- **Läs kommentarerna och vänta en dag.** De första reaktionerna på kritik är sällan den bästa grunden för ett svar.
- **Sortera kommentarerna** i enkla rättelser, större ändringar (ny analys, mer litteratur) och punkter du inte håller med om.
- **Kontrollera tidsfristen** och be redaktören om förlängning i god tid om du behöver mer tid för nya experiment eller data.
- **Läs tidskriftens anvisningar** för ny inlämning: många vill ha ett manus med markerade ändringar, en ren version och ett separat svarsbrev.

## Svarsbrevets struktur

1. **En kort hälsning till redaktören.** Tacka redaktören och granskarna och sammanfatta de viktigaste ändringarna på två eller tre meningar.
2. **Ett svar punkt för punkt.** Kopiera varje kommentar i sin helhet och ge ditt svar direkt under den.
3. **Ange var varje ändring finns.** Ge sid- och radnummer i det reviderade manuset, och citera den nya texten om den är kort.

## En mall punkt för punkt

> **Granskare 1, kommentar 3:** "Urvalsstorleken verkar liten för regressionsanalysen."
>
> **Svar:** Tack för att ni tar upp detta. Vi har lagt till en styrkeanalys (Metod, sidan 8, rad 112–118) som visar att vårt urval på 184 deltagare ger 80 % styrka att upptäcka en medelstor effekt. Vi har också lagt till begränsningen i Diskussionen (sidan 15, rad 301–305).

Håll samma mönster för varje kommentar: tacka, åtgärda, ange var.

## Så hanterar du kommentarer du inte håller med om

Du behöver inte godta varje förslag, men du måste svara på alla.

- **Säg emot med belägg, inte känslor.** Förklara ditt resonemang och hänvisa till litteratur eller data.
- **Leta efter en delvis lösning.** Även om du behåller ditt tillvägagångssätt kan du ofta lägga till en mening som förtydligar det eller nämner alternativet.
- **Var artig.** Granskarna arbetar ideellt, och redaktören läser din ton. "Med respekt delar vi inte den bedömningen, eftersom..." fungerar mycket bättre än "Granskaren har missförstått."
- **Om två granskare säger emot varandra,** förklara vilket råd du följde och varför, så att redaktören ser att du har övervägt båda.

## Vanliga misstag

- Vaga svar ("Vi har åtgärdat detta") utan att säga hur eller var.
- Ändringar i manuset som inte nämns i svarsbrevet.
- Att strunta i små kommentarer, som stavfel eller referensformat.
- Att lägga till nya påståenden som ingen bett om och som kan utlösa ännu en granskningsrunda.

> **Tips:** be en medförfattare eller kollega läsa svarsbrevet som om hen vore granskare. Om något svar inte skulle övertyga, revidera det innan du skickar in.

## Efter ny inlämning

Artikeln går oftast tillbaka till samma granskare. Om du har varit grundlig godtas många artiklar efter en revideringsrunda. Om beslutet blir refusering är granskarnas kommentarer ändå värdefulla: använd dem för att stärka artikeln innan du skickar den till en annan tidskrift, och kontrollera dess [referensstil](/blog/@citation-styles) och författaranvisningar innan du skickar.

Vår [tjänst för forskningsartiklar för publicering](/services/research-publication) hjälper forskare att förbereda manus och skriva svar till granskare, tillsammans med en skribent med doktorsexamen inom ditt område.
`,
  },
  {
    id: "research-problem",
    slug: "sa-hittar-du-ett-forskningsproblem",
    title: "Så hittar du ett forskningsproblem till din uppsats",
    description:
      "Så hittar och formulerar du ett forskningsproblem och en forskningsfråga till din uppsats eller avhandling, steg för steg, med exempel och checklista.",
    body: `
Varje uppsats börjar med ett problem: en lucka, en motsägelse eller en obesvarad fråga som din forskning ska ta sig an. Att välja ämne är lätt; att göra det till ett forskningsproblem är svårare, och det är det steget som formar allt annat, från litteraturöversikten till metoden. Så här gör du.

## Ämne, forskningsproblem och forskningsfråga

De tre blandas ofta ihop:

- **Ämne:** det allmänna området, till exempel *distansarbete*.
- **Forskningsproblem:** det som är okänt, oklart eller motsägelsefullt inom området, till exempel *studier är oeniga om huruvida distansarbete gynnar eller skadar unga anställdas karriärer*.
- **Forskningsfråga:** den precisa fråga uppsatsen besvarar, till exempel *hur påverkar distansarbete anställdas möjligheter till befordran under deras tre första år på ett företag?*

En bra uppsats går från det första till det tredje.

## Steg 1: Börja med ett ämne du orkar med

Välj ett område som intresserar dig, passar ditt program och har tillräckligt med litteratur och data. Du kommer att lägga månader på det, så nyfikenheten spelar roll.

## Steg 2: Läs för att hitta luckan

Läs aktuella översiktsartiklar och avsnitten om "vidare forskning" i studier inom ditt område. Leta efter:

- **motstridiga resultat** mellan studier
- **grupper, länder eller branscher** som inte har studerats
- **nya företeelser** (en lag, en teknik eller en kris) som äldre forskning inte täcker
- **metoder** som ännu inte har tillämpats på frågan

Anteckna varje lucka medan du läser. Guiden [så skriver du en litteraturöversikt](/blog/@literature-review) förklarar hur du ordnar läsningen efter tema.

## Steg 3: Skriv problemet som ett kort stycke

En tydlig problemformulering besvarar oftast tre frågor:

1. Hur ser den ideala situationen ut, eller vad vet vi redan?
2. Vad är luckan, spänningen eller svårigheten?
3. Varför spelar det roll, och för vem?

**Exempel:** "Distansarbete har blivit vanligt inom professionella tjänster sedan 2020. Studier visar att det ökar produktiviteten, men beläggen för hur det påverkar anställda tidigt i karriären är blandade och bygger mest på enkäter till chefer. Utan de unga anställdas eget perspektiv riskerar företag att utforma riktlinjer som bromsar deras karriärer."

## Steg 4: Gör problemet till en forskningsfråga

En bra forskningsfråga är:

- **tydlig och fokuserad:** en huvudfråga, med två eller tre delfrågor vid behov
- **möjlig att undersöka:** du kan samla in data för att besvara den inom din tid och ditt omfång
- **öppen:** den kan inte besvaras med ett enkelt ja eller nej
- **tillräckligt originell:** den tillför något, om än blygsamt, till befintlig forskning

Frågor som börjar med *hur*, *varför* och *i vilken utsträckning* fungerar oftast bäst.

> **Tips:** testa frågan genom att skriva titeln på din framtida uppsats och första meningen i slutsatsen. Om du inte kan föreställa dig hur svaret ser ut är frågan troligen för vag.

## Checklista innan du pratar med din handledare

- Kan jag förklara problemet på två meningar?
- Har jag hittat minst fem aktuella källor som visar luckan?
- Är frågan tillräckligt snäv för mitt omfång? Se [hur lång en uppsats är](/blog/@dissertation-length).
- Vet jag vilka data jag behöver och hur jag får tag på dem?
- Passar frågan de metoder jag kan använda?

När problemet och frågan är tydliga kan du skriva din [forskningsplan](/blog/@research-proposal) och planera [uppsatsens struktur](/blog/@dissertation-structure).

Om du behöver hjälp att formulera ditt forskningsproblem eller skriva uppsatsen matchar vår [tjänst för examensarbeten](/services/thesis) dig med en skribent från ditt område.
`,
  },
  {
    id: "systematic-review",
    slug: "litteraturoversikt-eller-systematisk-oversikt",
    title: "Litteraturöversikt eller systematisk översikt: vad är skillnaden?",
    description:
      "Skillnaderna mellan en narrativ litteraturöversikt och en systematisk översikt, när du ska använda vilken och stegen i en systematisk översikt enligt PRISMA.",
    body: `
Både en litteraturöversikt och en systematisk översikt sammanfattar befintlig forskning, men de fyller olika behov och följer mycket olika metoder. Att veta vilken din uppgift eller uppsats kräver sparar veckor av arbete.

## Det korta svaret

- En **litteraturöversikt** (eller narrativ översikt) ger en överblick över vad som är känt om ett ämne, ordnad efter teman och debatter, för att förbereda din egen forskning.
- En **systematisk översikt** besvarar en precis fråga genom att hitta och värdera **alla** relevanta studier, med en i förväg bestämd och reproducerbar metod.

## De viktigaste skillnaderna

- **Fråga:** en litteraturöversikt täcker ett brett ämne; en systematisk översikt besvarar en snäv, fokuserad fråga, ofta formulerad med PICO (population, intervention, jämförelse, utfall).
- **Sökning:** en litteraturöversikt söker selektivt; en systematisk översikt söker i flera databaser med en dokumenterad sökstrategi.
- **Urval:** en litteraturöversikt väljer de mest relevanta studierna; en systematisk översikt tillämpar uttryckliga inklusions- och exklusionskriterier, ofta med två oberoende granskare.
- **Kvalitetsgranskning:** valfri i en litteraturöversikt; obligatorisk i en systematisk översikt, med verktyg som CASP-checklistor eller bedömning av risk för bias.
- **Syntes:** en litteraturöversikt sammanställer per tema; en systematisk översikt använder en strukturerad narrativ syntes eller en metaanalys som slår samman resultaten statistiskt.
- **Reproducerbarhet:** en litteraturöversikt kan sällan upprepas exakt; en systematisk översikt ska ge samma resultat om någon annan följer protokollet.
- **Tid:** en litteraturöversikt tar veckor; en systematisk översikt ofta månader.

## När du ska använda vilken

Använd en **litteraturöversikt** när:

- det är ett kapitel i en uppsats eller avhandling som leder in till din egen forskning
- ämnet är brett eller nytt, med varierande typer av belägg
- du behöver visa den teoretiska bakgrunden och luckan din studie fyller

Använd en **systematisk översikt** när:

- uppgiften eller uppsatsen i sig är en översikt, vanligt inom omvårdnad, medicin, folkhälsa och psykologi
- du behöver veta vad forskningen säger om en specifik fråga, till exempel en insats effekt
- din handledare eller ditt program kräver PRISMA eller ett protokoll

Det finns också mellanalternativ: en **kartläggande översikt (scoping review)** kartlägger belägg inom ett brett ämne systematiskt utan att värdera kvaliteten, och en **snabböversikt (rapid review)** förenklar vissa steg för att spara tid.

## Stegen i en systematisk översikt

1. Formulera en fokuserad fråga, till exempel med PICO.
2. Skriv ett protokoll och registrera det vid större översikter (till exempel i PROSPERO).
3. Bygg en sökstrategi med sökord och synonymer och kör den i flera databaser, som PubMed, CINAHL, PsycINFO eller Scopus.
4. Gallra titlar och sammanfattningar och sedan fulltexter mot dina kriterier.
5. Värdera kvaliteten på varje inkluderad studie.
6. Extrahera data till en tabell.
7. Sammanställ resultaten narrativt eller med en metaanalys.
8. Redovisa processen med ett PRISMA-flödesschema som visar hur många studier som hittades, exkluderades och inkluderades.

> **Tips:** för logg över varje sökning: databas, datum, exakt söksträng och antal träffar. Du behöver den för metodavsnittet och PRISMA-schemat.

## Att skriva båda typerna väl

Vilken du än skriver, undvik att sammanfatta studierna en i taget. Jämför dem, visa var de är eniga och oeniga, och förklara vad beläggen betyder för din fråga. Guiden [så skriver du en litteraturöversikt](/blog/@literature-review) går igenom det i sex steg, och guiden om [referensstilar](/blog/@citation-styles) hjälper dig med referenslistan.

Vår [tjänst för litteraturöversikter](/services/literature-review) omfattar narrativa, kartläggande och systematiska översikter, skrivna av en specialist som känner databaserna inom ditt område.
`,
  },
];

export default posts;
