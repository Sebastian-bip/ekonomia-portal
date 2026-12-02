import type { Exam1012BannerData, GuidelinePoint } from '@/types/economics';

export const exam1012Banner: Exam1012BannerData = {
  examDate: '10.12',
  title: 'Kolokwium 10.12 — Oficjalne wytyczne wykładowczyni',
  subtitle:
    'Kompletne, punkt po punkcie opracowanie wszystkich 9 zagadnień obowiązujących na teście u dr Eleonory Ratowskiej-Dziobiak (UŁ).',
  officialIntro: 'w toku przygotowań do testu w dniu 10.12 proszę zwrócić uwagę na:',
  rules: [
    {
      id: 'rule-formulas',
      badge: 'KRYTYCZNA ZASADA',
      title: 'Wzory udostępnione BEZ rozpisywania symboli!',
      description:
        'Podstawowe wzory (np. na elastyczności, koszty, utargi, budżet konsumenta) będą podane na kartce, ale BEZ legendy oznaczeń — musisz bezbłędnie rozpoznawać zarówno symbole anglosaskie z Mankiwa (ATC, AVC, AFC, MC, TR, AR, MR, Π, TU, MU, MRS, P*, Q*), jak i polskie ze slajdów i Milewskiego (Kp, Kpz, Kps, Kk, Kc, Ks, Kz, Uc, Up, Uk, Zc, Zj, Użc, Użk, Kss, Dk, cx, cy, Pc, Pp, Pk, pr, Qr).',
      emphasis: 'critical',
    },
    {
      id: 'rule-format',
      badge: 'FORMAT TESTU',
      title: 'Test 1-krotnego wyboru + pytania otwarte + zadania z wykładu',
      description:
        'Arkusz łączy pytania zamknięte ABCD (zawsze tylko 1 poprawna odpowiedź!), pytania opisowe/otwarte wymagające precyzyjnej definicji i wykresu oraz zadania rachunkowe dokładnie w stylu zadań ze slajdów wykładowych.',
      emphasis: 'info',
    },
    {
      id: 'rule-scope',
      badge: 'ZAKRES MATERIAŁU',
      title: 'Dokładnie 9 bloków tematycznych (bez rachunku PKB/PNB/HDI)',
      description:
        'Na teście 10.12 obowiązuje różnica między mikro- a makroekonomią oraz zasady agregacji (Pkt 1) i cała mikroekonomia z wykładów (Pkt 2–9). Szczegółowe metody liczenia PKB/PNB/PNN, wskaźniki HDI/HPI oraz mnożnik keynesowski wykraczają poza zakres tego kolokwium.',
      emphasis: 'info',
    },
  ],
};

export const guidelines1012: GuidelinePoint[] = [
  // =========================================================================
  // PUNKT 1: MIKROEKONOMIA A MAKROEKONOMIA
  // =========================================================================
  {
    id: 'pkt-1',
    number: 1,
    shortTitle: 'Mikro- a makroekonomia',
    title: 'Przedmiot ekonomii: czym zajmuje się mikro-, a czym makroekonomia?',
    officialVerbatim: 'czym zajmuje się mikro, a czym makroekonomia?',
    sourceSlides: 'Wykład wstępny (slajdy 16–27) + Wykład nt. PKB (slajdy 1–6)',
    estimatedMinutes: 12,
    subQuestions: [
      {
        id: 'pkt-1-sq-1',
        question: 'Czym jest ekonomia, jakie procesy bada i czym są prawa ekonomiczne?',
        answer:
          'Ekonomia jest nauką społeczną o procesach gospodarczych — produkcji, podziale (dystrybucji), wymianie oraz konsumpcji — która wykrywa i opisuje powtarzalne prawidłowości rządzące tymi procesami. Prawidłowości te nazywamy prawami ekonomicznymi (np. prawo popytu, prawo podaży, prawo Engla, I i II prawo Gossena, prawo malejących przychodów).',
        bullets: [
          'Produkcja — wytwarzanie środków materialnych (dóbr) oraz niematerialnych (usług) niezbędnych do zaspokajania potrzeb ludzkich.',
          'Wymiana — przenoszenie praw (uprawnień) własności do czynników produkcji oraz wytworzonych produktów.',
          'Podział (dystrybucja) — rozdzielanie wytworzonych dóbr; jego kryteria determinują poziom dochodu i majątku poszczególnych osób oraz grup społeczno-zawodowych.',
          'Konsumpcja — nabywanie i użytkowanie dóbr oraz korzystanie z usług w celu zaspokojenia potrzeb.',
        ],
      },
      {
        id: 'pkt-1-sq-2',
        question: 'Czym różni się funkcja poznawcza ekonomii od funkcji aplikacyjnej oraz sądy pozytywne od normatywnych?',
        answer:
          'Funkcja poznawcza dostarcza obiektywnej wiedzy o kategoriach, zjawiskach i procesach gospodarczych, ich przyczynach i skutkach, natomiast funkcja aplikacyjna przekłada wnioski z badań na praktyczne wskazówki ułatwiające podejmowanie trafnych decyzji gospodarstwom domowym, przedsiębiorstwom i państwu. W badaniach ekonomicznych formułuje się dwa typy twierdzeń: sądy pozytywne (bezstronny opis faktów) oraz sądy normatywne (oceny wartościujące).',
        bullets: [
          'Sądy (stwierdzenia) pozytywne — badacz odwołuje się bezstronnie do faktów, wyjaśnia przyczyny i skutki zjawisk („jak jest?”); podlegają weryfikacji empirycznej. Przykład ze slajdu 21: „Bezrobocie prowadzi do biedy”.',
          'Sądy (stwierdzenia) normatywne — badacz wyraża własny światopogląd, przekonania i zalecenia („jak być powinno?”, „co jest lepsze/gorsze?”); nie da się ich rozstrzygnąć samymi danymi. Przykład ze slajdu 21: „Bezrobocie jest poważniejszym problemem społecznym niż inflacja”.',
        ],
      },
      {
        id: 'pkt-1-sq-3',
        question: 'Czym dokładnie zajmuje się mikroekonomia, a czym makroekonomia?',
        answer:
          'Mikroekonomia bada zachowania pojedynczych podmiotów i konkretnych rynków („spojrzenie przez mikroskop”), natomiast makroekonomia analizuje funkcjonowanie gospodarki jako całości za pomocą wielkości agregatowych (łącznych). Obie dziedziny są ze sobą ściśle powiązane, ponieważ makrowielkości powstają z decyzji milionów gospodarstw domowych i firm.',
        bullets: [
          'Przedmiot mikroekonomii: poszczególne elementy tworzące gospodarkę (gospodarstwa domowe, przedsiębiorstwa, sektory, rynki konkretnych dóbr i usług) oraz czynniki wpływające na popyt, produkcję/podaż i ceny pojedynczych towarów.',
          'Przedmiot makroekonomii (6 głównych problemów ze slajdu 2 wykładu PKB): (1) poziom i wzrost ogólnej produkcji w krótkim i długim okresie, (2) cykliczny rozwój gospodarki i polityka antycykliczna państwa, (3) bezrobocie i zatrudnienie oraz sposoby zwalczania bezrobocia, (4) ogólny poziom cen, inflacja i polityka antyinflacyjna, (5) powiązania z zagranicą — bilans płatniczy, eksport, import i kursy walutowe, (6) polityka gospodarcza państwa — fiskalna (podatki i wydatki budżetowe) oraz pieniężna/monetarna.',
        ],
      },
      {
        id: 'pkt-1-sq-4',
        question: 'Na czym polega agregacja i jak odróżnić zasoby od strumieni?',
        answer:
          'Agregacja to proces łączenia (sumowania) jednorodnych wielkości mikroekonomicznych w wielkości makroekonomiczne (agregaty), takie jak globalny popyt, globalna podaż czy PKB. Przy agregacji kluczowe jest rozróżnienie zmiennych mających charakter zasobu od zmiennych będących strumieniem.',
        bullets: [
          'Zasoby — obrazują stan danej wielkości ekonomicznej w ściśle określonym momencie czasu („zdjęcie fotograficzne” na dany dzień, np. liczba bezrobotnych, stan zatrudnienia, wartość majątku produkcyjnego).',
          'Strumienie — ukazują wielkość zjawiska narastającą w pewnym przedziale czasu („film” za miesiąc, kwartał lub rok, np. wielkość produkcji, sprzedaż, inwestycje, wydatki, dochód).',
          'Zasady poprawnej agregacji (slajdy 5–6 PKB): (1) łączymy wyłącznie wielkości jednorodne — zasoby z zasobami (na ten sam moment) albo strumienie ze strumieniami (za ten sam okres); (2) zachowujemy ostrożność przy przenoszeniu praw mikro na makro ze względu na zmiany struktury agregatu; (3) dobieramy właściwe jednostki pomiaru — naturalne (np. osoby) lub wartościowo-pieniężne, co przy zmianach cen wymusza rozróżnienie wartości nominalnej (w cenach bieżących) i realnej (w cenach stałych).',
        ],
      },
    ],
    openAnswerModel: {
      prompt: 'Wyjaśnij, czym zajmuje się mikroekonomia, a czym makroekonomia, oraz na czym polega proces agregacji wielkości gospodarczych.',
      answer:
        'Ekonomia dzieli się na dwa wzajemnie powiązane działy: mikroekonomię i makroekonomię. Mikroekonomia bada zachowania i decyzje poszczególnych podmiotów gospodarczych — gospodarstw domowych (konsumentów) oraz przedsiębiorstw — a także funkcjonowanie rynków i sektorów konkretnych dóbr i usług. Analizuje czynniki determinujące popyt, wielkość produkcji (podaż) oraz ceny pojedynczych produktów. Makroekonomia bada natomiast gospodarkę jako całość oraz zjawiska ogólnogospodarcze, posługując się wielkościami agregatowymi (łącznymi), takimi jak globalna produkcja i wzrost gospodarczy (PKB), globalny popyt i podaż, ogólny poziom cen (inflacja), bezrobocie i zatrudnienie, bilans płatniczy i kursy walutowe oraz polityka fiskalna i pieniężna państwa. Przejście z poziomu mikro na makro odbywa się w drodze agregacji, czyli sumowania wielkości jednorodnych: zasobów (mierzonych w danym momencie czasu, np. majątek, liczba pracujących) albo strumieni (mierzonych w przedziale czasu, np. roczna produkcja, dochód, inwestycje), z rozróżnieniem ujęcia nominalnego i realnego.',
      keyCheckpoints: [
        'Wskazanie podmiotów i skali mikroekonomii (gospodarstwa domowe, przedsiębiorstwa, rynki i ceny konkretnych dóbr).',
        'Wskazanie skali makroekonomii (gospodarka jako całość) i głównych agregatów (PKB/wzrost, inflacja, bezrobocie, handel zagraniczny, polityka fiskalna i monetarna).',
        'Zdefiniowanie agregacji jako łączenia jednorodnych wielkości mikroekonomicznych w makrowielkości.',
        'Rozróżnienie zasobów (stan w momencie czasu) od strumieni (wartość w przedziale czasu).',
      ],
    },
    comparisonTable: {
      caption: 'Zestawienie porównawcze: Mikroekonomia vs Makroekonomia (Slajdy 22–27 wstępu i 1–6 PKB)',
      headers: ['Kryterium porównania', 'Mikroekonomia', 'Makroekonomia'],
      rows: [
        [
          'Perspektywa badawcza',
          'Poszczególne elementy tworzące gospodarkę (analiza jednostkowa i gałęziowa)',
          'Gospodarka jako całość (analiza ogólnogospodarcza, ujęcie agregatowe)',
        ],
        [
          'Badane podmioty',
          'Pojedyncze gospodarstwo domowe (konsument), pojedyncze przedsiębiorstwo, dana branża',
          'Sektory zagregowane: ogół gospodarstw domowych, sektor przedsiębiorstw, państwo, zagranica',
        ],
        [
          'Analizowane ceny',
          'Cena konkretnego dobra lub usługi (np. cena chleba, biletów do kina, mieszkań) i relacje cen cx/cy',
          'Ogólny (średni) poziom cen w gospodarce — inflacja, deflacja, deflator PKB, kursy walutowe',
        ],
        [
          'Produkcja, popyt i podaż',
          'Produkcja Pc (Q), popyt D i podaż S na rynku pojedynczego produktu',
          'Produkcja globalna (PKB), agregatowy popyt (AD) i agregatowa podaż (AS), cykle koniunkturalne',
        ],
        [
          'Rynek pracy i dochody',
          'Zatrudnienie L (Np) w jednej firmie, płaca w zawodzie, dochód konsumenta Dk',
          'Ogólny poziom zatrudnienia i stopa bezrobocia w kraju, dochód narodowy (PNN / Y)',
        ],
      ],
      highlightFirstColumn: true,
    },
    examTraps: [
      'Wzrost cen paliw czy truskawek to zagadnienie MIKROEKONOMICZNE (rynek pojedynczego dobra) — dopiero wzrost ogólnego (średniego) poziomu cen w całej gospodarce (inflacja) należy do makroekonomii!',
      'Nie myl sądu pozytywnego z „prawdziwym”: zdanie fałszywe empirycznie (np. „wzrost ceny chleba zawsze obniża bezrobocie”) to nadal sąd POZYTYWNY, bo odwołuje się do faktów i daje się obalić danymi; sąd NORMATYWNY rozpoznasz po wartościowaniu („powinno”, „sprawiedliwsze”, „groźniejszy problem”).',
      'Przy agregacji nigdy nie wolno dodawać zasobu do strumienia (np. majątku trwałego na dzień 31.12 do rocznego dochodu) — zasoby mierzymy w momencie czasu, a strumienie w przedziale czasu.',
    ],
    relatedTopicSlug: 'zagadnienia-wstepne-i-rynek',
    relatedSectionId: 'przedmiot-funkcje-sady',
    relatedExerciseIds: [],
  },

  // =========================================================================
  // PUNKT 2: OGRANICZONOŚĆ ZASOBÓW
  // =========================================================================
  {
    id: 'pkt-2',
    number: 2,
    shortTitle: 'Ograniczoność zasobów',
    title: 'Ograniczoność (rzadkość) zasobów, potrzeby ludzkie, czynniki produkcji i dobra wolne',
    officialVerbatim: 'ograniczoność zasobów',
    sourceSlides: 'Wykład wstępny (slajdy 28–33, 51–52)',
    estimatedMinutes: 10,
    subQuestions: [
      {
        id: 'pkt-2-sq-1',
        question: 'Na czym polega fundamentalny problem ograniczoności (rzadkości) zasobów?',
        answer:
          'Fundamentalny problem gospodarowania wynika ze sprzeczności między nieograniczonymi, stale rosnącymi i odnawiającymi się potrzebami ludzkimi a ograniczoną (rzadką) ilością zasobów, z których wytwarzane są dobra i usługi zaspokajające te potrzeby.',
        bullets: [
          'Cechy potrzeb ludzkich (slajd 28): są różnorodne, układają się w określoną hierarchię (od podstawowych/egzystencjalnych po potrzeby wyższego rzędu) i zmieniają się wraz z rozwojem społeczeństwa.',
          'Skutek ograniczoności zasobów (slajd 33): przymus ciągłego dokonywania wyborów ekonomicznych — co i w jakiej ilości produkować oraz w jakiej kolejności zaspokajać potrzeby — a także konieczność unikania marnotrawstwa.',
        ],
      },
      {
        id: 'pkt-2-sq-2',
        question: 'Jakie trzy czynniki produkcji wyróżnia ekonomia i co wchodzi w ich skład?',
        answer:
          'Proces produkcji jest możliwy dzięki łączeniu trzech klasycznych grup rzadkich zasobów zwanych czynnikami produkcji: pracy, ziemi oraz kapitału (dzielonego na rzeczowy i finansowy).',
        bullets: [
          'Praca (Np / L) — celowe czynności człowieka (fizyczne i umysłowe, poparte wiedzą i kwalifikacjami), dzięki którym oddziałuje on na przyrodę i przekształca ją w użyteczne produkty.',
          'Ziemia (Nz) — wszelkie zasoby przyrody wykorzystywane w gospodarce: powierzchnia gruntów rolnych i budowlanych, bogactwa mineralne i surowce, lasy oraz wody.',
          'Kapitał rzeczowy (fizyczny, Nk / K) — wytworzone wcześniej dobra inwestycyjne służące dalszej produkcji: budynki, hale, maszyny, urządzenia, środki transportu, narzędzia.',
          'Kapitał finansowy — środki pieniężne oraz papiery wartościowe (akcje, obligacje) umożliwiające sfinansowanie zakupu rzeczowych czynników produkcji.',
        ],
      },
      {
        id: 'pkt-2-sq-3',
        question: 'Czym różnią się produkty (dobra gospodarcze) od dóbr wolnych i dlaczego o dobra wolne też trzeba dbać?',
        answer:
          'Wskutek procesu produkcji powstają produkty — dobra materialne i usługi (dobra ekonomiczne/gospodarcze), które są rzadkie, wymagają nakładu czynników produkcji i osiągają na rynku określoną cenę. Dobra wolne nie są natomiast wynikiem produkcji człowieka — występują w przyrodzie w postaci gotowej do bezpośredniego zaspokojenia potrzeb (np. powietrze do oddychania, światło słoneczne).',
        bullets: [
          'Kluczowy wniosek ze slajdu 30: zasoby wielu dawnych dóbr wolnych i zasobów przyrody (czyste powietrze, czysta woda, paliwa kopalne) mogą się wyczerpywać lub ulegać degradacji.',
          'Stąd wynika konieczność racjonalnego gospodarowania również zasobami środowiska naturalnego, wdrażania odnawialnych źródeł energii (OZE) oraz realizacji Celów Zrównoważonego Rozwoju (SDGs).',
        ],
      },
    ],
    openAnswerModel: {
      prompt: 'Wyjaśnij istotę ograniczoności zasobów w ekonomii, scharakteryzuj czynniki produkcji oraz porównaj dobra gospodarcze z dobrami wolnymi.',
      answer:
        'Ograniczoność (rzadkość) zasobów oznacza, że zasoby dostępne w gospodarce występują w skończonej ilości, niewystarczającej do jednoczesnego i pełnego zaspokojenia wszystkich potrzeb ludzkich, które są różnorodne, hierarchiczne i stale ewoluują wraz z rozwojem cywilizacyjnym. W procesie produkcji wykorzystuje się trzy klasyczne czynniki produkcji: pracę (celowe czynności człowieka przekształcające przyrodę), ziemię (zasoby naturalne, grunty, lasy, wody, kopaliny) oraz kapitał — obejmujący kapitał rzeczowy (budynki, maszyny, urządzenia, narzędzia, środki transportu) i kapitał finansowy (środki pieniężne, papiery wartościowe). Efektem produkcji są produkty (dobra gospodarcze i usługi), które są rzadkie i posiadają cenę. Przeciwieństwem produktów są dobra wolne, które nie są wynikiem produkcji i występują w przyrodzie w gotowej postaci (np. powietrze). Ponieważ jednak zasoby przyrody i czystego środowiska mogą ulegać wyczerpaniu lub zanieczyszczeniu (stąd rozwój OZE), ograniczoność zasobów zmusza podmioty do unikania marnotrawstwa, dokonywania wyborów (ile dóbr wytwarzać i w jakiej kolejności zaspokajać potrzeby) oraz stosowania zasady racjonalnego gospodarowania.',
      keyCheckpoints: [
        'Zestawienie nieograniczonych, hierarchicznych potrzeb ludzkich z ograniczoną ilością zasobów.',
        'Wymienienie i opisanie 3 czynników produkcji: pracy (Np/L), ziemi (Nz) oraz kapitału rzeczowego i finansowego (Nk/K).',
        'Odróżnienie produktów (wynik produkcji, rzadkie) od dóbr wolnych (występują w przyrodzie bez produkcji, ale mogą się wyczerpywać — OZE).',
        'Wskazanie konsekwencji rzadkości: konieczność dokonywania wyborów i racjonalnego gospodarowania (brak marnotrawstwa).',
      ],
    },
    comparisonTable: {
      caption: 'Czynniki produkcji oraz dobra gospodarcze vs dobra wolne (Slajdy 28–30)',
      headers: ['Kategoria', 'Charakterystyka z wykładu', 'Przykłady'],
      rows: [
        ['Praca (Np / L)', 'Czynności człowieka oddziałujące na przyrodę i przekształcające ją', 'Praca piekarza, inżyniera, lekarza, programisty'],
        ['Ziemia (Nz)', 'Pierwotne zasoby przyrody niebędące dziełem człowieka', 'Grunty orne, złoża węgla i rud, lasy, zasoby wodne'],
        ['Kapitał rzeczowy (Nk / K)', 'Wytworzone dobra produkcyjne służące do wytwarzania kolejnych dóbr', 'Hale fabryczne, linie produkcyjne, ciężarówki, komputery'],
        ['Kapitał finansowy', 'Środki finansowe pozwalające nabyć rzeczowe czynniki produkcji', 'Gotówka, środki na rachunkach, akcje, obligacje'],
        ['Produkty (dobra gospodarcze i usługi)', 'Powstają w procesie produkcji z rzadkich czynników; są ograniczone i mają cenę', 'Chleb, samochód, usługa fryzjerska, energia z elektrowni'],
        ['Dobra wolne', 'Nie są wynikiem produkcji; występują gotowe w naturze, lecz podlegają degradacji/wyczerpywaniu', 'Powietrze do oddychania, energia słoneczna i wiatrowa (OZE)'],
      ],
      highlightFirstColumn: true,
    },
    examTraps: [
      'W ekonomii „kapitał” w funkcji produkcji Q = f(Nz, Nk, Np) oznacza przede wszystkim KAPITAŁ RZECZOWY (maszyny, budynki, narzędzia), a nie same pieniądze — pieniądz jest kapitałem finansowym i sam w sobie fizycznie niczego nie wytwarza, dopóki nie zamienimy go na maszyny lub surowce.',
      'Nie pisz, że „dobra wolne są całkowicie niewyczerpywalne i nie trzeba o nie dbać” — wykładowczyni wyraźnie zaznacza na slajdzie 30, że zasoby dóbr wolnych mogą się wyczerpywać, co wymusza racjonalne gospodarowanie nimi (np. OZE)!',
      'Rzadkość (ograniczoność zasobów) dotyczy WSZYSTKICH gospodarek — zarówno biednych, jak i najbogatszych krajów świata.',
    ],
    relatedTopicSlug: 'zagadnienia-wstepne-i-rynek',
    relatedSectionId: 'procesy-czynniki-dobra',
    relatedExerciseIds: ['ex-lecture-ppf-s37-s46', 'ex-lecture-biznesplan-s48'],
  },

  // =========================================================================
  // PUNKT 3: ZASADA RACJONALNEGO GOSPODAROWANIA
  // =========================================================================
  {
    id: 'pkt-3',
    number: 3,
    shortTitle: 'Zasada racjonalnego gospodarowania',
    title: 'Zasada racjonalnego gospodarowania — istota, dwa warianty i rachunek ekonomiczny',
    officialVerbatim: 'zasada racjonalnego gospodarowania (na czym polega?; dwa warianty)',
    sourceSlides: 'Wykład wstępny (slajdy 32–34, 47–48)',
    estimatedMinutes: 12,
    subQuestions: [
      {
        id: 'pkt-3-sq-1',
        question: 'Na czym polega zasada racjonalnego gospodarowania (zasada gospodarności)?',
        answer:
          'Zasada racjonalnego gospodarowania wynika bezpośrednio z ograniczoności zasobów i polega na takim wykorzystywaniu posiadanych środków, aby ich nie marnować — czyli osiągać najwyższą możliwą efektywność przy dokonywaniu wyborów dotyczących ilości produkowanych dóbr i kolejności zaspokajania potrzeb. Narzędziem jej realizacji jest rachunek ekonomiczny, w którym zestawiamy uzyskane efekty (E) z poniesionymi nakładami (N).',
      },
      {
        id: 'pkt-3-sq-2',
        question: 'Jakie są dwa warianty zasady racjonalnego gospodarowania i czym się różnią?',
        answer:
          'Zasada racjonalnego gospodarowania występuje zawsze w jednym z dwóch rozłącznych (równoważnych pod względem efektywności) wariantów — w każdym z nich jedna wielkość jest z góry ustalona (dana), a druga podlega optymalizacji:',
        bullets: [
          '1. Zasada maksymalizacji efektu (zasada największej wydajności) — dążenie do osiągnięcia jak NAJWIĘKSZEGO efektu (E → max) przy DANYM, nieprzekraczalnym nakładzie środków (N = const). Przykład: dysponując budżetem dokładnie 500 tys. zł, wybieramy wariant dający 500 tys. sztuk zamiast 400 tys. sztuk.',
          '2. Zasada minimalizacji nakładu (zasada oszczędności środków) — dążenie do osiągnięcia DANEGO, założonego efektu (E = const) przy jak NAJMNIEJSZYM nakładzie środków (N → min). Przykład: chcąc zaspokoić znany popyt rynkowy równy 700 tys. sztuk, wybieramy technologię kosztującą 690 tys. zł zamiast 710 tys. zł.',
        ],
      },
      {
        id: 'pkt-3-sq-3',
        question: 'Jak porównać warianty w rachunku ekonomicznym (przykład biznesplanu ze slajdu 48)?',
        answer:
          'Spośród dostępnych kombinacji najbardziej efektywna ekonomicznie jest ta, dla której stosunek efektów do nakładów (E/N) jest największy — lub równoważnie relacja nakładów do efektów (N/E, czyli koszt jednostkowy efektu) jest najniższa. W zadaniu z biznesplanem (slajd 48: 6 wariantów A–F) wariant E (produkcja 700 tys. szt. przy nakładach 690 tys. zł) ma najwyższy wskaźnik E/N = 700/690 ≈ 1,014 szt./zł.',
        bullets: [
          'Gdy przedsiębiorca ma twardy limit nakładów N ≤ 500 tys. zł (podpunkt b zadania) — stosuje zasadę maksymalizacji efektu i spośród wariantów A (400 tys. szt.) i B (500 tys. szt.) wybiera wariant B (E/N = 1,00 > 0,80).',
          'Gdy przedsiębiorca może ponieść wyższe koszty, a popyt rynkowy wynosi 700 tys. szt. (podpunkt c zadania) — stosuje zasadę minimalizacji nakładu dla E = 700 tys. szt. i wybiera wariant E (690 tys. zł) zamiast D (710 tys. zł) oraz odrzuca F (800 tys. szt. oznaczałoby niesprzedaną nadwyżkę 100 tys. szt.).',
        ],
      },
    ],
    openAnswerModel: {
      prompt: 'Na czym polega zasada racjonalnego gospodarowania? Wymień i omów jej dwa warianty oraz wskaż najczęstszy błąd przy jej formułowaniu.',
      answer:
        'Zasada racjonalnego gospodarowania (zasada gospodarności) jest regułą podejmowania decyzji w warunkach ograniczoności zasobów. Polega na takim alokowaniu i wykorzystywaniu rzadkich środków, aby uniknąć marnotrawstwa, opierając wybory na rachunku ekonomicznym porównującym efekty (E) z nakładami (N). Zasada ta występuje w dwóch rozłącznych wariantach: (1) wariancie maksymalizacji efektu (wydajności), który polega na uzyskaniu maksymalnego możliwego efektu przy danym, ustalonym nakładzie środków (E → max przy N = const, co maksymalizuje iloraz E/N), oraz (2) wariancie minimalizacji nakładu (oszczędności środków), który polega na osiągnięciu danego, z góry określonego efektu przy minimalnym możliwym nakładzie środków (N → min przy E = const, co minimalizuje iloraz N/E). Błędem logicznym jest łączne formułowanie tej zasady jako „maksymalizacji efektu przy jednoczesnej minimalizacji nakładu”, ponieważ minimalny nakład wynosi zero i daje zerowy efekt — zawsze jedna z tych wielkości musi być dana (ustalona).',
      keyCheckpoints: [
        'Powiązanie zasady racjonalnego gospodarowania z ograniczonością zasobów i brakiem marnotrawstwa.',
        'Poprawne sformułowanie wariantu 1: maksymalizacja efektu przy DANYM nakładzie (E/N → max).',
        'Poprawne sformułowanie wariantu 2: minimalizacja nakładu dla osiągnięcia DANEGO efektu (N/E → min).',
        'Wyraźne zastrzeżenie, że nie można jednocześnie maksymalizować efektu i minimalizować nakładu (sprzeczność logiczna).',
      ],
    },
    formulas: [
      {
        id: 'f-1012-racjonalne',
        title: 'Kryteria rachunku ekonomicznego (Slajd 47)',
        latex: '\\frac{E}{N} \\rightarrow \\max \\qquad \\Longleftrightarrow \\qquad \\frac{N}{E} \\rightarrow \\min',
        plainReading:
          'Najbardziej efektywny wariant to ten, który daje największy efekt na jednostkę nakładu (E/N) albo wymaga najmniejszego nakładu na jednostkę efektu (N/E).',
        symbols: [
          { symbol: 'E', meaning: 'uzyskany efekt działalności (np. wielkość produkcji w szt. lub przychód)' },
          { symbol: 'N', meaning: 'poniesiony nakład środków (np. koszty całkowite w zł lub zużyte zasoby)' },
          { symbol: 'E / N', meaning: 'wskaźnik wydajności / produktywności nakładów (maksymalizowany)' },
          { symbol: 'N / E', meaning: 'wskaźnik nakładochłonności / kosztu jednostkowego (minimalizowany)' },
        ],
        note: 'Wariant maksymalizacji efektu: E → max przy N = const. Wariant minimalizacji nakładu: N → min przy E = const.',
      },
    ],
    comparisonTable: {
      caption: 'Dwa warianty zasady racjonalnego gospodarowania na przykładzie biznesplanu ze Slajdu 48',
      headers: ['Wariant zasady', 'Co jest stałe (dane)?', 'Co optymalizujemy?', 'Przykład z biznesplanu (Slajd 48)'],
      rows: [
        [
          '1. Zasada maksymalizacji efektu',
          'Dany nakład środków (N = const)',
          'Maksymalizujemy efekt (E → max)',
          'Budżet firmy to maks. 500 tys. zł: odrzucamy wariant A (400 tys. szt.) i wybieramy wariant B (500 tys. szt., E/N = 1,00).',
        ],
        [
          '2. Zasada minimalizacji nakładu',
          'Dany cel / efekt (E = const)',
          'Minimalizujemy nakład (N → min)',
          'Popyt na rynku wynosi 700 tys. szt.: odrzucamy wariant D (710 tys. zł) i wybieramy tańszy wariant E (690 tys. zł, E/N ≈ 1,014).',
        ],
      ],
      highlightFirstColumn: true,
    },
    examTraps: [
      'KLASYCZNA PUŁAPKA ABCD I PYTAŃ OTWARTYCH: Nigdy nie zaznaczaj odpowiedzi „uzyskanie maksymalnego efektu przy minimalnym nakładzie środków”! To wewnętrzna sprzeczność logiczna — zero nakładów daje zero efektów. Szukaj słów „przy DANYM nakładzie” albo „dla osiągnięcia DANEGO efektu”!',
      'W zadaniu z biznesplanem (slajd 48c) nie wybieraj wariantu F (800 tys. szt. za 820 tys. zł), mimo że daje największą produkcję — skoro popyt rynkowy wynosi tylko 700 tys. szt., wyprodukowanie dodatkowych 100 tys. szt. byłoby marnotrawstwem!',
    ],
    relatedTopicSlug: 'zagadnienia-wstepne-i-rynek',
    relatedSectionId: 'racjonalne-gospodarowanie-ppf',
    relatedExerciseIds: ['ex-lecture-biznesplan-s48'],
  },

  // =========================================================================
  // PUNKT 4: KRZYWA TRANSFORMACJI (PPF) I KOSZT ALTERNATYWNY
  // =========================================================================
  {
    id: 'pkt-4',
    number: 4,
    shortTitle: 'Krzywa transformacji (PPF) i koszt alternatywny',
    title: 'Krzywa transformacji (granica możliwości produkcyjnych), warianty, koszt alternatywny i przesunięcia',
    officialVerbatim:
      'krzywa transformacji (krzywa/granica możliwości produkcyjnych), wykres, poszczególne warianty (ekonomicznie efektywne, nieefektywne, nieosiągalne), koszt alternatywny; od czego zależy położenie krzywej?; czy może się przesunąć?',
    sourceSlides: 'Wykład wstępny (slajdy 35–46, 53)',
    estimatedMinutes: 16,
    subQuestions: [
      {
        id: 'pkt-4-sq-1',
        question: 'Czym jest krzywa transformacji i jak interpretujemy punkty na krzywej, pod krzywą i nad krzywą?',
        answer:
          'Krzywa transformacji — nazywana zamiennie krzywą możliwości produkcyjnych lub granicą możliwości produkcyjnych (PPF) — to wykres przedstawiający wszystkie maksymalne kombinacje dwóch dóbr (na wykładzie: chleba jako dobra konsumpcyjnego oraz maszyn jako dobra inwestycyjnego), jakie gospodarka jest w stanie wytworzyć przy pełnym wykorzystaniu dostępnych zasobów i obecnie stosowanej technologii.',
        bullets: [
          'Warianty NA krzywej (punkty A–J na slajdzie 38) — warianty ekonomicznie efektywne: gospodarka w pełni i bez marnotrawstwa wykorzystuje posiadane czynniki produkcji.',
          'Warianty POD krzywą (punkt K wewnątrz obszaru) — warianty ekonomicznie nieefektywne: wytwarza się mniej dóbr niż to możliwe, gdyż część zasobów pozostaje niewykorzystana (bezrobocie, przestoje maszyn, zła organizacja pracy).',
          'Warianty NAD krzywą (punkt L na zewnątrz) — warianty nierealne (nieosiągalne) w danym okresie przy obecnej ilości zasobów i obecnej technologii.',
        ],
      },
      {
        id: 'pkt-4-sq-2',
        question: 'Czym jest koszt alternatywny i dlaczego typowa krzywa transformacji jest wklęsła względem początku układu (0,0)?',
        answer:
          'Koszt alternatywny (koszt utraconych możliwości) to wartość najlepszej odrzuconej alternatywy — wszystko, z czego trzeba zrezygnować, aby uzyskać coś innego. Na krzywej transformacji, gdy zasoby są w pełni wykorzystane, zwiększenie produkcji jednego dobra (maszyn) wymaga rezygnacji z określonej ilości drugiego dobra (chleba). Typowa krzywa transformacji ma kształt wklęsły względem początku układu współrzędnych (wygięty na zewnątrz), ponieważ czynniki produkcji NIE są doskonałymi substytutami.',
        bullets: [
          'Prawo rosnącego kosztu alternatywnego: zasoby są wyspecjalizowane (piekarze i piece piekarnicze słabo nadają się do budowy maszyn). Przesuwając kolejne porcje zasobów do produkcji maszyn, musimy rezygnować z coraz większych ilości chleba (w tabeli ze slajdu 37 koszt 1 maszyny rośnie z 0,50 chleba między A→B aż do 6,67 chleba między I→J!).',
          'Kiedy krzywa transformacji jest linią prostą? Wyłącznie wtedy, gdy czynniki produkcji są doskonałymi substytutami (jednakowo wydajnymi w obu zastosowaniach), co oznacza stały koszt alternatywny (jak w zadaniu ze slajdu 46, gdzie każde +100 mld zł dóbr inwestycyjnych zawsze kosztuje dokładnie −100 mld zł dóbr konsumpcyjnych).',
        ],
      },
      {
        id: 'pkt-4-sq-3',
        question: 'Od czego zależy położenie krzywej transformacji i czy może się ona przesunąć?',
        answer:
          'Położenie krzywej transformacji w danym okresie zależy od dwóch fundamentów: (1) wielkości posiadanych zasobów czynników produkcji (pracy, ziemi, kapitału) oraz (2) efektywności ich wykorzystania (poziomu technologii, wydajności i organizacji produkcji). TAK — w dłuższym okresie krzywa transformacji może zmienić swoje położenie!',
        bullets: [
          'Przesunięcie na zewnątrz (w prawo/górę — wzrost gospodarczy, dawny punkt nierealny L staje się osiągalny): następuje wskutek zwiększenia wielkości zasobów (inwestycje w maszyny, wzrost liczby pracujących, odkrycie złóż) LUB poprawy wydajności i efektywności (postęp techniczny, innowacje, lepsza organizacja pracy, szkolenia, lepszy system motywacyjny). Postęp tylko w jednej gałęzi obraca krzywą na zewnątrz wzdłuż osi tego dobra.',
          'Przesunięcie do wewnątrz (w lewo/dół — kurczenie się potencjału gospodarki): następuje wskutek zniszczenia części zasobów (wojna, klęski żywiołowe, wyczerpanie surowców, masowa emigracja).',
          'Uwaga: spadek bezrobocia przy tych samych zasobach NIE przesuwa samej krzywej PPF, lecz oznacza przejście gospodarki z nieefektywnego punktu K pod krzywą w stronę efektywnego punktu na krzywej!',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Narysuj i omów krzywą transformacji (granicę możliwości produkcyjnych): wskaż warianty efektywne, nieefektywne i nieosiągalne, wyjaśnij przyczynę jej kształtu, pojęcie kosztu alternatywnego oraz czynniki przesuwające krzywą.',
      answer:
        'Krzywa transformacji (krzywa / granica możliwości produkcyjnych, PPF) obrazuje wszystkie maksymalne kombinacje dwóch dóbr (np. chleba — dobra konsumpcyjnego i maszyn — dobra inwestycyjnego), jakie gospodarka może wytworzyć przy pełnym wykorzystaniu posiadanych zasobów (pracy, ziemi, kapitału) i danej technologii. Punkty leżące na krzywej (A–J) reprezentują warianty ekonomicznie efektywne (pełne wykorzystanie zasobów). Punkty położone pod krzywą (K) oznaczają warianty ekonomicznie nieefektywne, wynikające z niewykorzystania części zasobów (np. bezrobocia lub marnotrawstwa). Punkty leżące nad krzywą (L) to warianty obecnie nierealne (nieosiągalne). Przejście między punktami na krzywej ilustruje koszt alternatywny — ilość jednego dobra, z której trzeba zrezygnować, aby wytworzyć dodatkową ilość drugiego dobra. Krzywa jest wklęsła względem początku układu współrzędnych, ponieważ czynniki produkcji nie są doskonałymi substytutami, co powoduje rosnący koszt alternatywny kolejnych jednostek dobra (gdyby czynniki były doskonałymi substytutami, PPF byłaby linią prostą). Położenie krzywej zależy od ilości zasobów oraz technologii i może się przesunąć na zewnątrz w wyniku wzrostu wielkości zasobów czynników produkcji lub wzrostu efektywności/wydajności ich wykorzystania (postęp techniczny, szkolenia, lepsza organizacja).',
      keyCheckpoints: [
        'Poprawna definicja i synonimy (krzywa transformacji = krzywa/granica możliwości produkcyjnych) oraz opis osi wykresu (dwa dobra X i Y).',
        'Rozróżnienie 3 grup punktów: na krzywej (efektywne), pod krzywą (nieefektywne — bezrobocie/przestoje), nad krzywą (nierealne/nieosiągalne).',
        'Wyjaśnienie wklęsłego kształtu (brak doskonałej substytucyjności czynników → rosnący koszt alternatywny) w kontraście do linii prostej (doskonałe substytuty).',
        'Podanie obu przyczyn przesunięcia krzywej na zewnątrz: wzrost ilości zasobów oraz wzrost wydajności/technologii/organizacji.',
      ],
    },
    formulas: [
      {
        id: 'f-1012-ppf-ka',
        title: 'Jednostkowy koszt alternatywny na krzywej transformacji (PPF)',
        latex: 'KA_X = \\left| \\frac{\\Delta Q_Y}{\\Delta Q_X} \\right| = \\frac{\\text{utracona produkcja dobra } Y}{\\text{dodatkowa produkcja dobra } X}',
        plainReading:
          'Koszt alternatywny jednej dodatkowej jednostki dobra X mierzony liczbą utraconych jednostek dobra Y.',
        symbols: [
          { symbol: 'KA_X', meaning: 'koszt alternatywny pozyskania 1 dodatkowej jednostki dobra X' },
          { symbol: '\\Delta Q_Y', meaning: 'zmiana (ubytek) produkcji dobra Y na osi pionowej' },
          { symbol: '\\Delta Q_X', meaning: 'przyrost produkcji dobra X na osi poziomej' },
        ],
        note: 'Dla wklęsłej krzywej PPF ze slajdu 37 (chleb i maszyny) przy przejściu A → B: KA = (1400 − 1350)/(100 − 0) = 0,5 tys. chleba na 1 tys. maszyn, a przy I → J już (400 − 0)/(500 − 440) = 6,67!',
      },
    ],
    comparisonTable: {
      caption: 'Klasyfikacja punktów względem krzywej transformacji oraz dane ze Slajdu 37 (chleb i maszyny)',
      headers: ['Położenie punktu', 'Ocena ekonomiczna', 'Wykorzystanie zasobów', 'Przykład z wykładu (Slajdy 37–39)'],
      rows: [
        [
          'Na krzywej PPF (punkty A–J)',
          'Warianty ekonomicznie efektywne',
          'Pełne (maksymalne) i racjonalne wykorzystanie zasobów; ruch z A do J wymaga poniesienia kosztu alternatywnego',
          'Wariant D (1200 tys. chleba i 200 tys. maszyn), wariant F (960 tys. chleba i 300 tys. maszyn)',
        ],
        [
          'Pod krzywą PPF (punkt K)',
          'Warianty ekonomicznie nieefektywne',
          'Niepełne wykorzystanie zasobów (bezrobocie, przestoje fabryk, marnotrawstwo) — można zwiększyć produkcję obu dóbr naraz!',
          'Np. kombinacja 600 tys. chleba i 200 tys. maszyn (gdy przy 200 tys. maszyn da się wypiec aż 1200 tys. chleba)',
        ],
        [
          'Nad krzywą PPF (punkt L)',
          'Warianty nierealne (nieosiągalne)',
          'Przekraczają obecny potencjał wytwórczy; osiągalne dopiero w przyszłości po przesunięciu krzywej PPF na zewnątrz',
          'Np. kombinacja 1200 tys. chleba i 400 tys. maszyn (wymaga wzrostu zasobów lub postępu technicznego)',
        ],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'ppf',
        preset: 'bread-machines',
        title: 'Krzywa transformacji (PPF): produkcja chleba i maszyn (Slajdy 37–39)',
        caption:
          'Klikaj warianty A–J na krzywej (efektywne), punkt K pod krzywą (nieefektywny) oraz punkt L nad krzywą (nieosiągalny) i obserwuj rosnący koszt alternatywny oraz przesunięcia PPF.',
        interactive: true,
      },
    ],
    examTraps: [
      'BARDZO WAŻNA PUŁAPKA: Zmniejszenie bezrobocia (zatrudnienie dotychczas bezrobotnych) NIE przesuwa krzywej transformacji na zewnątrz! Zasoby pracy w kraju się nie zwiększyły — gospodarka po prostu przechodzi z nieefektywnego punktu K pod krzywą na samą krzywą PPF!',
      'Nie pomyl kształtu krzywej transformacji (WKLĘSŁA względem początku układu 0,0 — rosnący koszt alternatywny) z kształtem krzywej obojętności konsumenta (WYPUKŁA względem początku układu 0,0 — malejąca stopa substytucji MRS)!',
      'Gdy przechodzisz z punktu nieefektywnego K (pod krzywą) do punktu na krzywej zwiększającego oba dobra, koszt alternatywny wynosi ZERO, bo uruchamiasz bezczynne dotąd zasoby zamiast zabierać je drugiej branży.',
    ],
    relatedTopicSlug: 'zagadnienia-wstepne-i-rynek',
    relatedSectionId: 'racjonalne-gospodarowanie-ppf',
    relatedExerciseIds: ['ex-lecture-ppf-s37-s46'],
  },

  // =========================================================================
  // PUNKT 5: RYNEK, RÓWNOWAGA I KONTROLA CEN (MINIMALNE / MAKSYMALNE)
  // =========================================================================
  {
    id: 'pkt-5',
    number: 5,
    shortTitle: 'Rynek, równowaga i kontrola cen',
    title: 'Rynek, wyznaczanie równowagi rynkowej, nadwyżka i niedobór oraz ceny minimalne i maksymalne',
    officialVerbatim:
      'rynek, równowaga rynkowa (jak się ją wyznacza -> popyt = podaż; punkt przecięcia f. popytu i f. podaży; cena równowagi, ilość równowagi); nierównowaga na rynku (nadwyżka, niedobór); wykres; ceny minimalne i maksymalne (kiedy są wiążące dla rynku); ingerencja państwa w mechanizm rynkowy; do czego prowadzi kontrola cen ze strony państwa? (niedobór, nadwyżka)',
    sourceSlides: 'Wykład wstępny (slajdy 60, 67–77, 105–111)',
    estimatedMinutes: 18,
    subQuestions: [
      {
        id: 'pkt-5-sq-1',
        question: 'Czym jest rynek, jakie pełni funkcje i jak go klasyfikujemy?',
        answer:
          'Rynek to w węższym ujęciu instytucjonalnie zorganizowane miejsce kupna i sprzedaży (sklep, giełda, targowisko), a w szerszym ujęciu ekonomicznym — ogół warunków ekonomicznych, w których dochodzi do zawierania transakcji między kupującymi a sprzedającymi oraz ustalania ich wielkości i cen (także przez telefon czy Internet).',
        bullets: [
          'Funkcje rynku w gospodarce (slajdy 76–77): (1) wycena dóbr i określenie relacji cen, (2) funkcja informacyjna i alokacyjna (kieruje zasoby tam, gdzie są potrzebne), (3) równoważąca (zrównuje popyt z podażą), (4) weryfikacyjna (sprawdza społeczną przydatność produkcji), (5) podziałowa/dystrybucyjna.',
          '5 kryteriów podziału rynków (slajdy 71–75): wg przedmiotu wymiany (dóbr i usług konsumpcyjnych/inwestycyjnych, kapitałowy, pieniężno-kredytowy, pracy), zasięgu geograficznego (lokalny, regionalny, krajowy, międzynarodowy, światowy), kontroli (wolny vs regulowany), jednorodności dobra (homogeniczny np. pszenica, ropa vs heterogeniczny np. AGD, usługi medyczne) oraz wpływu na cenę (doskonały vs niedoskonały).',
        ],
      },
      {
        id: 'pkt-5-sq-2',
        question: 'Jak wyznacza się równowagę rynkową (algebraicznie i graficznie) oraz kiedy powstaje nadwyżka i niedobór?',
        answer:
          'Równowaga rynkowa zachodzi wtedy, gdy wielkość popytu zrównuje się z wielkością podaży (Qd = Qs). Na wykresie wyznacza ją punkt E przecięcia opadającej krzywej popytu D z rosnącą krzywą podaży S — jego rzędna (na osi pionowej) to cena równowagi pr (P*), a odcięta (na osi poziomej) to ilość równowagi Qr (Q*). Każde odchylenie ceny od poziomu pr oznacza nierównowagę rynkową:',
        bullets: [
          'Nadwyżka (nadwyżka podaży / rynek nabywcy): występuje, gdy cena rynkowa jest wyższa od ceny równowagi (p1 > pr), przez co Qs > Qd. Na wolnym rynku niesprzedane zapasy zmuszają producentów do obniżania ceny aż do powrotu do pr.',
          'Niedobór (nadwyżka popytu / rynek sprzedawcy): występuje, gdy cena rynkowa jest niższa od ceny równowagi (p2 < pr), przez co Qd > Qs. Na wolnym rynku konkurencja między kupującymi podbija cenę w górę do poziomu pr.',
        ],
      },
      {
        id: 'pkt-5-sq-3',
        question: 'Dlaczego państwo ingeruje w mechanizm rynkowy i kiedy ceny minimalne oraz maksymalne są wiążące?',
        answer:
          'Państwo ingeruje w rynek, gdy sam mechanizm rynkowy okazuje się zawodny (monopolizacja, negatywne efekty zewnętrzne jak zanieczyszczenia, ochrona praw własności) lub ze względów społecznych i sprawiedliwościowych — chroniąc uczestników rynków dóbr podstawowych (produkty rolne, żywność, energia elektryczna, usługi komunalne, czynsze). Bezpośrednia kontrola cen obejmuje ceny minimalne i ceny maksymalne:',
        bullets: [
          'Cena minimalna (p_min, podłoga cenowa) — wprowadzana w celu OCHRONY PRODUCENTA (zapewnienia opłacalności produkcji, np. rolnikom; na rynku pracy analogicznie płaca minimalna). Jest WIĄŻĄCA dla rynku wyłącznie wtedy, gdy zostanie ustalona POWYŻEJ ceny równowagi (p_min > pr)!',
          'Cena maksymalna (p_max, sufit cenowy) — wprowadzana w celu OCHRONY KONSUMENTA przed nadmiernie wysokimi cenami. Jest WIĄŻĄCA dla rynku wyłącznie wtedy, gdy zostanie ustalona PONIŻEJ ceny równowagi (p_max < pr)!',
        ],
      },
      {
        id: 'pkt-5-sq-4',
        question: 'Do czego prowadzi wiążąca kontrola cen ze strony państwa?',
        answer:
          'Administracyjne zablokowanie ceny uniemożliwia powrót rynku do punktu równowagi E(Qr, pr) i utrwala stan nierównowagi rynkowej wraz z kosztownymi skutkami ubocznymi (slajd 111):',
        bullets: [
          'Skutki wiążącej ceny minimalnej (p_min > pr): trwała NADWYŻKA rynkowa (Qs > Qd) — państwo jest zmuszone prowadzić kosztowny skup interwencyjny i magazynować niesprzedane nadwyżki (np. skup produktów rolnych).',
          'Skutki wiążącej ceny maksymalnej (p_max < pr): trwały NIEDOBÓR rynkowy (Qd > Qs) — pojawiają się kolejki, reglamentacja (kartki), sprzedaż towaru po znajomości i za łapówki, rozwój czarnego rynku (gdzie ceny bywają jeszcze wyższe!) oraz paradoksalnie utrudniony dostęp do towarów dla uboższych konsumentów.',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Wyjaśnij, jak wyznacza się równowagę rynkową (algebraicznie i na wykresie), czym charakteryzują się stany nierównowagi oraz kiedy ceny minimalne i maksymalne są wiążące i do jakich skutków prowadzą.',
      answer:
        'Równowaga rynkowa to sytuacja, w której przy danej cenie wielkość popytu jest dokładnie równa wielkości podaży (Qd = Qs). Na wykresie wyznacza ją punkt E przecięcia krzywej popytu (D) i krzywej podaży (S), którego współrzędne określają cenę równowagi (pr / P*) oraz ilość równowagi (Qr / Q*). Gdy cena odbiega od pr, powstaje nierównowaga: przy cenie wyższej od równowagi (p > pr) tworzy się nadwyżka podaży nad popytem (Qs > Qd, tzw. rynek nabywcy), natomiast przy cenie niższej od równowagi (p < pr) powstaje niedobór, czyli przewaga popytu nad podażą (Qd > Qs, tzw. rynek sprzedawcy). Państwo, ingerując w mechanizm rynkowy na rynkach dóbr ważnych społecznie, stosuje kontrolę cen. Cena minimalna ma chronić producentów (zapewnić opłacalność produkcji) i jest wiążąca wyłącznie wtedy, gdy zostanie ustalona powyżej ceny równowagi (p_min > pr) — prowadzi wówczas do trwałej nadwyżki, którą państwo musi skupować i gromadzić. Cena maksymalna ma chronić konsumentów i jest wiążąca wyłącznie wtedy, gdy zostanie ustalona poniżej ceny równowagi (p_max < pr) — prowadzi do trwałego niedoboru, kolejek, sprzedaży po znajomości/za łapówki, rozwoju czarnego rynku oraz pogorszenia dostępności dobra dla uboższych nabywców.',
      keyCheckpoints: [
        'Warunek równowagi Qd = Qs oraz interpretacja graficzna punktu E(Qr, pr) przecięcia krzywych D i S.',
        'Poprawne przypisanie stanów nierównowagi: p > pr → nadwyżka (rynek nabywcy); p < pr → niedobór (rynek sprzedawcy).',
        'Wskazanie kogo chronią ceny urzędowe oraz warunku wiązania: p_min > pr (chroni producenta) i p_max < pr (chroni konsumenta).',
        'Wymienienie skutków kontroli cen: nadwyżka i skup państwowy przy cenie minimalnej; niedobór, czarny rynek i łapówki przy cenie maksymalnej.',
      ],
    },
    formulas: [
      {
        id: 'f-1012-rownowaga',
        title: 'Warunek równowagi rynkowej oraz miary nadwyżki i niedoboru',
        latex:
          'Q_d(p_r) = Q_s(p_r) = Q_r \\\\[6pt] p > p_r \\implies \\text{Nadwyżka} = Q_s(p) - Q_d(p) > 0 \\\\[4pt] p < p_r \\implies \\text{Niedobór} = Q_d(p) - Q_s(p) > 0',
        plainReading:
          'W punkcie równowagi E(Qr, pr) wielkość popytu równa się wielkości podaży; powyżej pr powstaje nadwyżka, a poniżej pr niedobór.',
        symbols: [
          { symbol: 'p_r \\; (P^*)', meaning: 'cena równowagi rynkowej (rzędna punktu E)' },
          { symbol: 'Q_r \\; (Q^*)', meaning: 'ilość równowagi rynkowej (odcięta punktu E)' },
          { symbol: 'Q_d, Q_s', meaning: 'wielkość popytu i wielkość podaży przy badanej cenie p' },
          { symbol: 'p_{\\min} > p_r', meaning: 'wiążąca cena minimalna (wywołuje nadwyżkę)' },
          { symbol: 'p_{\\max} < p_r', meaning: 'wiążąca cena maksymalna (wywołuje niedobór)' },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Równowaga, nierównowaga oraz ceny minimalne i maksymalne (Slajdy 106–111)',
      headers: ['Sytuacja / Instrument', 'Relacja ceny do pr (P*)', 'Relacja Qd i Qs', 'Skutek na rynku'],
      rows: [
        ['Równowaga rynkowa (punkt E)', 'p = pr', 'Qd = Qs = Qr', 'Brak presji na zmianę ceny; plany kupujących i sprzedających są zgodne'],
        ['Wolnorynkowa nadwyżka (rynek nabywcy)', 'p > pr', 'Qs > Qd', 'Niesprzedane zapasy skłaniają firmy do obniżki ceny w dół do pr'],
        ['Wolnorynkowy niedobór (rynek sprzedawcy)', 'p < pr', 'Qd > Qs', 'Brak towaru skłania nabywców do akceptacji wyższej ceny w górę do pr'],
        ['Wiążąca cena minimalna (chroni producenta)', 'p_min > pr', 'Qs > Qd', 'Trwała nadwyżka; konieczność skupu i magazynowania nadwyżek przez państwo'],
        ['Niewiążąca cena minimalna', 'p_min < pr', 'Qd = Qs (przy pr)', 'Brak wpływu na rynek — transakcje nadal zawierane są po wyższej cenie pr'],
        ['Wiążąca cena maksymalna (chroni konsumenta)', 'p_max < pr', 'Qd > Qs', 'Trwały niedobór, kolejki, sprzedaż po znajomości/łapówki, czarny rynek'],
        ['Niewiążąca cena maksymalna', 'p_max > pr', 'Qd = Qs (przy pr)', 'Brak wpływu na rynek — cena równowagi pr już mieści się poniżej limitu'],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'supply-demand',
        preset: 'price-controls',
        title: 'Równowaga rynkowa E(Qr, pr) oraz wiążące ceny minimalne i maksymalne (Slajdy 107, 110–111)',
        caption:
          'Testuj na wykresie cenę równowagi pr, wiążącą cenę minimalną (powyżej pr → nadwyżka) oraz wiążącą cenę maksymalną (poniżej pr → niedobór).',
        interactive: true,
      },
    ],
    examTraps: [
      'NAJCZĘSTSZA PUŁAPKA SŁOWNA: Studenci widząc słowo „MAKSYMALNA” rysują ją na górze (powyżej pr), a „MINIMALNA” na dole (poniżej pr) — DOKŁADNIE ODWROTNIE! Zapamiętaj: cena maksymalna to SUFIT (żeby zablokować cenę, sufit musi być PONIŻEJ pr), a cena minimalna to PODŁOGA (żeby podtrzymać cenę, podłoga musi być POWYŻEJ pr)!',
      'Jeżeli w zadaniu ABCD cena równowagi wynosi pr = 20 zł, a rząd ustala cenę maksymalną 25 zł, poprawna odpowiedź brzmi: „cena jest niewiążąca i na rynku nic się nie zmieni (utrzyma się cena 20 zł)” — NIE powstanie żadna nadwyżka!',
      'Przy wiążącej cenie maksymalnej (niedobór Qd > Qs) faktyczna wielkość sprzedaży na legalnym rynku jest wyznaczona przez KRÓTSZĄ stronę rynku, czyli równą Qs (tyle, ile dostarczą producenci), a nie Qd!',
    ],
    relatedTopicSlug: 'popyt-podaz-i-elastycznosc',
    relatedSectionId: 'podaz-rownowaga-ceny-urzedowe',
    relatedExerciseIds: ['ex-roz3a-q20', 'ex-chocolate-q6', 'ex-oranges-q4', 'ex-cigars-q3'],
  },

  // =========================================================================
  // PUNKT 6: POPYT, 3 ELASTYCZNOŚCI, NIETYPOWE FUNKCJE I PRAWO ENGLA
  // =========================================================================
  {
    id: 'pkt-6',
    number: 6,
    shortTitle: 'Popyt, 3 elastyczności, paradoksy i prawo Engla',
    title: 'Popyt (potencjalny i efektywny), czynniki i efekty zmiany ceny, 3 elastyczności, nietypowe funkcje popytu oraz prawo Engla',
    officialVerbatim:
      'popyt (potencjalny, efektywny; czym się różnią); czynniki wpływające na popyt, przesunięcia funkcji popytu, elastyczności popytu (3 wzory/współczynniki, interpretacja wyników; co oznaczają poszczególne wartości współczynników elastyczności - cenowej popytu, cenowej mieszanej, dochodowej); od czego zależy elastyczność cenowa popytu (zdefiniowanie rynku, dostępność substytutów, itd), efekt substytucyjny i dochodowy zmiany ceny (na czym polegają te efekty); nietypowe funkcje popytu (pionowa, pozioma lub o nachyleniu dodatnim); efekt owczego pędu, snobizmu, prawo Engla',
    sourceSlides: 'Wykład wstępny (slajdy 78–97, 112–141) + Ćwiczenia E_08',
    estimatedMinutes: 28,
    subQuestions: [
      {
        id: 'pkt-6-sq-1',
        question: 'Czym różni się popyt efektywny od popytu potencjalnego i na czym polegają efekty substytucyjny i dochodowy zmiany ceny?',
        answer:
          'Popyt to ilość dobra, jaką nabywcy chcą i są w stanie kupić przy określonej cenie i w danym czasie. Popyt efektywny jest poparty realną siłą nabywczą (posiadanym dochodem), natomiast popyt potencjalny wyraża jedynie chęć (wolę) posiadania dobra przy jednoczesnym braku wystarczających dochodów — wraz ze wzrostem zamożności może przekształcić się w popyt efektywny. Zgodnie z prawem popytu A. Marshalla zależność między ceną a wielkością popytu jest odwrotna (ruch po ujemnie nachylonej krzywej D), co wynika z dwóch efektów zmiany ceny (slajd 83):',
        bullets: [
          'Efekt substytucyjny zmiany ceny — polega na zastępowaniu (substytucji) dóbr stających się droższymi innymi dobrami relatywnie tańszymi (wyższa cena dobra X kieruje nabywców ku jego tańszym zamiennikom).',
          'Efekt dochodowy zmiany ceny — zmiana ceny dobra zmienia dochód realny konsumenta (siłę nabywczą pieniądza) przy niezmienionym dochodzie nominalnym (gdy dobro drożeje, realnie stać nas na mniej). Siła tego efektu zależy od udziału danego dobra w ogólnych wydatkach konsumenta.',
        ],
      },
      {
        id: 'pkt-6-sq-2',
        question: 'Jakie czynniki pozacenowe przesuwają funkcję popytu i czym różni się efekt owczego pędu od snobizmu?',
        answer:
          'Podczas gdy zmiana ceny własnej dobra wywołuje ruch WZDŁUŻ tej samej krzywej popytu, zmiana któregokolwiek z 7 czynników pozacenowych (slajd 84) przesuwa CAŁĄ krzywą popytu (w prawo przy wzroście popytu D0 → D1 lub w lewo przy spadku popytu D0 → D2):',
        bullets: [
          '1. Dochód konsumenta (wzrost dochodu przesuwa D w prawo dla dóbr normalnych, a w lewo dla podrzędnych).',
          '2. Ceny dóbr pokrewnych: wzrost ceny substytutu Y przesuwa popyt na dobro X w prawo; wzrost ceny dobra komplementarnego Y przesuwa popyt na X w lewo.',
          '3. Oczekiwania zmiany ceny w przyszłości (przewidywany wzrost ceny zwiększa zakupy dziś → D w prawo; oczekiwany spadek → D w lewo).',
          '4. Liczba i struktura demograficzna ludności, 5. Opinie innych użytkowników, 6. Reklama.',
          '7. Gusty i preferencje nabywców (slajd 89), kształtowane m.in. przez: efekt naśladownictwa (owczego pędu) — konsument kupuje dobro, bo kupują je inni, podążając za modą i tłumem — oraz efekt demonstracji (snobizmu) — konsument pragnie wyróżnić się z tłumu prestiżowymi dobrami i zmniejsza popyt, gdy produkt staje się powszechnie dostępny.',
        ],
      },
      {
        id: 'pkt-6-sq-3',
        question: 'Jak interpretujemy wszystkie wartości 3 współczynników elastyczności popytu (cenowej Edp, mieszanej Edm i dochodowej Edd)?',
        answer:
          'W obliczeniach między dwoma punktami wykładowczyni stosuje wzór łukowy / uśredniony (metodę punktu środkowego), ponieważ daje on identyczny wynik niezależnie od kierunku liczenia (z A do B i z B do A). W elastyczności cenowej (z prawa popytu Edp < 0) stopień reakcji oceniamy po module |Edp|, natomiast w elastyczności mieszanej Edm i dochodowej Edd kluczowy jest ZNAK (+ lub −):',
        bullets: [
          'Elastyczność cenowa popytu (Edp / EcPp): Edp = 0 → popyt sztywny / doskonale nieelastyczny (pionowa D, brak reakcji, brak substytutów np. insulina); 0 < |Edp| < 1 → popyt mało elastyczny / nieelastyczny (%ΔQ < %Δp, podwyżka ceny zwiększa utarg TR!); |Edp| = 1 → elastyczność wzorcowa / jednostkowa (%ΔQ = %Δp, TR osiąga maksimum); |Edp| > 1 → popyt wysoce elastyczny / elastyczny (%ΔQ > %Δp, obniżka ceny zwiększa utarg TR!); |Edp| = ∞ → popyt doskonale elastyczny (pozioma D na rynku doskonałym).',
          'Elastyczność cenowa mieszana / krzyżowa (Edm / Exy): Edm > 0 → dobra substytucyjne (wzrost ceny Y zwiększa popyt na X); Edm < 0 → dobra komplementarne (wzrost ceny Y zmniejsza popyt na X); Edm = 0 → dobra niezależne (neutralne).',
          'Elastyczność dochodowa popytu (Edd / EI): Edd < 0 → dobra podrzędne / niższego rzędu (wzrost dochodu zmniejsza popyt); Edd > 0 → dobra normalne, wśród których: 0 < Edd < 1 to dobra podstawowe (np. żywność — popyt rośnie wolniej niż dochód), Edd ≈ 1 to odzież, obuwie i mieszkania (wzrost proporcjonalny), a Edd > 1 to dobra wyższego rzędu / luksusowe (RTV, samochody, turystyka — popyt rośnie szybciej niż dochód, zwiększając ich udział w wydatkach).',
        ],
      },
      {
        id: 'pkt-6-sq-4',
        question: 'Od czego zależy elastyczność cenowa popytu (5 czynników ze slajdu 127)?',
        answer:
          'Wartość współczynnika |Edp| jest tym WYŻSZA (popyt silniej reaguje na cenę), im łatwiej konsument może zrezygnować z danego zakupu lub zastąpić go innym dobrem:',
        bullets: [
          '1. Dostępność bliskich substytutów — dobra posiadające liczne zamienniki mają popyt elastyczny; dobra bez substytutów (leki, woda) mają popyt nieelastyczny.',
          '2. Rodzaj dobra — dobra podstawowe (pierwszej potrzeby) mają niską elastyczność, a dobra wyższego rzędu (luksusowe) wysoką.',
          '3. Udział dobra w dochodzie / wydatkach — im większą część budżetu pochłania dobro, tym wyższa elastyczność cenowa popytu.',
          '4. Długość czasu dostosowań — w dłuższym okresie elastyczność jest wyższa niż w krótkim (można zmienić nawyki lub technologię, np. wymienić piec olejowy w ciągu 5 lat).',
          '5. Zdefiniowanie rynku — WĄSKO zdefiniowany rynek ma znacznie wyższą elastyczność niż SZEROKO ujęty rynek (przykład ze slajdu 127: popyt na kajzerki jest wysoce elastyczny, bo łatwo zastąpić je bagietką lub chlebem, natomiast popyt na „pieczywo ogółem” jest mało elastyczny!).',
        ],
      },
      {
        id: 'pkt-6-sq-5',
        question: 'Jak wyglądają nietypowe funkcje popytu (3 paradoksy) oraz o czym mówi prawo Engla?',
        answer:
          'Nietypowe krzywe popytu przyjmują postać pionową (Edp = 0, popyt sztywny), poziomą (|Edp| = ∞, popyt doskonale elastyczny) lub mają nachylenie DODATNIE (wzrostowi ceny towarzyszy wzrost popytu — zależność jednokierunkowa), co występuje w trzech paradoksach popytu (slajdy 94–97). Z kolei zależność wydatków od dochodu opisuje prawo Engla (slajdy 136–141):',
        bullets: [
          'Paradoks Giffena — dotyczy dóbr podrzędnych (chleb, ziemniaki w ubogiej XIX-wiecznej Irlandii) o dużym udziale w wydatkach i braku tańszych substytutów: gdy drożeją, realny dochód spada tak mocno, że biedni rezygnują z droższej żywności (mięsa) i kupują jeszcze więcej ziemniaków/chleba. Warunek teoretyczny: efekt dochodowy zmiany ceny jest silniejszy niż efekt substytucyjny!',
          'Paradoks Veblena — dotyczy dóbr luksusowych (prestiżowych) kupowanych przez zamożnych dla zademonstrowania statusu majątkowego: wyższa cena podnosi prestiż i popyt, a spadek ceny czyni produkt masowym i zniechęca zamożnych.',
          'Paradoks spekulacyjny — wynika z oczekiwań dalszych zmian cen, np. na giełdzie: przewidywany dalszy wzrost cen wywołuje zakupy przy rosnącym kursie (gra na hossę — zwyżkę), a oczekiwany dalszy spadek powstrzymuje zakupy (gra na bessę — zniżkę).',
          'Prawo Engla (Ernst Engel) — wraz ze wzrostem dochodu konsumenta wydatki na żywność rosną kwotowo, ale MALEJE ich procentowy udział w strukturze budżetu domowego (ponieważ dla żywności 0 < Edd < 1). Krzywe Engla ilustrują popyt Q względem dochodu I dla 4 grup dóbr: podrzędnych (zawraca przy wyższym I, Edd < 0), podstawowych (wypłaszcza się, 0 < Edd < 1), odzieży/mieszkań (prosta 45°, Edd = 1) oraz luksusowych (rośnie coraz szybciej, Edd > 1).',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Omów popyt efektywny i potencjalny, wskaż trzy współczynniki elastyczności popytu wraz z interpretacją ich wartości, czynniki determinujące elastyczność cenową popytu, nietypowe funkcje popytu oraz prawo Engla.',
      answer:
        'Popyt efektywny to zapotrzebowanie poparte dochodem umożliwiającym zakup w danej cenie i czasie, podczas gdy popyt potencjalny to sama chęć nabycia dobra bez wystarczających środków finansowych. Typowa krzywa popytu opada (prawo popytu Marshalla) wskutek efektu substytucyjnego (zastępowania droższego dobra tańszymi) i dochodowego (zmiany siły nabywczej dochodu), a przesuwa się pod wpływem 7 czynników pozacenowych (dochodu, cen substytutów i komplementów, oczekiwań cenowych, demografii, reklamy, opinii oraz gustów kształtowanych przez owczy pęd i snobizm). Wrażliwość popytu mierzą 3 współczynniki (liczone metodą uśrednioną/łukową): (1) elastyczność cenowa Edp = %ΔQ/%Δp: |Edp| = 0 popyt sztywny, (0,1) nieelastyczny, 1 jednostkowy, >1 elastyczny, ∞ doskonale elastyczny — zależna od dostępności substytutów, rodzaju dobra, udziału w wydatkach, czasu dostosowań i szerokości definicji rynku (wąski rynek np. kajzerki jest bardziej elastyczny niż pieczywo ogółem); (2) mieszana Edm = %ΔQx/%Δpy: >0 substytuty, <0 komplementy, =0 dobra niezależne; (3) dochodowa Edd = %ΔQ/%ΔI: <0 dobra podrzędne, (0,1) normalne podstawowe, ≈1 odzież/mieszkania, >1 luksusowe. Nietypowe krzywe popytu są pionowe (Edp = 0), poziome (|Edp| = ∞) lub rosnące w 3 paradoksach: Giffena (dobra podrzędne — efekt dochodowy silniejszy od substytucyjnego), Veblena (dobra prestiżowe) i spekulacyjnym (gra na hossę/bessę). Prawo Engla głosi, że wraz ze wzrostem dochodu udział wydatków na żywność w budżecie domowym maleje (mimo ich kwotowego wzrostu, 0 < Edd < 1).',
      keyCheckpoints: [
        'Rozróżnienie popytu efektywnego (popartego dochodem) i potencjalnego oraz ruchu po krzywej (cena własna) od przesunięcia krzywej (7 czynników pozacenowych, owczy pęd vs snobizm).',
        'Wyjaśnienie efektu substytucyjnego i dochodowego zmiany ceny.',
        'Wzory i kompletne progi interpretacyjne dla Edp (5 progów + związek z TR + 5 determinant), Edm (>0, <0, =0) oraz Edd (<0, (0,1), ≈1, >1).',
        'Omówienie nietypowych funkcji popytu (pionowa, pozioma, 3 paradoksy: Giffen, Veblen, spekulacyjny) oraz prawa i krzywych Engla.',
      ],
    },
    formulas: [
      {
        id: 'f-1012-edp',
        title: '1. Elastyczność cenowa popytu — wzór procentowy i uśredniony / łukowy (Slajdy 114–115)',
        latex:
          'E_{dp} = E_{cPp} = \\frac{\\%\\Delta Q}{\\%\\Delta p} = \\frac{\\dfrac{Q_1 - Q_0}{(Q_1 + Q_0)/2}}{\\dfrac{p_1 - p_0}{(p_1 + p_0)/2}}',
        plainReading:
          'Względna (procentowa) zmiana wielkości popytu podzielona przez względną (procentową) zmianę ceny własnej dobra.',
        symbols: [
          { symbol: 'E_{dp} \\; (E_{cPp})', meaning: 'współczynnik elastyczności cenowej popytu (z prawa popytu ujemny; interpretujemy |Edp|)' },
          { symbol: 'Q_0, Q_1', meaning: 'początkowa i końcowa wielkość popytu' },
          { symbol: 'p_0, p_1', meaning: 'początkowa i końcowa cena dobra' },
        ],
        note: 'Związek z utargiem całkowitym TR = p·Q: dla 0 < |Edp| < 1 wzrost ceny ZWIĘKSZA TR; dla |Edp| > 1 OBNIŻKA ceny zwiększa TR; dla |Edp| = 1 utarg TR jest maksymalny.',
      },
      {
        id: 'f-1012-edm',
        title: '2. Elastyczność cenowa mieszana (krzyżowa) popytu (Slajdy 129–130)',
        latex:
          'E_{dm} = E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta p_y} = \\frac{\\dfrac{Q_{x1} - Q_{x0}}{(Q_{x1} + Q_{x0})/2}}{\\dfrac{p_{y1} - p_{y0}}{(p_{y1} + p_{y0})/2}}',
        plainReading:
          'Względna zmiana popytu na dobro X wywołana względną zmianą ceny innego dobra Y (nigdy nie bierzemy wartości bezwzględnej!).',
        symbols: [
          { symbol: 'E_{dm} \\; (E_{xy})', meaning: 'współczynnik mieszanej elastyczności popytu (>0 substytuty, <0 komplementy, =0 niezależne)' },
          { symbol: 'Q_{x0}, Q_{x1}', meaning: 'początkowa i końcowa wielkość popytu na dobro X' },
          { symbol: 'p_{y0}, p_{y1}', meaning: 'początkowa i końcowa cena dobra Y' },
        ],
      },
      {
        id: 'f-1012-edd',
        title: '3. Elastyczność dochodowa popytu (Slajdy 133–134)',
        latex:
          'E_{dd} = E_I = \\frac{\\%\\Delta Q}{\\%\\Delta I} = \\frac{\\dfrac{Q_1 - Q_0}{(Q_1 + Q_0)/2}}{\\dfrac{I_1 - I_0}{(I_1 + I_0)/2}}',
        plainReading:
          'Względna zmiana popytu na dobro podzielona przez względną zmianę dochodu konsumenta I (Dk).',
        symbols: [
          { symbol: 'E_{dd} \\; (E_I)', meaning: 'współczynnik dochodowej elastyczności popytu (<0 podrzędne, (0,1) podstawowe, >1 wyższego rzędu)' },
          { symbol: 'Q_0, Q_1', meaning: 'początkowa i końcowa wielkość popytu' },
          { symbol: 'I_0, I_1 \\; (D_k)', meaning: 'początkowa i końcowa wysokość dochodu konsumenta' },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Ściąga interpretacyjna wszystkich 3 współczynników elastyczności popytu (Slajdy 117–137)',
      headers: ['Współczynnik', 'Przedział wartości', 'Nazwa / Klasyfikacja dobra', 'Znaczenie ekonomiczne'],
      rows: [
        ['Cenowa (Edp)', 'Edp = 0', 'Popyt sztywny (doskonale nieelastyczny)', 'Pionowa D; brak reakcji ilości na zmianę ceny (np. leki bez substytutów)'],
        ['Cenowa (Edp)', '0 < |Edp| < 1', 'Popyt mało elastyczny (nieelastyczny)', '%ΔQ < %Δp; stroma D; podwyżka ceny zwiększa przychód całkowity TR'],
        ['Cenowa (Edp)', '|Edp| = 1', 'Elastyczność wzorcowa (jednostkowa)', '%ΔQ = %Δp; przychód całkowity TR nie zmienia się (jest maksymalny)'],
        ['Cenowa (Edp)', '|Edp| > 1', 'Popyt wysoce elastyczny (elastyczny)', '%ΔQ > %Δp; płaska D; obniżka ceny zwiększa przychód całkowity TR'],
        ['Cenowa (Edp)', '|Edp| = ∞', 'Popyt doskonale elastyczny', 'Pozioma D; charakterystyczna dla pojedynczej firmy w konkurencji doskonałej'],
        ['Mieszana (Edm)', 'Edm > 0', 'Dobra substytucyjne (zamienniki)', 'Wzrost ceny Y powoduje wzrost popytu na X (np. masło i margaryna)'],
        ['Mieszana (Edm)', 'Edm < 0', 'Dobra komplementarne (uzupełniające)', 'Wzrost ceny Y powoduje spadek popytu na X (np. samochód i paliwo)'],
        ['Mieszana (Edm)', 'Edm = 0', 'Dobra niezależne (neutralne)', 'Zmiana ceny Y nie ma wpływu na popyt na X'],
        ['Dochodowa (Edd)', 'Edd < 0', 'Dobra podrzędne (niższego rzędu)', 'Wzrost dochodu obniża popyt (konsumenci przechodzą na lepsze zamienniki)'],
        ['Dochodowa (Edd)', '0 < Edd < 1', 'Dobra normalne podstawowe', 'Popyt rośnie wolniej niż dochód; ich udział w budżecie spada (żywność — prawo Engla!)'],
        ['Dochodowa (Edd)', 'Edd ≈ 1', 'Dobra normalne o reakcji proporcjonalnej', 'Popyt rośnie w tym samym tempie co dochód (odzież, obuwie, mieszkania)'],
        ['Dochodowa (Edd)', 'Edd > 1', 'Dobra normalne wyższego rzędu (luksusowe)', 'Popyt rośnie szybciej niż dochód; ich udział w wydatkach rośnie (RTV, auta, turystyka)'],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'demand-special',
        preset: 'atypical',
        title: 'Nietypowe funkcje popytu oraz efekty owczego pędu i snobizmu (Slajdy 89–97)',
        caption:
          'Przełączaj między popytem sztywnym (pionowym), doskonale elastycznym (poziomym) oraz dodatnio nachyloną krzywą paradoksów Giffena, Veblena i spekulacyjnego.',
        interactive: true,
      },
      {
        type: 'demand-special',
        preset: 'engel',
        title: 'Prawo Engla i 4 krzywe Engla (Slajdy 136–141)',
        caption:
          'Porównaj kształt krzywych Engla Q(I) dla dóbr podrzędnych (Edd < 0), podstawowych (0 < Edd < 1), odzieży/mieszkań (Edd = 1) oraz dóbr wyższego rzędu (Edd > 1).',
        interactive: true,
      },
    ],
    examTraps: [
      'PUŁAPKA ZNAKU: W elastyczności cenowej Edp porównujemy moduły (np. Edp = −2,5 oznacza popyt BARDZIEJ elastyczny niż Edp = −0,4, bo 2,5 > 0,4!), natomiast w mieszanej Edm i dochodowej Edd NIGDY nie wolno zgubić minusa, bo znak rozstrzyga, czy to komplementy/substytuty albo dobro podrzędne/normalne!',
      'PUŁAPKA PRAWA ENGLA: Prawo Engla NIE mówi, że bogatsi wydają na żywność mniej złotówek (żywność ogółem to dobro normalne podstawowe 0 < Edd < 1, a nie podrzędne!) — mówi, że wraz ze wzrostem dochodu maleje PROCENTOWY UDZIAŁ wydatków na żywność w budżecie!',
      'PUŁAPKA GIFFEN vs VEBLEN: Oba paradoksy dają rosnącą krzywą popytu, ale Giffen dotyczy dóbr PODRZĘDNYCH u ubogich (efekt dochodowy > substytucyjny), a Veblen dóbr LUKSUSOWYCH u bogatych (demonstracja statusu)!',
      'W zadaniu typu „oblicz elastyczność cenową popytu od ceny równowagi pr do nowej ceny p2” podstaw p2 WYŁĄCZNIE do funkcji popytu Qd (nigdy do funkcji podaży Qs!).',
    ],
    relatedTopicSlug: 'popyt-podaz-i-elastycznosc',
    relatedSectionId: 'popyt-determinanty-paradoksy',
    relatedExerciseIds: [
      'ex-lecture-arc-elasticity-s116-s132',
      'ex-pairs-e08',
      'ex-dvd-table',
      'ex-good-a-midpoint',
      'ex-cross-price-ab',
      'ex-football-q5',
      'ex-gasoline-excise',
    ],
  },

  // =========================================================================
  // PUNKT 7: PODAŻ I ELASTYCZNOŚĆ CENOWA PODAŻY
  // =========================================================================
  {
    id: 'pkt-7',
    number: 7,
    shortTitle: 'Podaż i elastyczność podaży',
    title: 'Podaż, pozacenowe determinanty przesuwające podaż oraz elastyczność cenowa podaży (Esp)',
    officialVerbatim:
      'podaż; czynniki wpływające na podaż, przesunięcia funkcji podaży, elastyczność cenowa podaży (wzór, interpretacja wartości, od czego zależy elastyczność cenowa podaży)',
    sourceSlides: 'Wykład wstępny (slajdy 98–104, 142–154)',
    estimatedMinutes: 14,
    subQuestions: [
      {
        id: 'pkt-7-sq-1',
        question: 'Czym jest podaż i na czym polega prawo podaży?',
        answer:
          'Podaż to ilość dobra, jaką sprzedawcy (producenci) są skłonni zaoferować do sprzedaży przy określonej cenie i w danym czasie. Prawo podaży opisuje jednokierunkową (dodatnią) zależność między ceną a wielkością podaży: wraz ze wzrostem ceny rośnie opłacalność produkcji i sprzedaży, więc wielkość podaży rośnie, a wraz ze spadkiem ceny — maleje. Krzywa podaży S ma nachylenie dodatnie, a zmiana ceny własnej dobra wywołuje wyłącznie ruch po krzywej podaży.',
      },
      {
        id: 'pkt-7-sq-2',
        question: 'Jakie 8 pozacenowych czynników przesuwa krzywą podaży (slajd 103)?',
        answer:
          'Zmiana czynników pozacenowych przesuwa całą krzywą podaży w prawo (S0 → S1, wzrost podaży przy każdej cenie, np. spadek kosztów) lub w lewo (S0 → S2, spadek podaży, np. wzrost kosztów). Na slajdzie 103 wyróżniono dokładnie 8 determinantów:',
        bullets: [
          '1. Koszty produkcji (spadek kosztów przesuwa S w prawo; wzrost kosztów przesuwa S w lewo).',
          '2. Zmiana cen czynników produkcji — surowców, materiałów, energii, paliwa, stawek płac.',
          '3. Wprowadzenie nowej technologii — podnosi wydajność i obniża koszt jednostkowy, przesuwając S w prawo.',
          '4. Polityka państwa — fiskalna (wzrost podatków/akcyzy przesuwa S w lewo; subsydia/dotacje przesuwają S w prawo) oraz monetarna (wysokość stóp procentowych określająca koszt kredytu dla firm).',
          '5. Oczekiwania producentów co do przyszłych cen — UWAGA: przewidywany wzrost ceny w przyszłości skłania producentów do wstrzymania bieżącej sprzedaży (gromadzenia zapasów, by sprzedać drożej później), co OBNIŻA bieżącą podaż (S w lewo)!',
          '6. Warunki klimatyczne oraz czynniki naturalne i społeczne (szczególnie ważne w rolnictwie, budownictwie i turystyce).',
          '7. Rentowność produkcji dóbr substytucyjnych w produkcji (możliwość przestawienia linii na bardziej zyskowny model) i komplementarnych w produkcji (sprzężona podaż np. jagnięciny i wełny).',
          '8. Liczba producentów na rynku — wejście nowych firm zwiększa łączną podaż rynkową (S w prawo).',
        ],
      },
      {
        id: 'pkt-7-sq-3',
        question: 'Jak obliczamy i interpretujemy 5 przedziałów elastyczności cenowej podaży (Esp)?',
        answer:
          'Elastyczność cenowa podaży (Esp / ES) mierzy stopień reakcji wielkości podaży na zmianę ceny dobra jako stosunek względnej (%-wej) zmiany podaży do względnej (%-wej) zmiany ceny. Z prawa podaży wynika, że współczynnik ten przyjmuje wartości nieujemne (Esp ≥ 0):',
        bullets: [
          'Esp = 0 — podaż sztywna (doskonale nieelastyczna): pionowa krzywa S; podaż w ogóle nie reaguje na zmianę ceny — dotyczy okresu ultrakrótkiego (np. godzina, dzień: świeże zbiory na targu, stała pojemność stadionu).',
          '0 < Esp < 1 — podaż mało elastyczna (nieelastyczna): %ΔQs < %Δp (zmiana ceny o 10% zmienia podaż o mniej niż 10%); stroma krzywa S.',
          'Esp = 1 — elastyczność wzorcowa (podaż o elastyczności jednostkowej): %ΔQs = %Δp (zmiana ceny o 10% zmienia podaż dokładnie o 10%; na wykresie prosta wychodząca z początku układu współrzędnych, np. pod kątem 45°).',
          'Esp > 1 — podaż wysoce elastyczna (elastyczna): %ΔQs > %Δp (zmiana ceny o 10% zmienia podaż o więcej niż 10%); płaska krzywa S.',
          'Esp = ∞ (Esp → ∞) — podaż doskonale elastyczna: pozioma krzywa S; skrajnie elastyczna reakcja charakterystyczna dla konkurencji doskonałej.',
        ],
      },
      {
        id: 'pkt-7-sq-4',
        question: 'Od czego zależy wartość elastyczności cenowej podaży (4 determinanty ze slajdu 154)?',
        answer:
          'Podaż jest tym bardziej elastyczna względem ceny (wyższe Esp), im łatwiej i szybciej przedsiębiorstwa mogą zwiększyć ilość towaru dostarczanego na rynek:',
        bullets: [
          '1. Stopień wykorzystania możliwości (mocy) produkcyjnych — im NIŻSZY jest obecny stopień wykorzystania mocy (czyli im więcej wolnych maszyn i niewykorzystanych mocy posiada firma), tym podaż jest BARDZIEJ elastyczna, bo można szybko zwiększyć produkcję bez nowych inwestycji!',
          '2. Stan zapasów — przy istnieniu dużych zapasów magazynowych podaż jest elastyczna (można od razu rzucić towar z magazynu na rynek).',
          '3. Możliwości przestawienia produkcji — gdy łatwo przestawić maszyny z jednego wyrobu na drugi, podaż jest bardziej elastyczna.',
          '4. Długość czasu dostosowań — w dłuższym okresie potencjał produkcyjny rośnie dzięki nowym inwestycjom, budowie fabryk i wdrożeniu nowej technologii, dlatego elastyczność podaży rośnie wraz z wydłużaniem badanego okresu.',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Zdefiniuj podaż i prawo podaży, wymień pozacenowe czynniki przesuwające funkcję podaży oraz omów wzór, przedziały wartości i determinanty elastyczności cenowej podaży.',
      answer:
        'Podaż to ilość dobra, jaką sprzedawcy są skłonni zaoferować na rynku przy danej cenie i w określonym czasie. Prawo podaży wyraża jednokierunkową (dodatnią) zależność między ceną a wielkością podaży: wyższa cena zwiększa opłacalność sprzedaży, co powoduje ruch w górę wzdłuż rosnącej krzywej podaży S. Zmiana czynników pozacenowych przesuwa natomiast całą krzywą podaży (w prawo przy wzroście podaży, w lewo przy spadku); należą do nich: koszty produkcji, ceny czynników wytwórczych (surowców, energii, płac), postęp technologiczny, polityka państwa (podatki, subsydia, stopy procentowe), oczekiwania producentów co do przyszłych cen (oczekiwany wzrost ceny skłania do wstrzymania bieżącej podaży), warunki klimatyczno-naturalne, rentowność dóbr substytucyjnych i komplementarnych w produkcji oraz liczba producentów. Elastyczność cenowa podaży Esp = %ΔQs / %Δp (liczona też wzorem łukowym) przyjmuje wartości: Esp = 0 (podaż sztywna w okresie ultrakrótkim, pionowa S), 0 < Esp < 1 (mało elastyczna), Esp = 1 (wzorcowa/jednostkowa), Esp > 1 (wysoce elastyczna) oraz Esp = ∞ (doskonale elastyczna, pozioma S). Jej wartość zależy od 4 czynników: stopnia wykorzystania mocy produkcyjnych (im niższy, tym wyższa elastyczność), stanu zapasów, możliwości przestawienia produkcji oraz długości czasu dostosowań (wyższa w długim okresie).',
      keyCheckpoints: [
        'Definicja podaży, jednokierunkowe prawo podaży i rozróżnienie ruchu po krzywej S od przesunięcia całej krzywej S.',
        'Wymienienie głównych pozacenowych determinantów podaży (koszty/ceny czynników, technologia, podatki/subsydia, oczekiwania producentów, klimat, liczba firm).',
        'Wzór procentowy i łukowy na Esp oraz interpretacja wszystkich 5 progów (0, (0,1), 1, >1, ∞).',
        'Podanie wszystkich 4 determinant elastyczności cenowej podaży ze szczególnym uwzględnieniem stopnia wykorzystania mocy i czasu dostosowań.',
      ],
    },
    formulas: [
      {
        id: 'f-1012-esp',
        title: 'Elastyczność cenowa podaży — wzór procentowy i uśredniony / łukowy (Slajdy 142–143)',
        latex:
          'E_{sp} = E_S = \\frac{\\%\\Delta Q_s}{\\%\\Delta p} = \\frac{\\dfrac{Q_1 - Q_0}{(Q_1 + Q_0)/2}}{\\dfrac{p_1 - p_0}{(p_1 + p_0)/2}}',
        plainReading:
          'Względna (procentowa) zmiana wielkości podaży podzielona przez względną (procentową) zmianę ceny dobra.',
        symbols: [
          { symbol: 'E_{sp} \\; (E_S)', meaning: 'współczynnik elastyczności cenowej podaży (z prawa podaży nieujemny: Esp ≥ 0)' },
          { symbol: 'Q_0, Q_1', meaning: 'początkowa i końcowa wielkość podaży' },
          { symbol: 'p_0, p_1', meaning: 'początkowa i końcowa cena dobra' },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Pięć stopni elastyczności cenowej podaży (Slajdy 144–153)',
      headers: ['Wartość Esp', 'Nazwa podaży', 'Relacja zmian względnych', 'Wykres krzywej S i kontekst rynkowy'],
      rows: [
        ['Esp = 0', 'Sztywna (doskonale nieelastyczna)', '%ΔQs = 0 (brak reakcji na cenę)', 'Pionowa prosta; okres ultrakrótki (godzina, dzień — np. stadion, świeży połów)'],
        ['0 < Esp < 1', 'Mało elastyczna (nieelastyczna)', '%ΔQs < %Δp (reakcja słabsza niż zmiana ceny)', 'Stroma krzywa S; krótki okres, pełne obłożenie mocy, trudna rozbudowa (np. działki nadmorskie)'],
        ['Esp = 1', 'Elastyczność wzorcowa (jednostkowa)', '%ΔQs = %Δp (reakcja proporcjonalna)', 'Prosta wychodząca z początku układu współrzędnych (na slajdzie 149 pod kątem 45°)'],
        ['Esp > 1', 'Wysoce elastyczna (elastyczna)', '%ΔQs > %Δp (reakcja silniejsza niż zmiana ceny)', 'Płaska krzywa S; duże wolne moce produkcyjne, duże zapasy lub długi okres (np. produkcja aut)'],
        ['Esp = ∞', 'Doskonale elastyczna', 'Skrajnie silna reakcja przy stałej cenie p0', 'Pozioma prosta; podaż na rynku doskonałym (konkurencja doskonała)'],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'elasticity-compare',
        preset: 'riviera-vs-cars',
        title: 'Wpływ elastyczności podaży na cenę i ilość równowagi (Riwiera vs samochody)',
        caption:
          'Przy nieelastycznej podaży (0 < Esp < 1) wzrost popytu wywołuje gwałtowny skok ceny, a przy elastycznej podaży (Esp > 1) — głównie wzrost ilości.',
        interactive: true,
      },
    ],
    examTraps: [
      'PODWÓJNA PUŁAPKA OCZEKIWAŃ CENOWYCH: Gdy konsumenci oczekują wzrostu ceny w przyszłości, kupują na zapas DZIŚ (popyt bieżący D rośnie — w prawo). Gdy PRODUCENCI oczekują wzrostu ceny w przyszłości, wstrzymują sprzedaż do magazynu, żeby sprzedać drożej później — więc bieżąca podaż S SPADA (przesuwa się w lewo)!',
      'PUŁAPKA MOCY PRODUKCYJNYCH (Slajd 154): Im WYŻSZY stopień wykorzystania mocy produkcyjnych (fabryka pracuje już na 99% możliwości na 3 zmiany), tym NIŻSZA elastyczność podaży! Podaż jest elastyczna wtedy, gdy stopień wykorzystania mocy jest NISKI (są wolne maszyny).',
    ],
    relatedTopicSlug: 'popyt-podaz-i-elastycznosc',
    relatedSectionId: 'elastycznosc-mieszana-dochodowa-podazy',
    relatedExerciseIds: ['ex-riviera-q7', 'ex-football-q5', 'ex-oranges-q4'],
  },

  // =========================================================================
  // PUNKT 8: KONSUMENT — KRZYWA OBOJĘTNOŚCI, BUDŻET Dk = cxQx + cyQy, PRAWA GOSSENA
  // =========================================================================
  {
    id: 'pkt-8',
    number: 8,
    shortTitle: 'Konsument: budżet Dk = cxQx + cyQy i prawa Gossena',
    title: 'Wybór konsumenta: krzywa obojętności, MRS (Kss), użyteczność, równanie budżetowe Dk = cxQx + cyQy oraz I i II prawo Gossena',
    officialVerbatim:
      'konsument (krzywa obojętności; od czego zależy jej nachylenie, krańcowa stopa substytucji; użyteczność całkowita i krańcowa; linia ograniczenia budżetowego; równanie budżetowe Dk = cxQx + cyQy; od czego zależy nachylenie i położenie linii; rysowanie linii na wykresie; punkt optimum konsumenta; 1 i 2 prawo Gossena)',
    sourceSlides: 'Wykład: konsument.pptx (wszystkie slajdy 1–25)',
    estimatedMinutes: 22,
    subQuestions: [
      {
        id: 'pkt-8-sq-1',
        question: 'Czym jest krzywa obojętności, jakie ma własności i od czego zależy jej nachylenie (MRS / Kss)?',
        answer:
          'Konsument (gospodarstwo domowe) dąży do maksymalizacji użyteczności całkowitej Użc (TU) ze spożycia koszyka dóbr, dokonując wyborów w zakresie struktury konsumpcji bieżącej, czasu pracy i czasu wolnego oraz konsumpcji międzyokresowej. Jego preferencje (subiektywne, porównywalne, przechodnie i nienasycone — „więcej znaczy lepiej”) odzwierciedla graficznie krzywa obojętności: zbiór wszystkich kombinacji dwóch dóbr X i Y przynoszących dokładnie ten sam poziom użyteczności całkowitej.',
        bullets: [
          'Własności mapy krzywych obojętności (slajdy 6–10): (1) mają ujemne nachylenie, (2) są wypukłe względem początku układu (0,0), (3) krzywe położone dalej od (0,0) oznaczają wyższą użyteczność całkowitą (O3 > O2 > O1), (4) NIGDY się nie przecinają — przecięcie naruszyłoby przechodniość preferencji i zasadę logicznego wyboru!',
          'Od czego zależy nachylenie krzywej obojętności? Od subiektywnych preferencji konsumenta (porównanie płaskich krzywych „łasucha” i stromych krzywych „kinomaniaka” na slajdzie 11) oraz od posiadanych w danym koszyku ilości obu dóbr.',
          'Krańcowa stopa substytucji (MRS = Kss = −ΔQy/ΔQx = Użk(x)/Użk(y)): miara nachylenia krzywej obojętności pokazująca, z jakiej ilości dobra Y konsument jest skłonny zrezygnować, by zyskać 1 dodatkową jednostkę dobra X przy tej samej satysfakcji. Maleje wzdłuż krzywej w dół, bo konsument niechętnie oddaje dobro, którego ma już mało, a chętniej to, którego ma w nadmiarze.',
        ],
      },
      {
        id: 'pkt-8-sq-2',
        question: 'Czym różni się użyteczność całkowita Użc (TU) od krańcowej Użk (MU) i o czym mówi I prawo Gossena?',
        answer:
          'Użyteczność całkowita Użc (TU) to łączne zadowolenie (satysfakcja) czerpane ze spożycia danej ilości dobra (lub całego koszyka), natomiast użyteczność krańcowa Użk (MU = ΔUżc/ΔQ = (Użc)′) pokazuje, o ile zmieni się użyteczność całkowita po skonsumowaniu jednej dodatkowej jednostki dobra.',
        bullets: [
          'Pierwsze prawo Gossena (prawo malejącej użyteczności krańcowej, slajd 13): wraz ze wzrostem konsumpcji danego dobra użyteczność krańcowa Użk kolejnych jednostek maleje (pierwsza szklanka wody w upał daje ogromną satysfakcję, piąta — znikomą).',
          'Zależność między Użc a Użk (tabela ze slajdu 12): dopóki Użk > 0 (choć maleje!), użyteczność całkowita Użc nadal ROŚNIE (coraz wolniej); gdy Użk = 0, użyteczność całkowita Użc osiąga MAKSIMUM (stan nasycenia); gdy Użk < 0 (przesyt), Użc zaczyna maleć.',
        ],
      },
      {
        id: 'pkt-8-sq-3',
        question: 'Jak zapisać równanie budżetowe Dk = cxQx + cyQy, od czego zależy nachylenie i położenie linii budżetowej i jak ją narysować?',
        answer:
          'Linia ograniczenia budżetowego (zwana też linią budżetu lub ścieżką cen) to zbiór wszystkich kombinacji dóbr X i Y, które konsument może nabyć wydając w całości swój dochód Dk (I) przy danych cenach rynkowych cx (px) i cy (py). Z równania Dk = cx·Qx + cy·Qy po wyznaczeniu Qy otrzymujemy postać kierunkową funkcji liniowej: Qy = −(cx/cy)·Qx + Dk/cy.',
        bullets: [
          'Od czego zależy nachylenie linii budżetowej? Wyłącznie od stosunku cen rynkowych obu dóbr: wynosi −cx/cy (−px/py). Zmiana samego dochodu Dk NIE zmienia nachylenia!',
          'Od czego zależy położenie linii budżetowej? Od dochodu Dk oraz cen cx i cy: (a) wzrost/spadek dochodu Dk przesuwa linię RÓWNOLEGLE na zewnątrz / do wewnątrz; (b) zmiana ceny cx obraca linię wokół stałego punktu Dk/cy na osi Y (gdy cx rośnie, punkt Dk/cx zbliża się do 0 i linia staje się bardziej stroma); (c) zmiana ceny cy obraca linię wokół stałego punktu Dk/cx na osi X; (d) dwukrotny jednoczesny wzrost Dk, cx i cy NIE zmienia ani położenia, ani nachylenia linii (slajd 22, zad. 4c)!',
          'Jak krok po kroku narysować linię budżetową na kolokwium? Krok 1: Narysuj i podpisz osie — pozioma Qx, pionowa Qy. Krok 2: Podstaw Qx = 0 i oblicz punkt na osi pionowej A = (0, Dk/cy) — maksymalny zakup dobra Y. Krok 3: Podstaw Qy = 0 i oblicz punkt na osi poziomej B = (Dk/cx, 0) — maksymalny zakup dobra X. Krok 4: Połącz punkty A i B odcinkiem prostej (obszar trójkąta 0AB pod linią to zbiór budżetowy).',
        ],
      },
      {
        id: 'pkt-8-sq-4',
        question: 'Jak wyznacza się punkt optimum (równowagi) konsumenta E i o czym mówi II prawo Gossena?',
        answer:
          'Punkt optimum konsumenta E leży w miejscu STYCZNOŚCI linii ograniczenia budżetowego z możliwie najwyżej położoną osiągalną krzywą obojętności (slajdy 23–24). W punkcie styczności E nachylenie krzywej obojętności zrównuje się co do modułu z nachyleniem linii budżetowej: Kss = cx/cy.',
        bullets: [
          'Drugie prawo Gossena (prawo wyrównywania ważonych użyteczności krańcowych): w punkcie optimum stosunek użyteczności krańcowych dóbr jest równy stosunkowi ich cen Użk(x)/Użk(y) = cx/cy, czyli równoważnie Użk(x)/cx = Użk(y)/cy (MUx/px = MUy/py).',
          'Sens ekonomiczny: ostatnia złotówka wydana na dobro X przynosi konsumentowi dokładnie taki sam przyrost użyteczności (satysfakcji), jak ostatnia złotówka wydana na dobro Y.',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Scharakteryzuj wybór konsumenta: omów krzywą obojętności i MRS (Kss), relację Użc i Użk (I prawo Gossena), równanie i rysowanie linii ograniczenia budżetowego Dk = cxQx + cyQy oraz punkt optimum konsumenta i II prawo Gossena.',
      answer:
        'Konsument dąży do maksymalizacji użyteczności całkowitej Użc (TU) przy ograniczonym dochodzie Dk i cenach dóbr cx, cy. Jego preferencje przedstawia krzywa obojętności — zbiór koszyków (Qx, Qy) dających jednakową satysfakcję (ujemnie nachylona, wypukła ku początkowi układu; krzywe wyższe oznaczają większą użyteczność i nie przecinają się ze względu na przechodniość preferencji). Miarą jej nachylenia jest krańcowa stopa substytucji MRS = Kss = −ΔQy/ΔQx = Użk(x)/Użk(y), określająca ile jednostek Y konsument odda za 1 jednostkę X. Zgodnie z I prawem Gossena użyteczność krańcowa Użk = ΔUżc/ΔQ maleje wraz ze wzrostem spożycia (gdy Użk = 0, Użc osiąga maksimum). Możliwości finansowe opisuje równanie budżetowe Dk = cxQx + cyQy, czyli po przekształceniu Qy = −(cx/cy)Qx + Dk/cy. Aby narysować linię budżetową, wyznaczamy przecięcie z osią pionową (0, Dk/cy) oraz poziomą (Dk/cx, 0) i łączymy je prostą. Jej nachylenie zależy wyłącznie od relacji cen (−cx/cy), więc zmiana Dk przesuwa linię równolegle, a zmiana cx lub cy powoduje jej obrót. Punkt optimum konsumenta E to punkt styczności linii budżetowej z najwyżej położoną krzywą obojętności, w którym Kss = cx/cy i spełnione jest II prawo Gossena: Użk(x)/cx = Użk(y)/cy.',
      keyCheckpoints: [
        'Definicja i własności krzywej obojętności (zakaz przecinania = przechodniość!) oraz wzór i sens MRS = Kss = −ΔQy/ΔQx = Użk(x)/Użk(y).',
        'Relacja Użc i Użk oraz sformułowanie I prawa Gossena (malejąca użyteczność krańcowa).',
        'Równanie Dk = cxQx + cyQy, postać Qy = −(cx/cy)Qx + Dk/cy, instrukcja rysowania przez (0, Dk/cy) i (Dk/cx, 0) oraz wpływ zmian Dk, cx, cy na położenie i nachylenie.',
        'Geometryczny (styczność linii budżetowej z najwyższą krzywą obojętności) i algebraiczny (II prawo Gossena: Użk(x)/cx = Użk(y)/cy) warunek optimum E.',
      ],
    },
    formulas: [
      {
        id: 'f-1012-uzk-mrs',
        title: 'Użyteczność krańcowa oraz Krańcowa Stopa Substytucji (Slajdy 8, 12, 14)',
        latex:
          '\\text{Uż}_k = MU = \\frac{\\Delta \\text{Uż}_c}{\\Delta Q} = (\\text{Uż}_c)\', \\qquad MRS = K_{ss} = -\\frac{\\Delta Q_y}{\\Delta Q_x} = \\frac{\\text{Uż}_k(x)}{\\text{Uż}_k(y)}',
        plainReading:
          'Użyteczność krańcowa to przyrost użyteczności całkowitej na jednostkę dobra, a krańcowa stopa substytucji Kss (nachylenie krzywej obojętności) równa się ilorazowi użyteczności krańcowych dóbr X i Y.',
        symbols: [
          { symbol: '\\text{Uż}_c \\; (TU)', meaning: 'użyteczność całkowita (total utility)' },
          { symbol: '\\text{Uż}_k \\; (MU)', meaning: 'użyteczność krańcowa (marginal utility)' },
          { symbol: 'MRS \\; (K_{ss})', meaning: 'krańcowa stopa substytucji (marginal rate of substitution)' },
          { symbol: '\\Delta Q_x, \\Delta Q_y', meaning: 'zmiany ilości konsumowanych dóbr X i Y wzdłuż krzywej obojętności' },
        ],
      },
      {
        id: 'f-1012-budzet',
        title: 'Równanie budżetowe i postać kierunkowa linii ograniczenia budżetowego (Slajd 17)',
        latex:
          'D_k = c_x Q_x + c_y Q_y \\; (I = p_x Q_x + p_y Q_y) \\quad \\Longleftrightarrow \\quad Q_y = -\\frac{c_x}{c_y} Q_x + \\frac{D_k}{c_y}',
        plainReading:
          'Dochód konsumenta równa się sumie wydatków na dobra X i Y; prosta przecina oś Y w punkcie Dk/cy, oś X w punkcie Dk/cx i ma nachylenie −cx/cy.',
        symbols: [
          { symbol: 'D_k \\; (I)', meaning: 'dochód konsumenta przeznaczony na zakup dóbr X i Y' },
          { symbol: 'c_x, c_y \\; (p_x, p_y)', meaning: 'ceny jednostkowe dobra X oraz dobra Y' },
          { symbol: 'Q_x, Q_y', meaning: 'zakupione ilości dobra X (oś pozioma) oraz dobra Y (oś pionowa)' },
          { symbol: '-c_x / c_y', meaning: 'współczynnik kierunkowy (nachylenie) linii ograniczenia budżetowego' },
          { symbol: 'D_k / c_y, \\; D_k / c_x', meaning: 'punkty przecięcia linii budżetowej odpowiednio z osią pionową Y i poziomą X' },
        ],
      },
      {
        id: 'f-1012-gossen2',
        title: 'Warunek równowagi (optimum) konsumenta — II prawo Gossena (Slajd 24)',
        latex:
          'K_{ss} = \\frac{c_x}{c_y} \\quad \\Longleftrightarrow \\quad \\frac{\\text{Uż}_k(x)}{\\text{Uż}_k(y)} = \\frac{c_x}{c_y} \\quad \\Longleftrightarrow \\quad \\frac{\\text{Uż}_k(x)}{c_x} = \\frac{\\text{Uż}_k(y)}{c_y}',
        plainReading:
          'W punkcie optimum E stosunek użyteczności krańcowej do ceny jest identyczny dla każdego kupowanego dobra.',
        symbols: [
          { symbol: '\\text{Uż}_k(x) / c_x', meaning: 'użyteczność krańcowa przypadająca na 1 zł wydany na dobro X' },
          { symbol: '\\text{Uż}_k(y) / c_y', meaning: 'użyteczność krańcowa przypadająca na 1 zł wydany na dobro Y' },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Jak zmiany dochodu Dk i cen cx, cy wpływają na linię ograniczenia budżetowego (Slajdy 19–22)',
      headers: ['Zmiana parametru', 'Punkt na osi Y (Dk/cy)', 'Punkt na osi X (Dk/cx)', 'Nachylenie (−cx/cy) i ruch linii'],
      rows: [
        ['Wzrost dochodu (Dk ↑)', 'Rośnie (w górę)', 'Rośnie (w prawo)', 'Nachylenie BEZ ZMIAN — przesunięcie równoległe na zewnątrz'],
        ['Spadek dochodu (Dk ↓)', 'Maleje (w dół)', 'Maleje (w lewo)', 'Nachylenie BEZ ZMIAN — przesunięcie równoległe do wewnątrz'],
        ['Wzrost ceny dobra X (cx ↑)', 'Bez zmian (punkt kotwicy)', 'Maleje (w lewo)', 'Nachylenie ROŚNIE (co do modułu) — obrót do wewnątrz, linia bardziej stroma'],
        ['Spadek ceny dobra X (cx ↓)', 'Bez zmian (punkt kotwicy)', 'Rośnie (w prawo)', 'Nachylenie MALEJE (co do modułu) — obrót na zewnątrz, linia bardziej płaska'],
        ['Wzrost ceny dobra Y (cy ↑)', 'Maleje (w dół)', 'Bez zmian (punkt kotwicy)', 'Nachylenie MALEJE (co do modułu) — obrót do wewnątrz wokół punktu na osi X'],
        ['Spadek ceny dobra Y (cy ↓)', 'Rośnie (w górę)', 'Bez zmian (punkt kotwicy)', 'Nachylenie ROŚNIE (co do modułu) — obrót na zewnątrz wokół punktu na osi X'],
        ['2× wzrost Dk, cx oraz cy naraz', 'Bez zmian (2Dk / 2cy = Dk/cy)', 'Bez zmian (2Dk / 2cx = Dk/cx)', 'NIC SIĘ NIE ZMIENIA — linia budżetowa pozostaje identyczna!'],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'consumer',
        preset: 'budget-drawing',
        title: 'Rysowanie linii budżetowej Dk = cxQx + cyQy, zmiany położenia/nachylenia i punkt optimum E (Slajdy 17–24)',
        caption:
          'Prześledź wyznaczanie przecięć z osiami (0, Dk/cy) i (Dk/cx, 0), obroty i przesunięcia linii budżetowej oraz styczność z krzywą obojętności w punkcie E.',
        interactive: true,
      },
    ],
    examTraps: [
      'PUŁAPKA ZADANIA 4c ZE SLAJDU 22: Gdy dochód Dk oraz ceny obu dóbr cx i cy wzrosną dwukrotnie (np. inflacja 100% i podwyżka pensji 100%), linia ograniczenia budżetowego NIE przesuwa się w prawo — zostaje dokładnie w tym samym miejscu!',
      'PUŁAPKA INDEKSÓW W NACHYLENIU: Skoro Qy jest na osi pionowej, a Qx na poziomej, nachylenie linii budżetu to −cx/cy (cena X w liczniku, cena Y w mianowniku — nie odwrotnie!). Podobnie Kss = −ΔQy/ΔQx = Użk(x)/Użk(y)!',
      'Nie myl przecięcia z punktem optimum! Punkty, w których linia budżetowa PRZECINA niższą krzywą obojętności (punkty C i D na slajdzie 23), są osiągalne i wydają cały budżet, ale NIE są optymalne — optimum E leży wyłącznie w punkcie STYCZNOŚCI z najwyższą osiągalną krzywą!',
      'Dopóki Użk (MU) spada np. z 12 do 8, 5, 1, jest nadal DODATNIA, więc użyteczność całkowita Użc (TU) wciąż ROŚNIE — Użc zaczyna maleć dopiero wtedy, gdy Użk spadnie poniżej zera (Użk < 0)!',
    ],
    relatedTopicSlug: 'teoria-konsumenta',
    relatedSectionId: 'linia-ograniczenia-budzetowego',
    relatedExerciseIds: ['ex-lecture-consumer-tu-mu-mrs-s12-s15', 'ex-lecture-budget-line-s22', 'ex-bonus-gossen2'],
  },

  // =========================================================================
  // PUNKT 9: PRZEDSIĘBIORSTWO — PRODUKCJA, KOSZTY, OT vs OE, KD A MONOPOL
  // =========================================================================
  {
    id: 'pkt-9',
    number: 9,
    shortTitle: 'Przedsiębiorstwo: koszty, OT vs OE, KD a monopol',
    title: 'Przedsiębiorstwo: cel, krótkookresowa produkcja i prawo malejących przychodów, koszty, OT vs OE oraz konkurencja doskonała a monopol',
    officialVerbatim:
      'przedsiębiorstwo (czym jest? do czego dąży?, krótkookresowa teoria produkcji, prawo malejących przychodów / prawo malejącej produkcyjności krańcowej - kiedy działa, czynniki produkcji - stałe i zmienne, rodzaje kosztów - stałe (FC), zmienne (VC), całkowite (TC), przeciętne (ATC, AFC, AVC), krańcowy (MC); wykres, wzory; OE (MC = MR), OT (min ATC; MC = ATC), jak wyznacza się OE w warunkach konkurencji doskonałej i monopolu, czym charakteryzuje się monopol a czym konkurencja doskonała?)',
    sourceSlides: 'Wykład: wykład nt przedsiębiorstwa.pptx (slajdy 1–34, 49–85)',
    estimatedMinutes: 30,
    subQuestions: [
      {
        id: 'pkt-9-sq-1',
        question: 'Czym jest przedsiębiorstwo, do czego dąży i czym różni się zysk księgowy od ekonomicznego?',
        answer:
          'Przedsiębiorstwo to podmiot gospodarczy prowadzący działalność produkcyjną, handlową lub usługową w celach zarobkowych i na własny rachunek. W ujęciu klasycznym dąży do maksymalizacji zysku całkowitego: Π = TR − TC (Mankiw) / Zc = Uc − Kc (Milewski), gdzie utarg całkowity TR = p·Q (Uc), utarg przeciętny AR = TR/Q = p (Up), a utarg krańcowy MR = ΔTR/ΔQ (Uk).',
        bullets: [
          'Koszty księgowe — faktycznie poniesione i udokumentowane wydatki (surowce, płace, energia, paliwo, dzierżawa).',
          'Koszty alternatywne — utracone dochody, jakie własne czynniki produkcji właściciela przyniosłyby w najlepszym alternatywnym zastosowaniu (np. utracona pensja na etacie + utracony czynsz z wynajmu własnego lokalu, slajd 25).',
          'Koszty ekonomiczne = koszty księgowe + koszty alternatywne. Stąd: Zysk księgowy = przychody − koszty księgowe, a Zysk ekonomiczny = przychody − koszty ekonomiczne (rzeczywista miara opłacalności utrzymywania zasobów w firmie).',
        ],
      },
      {
        id: 'pkt-9-sq-2',
        question: 'Czym różnią się czynniki stałe od zmiennych w krótkookresowej teorii produkcji i KIEDY działa prawo malejących przychodów?',
        answer:
          'Funkcja produkcji Q = Pc = f(Nz, Nk, Np) wiąże wielkość produkcji z nakładami ziemi (Nz), kapitału (Nk / K) i pracy (Np / L). W KRÓTKIM OKRESIE co najmniej jeden czynnik produkcji jest stały (np. ziemia, budynki, park maszynowy — nie można ich szybko zwiększyć bez inwestycji), a pozostałe są zmienne (np. praca L — łatwo zwiększyć zatrudnienie). W DŁUGIM OKRESIE wszystkie czynniki produkcji (i wszystkie koszty) są zmienne.',
        bullets: [
          'Miary produkcji krótkookresowej (slajd 28): produkt całkowity Pc (Q), produkt przeciętny Pp = Pc/Np (AP = Q/L) oraz produkt krańcowy Pk = ΔPc/ΔNp (MP = ΔQ/ΔL).',
          'KIEDY działa prawo malejących przychodów (prawo malejącej produkcyjności krańcowej, slajdy 33 i 53)? (1) Działa WYŁĄCZNIE W KRÓTKIM OKRESIE, gdy przynajmniej jeden czynnik produkcji jest stały (w długim okresie NIE działa — tam działają efekty/korzyści skali!). (2) Na wykresie zaczyna działać od punktu a, w którym produkt krańcowy MP (Pk) osiąga swoje MAKSIMUM (odpowiada mu punkt przegięcia A krzywej Pc) — od tej chwili dalsze dokładanie czynnika zmiennego L daje coraz mniejsze przyrosty produkcji (MP spada).',
          'Pozostałe kluczowe punkty (slajd 33): w punkcie b krzywa MP przecina krzywą AP w jej maksimum; w punkcie C/c produkt krańcowy spada do zera (MP = 0), a produkt całkowity Q (Pc) osiąga MAKSIMUM; powyżej tego zatrudnienia MP < 0 i produkcja całkowita spada.',
        ],
      },
      {
        id: 'pkt-9-sq-3',
        question: 'Jakie rodzaje kosztów krótkookresowych wyróżniamy i jak przebiegają ich krzywe na wykresie?',
        answer:
          'W krótkim okresie koszty dzielimy na całkowite (TC, FC, VC / Kc, Ks, Kz) oraz jednostkowe i krańcowe (ATC, AFC, AVC, MC / Kp, Kps, Kpz, Kk). Ich wzajemny układ na wykresie podlega ścisłym regułom geometrycznym (slajdy 49–52, 67–68):',
        bullets: [
          'FC (Ks) — koszty stałe: nie zależą od wielkości produkcji Q (czynsz, dzierżawa, koszty administracji, amortyzacja; na wykresie pozioma prosta; dla Q = 0 zachodzi TC = FC).',
          'VC (Kz) — koszty zmienne: rosną wraz z rozmiarem produkcji Q (płace robotników, zużycie surowców i materiałów). Koszt całkowity TC = FC + VC (Kc = Ks + Kz).',
          'AFC = FC/Q (Kps) — stale maleje wraz ze wzrostem Q („rozrzucanie” kosztów stałych na więcej sztuk).',
          'AVC = VC/Q (Kpz) oraz ATC = TC/Q = AFC + AVC (Kp) — mają kształt litery U; krzywa ATC leży zawsze powyżej AVC (zbliżając się do niej przy dużym Q, bo AFC maleje).',
          'MC = ΔTC/ΔQ = ΔVC/ΔQ = (TC)′ (Kk) — koszt krańcowy (nie zależy od FC!). Najpierw opada do minimum, a potem rośnie (odbicie prawa malejących przychodów) i PRZECINA OD DOŁU najpierw krzywą AVC w jej minimum (punkt B: min AVC = cena zamknięcia cz / granica racjonalnych strat!), a następnie krzywą ATC w jej minimum (punkt C: min ATC = Optimum Technologiczne OT!).',
        ],
      },
      {
        id: 'pkt-9-sq-4',
        question: 'Czym różni się Optimum Technologiczne (OT) od Optimum Ekonomicznego (OE) i kiedy firma zamyka produkcję?',
        answer:
          'To dwa zupełnie różne punkty decyzyjne przedsiębiorstwa, których nie wolno utożsamiać na kolokwium (slajdy 52, 64, 67–68):',
        bullets: [
          'Optimum Technologiczne (OT) — wielkość produkcji, przy której przedsiębiorstwo ponosi NAJNIŻSZY KOSZT JEDNOSTKOWY (przeciętny): wyznacza je minimum krzywej ATC (min Kp), czyli punkt przecięcia MC = ATC (Kk = Kp).',
          'Optimum Ekonomiczne (OE) — wielkość produkcji, przy której przedsiębiorstwo MAKSYMALIZUJE ZYSK CAŁKOWITY Π (Zc) lub MINIMALIZUJE STRATĘ: wyznacza je zrównanie utargu krańcowego z kosztem krańcowym MR = MC (Uk = Kk). Dopóki MR > MC, zwiększanie produkcji podnosi zysk; gdy MR < MC, ostatnie sztuki obniżają zysk.',
          'Granica racjonalnych strat / Cena zamknięcia (cz = min AVC = min Kpz) — jeśli p > ATC, firma osiąga zysk (Π > 0); jeśli p = ATC, wychodzi na zero (Π = 0); jeśli min AVC < p < ATC, firma ponosi stratę, ale w krótkim okresie KONTYNUUJE produkcję, bo utarg pokrywa całe koszty zmienne VC i część kosztów stałych FC! Dopiero przy p ≤ min AVC (cz) produkcję należy przerwać.',
        ],
      },
      {
        id: 'pkt-9-sq-5',
        question: 'Jak wyznacza się OE w konkurencji doskonałej, a jak w monopolu, i czym różnią się te dwie struktury?',
        answer:
          'Obie struktury stosują tę samą regułę MR = MC (Uk = Kk), lecz z powodu odmiennej krzywej popytu wyznaczenie ceny i ilości wygląda inaczej (slajdy 69–82):',
        bullets: [
          'Wyznaczanie OE w konkurencji doskonałej: wielu drobnych producentów identycznego (homogenicznego) dobra, pełna swoboda wejścia, firma jest CENOBIORCĄ (brak wpływu na cenę, pozioma krzywa popytu firmy o |Edp| = ∞). Każda sztuka sprzedaje się po tej samej cenie rynkowej, więc p = AR = MR (c = Up = Uk). Optimum Ekonomiczne wyznacza bezpośrednio przecięcie rosnącej krzywej MC z poziomą prostą ceny: MC = MR = p! W długim okresie swoboda wejścia sprowadza cenę do p = min DKp (LRATC), dając zerowy zysk ekonomiczny.',
          'Wyznaczanie OE w monopolu: jeden producent unikalnego dobra bez substytutów, silne bariery wejścia (patenty, koncesje, kapitał, zasoby, a w gałęziach sieciowych — wodociągi, energetyka — monopol naturalny), firma jest CENODAWCĄ. Krzywa popytu D (p = AR) opada, więc aby sprzedać więcej, monopolista musi obniżać cenę i krzywa utargu krańcowego leży poniżej popytu: MR < p = AR (gdy MR = 0, TR osiąga maksimum!). OE wyznaczamy w 2 KROKACH: (1) z przecięcia MR = MC (Uk = Kk) odczytujemy ilość monopolową Qm; (2) z Qm prowadzimy linię pionowo W GÓRĘ do krzywej popytu D (p = AR) i odczytujemy cenę monopolową pm!',
          'Porównanie wyników rynkowych (slajd 79): monopol w porównaniu z konkurencją doskonałą ustala NIŻSZĄ produkcję (Qm < Qkd, np. 25 < 50) oraz WYŻSZĄ cenę (pm > pkd, np. 15 > 12), generując społeczną stratę dobrobytu (DWL) i często stosując dyskryminację cenową.',
        ],
      },
    ],
    openAnswerModel: {
      prompt:
        'Omów krótkookresową teorię produkcji (czynniki stałe i zmienne, kiedy działa prawo malejących przychodów), rodzaje kosztów krótkookresowych, różnicę między OT i OE oraz sposób wyznaczania OE i cechy konkurencji doskonałej oraz monopolu.',
      answer:
        'Przedsiębiorstwo to samodzielny podmiot prowadzący działalność w celu maksymalizacji zysku całkowitego Π = TR − TC (Zc = Uc − Kc). W krótkim okresie co najmniej jeden czynnik produkcji jest stały (kapitał Nk, ziemia Nz), a pozostałe są zmienne (praca Np / L). Wyłącznie w krótkim okresie działa prawo malejących przychodów (malejącej produkcyjności krańcowej): od momentu osiągnięcia maksimum przez produkt krańcowy MP = ΔQ/ΔL (Pk) dalsze zwiększanie nakładu pracy przy stałym kapitale daje coraz mniejsze przyrosty produkcji całkowitej Pc (Q). Koszty krótkookresowe obejmują koszty stałe FC (Ks), zmienne VC (Kz) i całkowite TC = FC + VC (Kc), a w ujęciu jednostkowym: malejący AFC = FC/Q (Kps), U-kształtne AVC = VC/Q (Kpz) i ATC = TC/Q = AFC + AVC (Kp) oraz koszt krańcowy MC = ΔTC/ΔQ = ΔVC/ΔQ (Kk), który przecina od dołu minima AVC (cena zamknięcia cz = min AVC) oraz ATC. Optimum Technologiczne (OT) oznacza najniższy koszt jednostkowy i leży w minimum ATC (MC = ATC), natomiast Optimum Ekonomiczne (OE) maksymalizuje zysk całkowity (lub minimalizuje stratę) przy warunku MR = MC (Uk = Kk). W konkurencji doskonałej działa wielu producentów dobra homogenicznego bez barier wejścia; firma jest cenobiorcą (pozioma krzywa popytu, |Edp| = ∞, p = AR = MR), więc OE wyznacza warunek MC = MR = p. W monopolu działa jeden dostawca dobra bez substytutów chroniony barierami wejścia (cenodawca); popyt D opada i MR < p = AR, więc ilość Qm wyznacza przecięcie MR = MC, a cenę monopolową pm odczytuje się pionowo w górę z krzywej popytu D — w rezultacie Qm < Qkd oraz pm > pkd.',
      keyCheckpoints: [
        'Cel firmy (Π = TR − TC / Zc = Uc − Kc), podział czynników na stałe i zmienne oraz dokładny warunek działania prawa malejących przychodów (tylko okres krótki, od maksimum MP / Pk).',
        'Wzory i przebieg wszystkich 7 kategorii kosztów krótkookresowych (FC/Ks, VC/Kz, TC/Kc, AFC/Kps, AVC/Kpz, ATC/Kp, MC/Kk) wraz z ceną zamknięcia cz = min AVC.',
        'Precyzyjne odróżnienie OT (min ATC, MC = ATC — najniższy koszt jednostkowy) od OE (MR = MC — maks. zysk całkowity / min. strata).',
        'Kontrast wyznaczania OE i cech strukturalnych: konkurencja doskonała (cenobiorca, p = AR = MR, MC = p) vs monopol (cenodawca, MR < p, ilość z MR = MC i cena z krzywej D → Qm < Qkd, pm > pkd).',
      ],
    },
    formulas: [
      {
        id: 'f-1012-produkcja',
        title: 'Krótkookresowa funkcja produkcji: produkt przeciętny i krańcowy (Slajdy 26–28)',
        latex:
          'Q = P_c = f(N_z, N_k, N_p), \\qquad AP = P_p = \\frac{Q}{L} = \\frac{P_c}{N_p}, \\qquad MP = P_k = \\frac{\\Delta Q}{\\Delta L} = \\frac{\\Delta P_c}{\\Delta N_p}',
        plainReading:
          'Produkt przeciętny to produkcja przypadająca na 1 pracownika, a produkt krańcowy to przyrost produkcji całkowitej dzięki zatrudnieniu kolejnego pracownika.',
        symbols: [
          { symbol: 'P_c \\; (Q)', meaning: 'produkt całkowity (total product)' },
          { symbol: 'N_z, N_k, N_p \\; (L)', meaning: 'nakłady ziemi, kapitału (stałe w kr. okresie) oraz pracy (czynnik zmienny)' },
          { symbol: 'P_p \\; (AP)', meaning: 'produkt przeciętny czynnika zmiennego' },
          { symbol: 'P_k \\; (MP)', meaning: 'produkt krańcowy czynnika zmiennego (od jego max działa prawo malejących przychodów)' },
        ],
      },
      {
        id: 'f-1012-koszty',
        title: 'Koszty przedsiębiorstwa w krótkim okresie — notacja anglosaska i polska (Slajdy 49, 51)',
        latex:
          'TC = FC + VC \\; (K_c = K_s + K_z), \\qquad ATC = \\frac{TC}{Q} = AFC + AVC \\; (K_p = K_{ps} + K_{pz}) \\\\[6pt] AFC = \\frac{FC}{Q} \\; (K_{ps}), \\quad AVC = \\frac{VC}{Q} \\; (K_{pz}), \\quad MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{\\Delta VC}{\\Delta Q} = (TC)\' \\; (K_k)',
        plainReading:
          'Koszt całkowity to suma stałego i zmiennego; dzieląc przez Q dostajemy koszty przeciętne, a koszt krańcowy MC (Kk) to przyrost TC (lub VC) na jednostkę przyrostu produkcji.',
        symbols: [
          { symbol: 'TC, FC, VC \\; (K_c, K_s, K_z)', meaning: 'koszt całkowity, koszt stały oraz koszt zmienny' },
          { symbol: 'ATC \\; (K_p)', meaning: 'koszt przeciętny całkowity / jednostkowy (min ATC = OT)' },
          { symbol: 'AFC \\; (K_{ps})', meaning: 'koszt przeciętny stały (stale maleje ze wzrostem Q)' },
          { symbol: 'AVC \\; (K_{pz})', meaning: 'koszt przeciętny zmienny (min AVC = cena zamknięcia cz)' },
          { symbol: 'MC \\; (K_k)', meaning: 'koszt krańcowy — pochodna kosztu całkowitego (nie zależy od FC!)' },
        ],
      },
      {
        id: 'f-1012-utarg-zysk-ot-oe',
        title: 'Utargi, zysk oraz warunki OT, OE i ceny zamknięcia (Slajdy 52, 64–77)',
        latex:
          'TR = p \\cdot Q \\; (U_c), \\quad AR = \\frac{TR}{Q} = p \\; (U_p), \\quad MR = \\frac{\\Delta TR}{\\Delta Q} \\; (U_k) \\\\[6pt] \\Pi = TR - TC = (p - ATC)Q \\; (Z_c), \\qquad A\\Pi = \\frac{\\Pi}{Q} = p - ATC \\; (Z_j = U_p - K_p) \\\\[6pt] \\text{OT: } \\min ATC \\; (MC = ATC), \\qquad \\text{OE: } MR = MC \\; (U_k = K_k), \\qquad c_z = \\min AVC',
        plainReading:
          'Optimum Technologiczne minimalizuje koszt jednostkowy (MC = ATC), Optimum Ekonomiczne maksymalizuje zysk całkowity (MR = MC), a cena zamknięcia to minimum AVC.',
        symbols: [
          { symbol: 'TR, AR, MR \\; (U_c, U_p, U_k)', meaning: 'utarg całkowity, przeciętny (= cena p) oraz krańcowy' },
          { symbol: '\\Pi, A\\Pi \\; (Z_c, Z_j)', meaning: 'zysk całkowity oraz zysk jednostkowy (przeciętny)' },
          { symbol: '\\text{KD: } p = AR = MR', meaning: 'w konkurencji doskonałej warunek OE przechodzi w MC = p' },
          { symbol: '\\text{Monopol: } MR < p = AR', meaning: 'w monopolu Qm z MR = MC, a cena pm w górę z krzywej popytu D' },
        ],
      },
    ],
    comparisonTable: {
      caption: 'Pełne porównanie: Konkurencja doskonała vs Monopol (Slajdy 63, 69–82)',
      headers: ['Cecha / Kryterium', 'Konkurencja doskonała (rynek doskonały)', 'Monopol czysty'],
      rows: [
        ['Liczba producentów', 'Wielu drobnych producentów (rozproszenie podaży)', 'Jeden producent (jedyny dostawca na rynku = cała gałąź)'],
        ['Charakter produktu i substytuty', 'Produkt jednorodny (homogeniczny), doskonałe substytuty u rywali', 'Produkt unikalny — brak bliskich substytutów'],
        ['Bariery wejścia na rynek', 'Brak — pełna swoboda wejścia i wyjścia z branży', 'Bardzo silne (patenty, koncesje, ogromny kapitał, dostęp do zasobów)'],
        ['Wpływ pojedynczej firmy na cenę', 'Żaden — firma jest CENOBIORCĄ (przyjmuje cenę z rynku)', 'Znaczny — monopolista jest CENODAWCĄ (dyktuje cenę lub ilość)'],
        ['Krzywa popytu na produkt firmy', 'Pozioma linia prosta na wysokości ceny rynkowej (|Edp| = ∞)', 'Opadająca krzywa popytu rynkowego D'],
        ['Relacja ceny p do utargu krańcowego MR', 'p = AR = MR (Up = Uk = const)', 'MR < p = AR (krzywa MR leży poniżej krzywej popytu D)'],
        ['Sposób wyznaczania Optimum Ekonomicznego (OE)', 'Przecięcie rosnącej MC z poziomą ceną: MC = MR = p', 'Krok 1: ilość Qm z przecięcia MR = MC; Krok 2: cena pm w górę z krzywej D'],
        ['Poziom produkcji i ceny (porównanie OE)', 'Wyższa produkcja i niższa cena (Qkd > Qm, pkd < pm)', 'Niższa produkcja i wyższa cena (Qm < Qkd, pm > pkd) + strata społeczna DWL'],
        ['Zysk ekonomiczny w długim okresie', 'Zerowy (p = min DKp / LRATC wskutek wejścia nowych firm)', 'Może utrzymywać trwały dodatni zysk nadzwyczajny dzięki barierom wejścia'],
        ['Przykłady z wykładu', 'Nieprzetworzone produkty rolne (pszenica, owoce, warzywa)', 'Monopole państwowe, sieci przesyłowe (wodociągi, energetyka — monopol naturalny)'],
      ],
      highlightFirstColumn: true,
    },
    graphs: [
      {
        type: 'production',
        preset: 'short-run',
        title: 'Krótkookresowa produkcja: Pc (Q), Pp (AP), Pk (MP) i prawo malejących przychodów (Slajdy 30–33)',
        caption:
          'Zbadaj punkt a/A (maksimum MP — start prawa malejących przychodów), punkt b (MP przecina AP w maksimum) oraz punkt C/c (MP = 0, maksimum Q).',
        interactive: true,
      },
      {
        type: 'cost-curves',
        preset: 'ot-vs-oe',
        title: 'Krzywe kosztów krótkookresowych: OT (min ATC), OE (MC = MR) i cena zamknięcia cz (Slajdy 52, 68, 71)',
        caption:
          'Zobacz na jednym wykresie różnicę między najniższym kosztem jednostkowym (OT) a maksymalizacją zysku całkowitego (OE) oraz strefę racjonalnych strat powyżej min AVC.',
        interactive: true,
      },
      {
        type: 'market-structures-compare',
        preset: 'kd-vs-monopol',
        title: 'Porównanie wyznaczania OE w konkurencji doskonałej i w monopolu (Slajdy 71, 76, 79)',
        caption:
          'W konkurencji doskonałej p = MR = MC (Qkd = 50, pkd = 12), a w monopolu ilość Qm = 25 wyznacza MR = MC, lecz cenę pm = 15 odczytujemy wyżej z krzywej popytu D.',
        interactive: true,
      },
    ],
    examTraps: [
      'NAJWAŻNIEJSZA PUŁAPKA W MONOPOLU: Po znalezieniu ilości monopolowej Qm z warunku MR = MC NIGDY nie odczytuj ceny monopolowej z poziomu MR = MC! Jedź z Qm pionowo W GÓRĘ do krzywej popytu D (p = AR = Uc/Q) — np. w zadaniu ze slajdu 80 dla Qm = 40 wartość MR = MC wynosi 90, ale cena monopolowa to pm = 130 − 0,5·40 = 110!',
      'PUŁAPKA OT vs OE: Optimum Technologiczne (min ATC, najniższy koszt na sztukę) NIE oznacza maksymalnego zysku całkowitego! Gdy cena p przewyższa min ATC, firmie opłaca się produkować WIĘCEJ niż w OT — aż do punktu OE, gdzie MC zrówna się z MR.',
      'PUŁAPKA PRAWA MALEJĄCYCH PRZYCHODÓW: (1) Prawo to działa TYLKO w krótkim okresie (w długim nie działa!). (2) Zaczyna działać już od MAKSIMUM produktu krańcowego MP (gdy Q nadal rośnie, tylko wolniej), a NIE dopiero wtedy, gdy produkcja całkowita Q zaczyna spadać!',
      'PUŁAPKA ZAMKNIĘCIA FIRMY: Strata (p < ATC) w krótkim okresie NIE oznacza automatycznego przerwania produkcji! Dopóki p > min AVC (powyżej ceny zamknięcia cz), firma produkuje dalej, bo pokrywa koszty zmienne VC i część stałych FC. Ponadto pamiętaj, że bez krzywej ATC (lub FC) na wykresie monopolu nie da się obliczyć zysku Π!',
    ],
    relatedTopicSlug: 'przedsiebiorstwo-i-koszty',
    relatedSectionId: 'koszty-krotkookresowe',
    relatedExerciseIds: [
      'ex-lecture-accounting-vs-economic-profit-s25',
      'ex-lecture-short-run-production-s30',
      'ex-bonus-perfect-comp',
      'ex-lecture-monopoly-vs-kd-s78-s81',
      'ex-monopoly-q180',
    ],
  },
];
