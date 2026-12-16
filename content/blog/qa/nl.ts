import type { PostId, PostQA } from "@/lib/blog/types";

// De belangrijkste punten (bovenaan elke gids) en veelgestelde vragen
// (onderaan, met FAQ-gestructureerde data).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Een bachelorscriptie telt meestal 8.000 tot 15.000 woorden, een masterscriptie 15.000 tot 30.000 woorden en een proefschrift 60.000 tot 100.000 woorden.",
      "Op een pagina passen ongeveer 275 woorden bij dubbele regelafstand, 410 bij regelafstand 1,5 en 550 bij enkele regelafstand.",
      "Gangbare verdeling: inleiding 10%, theoretisch kader 20–30%, methode 10–15%, resultaten en discussie elk 15–20%, conclusie 5–10%.",
      "Literatuurlijst, bijlagen, titelpagina en samenvatting tellen meestal niet mee; de scriptiehandleiding beslist.",
    ],
    faqs: [
      {
        question: "Hoeveel woorden is een bachelorscriptie?",
        answer: "Meestal 8.000 tot 15.000 woorden, ongeveer 30 tot 55 pagina's. Kijk in de handleiding van je opleiding voor de precieze eis.",
      },
      {
        question: "Hoeveel pagina's is een masterscriptie?",
        answer: "Vaak 50 tot 100 pagina's, oftewel 15.000 tot 30.000 woorden, afhankelijk van opleiding en aantal tabellen en figuren.",
      },
      {
        question: "Telt de literatuurlijst mee in het aantal woorden?",
        answer: "Meestal niet: literatuurlijst, bijlagen, inhoudsopgave en titelpagina tellen niet mee. Voetnoten vaak wel.",
      },
      {
        question: "Mag ik over het woordenaantal heen?",
        answer: "Vaak wordt ongeveer 10% afwijking geaccepteerd. Daarboven kan het punten kosten; schrap herhalingen en zet ruwe data in de bijlagen.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "De centrale stelling is het standpunt dat je essay verdedigt, in één of twee zinnen aan het eind van de inleiding.",
      "Een goede stelling is betwistbaar, concreet en afgebakend genoeg om binnen de lengte te onderbouwen.",
      "Formuleer haar in drie stappen: maak van het onderwerp een vraag, antwoord in één zin en voeg argumenten en grenzen toe.",
      "Herzie de stelling aan het eind zodat ze past bij het betoog dat je echt hebt geschreven.",
    ],
    faqs: [
      {
        question: "Hoe lang is een centrale stelling?",
        answer: "Eén of twee zinnen die je standpunt en je belangrijkste argumenten samenvatten.",
      },
      {
        question: "Waar staat de stelling in een essay?",
        answer: "Meestal aan het eind van de inleiding, na de pakkende opening en de context.",
      },
      {
        question: "Mag een stelling een vraag zijn?",
        answer: "Nee. Een vraag introduceert het probleem; de stelling geeft jouw antwoord.",
      },
      {
        question: "Wat is het verschil tussen een stelling en een argument?",
        answer: "De stelling is het hoofdpunt dat je verdedigt; argumenten zijn de redenen en het bewijs die haar in de alinea's ondersteunen.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Het methodehoofdstuk legt uit wat je hebt gedaan om je onderzoeksvraag te beantwoorden en waarom die aanpak geschikt was.",
      "Het behandelt onderzoeksopzet, steekproef, dataverzameling, analyse, ethiek en beperkingen.",
      "Elke keuze moet onderbouwd worden, het liefst met methodologische literatuur.",
      "Het beslaat meestal 10–15% van de scriptie en wordt in de verleden tijd geschreven.",
    ],
    faqs: [
      {
        question: "Hoe lang is een methodehoofdstuk?",
        answer: "Meestal 10 tot 15% van de scriptie: ongeveer 2.000 tot 3.000 woorden bij een masterscriptie van 20.000 woorden.",
      },
      {
        question: "Wat is het verschil tussen methode en methodologie?",
        answer: "De methode is het concrete instrument, zoals interviews of een enquête; de methodologie is de totale aanpak en de onderbouwing daarvan.",
      },
      {
        question: "In welke tijd schrijf je het methodehoofdstuk?",
        answer: "In de verleden tijd, omdat het onderzoek is uitgevoerd. In het onderzoeksvoorstel beschrijf je de geplande methode in de toekomende of tegenwoordige tijd.",
      },
      {
        question: "Waar zet ik de vragenlijst of interviewleidraad?",
        answer: "In de bijlagen, met een verwijzing in het methodehoofdstuk, waar je beschrijft hoe het instrument is opgebouwd.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Kies je analysemethode eerst op basis van je onderzoeksvraag, dan op basis van je data en de software als laatste.",
      "Vragen over hoeveelheid of effect vragen om kwantitatieve analyse; vragen over ervaringen en betekenissen om kwalitatieve analyse.",
      "SPSS is geschikt voor beginners in de sociale wetenschappen, R en Python voor complexe analyses, Stata voor economie en gezondheid, ATLAS.ti en NVivo voor kwalitatieve data.",
      "Controleer altijd de voorwaarden van een toets en interpreteer de uitkomsten in het licht van je vraag.",
    ],
    faqs: [
      {
        question: "SPSS of R voor mijn scriptie?",
        answer: "SPSS is makkelijker te leren en standaard in psychologie en pedagogiek. R is gratis en krachtiger, maar vraagt programmeren. Gebruik wat je opleiding ondersteunt.",
      },
      {
        question: "Wat is open, axiaal en selectief coderen?",
        answer: "Een stapsgewijze manier om kwalitatieve data te analyseren: eerst fragmenten labelen, dan codes ordenen en verbinden, en ten slotte kernthema's bepalen.",
      },
      {
        question: "Heb ik NVivo of ATLAS.ti nodig voor interviews?",
        answer: "Nee. De software helpt bij veel interviews, maar enkele interviews kun je ook zorgvuldig coderen in Word of Excel.",
      },
      {
        question: "Welke toets gebruik ik om twee groepen te vergelijken?",
        answer: "De t-toets als de data ongeveer normaal verdeeld zijn, anders de Mann-Whitney-toets. Bij drie of meer groepen: ANOVA of Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Reageer op elke opmerking van de reviewers per punt en citeer de opmerking boven je antwoord.",
      "Geef bij elke wijziging aan wat je hebt veranderd en waar, met pagina- en regelnummers.",
      "Je mag het oneens zijn met een reviewer, maar beleefd en met bewijs.",
      "Houd de toon dankbaar en zakelijk: ook de redacteur leest je brief.",
    ],
    faqs: [
      {
        question: "Hoe lang is een rebuttal letter?",
        answer: "Zo lang als nodig om elke opmerking duidelijk te beantwoorden: kort bij kleine punten, uitgebreid bij grote wijzigingen.",
      },
      {
        question: "Mag ik een suggestie van een reviewer weigeren?",
        answer: "Ja, als je het onderbouwt met literatuur of data en waar mogelijk een verduidelijking in het manuscript toevoegt.",
      },
      {
        question: "Hoeveel tijd heb ik voor een revisie?",
        answer: "Meestal 30 tot 90 dagen bij major revisions en minder bij minor revisions. Vraag zo nodig vóór de deadline om uitstel.",
      },
      {
        question: "Betekent major revision dat mijn artikel wordt geaccepteerd?",
        answer: "Niet automatisch, maar het tijdschrift is geïnteresseerd. Een grondige, goed gedocumenteerde herziening vergroot de kans flink.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "De probleemstelling beschrijft de lacune of tegenstrijdigheid waar je scriptie op ingaat; ze is concreter dan het onderwerp.",
      "Je vindt haar in recente overzichtsartikelen en in de suggesties voor vervolgonderzoek in studies uit je vakgebied.",
      "Schrijf het probleem op in één alinea: wat bekend is, wat ontbreekt en waarom het ertoe doet.",
      "Maak er een afgebakende, onderzoekbare hoofdvraag van, vaak met hoe, waarom of in hoeverre, met deelvragen.",
    ],
    faqs: [
      {
        question: "Wat is het verschil tussen probleemstelling en onderzoeksvraag?",
        answer: "De probleemstelling beschrijft wat onbekend of onduidelijk is en wat je wilt bereiken; de onderzoeksvraag is de precieze vraag waarmee je dat onderzoekt.",
      },
      {
        question: "Hoe weet ik of mijn onderzoeksvraag te breed is?",
        answer: "Als je haar niet volledig kunt beantwoorden binnen de beschikbare tijd en omvang. Baken populatie, plaats of periode af.",
      },
      {
        question: "Hoeveel deelvragen heeft een scriptie?",
        answer: "Meestal twee tot vier deelvragen die samen de hoofdvraag beantwoorden.",
      },
      {
        question: "Waar staat de probleemstelling in de scriptie?",
        answer: "In de inleiding, na de aanleiding en de context. In de conclusie beantwoord je de hoofdvraag.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Een literatuurstudie geeft een thematisch overzicht; een systematische review beantwoordt één precieze vraag met alle relevante studies.",
      "Een systematische review volgt een protocol met een vastgelegde zoekstrategie in meerdere databases, expliciete criteria en kwaliteitsbeoordeling.",
      "De resultaten worden vaak weergegeven met een PRISMA-stroomdiagram en soms gecombineerd in een meta-analyse.",
      "Voor het theoretisch kader van een scriptie volstaat een literatuurstudie; een systematische review is zelf het onderzoek.",
    ],
    faqs: [
      {
        question: "Is een systematische review een literatuurstudie?",
        answer: "Ja, de meest grondige vorm ervan, met een vooraf vastgelegde en herhaalbare methode.",
      },
      {
        question: "Hoe lang duurt een systematische review?",
        answer: "Vaak enkele maanden. Voor een scriptie is 3 tot 6 maanden realistisch.",
      },
      {
        question: "Wat is PRISMA?",
        answer: "Een richtlijn voor het rapporteren van systematische reviews. Het stroomdiagram laat zien hoeveel studies gevonden, gescreend, uitgesloten en geïncludeerd zijn.",
      },
      {
        question: "Wat is een scoping review?",
        answer: "Een review die het onderzoek over een breed onderwerp systematisch in kaart brengt, zonder de kwaliteit van elke studie te beoordelen.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Een scriptie bestaat meestal uit samenvatting, inleiding, theoretisch kader, methode, resultaten, discussie, conclusie, literatuurlijst en bijlagen.",
      "Gangbare verhouding: inleiding 10%, theoretisch kader 20–30%, methode 10–15%, resultaten en discussie elk 15–20%, conclusie 5–10%.",
      "Geesteswetenschappelijke scripties vervangen methode, resultaten en discussie vaak door thematische hoofdstukken.",
      "Schrijf de samenvatting als laatste en volg altijd de handleiding van je opleiding.",
    ],
    faqs: [
      {
        question: "Uit welke hoofdstukken bestaat een scriptie?",
        answer: "Meestal inleiding, theoretisch kader, methode, resultaten, discussie en conclusie, met een samenvatting vooraf en literatuurlijst en bijlagen achteraf.",
      },
      {
        question: "Wat is het verschil tussen resultaten en discussie?",
        answer: "De resultaten laten zien wat je hebt gevonden zonder interpretatie; de discussie legt uit wat het betekent en vergelijkt het met eerder onderzoek.",
      },
      {
        question: "Met welk hoofdstuk begin ik?",
        answer: "Vaak met het theoretisch kader en de methode; inleiding, conclusie en samenvatting schrijven veel studenten als laatste.",
      },
      {
        question: "Wat is het verschil tussen conclusie en discussie?",
        answer: "De conclusie beantwoordt de onderzoeksvraag; de discussie bespreekt de betekenis, de beperkingen en aanbevelingen voor vervolgonderzoek.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "Een literatuurstudie laat zien wat er over een onderwerp bekend is, hoe studies zich tot elkaar verhouden en waar de lacune voor je onderzoek ligt.",
      "Je schrijft haar in zes stappen: afbakenen, systematisch zoeken, beoordelen, thema's en lacunes vinden, een opbouw kiezen en kritisch schrijven.",
      "Orden per thema of debat, niet als een reeks samenvattingen.",
      "In een scriptie beslaat ze meestal 20–30% van de lengte.",
    ],
    faqs: [
      {
        question: "Hoeveel bronnen heeft een literatuurstudie nodig?",
        answer: "Vaak 20 tot 40 voor een bachelorscriptie, 40 tot 80 voor een masterscriptie en meer voor een proefschrift. Relevantie telt zwaarder dan aantal.",
      },
      {
        question: "Hoe deel je een literatuurstudie in?",
        answer: "Meestal per thema, soms chronologisch of methodologisch. Elke paragraaf vergelijkt studies en eindigt met wat nog onbekend is.",
      },
      {
        question: "Is een theoretisch kader hetzelfde als een literatuurstudie?",
        answer: "Ze overlappen: de literatuurstudie vat eerder onderzoek samen, het theoretisch kader presenteert de theorieën en begrippen die je onderzoek sturen. Vaak staan ze in één hoofdstuk.",
      },
      {
        question: "Mag ik mijn mening geven in een literatuurstudie?",
        answer: "Je geeft een kritische, onderbouwde beoordeling: welke studies sterker zijn, waar ze verschillen en wat ontbreekt, geen persoonlijke mening.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA is de standaard op de meeste Nederlandse en Vlaamse hogescholen en universiteiten; MLA in taal- en letterkunde; Chicago in geschiedenis.",
      "Harvard wordt op business schools gebruikt; Vancouver en IEEE werken met genummerde verwijzingen in geneeskunde en techniek.",
      "Volg de stijl die je opleiding voorschrijft en gebruik die consequent.",
      "Een referentiebeheerder zoals Zotero, Mendeley of EndNote bespaart tijd en voorkomt fouten.",
    ],
    faqs: [
      {
        question: "Welke bronvermelding gebruik ik in mijn scriptie?",
        answer: "De stijl van je opleiding; in Nederland en Vlaanderen is dat meestal APA 7. Rechten en geschiedenis gebruiken vaak voetnoten.",
      },
      {
        question: "Wat is het verschil tussen APA en Harvard?",
        answer: "Beide zijn auteur-jaarstijlen. APA heeft één officiële handleiding; Harvard bestaat in veel varianten per instelling.",
      },
      {
        question: "Literatuurlijst of bibliografie?",
        answer: "Een literatuurlijst bevat alleen bronnen die je citeert; een bibliografie kan ook geraadpleegde maar niet geciteerde bronnen bevatten.",
      },
      {
        question: "Moet ik ook een geparafraseerd idee citeren?",
        answer: "Ja. Elk idee, cijfer of resultaat uit een bron heeft een bronvermelding nodig, ook als je het in eigen woorden zegt.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Een onderzoeksvoorstel laat zien dat je onderzoek relevant, origineel, haalbaar en goed gepland is.",
      "Het bevat meestal titel, aanleiding, doel en onderzoeksvragen, theoretisch kader, methode, ethiek, planning en literatuur.",
      "Een scriptievoorstel is vaak 1.500 tot 3.000 woorden; een voorstel voor een promotieplek 2.000 tot 5.000 woorden.",
      "Wees concreet over methode en planning: vage plannen zijn de belangrijkste reden voor afwijzing.",
    ],
    faqs: [
      {
        question: "Hoe lang is een onderzoeksvoorstel?",
        answer: "Vaak 1.500 tot 3.000 woorden voor een scriptie en 2.000 tot 5.000 voor een promotietraject. Houd je aan de gevraagde lengte.",
      },
      {
        question: "Wat is het belangrijkste deel van het voorstel?",
        answer: "De onderzoeksvraag en de methode: je begeleider wil een duidelijke vraag en een realistische manier om die te beantwoorden.",
      },
      {
        question: "Mag ik mijn onderzoek nog wijzigen na goedkeuring?",
        answer: "Kleine aanpassingen zijn normaal. Grotere wijzigingen bespreek je met je begeleider en verantwoord je in het methodehoofdstuk.",
      },
      {
        question: "Heeft een onderzoeksvoorstel een literatuurlijst nodig?",
        answer: "Ja, met de belangrijkste studies die de lacune laten zien en je methode onderbouwen.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Een inleiding bestaat uit drie delen: een pakkende opening, de context en een centrale stelling.",
      "Ze beslaat ongeveer 10% van het essay: zo'n 100 woorden bij 1.000 woorden, 200 tot 250 bij 2.500 woorden.",
      "Sluit af met een heldere stelling en, bij langere essays, een korte vooruitblik op de opbouw.",
      "Veel schrijvers schrijven de definitieve inleiding pas als het essay af is.",
    ],
    faqs: [
      {
        question: "Hoe lang moet een inleiding zijn?",
        answer: "Ongeveer 10% van het totaal, meestal één alinea bij essays tot 3.000 woorden.",
      },
      {
        question: "Hoe begin ik een inleiding?",
        answer: "Met een feit, een kort voorbeeld of een probleem dat direct met het onderwerp te maken heeft. Vermijd woordenboekdefinities en algemeenheden.",
      },
      {
        question: "Schrijf ik de inleiding eerst of laatst?",
        answer: "Maak eerst een korte versie als richtlijn en herschrijf die aan het eind, zodat ze past bij het definitieve betoog.",
      },
      {
        question: "Mag ik 'ik' gebruiken in een essay?",
        answer: "Dat hangt af van het vak en de docent. Reflectieve essays doen het vaak; de meeste betogende essays houden een zakelijke stijl.",
      },
    ],
  },
};

export default qa;
