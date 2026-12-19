import type { PostId, PostQA } from "@/lib/blog/types";

const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Anglojęzyczna praca licencjacka ma zwykle 8 000–12 000 słów, magisterska 12 000–20 000 słów, a doktorska 70 000–100 000 słów.",
      "Strona z podwójną interlinią mieści około 275 słów angielskich, z interlinią 1,5 około 410, a z pojedynczą około 550.",
      "Planuj według rozdziałów: około 10% wstęp, 20–30% przegląd literatury, 10–15% metodologia, po 15–20% wyniki i dyskusja, 5–10% zakończenie.",
      "Bibliografia, załączniki, streszczenie i strona tytułowa zwykle nie wliczają się do limitu; decydują wytyczne wydziału.",
    ],
    faqs: [
      { question: "Ile stron ma praca na 10 000 słów?", answer: "Około 36 stron z podwójną interlinią, 24 z interlinią 1,5 lub 18 z pojedynczą, plus strona tytułowa, spis treści, bibliografia i załączniki." },
      { question: "Jak długa jest praca magisterska?", answer: "Większość anglojęzycznych prac magisterskich ma 12 000–20 000 słów, czyli około 45–75 stron z podwójną interlinią. Niektóre programy wymagają 10 000 lub do 25 000 słów, więc sprawdź wytyczne." },
      { question: "Czy bibliografia wlicza się do objętości?", answer: "Zwykle nie. Większość uczelni nie liczy bibliografii, załączników, streszczenia i spisu treści, ale liczy odwołania w tekście." },
      { question: "Czy mogę przekroczyć limit słów?", answer: "Wiele uczelni dopuszcza około 10% więcej lub mniej. Powyżej możesz stracić punkty, więc skróć powtórzenia lub przenieś surowe dane do załączników." },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "Teza to jedno lub dwa zdania, zwykle na końcu wstępu, które wyrażają główny argument eseju.",
      "Dobra teza jest dyskusyjna, konkretna i na tyle skupiona, by dało się jej bronić w ramach limitu słów.",
      "Sformułuj ją w trzech krokach: zamień polecenie w pytanie, odpowiedz jednym zdaniem, a potem dodaj główne powody i granice.",
      "Po skończeniu eseju popraw tezę, aby odpowiadała argumentowi, który faktycznie przedstawiłeś.",
    ],
    faqs: [
      { question: "Jak długa powinna być teza?", answer: "Jedno lub dwa zdania. W dłuższych esejach może być nieco dłuższa, ale nadal powinna dać się przeczytać jednym tchem." },
      { question: "Gdzie umieszcza się tezę?", answer: "Zwykle na końcu wstępu, po haczyku i kontekście, aby czytelnik znał twój argument przed rozpoczęciem rozwinięcia." },
      { question: "Czy teza może być pytaniem?", answer: "Nie. Pytanie mówi, co będziesz badać, a teza musi podać twoją odpowiedź na nie." },
      { question: "Czym teza różni się od zdania tematycznego akapitu?", answer: "Teza wyraża argument całego eseju; zdanie tematyczne wyraża myśl jednego akapitu, która wspiera tezę." },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Rozdział metodologiczny wyjaśnia, co zrobiłeś, by odpowiedzieć na pytanie badawcze, i dlaczego to podejście było właściwe.",
      "Obejmuje projekt badania, próbę, zbieranie i analizę danych, etykę oraz ograniczenia.",
      "Uzasadniaj każdy wybór, najlepiej źródłami metodologicznymi; sam opis nie wystarczy.",
      "Zwykle stanowi 10–15% pracy i jest pisany w czasie przeszłym.",
    ],
    faqs: [
      { question: "Jak długi powinien być rozdział metodologiczny?", answer: "Zwykle 10–15% całkowitej objętości: około 1 000–1 800 słów w pracy magisterskiej na 12 000 słów." },
      { question: "Czym metody różnią się od metodologii?", answer: "Metody to konkretne narzędzia, np. wywiady czy ankieta; metodologia to ogólne podejście i uzasadnienie wyboru tych metod." },
      { question: "Czy metodologię pisze się w czasie przeszłym czy przyszłym?", answer: "W pracy dyplomowej w przeszłym, bo badanie zostało przeprowadzone. Konspekt badawczy opisuje planowaną metodologię w czasie przyszłym." },
      { question: "Czy w metodologii trzeba opisać ograniczenia?", answer: "Tak. Nazwij główne ograniczenia projektu i wyjaśnij, jak ograniczyłeś ich wpływ; ich znaczenie dla wyników możesz omówić w dyskusji." },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Metodę analizy wybieraj najpierw według pytania badawczego, potem rodzaju danych, a oprogramowanie na końcu.",
      "Pytania o ilość lub wpływ jednego czynnika na drugi wymagają analizy ilościowej; pytania o doświadczenia i znaczenia — jakościowej.",
      "SPSS pasuje dla początkujących w naukach społecznych, R i Python do zaawansowanych lub dużych analiz, Stata jest popularna w ekonomii i zdrowiu, a NVivo służy do kodowania danych jakościowych.",
      "Zawsze sprawdzaj założenia testu statystycznego i interpretuj wyniki w świetle pytania badawczego.",
    ],
    faqs: [
      { question: "Co jest lepsze do pracy dyplomowej: SPSS czy R?", answer: "SPSS łatwiej opanować i jest standardem w psychologii, edukacji i pielęgniarstwie. R jest darmowy i potężniejszy, ale wymaga programowania. Używaj tego, co wspiera twój wydział." },
      { question: "Jaka jest najpopularniejsza metoda analizy jakościowej?", answer: "Analiza tematyczna, która wyszukuje wzorce znaczeń w wywiadach lub odpowiedziach otwartych. Jest elastyczna i akceptowana w większości dziedzin." },
      { question: "Czy do analizy tematycznej potrzebuję NVivo?", answer: "Nie. NVivo pomaga porządkować kody przy wielu wywiadach, ale małe badanie można równie rzetelnie zakodować w Wordzie lub Excelu." },
      { question: "Jakiego testu użyć do porównania dwóch grup?", answer: "Testu t dla prób niezależnych, jeśli rozkład jest zbliżony do normalnego, albo testu U Manna-Whitneya, jeśli nie. Dla trzech i więcej grup — ANOVA lub testu Kruskala-Wallisa." },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Odpowiadaj na każdą uwagę recenzenta punkt po punkcie, cytując uwagę przed odpowiedzią.",
      "Przy każdej zmianie napisz, co zmieniłeś i gdzie, z numerami stron i wierszy w poprawionym manuskrypcie.",
      "Możesz nie zgadzać się z recenzentem, ale uprzejmie i na podstawie dowodów.",
      "Zachowaj wdzięczny i rzeczowy ton: list z odpowiedziami czyta nie tylko recenzent, ale i redaktor.",
    ],
    faqs: [
      { question: "Jak długa powinna być odpowiedź dla recenzentów?", answer: "Tak długa, by jasno odpowiedzieć na każdą uwagę. Przy drobnych punktach wystarczą krótkie odpowiedzi; poważne zmiany zasługują na pełne wyjaśnienie." },
      { question: "Czy mogę odrzucić sugestię recenzenta?", answer: "Tak, jeśli wyjaśnisz dlaczego, opierając się na dowodach lub literaturze. W miarę możliwości dodaj wyjaśnienie do manuskryptu, by uwaga i tak została uwzględniona." },
      { question: "Ile mam czasu na złożenie poprawek?", answer: "Czasopisma zwykle dają 30–90 dni na poważne poprawki i mniej na drobne. Jeśli potrzebujesz więcej czasu, poproś redaktora przed terminem." },
      { question: "Czy „poważne poprawki” oznaczają, że artykuł zostanie przyjęty?", answer: "Nie automatycznie, ale oznaczają, że czasopismo jest zainteresowane. Staranne, dobrze udokumentowane poprawki znacznie zwiększają szanse przyjęcia." },
    ],
  },
  "research-problem": {
    takeaways: [
      "Problem badawczy to luka, sprzeczność lub pytanie bez odpowiedzi, którym zajmuje się twoja praca; jest bardziej konkretny niż temat.",
      "Znajdziesz go, czytając aktualne przeglądy i sekcje o kierunkach dalszych badań w pracach z twojej dziedziny.",
      "Opisz problem krótkim akapitem: co wiadomo, czego brakuje i dlaczego to ważne.",
      "Zamień go w skupione, możliwe do zbadania pytanie badawcze, zwykle zaczynające się od jak, dlaczego lub w jakim stopniu.",
    ],
    faqs: [
      { question: "Czym problem badawczy różni się od pytania badawczego?", answer: "Problem badawczy opisuje to, co nieznane lub niejasne; pytanie badawcze to precyzyjne pytanie, na które odpowiada badanie, by ten problem rozwiązać." },
      { question: "Skąd wiem, że moje pytanie jest zbyt szerokie?", answer: "Jeśli nie zdołasz w pełni na nie odpowiedzieć w ramach limitu i czasu albo wymaga wielu różnych metod, jest zbyt szerokie. Zawęź grupę, miejsce lub okres." },
      { question: "Gdzie w pracy umieszcza się problem badawczy?", answer: "We wstępie, po tle, a przed celem i pytaniami badawczymi. Jest też streszczany w konspekcie i streszczeniu pracy." },
      { question: "Ile pytań badawczych powinna mieć praca?", answer: "Zwykle jedno główne pytanie, czasem z dwoma–czterema pytaniami szczegółowymi, które je rozbijają." },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Przegląd literatury daje tematyczny obraz zagadnienia; przegląd systematyczny odpowiada na jedno precyzyjne pytanie, znajdując i oceniając wszystkie istotne badania.",
      "Przeglądy systematyczne wykorzystują protokół, udokumentowane wyszukiwanie w kilku bazach, jawne kryteria włączenia i ocenę jakości.",
      "Wyniki przeglądu systematycznego często przedstawia się diagramem PRISMA, a czasem łączy w metaanalizie.",
      "Przegląd literatury stosuj w rozdziale pracy; systematyczny — gdy sam przegląd jest twoim badaniem, co często zdarza się w naukach o zdrowiu.",
    ],
    faqs: [
      { question: "Czy przegląd systematyczny to rodzaj przeglądu literatury?", answer: "Tak. To najbardziej rygorystyczny rodzaj przeglądu literatury, z z góry ustaloną i powtarzalną metodą." },
      { question: "Ile trwa przegląd systematyczny?", answer: "Często kilka miesięcy ze względu na etapy wyszukiwania, selekcji i oceny. Studencki przegląd systematyczny do pracy dyplomowej planuje się zwykle na 3–6 miesięcy." },
      { question: "Czym jest PRISMA?", answer: "Wytyczne dotyczące raportowania przeglądów systematycznych. Ich diagram pokazuje, ile badań znaleziono, przesiano, wyłączono i włączono." },
      { question: "Czym jest przegląd zakresowy (scoping review)?", answer: "Przegląd, który systematycznie mapuje dowody w szerokim temacie bez oceny jakości każdego badania. Przydatny, gdy dziedzina jest nowa lub zróżnicowana." },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Standardowa praca zawiera streszczenie, wstęp, przegląd literatury, metodologię, wyniki, dyskusję, zakończenie, bibliografię i załączniki.",
      "Typowe proporcje: wstęp 10%, przegląd literatury 20–30%, metodologia 10–15%, wyniki 15–20%, dyskusja 15–20%, zakończenie 5–10%.",
      "Prace humanistyczne często zastępują metodologię, wyniki i dyskusję rozdziałami tematycznymi.",
      "Streszczenie pisz na końcu i zawsze stosuj się do wytycznych wydziału tam, gdzie się różnią.",
    ],
    faqs: [
      { question: "Jakie rozdziały ma praca dyplomowa?", answer: "Zwykle wstęp, przegląd literatury, metodologię, wyniki, dyskusję i zakończenie, poprzedzone streszczeniem, a uzupełnione bibliografią i załącznikami." },
      { question: "Czym wyniki różnią się od dyskusji?", answer: "Rozdział z wynikami przedstawia ustalenia bez interpretacji; dyskusja wyjaśnia, co oznaczają, i porównuje je z wcześniejszymi badaniami." },
      { question: "Który rozdział pisać najpierw?", answer: "Wielu studentów zaczyna od przeglądu literatury i metodologii, wyniki i dyskusję pisze po analizie, a kończy wstępem, zakończeniem i streszczeniem." },
      { question: "Czy praca licencjacka i magisterska mają tę samą strukturę?", answer: "Tak, w większości krajów struktura jest taka sama; uczelnie różnią się tylko objętością i nazewnictwem." },
    ],
  },
  "literature-review": {
    takeaways: [
      "Przegląd literatury pokazuje, co wiadomo o temacie, jak badania łączą się ze sobą i gdzie leży luka dla twojego badania.",
      "Napisz go w sześciu krokach: określ zakres, szukaj systematycznie, oceń źródła, znajdź tematy i luki, wybierz strukturę, pisz krytycznie.",
      "Porządkuj go według tematów lub debat, a nie jako listę streszczeń poszczególnych badań.",
      "W pracy dyplomowej stanowi zwykle 20–30% objętości.",
    ],
    faqs: [
      { question: "Ile źródeł powinien mieć przegląd literatury?", answer: "To zależy od poziomu: często 20–40 w pracy licencjackiej, 40–80 w magisterskiej i więcej w doktorskiej. Trafność jest ważniejsza niż liczba." },
      { question: "Jak zbudować przegląd literatury?", answer: "Większość przeglądów ma strukturę tematyczną; inne są chronologiczne lub metodologiczne. Każda sekcja porównuje badania i kończy się tym, czego wciąż nie wiadomo." },
      { question: "Czy przegląd literatury może zawierać moją opinię?", answer: "Zawiera twoją krytyczną ocenę opartą na dowodach: które badania są mocniejsze, gdzie się różnią i czego brakuje, a nie osobistą opinię." },
      { question: "Czym przegląd literatury różni się od bibliografii adnotowanej?", answer: "Bibliografia adnotowana streszcza źródła po kolei; przegląd literatury syntetyzuje je w argumentację uporządkowaną według tematów." },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA to standard w psychologii, edukacji, pielęgniarstwie i naukach społecznych; Harvard jest popularny na uczelniach brytyjskich; MLA w literaturze i językach; Chicago w historii.",
      "Vancouver (medycyna) i IEEE (inżynieria) stosują numerowane odwołania.",
      "Stosuj styl z wytycznych zadania lub wydziału i używaj jednego stylu konsekwentnie.",
      "Menedżer bibliografii, taki jak Zotero, Mendeley czy EndNote, oszczędza czas i zapobiega błędom.",
    ],
    faqs: [
      { question: "Czym różni się APA od Harvardu?", answer: "Oba to style autor–data. APA ma jeden oficjalny podręcznik (7. wydanie) ze ścisłymi zasadami; Harvard ma wiele wersji uczelnianych, więc trzymaj się przewodnika swojej uczelni." },
      { question: "Jakiego stylu użyć, jeśli żaden nie jest wskazany?", answer: "Zapytaj prowadzącego albo użyj stylu najpopularniejszego w twojej dziedzinie: APA w naukach społecznych, MLA w humanistyce, Vancouver w medycynie, IEEE w inżynierii." },
      { question: "Czym różni się lista źródeł od bibliografii?", answer: "Lista źródeł (reference list) obejmuje tylko cytowane źródła; bibliografia może obejmować też przeczytane, ale niecytowane." },
      { question: "Czy trzeba cytować sparafrazowane myśli?", answer: "Tak. Każda myśl, fakt lub wynik zaczerpnięty ze źródła wymaga przypisu, niezależnie od tego, czy cytujesz dosłownie, czy własnymi słowami." },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Konspekt badawczy pokazuje, że projekt jest istotny, oryginalny, wykonalny i dobrze zaplanowany.",
      "Zwykle obejmuje tytuł, tło, cele i pytania badawcze, przegląd literatury, metodologię, etykę, harmonogram i bibliografię.",
      "Konspekty prac dyplomowych mają często 1 000–2 000 słów; w rekrutacji na studia magisterskie i doktoranckie 1 500–3 000 słów.",
      "Bądź konkretny w kwestii metod i terminów: ogólnikowe plany to najczęstszy powód odrzucenia.",
    ],
    faqs: [
      { question: "Jak długi jest konspekt badawczy?", answer: "Często 1 000–2 000 słów przy pracy dyplomowej i 1 500–3 000 słów w rekrutacji na studia magisterskie lub doktoranckie. Zawsze trzymaj się podanego limitu." },
      { question: "Która część konspektu jest najważniejsza?", answer: "Pytanie badawcze i metodologia: recenzenci chcą zobaczyć jasne pytanie i realny sposób odpowiedzi na nie." },
      { question: "Czy mogę zmienić badanie po zatwierdzeniu konspektu?", answer: "Zwykle tak, w rozsądnych granicach. Drobne zmiany są normalne; większe omów z promotorem i wyjaśnij w metodologii." },
      { question: "Czy konspekt badawczy wymaga bibliografii?", answer: "Tak. Powinien cytować kluczowe badania, które pokazują lukę i wspierają twoje metody, w stylu przyjętym na twoim kierunku." },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Wstęp do eseju ma trzy części: haczyk, kontekst i tezę.",
      "Zwykle stanowi około 10% eseju: około 100 słów na 1 000 słów, 200–250 słów na 2 500 słów.",
      "Zakończ go jasną tezą, a w dłuższych esejach krótkim zarysem struktury.",
      "Wielu autorów pisze wstęp na końcu, gdy już wie, czego dowodzi esej.",
    ],
    faqs: [
      { question: "Jak długi powinien być wstęp do eseju?", answer: "Około 10% całkowitej objętości, zwykle jeden akapit w esejach poniżej 3 000 słów." },
      { question: "Jaki haczyk sprawdza się w eseju akademickim?", answer: "Trafny fakt, statystyka, krótki przykład lub problem, który prowadzi prosto do tematu. Unikaj definicji słownikowych i ogólników o historii." },
      { question: "Pisać wstęp na początku czy na końcu?", answer: "Najpierw naszkicuj krótką wersję jako drogowskaz, a na końcu napisz ją od nowa, by odpowiadała ostatecznemu argumentowi eseju." },
      { question: "Czy we wstępie można pisać w pierwszej osobie?", answer: "To zależy od dziedziny i prowadzącego. W esejach refleksyjnych to częste; większość esejów argumentacyjnych preferuje styl bezosobowy." },
    ],
  },
};

export default qa;
