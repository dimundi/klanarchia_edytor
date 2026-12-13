# TODO i ramowy plan

Stan: 2026-11-11. Jedna lista zadań projektu; szczegóły wymagań pozostają w dokumentach modułów. Kolejność poniżej jest propozycją do dopracowania, bez ustalonych terminów. Uzgodniony kierunek: najpierw narzędzia wewnętrzne do talentów i kart, potem część dla użytkowników.

## Już działa lokalnie

- Edytor React we wtyczce WordPressa, menu, Witaj i pełny ekran; dostęp administratora.
- Szablony talentów z zapisem wersji w bazie, dwa warianty graficzne, wspólne style i kolory oraz pozycjonowany numer wersji talentu w podglądzie/PDF.
- Grupy/podgrupy, biblioteka, tworzenie i edycja talentu, zapis/otwieranie, historia kto/kiedy/co oraz liczniki talentów. Stałe kody XXXX-XXXX i oznaczenia wersji z datą oraz licznikiem dziennym.
- Oznaczenia tekstu mechaniki, symbole, koszt, użycia, ograniczenie dostępności i indywidualne odstępy liter/interlinia.
- Własne fonty Linux Libertine, wspólne dzielenie PL/EN-US i gotowy skład SVG; ostrzeganie o przepełnieniu.
- Bezpośredni eksport pojedynczej karty do PDF z edytora talentu i kreatora szablonu. Obecny PDF zawiera tekst jako krzywe; na razie tak zostaje.

Działające fundamenty nie oznaczają ukończenia całych modułów. Zaimportowano 228 promocyjnych Darów ze starego edytora oraz [81 talentów archetypów, 36 frakcji, 19 podstawowych Darów i 59 talentów ogólnych z PDF](Import%20talentów%20z%20PDF.md); brak wdrożenia na produkcję.

Zapisane raporty błędów talentów i oznaczenia na liście: [Błędy talentów](Błędy%20talentów.md).

## Proponowana kolejność

| Etap | Cel | Kiedy uznajemy za gotowy |
| --- | --- | --- |
| 1. Redakcja talentów | Wygodnie przeglądać, poprawiać i porównywać wiele talentów. | Sprawdzony przebieg biblioteka → edycja → zapis → powrót oraz uzgodnione przeglądanie i działania zbiorcze. |
| 2. Dane i import | Dokończyć decyzje bazy i bezpiecznie przenieść wybrane materiały. | Zatwierdzone mapowanie, próbny import z raportem i kontrolą powtórzeń; źródło bez zmian. |
| 3. Zestawy i arkusze | Układać wybrane talenty w arkusze do eksportu. | Uzgodnione cechy arkusza i model danych, poprawny podgląd i eksport wielu kart. |
| 4. Szablony kart postaci | Przygotować wewnętrzne narzędzie projektowania kart. | Uzgodnione pola, wersjonowane szablony, zapis i podgląd/eksport. |
| 5. Część użytkownika | Udostępnić tworzenie postaci i korzystanie z talentów. | Przetestowane konta, własne zapisy, dostęp publiczny i specjalne prawa; gotowość do osobnego wdrożenia. |

### 1. Redakcja talentów — najbliższy etap

- [ ] T-01 Działa ekran Narzędzia po wejściu w Talenty, bez automatycznego wyboru grupy, oraz raport identycznych/podobnych nazw. Doprecyzować pozostałe narzędzia i miejsce Utwórz talent; obecne umiejscowienie pozostaje do poprawy.
- [ ] T-02 Działają kafelki w sekcjach według podgrup oraz otwieranie całym kafelkiem. Kafelki renderowane leniwie, z pamięcią podglądów. Działa osobne narzędzie wyszukiwania po tytule/kodzie i opcjonalnie treści, z filtrami grup/podgrup i paginacją. Doprecyzować pozostałe przeglądanie dużej liczby talentów: zbiorcze liczniki, filtrowanie po statusach/kodach błędów i sortowanie. Nie przywracać Całej biblioteki bez ustalenia jej roli.
- [x] T-03 Checkboxy grup, podgrup i talentów w trybie zaznaczania; wspólny wybór w drzewie, liście, kafelkach i wyszukiwaniu, stany częściowe i licznik. Zapis SET-ów oraz eksport nadal w A-01/A-03. [Eksport talentów](Eksport%20talentów.md).
- [ ] T-04 Zaprojektować porównywanie i weryfikację talentów oraz wygodne przechodzenie między edycjami z zachowaniem kontekstu biblioteki.
- [x] T-05 Symbol kosztu w mechanice: [ikona-kosztu: koszt], przycisk wstawiania, pojedynczy element składu, lista/kafelki/PDF i walidacja. Odświeżono raporty trzech importowanych talentów bez zmiany treści.
- [ ] T-07 Wydzielić archiwum talentów o statusie delete: ukrycie w zwykłej bibliotece, przegląd wycofanych i przywracanie; statusy i historia zmian już działają.
- [ ] T-06 Wrócić do zgłoszonych poprawek ramki i ikony kosztu. Zachować wariant Oryginalny i Tuszowy oraz możliwość powrotu do wcześniejszych grafik.

- [ ] T-08 Zakres 0–10 i jeden opcjonalny koszt frakcyjny już działają. Ustalić obsługę dalszych równoległych kosztów na jednej karcie, dwóch symboli zagrywki, dwóch pól użyć i dodatkowych znaków graficznych ze źródłowych talentów ogólnych oraz Krwi lodowej zmarzliny. Przypadki zachowane w historii importu i błędach źródła; bez automatycznej zmiany modelu podczas importu.

Wynik etapu: zatwierdzony podstawowy sposób pracy redakcyjnej na wielu talentach, nie tylko edycja pojedynczej karty. Rozbudowę eksportu zaznaczenia połączyć z etapem arkuszy.

### 2. Dane i import

- [ ] D-01 Dokończyć projekt bazy pod uzgodnione filtry, publikację, talenty prywatne/ograniczone i prawa do edycji. Ocenić, które parametry obecnego dokumentu ustawień wymagają osobnych kolumn oraz indeksów.
- [ ] D-02 Ustalić obieg treści PL/EN: brak tłumaczenia, gotowość do publikacji i odpowiedzialność za zatwierdzanie. Nie utożsamiać angielskiego interfejsu z gotowymi tłumaczeniami materiałów.
- [ ] D-03 Częściowo wykonane: 228 promocyjnych Darów Ciemności przeniesione z zachowaniem kodów. Ustalić pozostały zakres kopiowania ze starego projektu: talenty, grupy, szablony i powiązania. Zachować nadane wcześniej kody wysyłkowe XXXX-XXXX i sprawdzić ich konflikty. Bez automatycznego przenoszenia wszystkich dawnych funkcji/danych.
- [x] D-04 Pierwszy uzgodniony import: manifest 81 talentów archetypów z PDF, mapowanie podgrup/UUID, próba z wycofaniem i raport błędów. [Wynik i kopia](Import%20talentów%20z%20PDF.md). Kolejne źródła wymagają osobnego zakresu.
- [x] D-05 Zapisano zatwierdzony zakres PDF: 81 talentów, po 9 w podgrupie, historia Import z PDF i raporty błędów. Dotychczasowe talenty zastąpiono na wyraźne polecenie po kopii bazy. Kolejne importy osobno; stary projekt pozostaje 1:1.

- [x] D-06 Dopisano drugą partię PDF: 36 talentów frakcji, nowa grupa z 4 podgrupami, po 9 talentów, koszty/użycia/formatowanie i historia importu; pominięte strony 10/20/30/40. Poprzednie 82 talenty zachowane. [Raport](Import%20talentów%20z%20PDF.md).

- [x] D-07 Przeniesiono 228 promocyjnych Darów Ciemności do promki → Zbiórka - Dary Ciemności, szablon Dary Ciemności, wszystkie dotychczasowe kody zachowane. [Raport](Import%20Darów%20Ciemności.md).

- [x] D-08 Import PDF: 19 podstawowych Darów Ciemności i 59 talentów ogólnych, z pominięciem pustych kart, historią, mapowaniem i raportami ograniczeń. [Raport](Import%20talentów%20z%20PDF.md).

- [x] D-09 Import 14 talentów Krwi lodowej zmarzliny do 5 podgrup, automatyczne przypisanie 4 Darów do szablonu Dary Ciemności, historia i raporty nieobsługiwanych liczników. [Raport](Import%20talentów%20z%20PDF.md).

### 3. Zestawy talentów i arkusze

- [x] A-01 Zapis i otwieranie SET-ów, wspólne okno dla zaznaczenia i bazy, zmiana kolejności strzałkami/przeciąganiem, kontrola konfliktów. [Specyfikacja](Eksport%20talentów.md).
- [ ] A-04 Ustalić zapisywanie konfiguracji eksportu wraz z SET-em lub jako oddzielnego presetu.
- [x] A-02 Utworzono tabele SET-ów i uporządkowanych pozycji. Parametry arkuszy pozostają w A-03/A-04.
- [ ] A-03 Działa podgląd i PDF SET-u na A4 RGB, ramka/ID oraz zachowana kolejność. Pozostają naklejki, CMYK i dalsza kontrola arkuszy. Docelowo: hardkodowane układy A4 oraz A4 na naklejki, opcje ramki, ID i RGB/CMYK. Zachować kolejność SET-u; ustalić geometrię arkuszy i obsługę CMYK. Uwzględnić łączenie ramek bez odstępów i kontrolę przepełnień.

### 4. Karty postaci

Zakres potwierdzony 29.11.2026: [[Model kart postaci]].

- [ ] K-01 Dopracować typy placeholderów, ich znaczenie mechaniczne niezależne od grafiki, powiązania z bazami i zakres trzech narzędzi; uwzględnić późniejsze odwzorowanie pól i wartości w Roll20. Szablon jest neutralny, bez wyboru frakcji/archetypu. Pozycje i relacje są własnością szablonu, znaczenie mechaniczne wspólne.
- [ ] K-02 Zaprojektować zapis szablonów, globalnych kart i własnych kopii oraz wpływ aktualizacji. Bez automatycznej migracji istniejących dokumentów.
- [ ] K-03 Działa kreator z wymaganą nazwą, menu Dodaj komponent, warstwami-pojemnikami i właściwościami zaznaczenia. Grafika, Żar, tekst, miejsce na talent, obszar aspektów i język; ID, powiązania, przenoszenie, zapis/odczyt. Działają warianty dowolnych komponentów oraz dodawanie/zwarcie talentów bez odstępów. Dalsze dopracowanie obsługi i pozostałych pól z użytkownikiem. Zastosować wspólny obszar checkbox + nazwa również dla języków, zgodnie z ustaleniem; obecnie akapitowy skład działa dla aspektów. [[Kreator szablonu karty postaci]].
- [x] K-07 Usunięto dwa poprzednie kreatory, ich API, 2 rekordy szablonów, 10 wersji, 5 tabel relacji i opcję schematu po kopii. Wszystkie zachowane dane edytora zgodne z sumami kontrolnymi. [[Zapis szablonu karty frakcji]].
- [x] K-09 Prywatny trwały katalog poza publicznym WWW i biblioteką Mediów. Metadane w sheet_assets, autoryzowane pobieranie bez publicznego cache. Audyt przed zmianą: brak zapisanych szablonów/grafik do przeniesienia. Sprawdzono oryginalne bajty, jakość i odmowę dostępu z zewnątrz. Bez dodatkowych blokad kasowania. [[Kreator szablonu karty postaci]].
- [ ] K-08 Pierwszy etap globalnego edytora działa lokalnie: wybór szablonu, nazwa/opis/ikonka, frakcja/archetyp, aspekty i Żar, tekst, zapis i wersje. Działa opcjonalne automatyczne uzupełnianie aspektów i talentów frakcji. Pozostaje ręczne wstawianie/zamiana/modyfikowanie talentów, pełne obszary języków i dopracowanie wpływu zmian szablonu. [[Edytor kart postaci]].
- [ ] K-04 Zaprojektować i wdrożyć edytowalne bazy aspektów i języków w WordPressie w sekcji Projektowanie. Menu Bazy i osobny pusty Słownik już dodano lokalnie. Aspekty frakcji mają zapis, edycję i import 34 wpisów PL z PDF; baza języków działa lokalnie: 7 wpisów z PDF, edycja i relacje z frakcjami. [[Baza języków]]. Pozostaje uzgodnienie tłumaczeń i integracji oznaczeń. [[Aspekty frakcji]]. Talenty pozostają w obecnym miejscu. [[Bazy aspektów i języków]].
- [ ] K-05 Działa odczyt aspektów z całej biblioteki talentów, lista źródeł, wyszukiwanie po nazwie i sortowanie. Pozostają języki, podobieństwa, filtry grup i zapis indeksu/powiązań, jeśli zatwierdzony. Najpierw ustalić reguły nazw, PL/EN, zatwierdzania i zmian nazw z zachowaniem historii.
- [ ] K-06 Zaprojektować ujednolicenie zależności frakcji, talentów, aspektów i szablonów do celów pracy i analizy. Bazy języków i aspektów frakcji mają stałe ID oraz relacje do wspólnej tabeli frakcji. Dotychczasowe odwołania w talentach pozostają bez zmian. Migracja wymaga osobnego zakresu.

### 5. Część użytkownika i przygotowanie udostępnienia

- [ ] U-01 Moje postacie: bezpośredni wybór predefiniowanej karty, wypełnianie i druk A4. Zapis własnych kart odłożony, docelowo tylko dla zalogowanych; kod i dane zachowane. Pozostaje praca anonimowa, Moje talenty i historia użytkownika. [[Moje postacie]].
- [ ] U-02 Wdrożyć specjalne uprawnienia WordPressa bez wymagania pełnej roli administratora. Każda chroniona operacja sprawdza prawa na serwerze.
- [ ] U-03 Działa katalog predefiniowanych kart, wypełnianie bez zapisu, druk A4, checkboxy/pola karty i modyfikacja treści przypisanych talentów i dostępność oznaczana checksem w heksie (panel/podgląd/wydruk). Zapis odłożony. Pozostaje dalsze uzupełnianie: checkboxy, wstawianie/zamiana/modyfikowanie talentów i obsługa ich pól interaktywnych bez nadpisywania wzorca i baz. Działa eksport A4 z interaktywnymi checkboxami. Pozostaje rozszerzenie pól PDF, dalsza powtarzalność eksportu i docelowy Roll20. [[Model kart postaci]].
- [ ] U-04 Sprawdzić brak dostępu do cudzych danych, działanie PL/EN, interfejs mobilny i współpracę ze stroną WordPressa.
- [ ] U-05 Przygotować migracje, kopię i procedurę wdrożenia. Produkcja dopiero na wyraźne polecenie użytkownika.

## Na później — bez przypisanego terminu

- [ ] U-06 Dodać edytor własnych talentów klienta i możliwość wstawiania ich do własnych kart.

- [ ] L-01 Słownik terminów Klanarchii: ręczne dodawanie hasła podczas pracy nad talentem, definicja, poprawna pisownia, odmiany/wielkie litery, kategoria i opcjonalny odpowiednik EN. Wspólny dla talentów, podręcznika i przyszłego asystenta.
- [ ] L-02 Własne wyjątki dzielenia wyrazów PL/EN i sposób ich edycji; osobne od słownika znaczeń terminów.
- [ ] L-03 Asystent Klanarchii dla wybranych użytkowników: pomoc przy talentach oraz korekta podręcznika (ortografia, gramatyka, interpunkcja, styl, spójność terminologii i zapisów zasad). Zatwierdzone materiały, słownik, zasady redakcyjne i wzorce wersjonowane jako wspólna wiedza. Sugestie do porównania i zatwierdzenia, oryginał zachowany; bez samodzielnej zmiany mechaniki. Integracja API z kluczem na serwerze, kontrolą uprawnień i limitami. Model, koszty i praca nad rozdziałami do ustalenia. Zatwierdzanie odpowiedzi nie uczy automatycznie modelu; historia tej rozmowy nie jest automatycznie dostępna asystentowi.
- [ ] L-04 PDF z tekstem do zaznaczania/wyszukiwania i osadzonymi fontami, z zachowaniem gotowych pozycji liter. Pomysł odłożony decyzją użytkownika; nie zastępuje obecnego eksportu w krzywych na tym etapie.
- [ ] L-05 Grafika jako tło karty zamiast samego koloru — doprecyzować przy rozwoju wyglądu szablonów.

## Jak utrzymujemy listę

- Tu zapisujemy stan i kolejność zadań. Dokumenty modułów zawierają szczegóły, PROJEKT.md decyzje/stan, AI.md wyłącznie wykonane zmiany i weryfikację.
- Nowy pomysł trafia najpierw do Na później. Nie staje się automatycznie wymaganiem bieżącego etapu.
- Po wykonaniu oznaczamy zadanie i odsyłamy do opisu rozwiązania; nie przepisujemy tej samej listy do innych dokumentów.
- Kolejny konkretny krok proponowany do wspólnego omówienia: T-01/T-02, czyli sposób pracy w bibliotece talentów. Ten plan nie zleca jeszcze implementacji kolejnych funkcji.

- Temat dodatkowego edytowalnego pola języków w PDF odłożony przez użytkownika. Pozostaje eksport bieżącego składu; nie wdrażać dodatkowego pola bez wznowienia tematu.

- [x] Katalogi kart: dwie okładki, pojedyncze przypisanie karty, osobna pozycja Karty postaci, gotowe PDF-y i komplety ZIP oraz przejście do uzupełniania. [[Katalogi kart postaci]].
- [ ] Rozwinąć zarządzanie katalogami o tworzenie kolejnych i edycję okładek, gdy użytkownik zleci ten etap.

- [ ] Odblokowywanie talentów ekskluzywnych na koncie użytkownika przez posiadane kody. Dopiero po przypisaniu do konta mają być dostępne przy wstawianiu Darów Ciemności. Na razie wykluczone z wyboru.

- [x] 2026-12-06: lokalne poprawki menu Projektowania, wybór kart i statusów przed przygotowaniem PDF oraz anulowanie kolejki. Odbiór przeglądarkowy z atrapą API i build przeszły; PROD bez zmian.

- [x] 2026-12-06: lokalny mobilny widok Twojej przestrzeni: podgląd pierwszy, automatyczne dopasowanie, akcje pod kartą i bezpośrednia edycja liczb na podglądzie. Test 320/390 px i desktop przeszedł.

- [x] 2026-12-06: lokalnie rodzaj Karta Klanarchii, osobna sekcja katalogu i pusty szablon Klanarchia.

- [x] 2026-12-06: grupy pochodzenia w menu Dodaj komponent i nazwa Talenty, bez ograniczeń stosowania komponentów.

- [x] 2026-12-06: pierwsze 10 komponentów Karty Klanarchii, liczby 0–10, ukrywanie zera żaru/statusu, checkboxy 5/5/5/6 i interaktywny PDF. Lokalnie, testy bez zmian danych.

- [x] 2026-12-06: Nazwa karty archetypu z wyborem formy męskiej/żeńskiej w Projektowaniu i Twojej przestrzeni; 13 nagłówków lokalnie przekształconych, Generał Milena bez wyboru. Walidacja, przełączanie i PDF sprawdzone.

- [x] 2026-12-06: poprawna historia Wstecz/Dalej dla katalogów i kart w Twojej przestrzeni, z potwierdzeniem porzucenia zmian. Lokalnie.

- [x] 2026-12-06: wdrożenie zmian kart i edytora na PROD wraz z selektywnymi danymi Klanarchii i nazw archetypów; kopia, integralność danych, uprawnienia i odbiór WWW potwierdzone.

- [x] 2026-12-06: lokalnie zapis wypełnionej prywatnej kopii, lista Moje postacie i ponowny zapis; izolacja kont i konflikty rewizji sprawdzone. PROD bez tej zmiany.

- [x] 2026-12-09: lokalny eksport TIFF do ZIP z pełnym drzewkiem grup/podgrup i stałym FOGRA39; pobieranie bez API wyboru katalogu sprawdzone.

- [ ] TIFF: naprawić zgodność przezroczystości z InDesign; nazwany kanał Adobe odrzucony przez aplikację użytkownika, eksperyment wycofany. Wymagany odbiór rzeczywistego importu.

- [x] 2026-12-10: oznaczenie Talent (pogrubiony Błękit Zmroku), sprawdzanie nazw i opcjonalne wiązanie ID w drugim kroku; lokalnie.

- [x] 2026-12-10: wdrożenie bieżącego kodu edytora i eksportu osobnych PDF-ów na PROD bez zmiany danych bazy; kopie i integralność 27 tabel/25 opcji potwierdzone.

- [x] 2026-12-13: pola skaz i relacji czterech kart przygody dopasowane indywidualnym rozmiarem 9 pt; pełna treść mieści się, bez zmiany szablonu.
- [ ] Przy przyszłym scalonym PDF przygody zachować cardOrder katalogu (pary frakcja/archetyp); obecny komplet jest ZIP-em osobnych PDF.

- [x] 2026-12-13: publiczna Twoja przestrzeń na PROD; anonimowy katalog/wypełnianie i komunikaty logowania, prywatny zapis tylko na konto. Projektowanie i szablony nadal ograniczone; baza PROD bez zmian.

- [x] 2026-12-13: dziewięć kart Zmarzliny z wartościami i kolejnością przeniesione na PROD; talenty i istniejące dane zachowane, odbiór publiczny przeszedł.
- [ ] Przygotować gotowe PDF-y dziewięciu kart Zmarzliny na PROD na ręczne wyzwolenie.

- [x] 2026-12-13: lokalnie usunięto powtórne pobieranie katalogu i wielokrotne odczyty wspólnych szablonów/talentów podczas kontroli PDF; odpowiedzi i aktualność zachowane. Jeszcze bez wdrożenia.
- [ ] Wyjaśnić pozostały koszt pełnego HTTP lokalnego WordPressa (2.5–3.8 s nawet prostych endpointów), odrębny od zmierzonej operacji katalogu 0.37 s.

- [x] 2026-12-13: lokalnie wejście do Karty postaci bez oczekiwania na kolejne REST: dane startowe w stronie, odświeżanie w tle, test kliknięcia 166 ms / ponownego wejścia 78 ms. Ikony w jednym odczycie, sprawdzenie uprawnień grafik bez walidacji wszystkich szablonów, bezstratne WOFF i pamięć obrazów. PROD jeszcze bez tych optymalizacji.

- [x] 2026-12-13: optymalizacje katalogu wdrożone na PROD; kliknięcie 37 ms, kontrola danych/uprawnień przeszła. Diagnostyka PDF wskazuje konkretne pole, języki mają indywidualną regulację rozmiaru.
- [ ] Mechaniści w Zmarzlinie: ustawić Pole języków na 7.5 pt w karcie, jeśli zaakceptowane; próba lokalna pełnej treści/PDF przeszła. W tym wdrożeniu danych PROD nie zmieniano.

- [x] 2026-12-13: lokalnie interaktywne liczby w PDF (9 cech i pozostałe liczniki), odczyt/zmiana/zapis sprawdzone w pdf-lib i PDF.js. Renderer v10, bez zapisów PROD.
- [ ] Wdrożyć pola liczbowe PDF i ręcznie odświeżyć przygotowane pliki po akceptacji. Dotychczas pobrane PDF-y nie zyskują nowych pól.

- [x] 2026-12-13: pola liczbowe PDF wdrożone na PROD; rzeczywisty eksport, zapis/odczyt 9 cech i żetonów przewagi zweryfikowane. Dane bazy bez zmian.
- [ ] Ręcznie ponownie przygotować potrzebne PDF-y w rendererze v10 (na polecenie użytkownika); istniejące pliki oznaczone jako nieaktualne.

- [x] 2026-12-13: lokalnie naprawiona kompresja interaktywnych PDF: 24.3 -> 3.65 MB, bez zmiany rozdzielczości, identyczny obraz i sprawne pola formularza. Renderer v11.
- [ ] Wdrożyć kompresję PDF v11 na PROD i ręcznie odświeżyć potrzebne pliki po poleceniu użytkownika.

- [x] Lokalnie wygląd oryginalnych cyfr do kliknięcia oraz edytowalne teksty w PDF; sprawdzony rzeczywisty Firefox z zapisem i ponownym otwarciem. Wymaga skryptów PDF.
- [ ] Wdrożenie v11 obejmie kompresję i powyższą poprawkę; dopiero na polecenie użytkownika. Inne czytniki wymagają osobnego sprawdzenia, bez skryptów pola nie otwierają się.

- [x] Lokalnie v12: kontrola wersji generatora przy uploadzie, poprawny gotowy PDF Egzorcysty Zmarzliny 4.05 MB i osobny komunikat pobierania.
- [ ] Wdrożenie poprawek PDF v12 (zastępuje planowane v11) wyłącznie po poleceniu użytkownika.

- [x] Lokalnie v13: usunięte przesunięcia ołówkowych cyfr PDF, nieco ciemniejsza domyślna szarość, poprawiony gotowy PDF Egzorcysty Zmarzliny.
- [ ] Wdrożenie poprawek PDF v13 (zastępuje planowane v12) wyłącznie po poleceniu użytkownika.

- [x] Lokalnie v14: trwałe przywracanie wyglądu pól po wyjściu bez zmian i ołówkowe cyfry po zmianie liczby (również przewaga), sprawdzone piksele, zapis/otwarcie Firefox i druk. Gotowy PDF Egzorcysty Zmarzliny podmieniony.
- [ ] Wdrożenie PDF v14 (zastępuje planowane v13) wyłącznie po poleceniu użytkownika. Pozostałe gotowe PDF-y wymagają ręcznego przygotowania.

- [x] Lokalnie pobieranie ostatnio przygotowanych PDF/ZIP bez weryfikacji aktualności; natywne pobieranie przeglądarki bez bufora Blob i blokowania UI. Aktualność wyłącznie w Projektowaniu.

- [x] 2026-12-13: ostatnie poprawki PDF, pobierania i wskaźnika kafelka wdrożone na PROD; dane i gotowe PDF-y zachowane.
- [ ] Osobno ustalić i wdrożyć świadome zatwierdzanie publikacji PDF: użytkownik doprecyzował, że nowszy przygotowany plik może pozostać roboczy. Obecny wybór ostatnio przygotowanego pliku nie zapewnia tej separacji; nie dodano jej w tym wdrożeniu.
