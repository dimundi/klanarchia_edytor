# Klanarchia_edytor

Nowy edytor online talentów i kart postaci do Klanarchii.

## Karty postaci — model z 29.11.2026

1. Kreator szablonu: neutralny układ z warstwami-pojemnikami na komponenty (grafiki i placeholdery). Frakcję lub archetyp określamy dopiero w kreatorze karty.
2. Kreator karty: osoba z odpowiednimi uprawnieniami wybiera szablon, uzupełnia dane, zaznaczenia i talenty oraz opis i ikonkę globalnej karty wzorcowej. Dostęp również w sekcji uprawnionych użytkowników.
3. Edytor klienta: katalog ikonek kart, wydruk lub uzupełnianie własnej kopii. Zmiany checkboxów i talentów nie nadpisują globalnego wzorca, szablonu ani wspólnych baz.

29.11.2026: po kopii usunięto oba poprzednie kreatory i ich dane. Działa nowy układ: obowiązkowa nazwa przed utworzeniem, nazwa z ołówkiem na górze, menu Dodaj komponent, warstwy i dzieci po lewej, plansza pośrodku, właściwości po prawej. Grafika jest jednym z komponentów; na jednej warstwie mogą być też Żar i inne pola. Działają podstawowe placeholdery, powiązania aspektów/języków, zapis i ponowne otwarcie. Kreator globalnych kart i część klienta pozostają do wykonania. Zachowano bazy treści i ich powiązania.

Talenty nie są nadrukowane na tle: szablon zawiera ich placeholdery, kreator karty przypisuje właściwe talenty. Klient może je wstawiać, zamieniać i modyfikować w swojej kopii, wraz z ich polami interaktywnymi. Edytor własnych talentów klienta dodamy później.

Docelowo także karty Roll20. Pola mają stałe ID i znaczenie mechaniczne niezależne od grafiki; ich wartości i powiązania mają być możliwe do odwzorowania w Roll20. Szczegóły mapowania pozostają do ustalenia.

Plan materiałów obejmuje 4 układy frakcji i 1 wspólny układ archetypów. Sam szablon jest neutralny: ma nazwę, warstwy zawierające grafiki oraz pola. Nie wybieramy w nim frakcji ani archetypu — to dane kreatora karty. Położenia i powiązania konkretnych pól należą do szablonu; ich znaczenie mechaniczne jest niezależne od grafiki.

Grafiki kreatora są prywatne: trwały katalog poza publicznym WWW, bez wpisów w Mediach WP Admin. Dostęp przez endpoint sprawdzający sesję, nonce REST i uprawnienia do edytora, bez publicznego cache. Import zachowuje oryginalne bajty i rozdzielczość. Wdrożono lokalnie 29.11.2026. [[Kreator szablonu karty postaci]].

Szczegóły: [[Model kart postaci]] i [[Kreator szablonu karty postaci]].

## Założenia

- Projekt rozwijamy osobno w `D:\GIT\Dimundi\Klanarchia_edytor`.
- Doświadczenia z `Klanarchia_karty_postaci` służą do określenia potrzebnych poprawek w nowym edytorze.
- `Klanarchia_karty_postaci` pozostaje 1:1, bez zmian. Część jego funkcji jest nadal używana.
- Ze starego projektu będziemy częściowo przenosić dane i bazę. Zakres oraz sposób przeniesienia ustalimy przed migracją.
- Odczyt materiałów źródłowych nie upoważnia do ich zmieniania ani przenoszenia przez usunięcie ze źródła.
- Nie zakładamy automatycznego kopiowania wszystkich funkcji starej aplikacji.

## Punkt odniesienia

Dokumentacja poprzedniego projektu: `../../Klanarchia_karty_postaci/klanarchiaDoc/start.md`.

Poprzednia aplikacja rozdziela Portal dla graczy i Workshop do przygotowania materiałów. Korzysta z Reacta, TypeScriptu, Webpacka, Dockera i danych JSON. Są to informacje o źródle. Bieżący zakres nowego edytora opisuje `Zakres prac.md`.

## Aktualny stan i plan

Działa lokalnie: szablony, style/kolory, biblioteka grup i talentów, zapis z historią oraz wspólny skład PL/EN i bezpośredni eksport PDF. Bieżąca kolejka: [TODO i ramowy plan](TODO.md). Opis faktycznego zapisu: [Baza danych](Baza%20danych.md). Poniższe datowane opisy zawierają również wcześniejsze etapy.

## Stan prac

2026-11-05: uruchomiono lokalne środowisko React + TypeScript + Vite oraz osobną wtyczkę WordPressa. Dostępna jest strona startowa „Witaj” z ikonami i skrótami, górne menu oraz puste ekrany poszczególnych modułów. Logo Klanarchii prowadzi do strony Witaj. Wejście przez moduł „Edytor postaci” pozostaje dostępne wyłącznie dla administratora. Uruchamianie, budowanie i wyniki kontroli: `Srodowisko-deweloperskie.md`. Nie wykonano migracji danych ani wdrożenia na produkcję.

2026-11-06: kreator szablonu talentu obsługuje pozycjonowanie i skalowanie elementów, niezależne style trzech części tekstu oraz zapis/odczyt JSON 2 (z konwersją formatu 1), bez bazy danych. Szczegóły: `Kreator szablonu talentu.md`.

Kreator ma ekran wyboru wielu szablonów z miniaturami, otwieraniem i duplikowaniem. Od 2026-11-07 biblioteka szablonów zapisuje wersje w bazie WordPressa. Import wcześniejszych danych z przeglądarki wymaga podglądu i zatwierdzenia; ręczny import i eksport plików JSON usunięto z interfejsu.

## Dokumenty

- [TODO.md](TODO.md) — jedna lista zadań i proponowana kolejność etapów.

- `Projekt bazy danych.md` — koncepcja danych i decyzje do dopracowania; faktyczne wdrożone tabele opisuje `Baza danych.md`.

- `Zakres prac.md` — ustalany zakres funkcji i architektury.
- `Srodowisko-deweloperskie.md` — uruchamianie, kod i weryfikacja środowiska.

- `PROJEKT.md` — potwierdzone założenia i aktualny stan projektu.
- `AI.md` — roboczy dziennik zmian i kontekst dla kolejnych sesji AI.
- `../AGENTS.md` — instrukcje pracy w projekcie.


## Wspólne style oznaczeń i kolory

- Talent będzie przechowywał oznaczenia fragmentów (np. Aspekt, Cecha), a ich styl będzie wspólny dla wszystkich szablonów. Wielkość czcionki dziedziczy z tekstu szablonu.
- Style wskazują nazwany kolor z jednej palety przez identyfikator. Zmiana koloru aktualizuje korzystające z niego style.
- Lokalnie działa panel „Style i kolory” z paletą, oznaczeniami i podglądem. Od 2026-11-07 zapisuje dane wspólne w bazie WordPressa przez chronione API. Podłączanie oznaczeń do treści talentów pozostaje osobnym etapem.

- Oznaczenie ma osobną nazwę i unikalny znacznik tekstowy. Po zapisie znacznik pozostaje stały; nazwę i wygląd można zmieniać. Obsługiwane są znaczniki [cecha: tekst], [aspekt: tekst], [stan: tekst] oraz *tekst* i **tekst**.
- Gotowe style odtwarzają starą aplikację: Cecha — bold italic; Aspekt — tło #b1b7c6; Stan — small-caps, 600, bez kursywy. Dostępne są kolor tekstu/tła z palety, grubość 400/600/700, kursywa, podkreślenie i kapitaliki.
- Kolor zawiera niezależnie RGB (HEX i kanały 0–255) oraz opcjonalne CMYK (0–100%). CMYK nie zmienia podglądu RGB. Przeliczenie RGB → CMYK bez profilu ICC jest wyłącznie orientacyjne i uruchamiane ręcznie.

2026-11-07: uruchomiono 7 tabel palety, oznaczeń i wersjonowanych szablonów talentów. Procedura i API: [Baza danych](Baza%20danych.md). Bez wdrożenia produkcyjnego i bez zmian starego projektu.

- Podstawowy kolor ramki: „Błękit Zmroku” RGB #3e5074 (oryginalny SVG), zapisany we wspólnej palecie. Dodano również czarny #000000 i biały #ffffff. Ramka wybiera wyłącznie kolor palety, przez frameColourId, bez własnego pola dowolnego HEX. Dotyczy podglądu i miniatur.

- Wszystkie grafiki talentu (ramka, heks, Dar Ciemności, pola użyć, raz na scenę) wybierają kolor przez wspólny komponent z próbkami palety. Dar Ciemności ma domyślnie czarny kolor. Wybory są zapisywane w wersji szablonu i stosowane w miniaturach.

- Lista elementów kreatora: checkboxy zaznaczenia po lewej i ikony widoczności po prawej. Shift + klik pozwala zaznaczać wiele elementów na liście i podglądzie; nad podglądem są narzędzia wyrównania. Wyrównanie i ruch zaznaczenia respektują blokady i obsługują Cofnij.

- Znacznik V pochodzi z oryginalnego checked_v.svg i jest osobnym obiektem „Zaznaczenie heksa” na liście. Ma niezależną geometrię, widoczność, blokadę i kolor z palety. Parametry obiektu pojawiają się wyłącznie w prawym panelu po jego wybraniu.

- „Nieodnawialny” jest niezależnym obiektem tekstowym na liście za Darem Ciemności; domyślnie pogrubiony i kursywą. Ma własny rozmiar, typografię, widoczność i blokadę; jego pozycją zarządza automatyczny rząd za heksem. Ustawienia zapisują się w wersji szablonu.

- Heks i jego zaznaczenie pozostają poza automatycznym układem. Za nimi widoczne elementy rzędu przesuwają się do lewej bez pustych miejsc; obecnie Koszt → Zagrywka → Dar Ciemności → Zasady specjalne → Nieodnawialny. Kolejność docelowa: Koszt → Zagrywka → Dar Ciemności → Zasady specjalne → Nieodnawialny.

- W elementach rzędu X jest automatyczne, a Y regulowane niezależnie dla każdego obiektu (również przeciąganiem i strzałkami). Pola użyć i Raz na scenę nie wykluczają się i mogą być widoczne jednocześnie.

- Symbol Zagrywki pochodzi z pliku użytkownika zagrywka.svg (Google Drive), skopiowanego do projektu. Jest osobnym obiektem play przed Darem Ciemności, z paletą, niezależnym Y i automatycznym X. Domyślnie czarny.

- Ikona Zasad specjalnych to autorski SVG: wąski, lekko nieregularny owal z wykrzyknikiem. Osobny obiekt specialRules po Darze Ciemności, z paletą, własnym Y i automatycznym X.

- Kolory wszystkich tekstów szablonu również wybieramy wyłącznie ze wspólnej palety. Dawne odcienie zastąpiono czernią i Błękitem Zmroku; style zapisują identyfikator koloru, a podgląd korzysta z jego aktualnego RGB.

- Koszt ma uproszczony symbol plamy i monet z cyfrą 0–9. Wartość regulowana bezpośrednio przy pozycji na liście, jak liczba użyć. Kolor symbolu i cyfry z palety; zero pozostaje widoczne, a oko działa niezależnie.

- Ograniczenie dostępności jest osobnym obiektem tekstowym w prawym dolnym rogu (np. „Tylko Mechaniści”), domyślnie 7 pt, pogrubiona kursywa, wyrównanie do prawej, paleta kolorów. Napis jest warstwą nad mechaniką i nie rezerwuje miejsca. Tło pod samym napisem jest zgodne z tłem karty. Brak nachodzenia treści na napis kontrolujemy ręcznie. W szablonie zapisujemy układ i styl, treść próbna nie jest zapisywana jako treść talentu.
- W tuszowym zestawie każde z trzech pól użyć ma własny, stały kontur SVG. Zagrywka zachowuje spiralę z subtelnie nieregularnymi brzegami; oryginalny zestaw pozostaje dostępny.
- Koszt jest rozdzielony na costAmount (wartość 0–9) i cost (sam symbol). Oba obiekty mają niezależne parametry, widoczność i kolor palety; X ustala rząd. Bieżący wariant Tuszowy używa dwóch stosów monet o różnej wysokości, bez tła i cyfry. Osobny variants/ink/cost.svg oraz CostIcon/InlineCostIcon umożliwiają przyszłe osadzanie samego symbolu w tekście. Wstawianie do treści talentów pozostaje osobnym etapem. Parser i API odczytują stare dokumenty bez przepisywania historii.
- Wartość kosztu jest domyślnie w lewym górnym rogu symbolu, nad niższym stosem. Dwa obiekty zachowują niezależne ustawienia; gdy oba widoczne, automatyczny rząd rezerwuje wspólne miejsce i wyrównuje ich X. Własne Y pozostaje regulowane.
- Wartość kosztu używa rysowanych cyfr SVG 0–9 zamiast fontu. Jedynka ma tę samą krzywą co w symbolu Raz na scenę; kolor z palety i własna geometria pozostają regulowane.
- Ikony SVG obu zestawów mają viewBox dopasowane do kształtów, bez celowych pustych marginesów. Proporcje rysunków zachowane; wolne miejsce w obszarze obiektu może wynikać z różnicy jego proporcji względem SVG. Rysunki i ręczne poprawki zachowane.
- Ograniczenie dostępności jest na delikatnej jasnej plamie o nieregularnych krawędziach, bez obramowania; nadal nie rezerwuje miejsca na mechanikę. Twarde spacje obsługuje wspólna reguła Unicode, która nie myli końcowych liter polskich wyrazów z jednoliterowymi słowami.
- Próbny górny pas bieżącego szablonu (wersja 39): wspólny środek ikon, optyczne proporcje i symbole użyć we wspólnym miejscu po prawej. Tekst nadal płynie w jednym bloku. Poprzednie ustawienia zachowane w kopii before-header-arrangement.json oraz historii wersji; przywracanie opisane w AI.md. Kierunek pozostaje do oceny użytkownika.
- Pola użyć i Raz na scenę wykluczają się na właściwym talencie i zajmują to samo miejsce. W kreatorze ich widoczność pozostaje niezależna, aby można było projektować oba symbole jednocześnie.

- Przycisk Drukuj / PDF przy podglądzie przygotowuje aktualną kartę do druku w skali 1:1 na A4, bez narzędzi edycyjnych. Zapis PDF przez dialog przeglądarki. Uwzględnia bieżące niezapisane dane przykładowe, osadza fonty i grafiki; nie zmienia geometrii ani przepełnienia tekstu.
- Ramka joined (Tuszowa — do łączenia) pozwala składać karty tego samego formatu bez odstępów: góra/dół i lewy/prawy mają wspólne przebiegi. Atramentowe boki pochodzą z oryginalnej ramki, z przejściami przy narożnikach. Kreskę renderujemy inline poza nominalną granicą komórki, aby sąsiednie ramki nakładały się bez podwajania grubości; tło dopasowane do obrysu. Poprzednie warianty zachowane. Próba 2×2: ../exports/ramka-laczona-2x2.svg.
- Paleta: Atrament zastąpiony Czarnym, Fiolet opowieści zastąpiony Błękitem Zmroku. Stare kolory wycofane z wyboru; dawne ID/HEX kierują do zastępników. Historia dokumentów zachowana bez przepisywania. Nowe style korzystają z czerni i Błękitu Zmroku.

- Warianty graficzne: jeden wybór całego kompletu grafik, z ramką i symbolem kosztu. Jedno pole graphicVariant; stare osobne ustawienia tylko do odczytu zgodności. Każdy wariant w osobnym katalogu z tymi samymi 13 nazwami SVG. Aktualny wybór: Tuszowy (ink). Szczegóły: [Warianty graficzne](Warianty%20graficzne.md).

- Dostępne są tylko dwa warianty graficzne i katalogi: Oryginalny (original) i Tuszowy (ink). Wycofane tuszowe odmiany odczytujemy jako ink.

## Biblioteka talentów — struktura startowa

Pierwsza grupa: Talenty archetypów. Podgrupy: Egzorcysta, Inkwizytor, Kronikarz, Rzecznik, Siepacz, Szabrownik, Wiedźmiarz, Żarmistrz, Żerca. Hierarchia i sposób pracy zatwierdzone w dokumencie [Biblioteka talentów](Biblioteka%20talentów.md). Zgodnie z poleceniem użytkownika na tym etapie bez kodowania i bez tworzenia tabel lub rekordów grup.
2026-11-09: uruchomiono bibliotekę grup w module Talenty. Drzewo, tworzenie grup/podgrup, zaznaczanie i eksport struktury zapisanej w dwóch nowych tabelach. Dodano Talenty archetypów z dziewięcioma podgrupami. Bez importu treści talentów; ich kreator, historia i eksport kart pozostają kolejnym etapem.

2026-11-09: uruchomiono trwały zapis talentów w bazie WordPressa z wersjami i historią autor/data/zmienione pola. Biblioteka pokazuje zapisane talenty, otwiera je ponownie i zlicza w grupach. Zapamiętywane są treści, oznaczenia, typografia i wybrany szablon. Bez zmian danych starego edytora, importu i wdrożenia produkcyjnego. Szczegóły: Biblioteka talentów.md oraz Baza danych.md.

## Plan dalszych prac

Zbiorcza lista zadań, w tym Asystent Klanarchii i korekta podręcznika: [TODO i ramowy plan](TODO.md). Zadania utrzymujemy w jednym miejscu; kolejność etapów jest propozycją do wspólnego dopracowania.

2026-11-09: wdrożono wspólny skład tekstu dla podglądu i PDF. Dołączone fonty Linux Libertine, wzorce dzielenia TeX PL/EN-US, gotowe wiersze i glify SVG zamiast składu przeglądarki. Dotyczy treści oraz napisów dodatkowych. Brak fontu/znaku daje błąd bez systemowego zamiennika. PDF przy Zapisz talentu przejmuje ten sam układ. Szczegóły i ograniczenia: [Skład tekstu i fonty](Skład%20tekstu%20i%20fonty.md).

2026-11-09: oba przyciski PDF (talent i kreator szablonu) eksportują bezpośrednio plik do pobrania, bez okna drukowania. Zachowane wymiary karty 1:1 na A4. Aktualne szczegóły: Skład tekstu i fonty.md.

2026-11-09: błędy talentów są zapamiętywane dla wersji i języka oraz pokazywane na liście. Działają kody błędów, licznik przy talencie i rozróżnienie sprawdzone/niesprawdzone/nieaktualne. Szkic bez tytułu i z przepełnieniem można zapisać; uszkodzona struktura nadal jest odrzucana. Szczegóły: [Błędy talentów](Błędy%20talentów.md). Zbiorcze liczniki/filtry pozostają w TODO.

## Import talentów archetypów

2026-11-09: na polecenie użytkownika zastąpiono lokalne talenty 81 talentami PL z PDF, po 9 w każdej z 9 podgrup. Pominięto puste karty; zachowano historię pochodzenia i zapisano błędy do korekty. [Zakres, raport i kopie](Import%20talentów%20z%20PDF.md).

## Identyfikatory talentów i wersji

2026-11-09: talent identyfikuje stały kod XXXX-XXXX, np. A7K2-M9B4; zastąpił UUID talentu w API i bazie. Wersja ma format A7K2-M9B4-091126-01 (ddmmyy i kolejny zapis tego talentu w danym dniu, czas Europe/Warsaw). Do przyszłego Roll20 sam kod bazowy. Przenumerowano 81 talentów z zachowaniem historii/powiązań; kopia i mapa identyfikatorów poza Gitem. Szczegóły: [Baza danych](Baza%20danych.md).

W szablonie talentu działa niezależny element Numer wersji, pozycjonowany i stylowany jak inne pola; eksport używa rzeczywistego oznaczenia talentu. Aktualny Talent podstawowy ma pole włączone przy dolnej lewej krawędzi; wszystkie przypisane talenty używają tego ustawienia.

Biblioteka ma widoki Lista / Kafelki, domyślnie Lista, w sekcjach według podgrup. Kafelki pokazują rzeczywisty aktualny układ przypisanego szablonu, renderują się w pobliżu ekranu i korzystają z ograniczonej pamięci gotowych podglądów SVG.

2026-11-10: dopisano 36 talentów frakcji z PDF do grupy Talenty frakcji (Soldaci, Mechaniści, Hanzyci, Rytualiści, po 9), z kosztami, użyciami, formatowaniem, statusem dev i historią importu. 82 poprzednie talenty zachowane; łącznie 118. [Raport importu](Import%20talentów%20z%20PDF.md).

## Aktualizacja szablonów — obowiązująca zasada

Talent wskazuje szablon, zawsze korzysta z jego aktualnych ustawień. Zapis szablonu aktualizuje wygląd wszystkich powiązanych talentów w podglądach, kafelkach i PDF; bez tworzenia nowych wersji treści talentów. Jeśli potrzebujemy innego lub zachowanego wyglądu, tworzymy nowy szablon. Historyczne dokumenty szablonu pozostają wyłącznie do audytu i kontroli zmian, bez wyboru ich wersji w edytorze talentu.

2026-11-10: utworzono osobny szablon Dary Ciemności jako kopię aktualnego pierwszego szablonu. Geometria, ramka i typografia zachowane; wszystkie ikony, cyfra kosztu i oznaczenie nieodnawialny ustawione na Czarny ze wspólnej palety. Przed przyszłym importem Darów dla wspierających obowiązuje zachowanie ich dotychczasowych kodów bez zmiany. Import jeszcze niewykonany.

2026-11-10: [przeniesiono 228 promocyjnych Darów Ciemności](Import%20Darów%20Ciemności.md) ze starej biblioteki do promki → Zbiórka - Dary Ciemności. Wszystkie korzystają z szablonu Dary Ciemności, wszystkie źródłowe kody zachowano 1:1. 118 wcześniejszych talentów bez zmian, 346 łącznie; bez modyfikacji starego projektu.

Notatki redakcyjne są oddzielne od automatycznej walidacji. Można je dodawać, edytować i wyłączać, z poziomem Błąd/Ostrzeżenie/Informacja. Zapis i historia razem z wersją talentu; poziom Błąd wpływa na filtrowanie i zatwierdzanie, wyłączone notatki nie są liczone.

2026-11-10: talenty mają trwałą kolejność w podgrupie, numerowaną 1..N bez luk. Odtworzono kolejność plików źródłowych; zwykły zapis nie zmienia pozycji. Ręczna zmiana w edytorze przesuwa pozostałe elementy.


2026-11-11: uzgodniono zakres eksportu zbiorczego: zaznaczanie grup/podgrup/talentów, zapisywane SET-y z obowiązkowym zachowaniem kolejności, hardkodowane układy A4 i naklejek A4 oraz wybór ramki, ID i RGB/CMYK. Zapis konfiguracji eksportu w SET-ach pozostaje propozycją. [Specyfikacja eksportu](Eksport%20talentów.md). Wyłącznie dokumentacja, bez implementacji i tabel.

2026-11-11: działa wspólne okno SET-u z zaznaczenia lub bazy: nazwa, ustalanie kolejności, usuwanie pozycji, zapis i otwieranie. Kolejność jest przechowywana jawnie w tabeli pozycji. Eksport arkuszy pozostaje kolejnym etapem. [Szczegóły](Eksport%20talentów.md).

2026-11-11: pierwsze wdrożenie produkcyjne zakończone po próbie pustej bazy lokalnej. Dostęp: administrator lub klanarchia_editor_creator. Produkcja jest głównym źródłem danych; [opis wdrożenia](Wdrozenie%20produkcyjne.md).

## Standard liczników komunikatów

Lista, kafelki i nawigator talentów używają wspólnego komponentu TalentMessages. Automatyczne błędy i aktywne notatki ręczne są łączone według wagi: błędy — czerwony trójkąt; ostrzeżenia — żółty trójkąt; informacje — niebieskie „i”. Ikona i liczba, bez ramki; kategorie zerowe ukryte. Lista i kafelki rozwijają treść po kliknięciu, nawigator ma zwarty licznik z podpowiedzią (bez zagnieżdżania przycisków). Źródło komunikatu pozostaje rozróżnione w edytorze i danych. Nie liczymy nieaktywnych notatek.

- Eksport SET-u pobiera wybrane talenty zbiorczo, z każdym aktualnym szablonem tylko raz i zachowaniem kolejności. Brak którejkolwiek pozycji blokuje eksport zamiast pomijać talent. Lista zapisanych SET-ów pobierana równolegle z indeksem przy otwarciu okna eksportu.

- Zapis, tworzenie i duplikowanie szablonów talentów wyłącznie dla administratora (manage_options). Uprawnienie klanarchia_editor_creator pozwala korzystać z szablonów, ale nie zapisywać ich zmian. Kontrola w interfejsie i API.

## Bazy aspektów i języków

Działają lokalne bazy aspektów frakcji, języków i pism oraz frakcji, z edycją, stałymi ID, historią i relacjami. Pozostają częścią projektu. Aspekty wykrywane w talentach nadal korzystają z oznaczeń nazw.

[[Aspekty frakcji]] · [[Baza języków]] · [[Bazy aspektów i języków]]. Inwentaryzacja danych kart do posprzątania: [[Zapis szablonu karty frakcji]].


## Biblioteka grafik kreatora kart

Dodaj komponent → Grafika oraz Zmień grafikę otwierają prywatną bibliotekę z miniaturami i wyszukiwaniem. Można wybrać istniejący plik albo dodać nowy, następnie zatwierdzić przyciskiem Wstaw grafikę. Ponowne użycie nie kopiuje pliku. Biblioteka pozostaje poza Mediami WordPressa; odczyt wymaga dostępu do edytora.


Kreator szablonu definiuje rodzaje pól i ich geometrię. Nie nadaje identyfikatorów ani powiązań Roll20 — należą do późniejszego edytora karty. Boks Roll20 usunięty; Żar pozostaje polem z trzema niezależnie rozmieszczanymi checkboxami. Samodzielny komponent Checkbox wycofany z dodawania. Wewnętrzne UUID służą tylko stabilnej identyfikacji elementów szablonu.


Żar: trzy niezależne pozycje i wymiary checkboxów w jednym polu. Wybór Żar 1/2/3, bez identyfikatorów Roll20 w szablonie. Geometria w heatPositions, zgodna z odczytem starszych dokumentów.


Wielokrotne zaznaczanie obiektów: Shift/Ctrl/Cmd + klik na planszy lub w drzewku. Przeciągnięcie zaznaczonego obiektu przesuwa cały wybór z zachowaniem odstępów; strzałki również. Zgrupuj/Rozgrupuj tworzy trwałą grupę układu zapisywaną w szablonie jako visualGroup (dla Żaru przy konkretnym checkboxie). Nie zmienia to mechanicznych UUID ani grupy Żaru.


Grupowanie jest globalną funkcją układu, niezależną od rodzaju komponentu: dowolne pola, aspekty, grafiki, miejsca na talenty i elementy Żaru mogą tworzyć wspólną grupę. Zgrupuj/Rozgrupuj są na pasku prawego panelu. Lewe drzewko pokazuje rozwijane grupy i ich członków; grupa nie jest typem pola ani mechaniką Żaru.


Dodaj komponent → Pole aspektów dodaje neutralny obszar od razu, bez wyboru frakcji i importu bazy. Szablon zapisuje tylko geometrię i wygląd obszaru. Przykładowe nazwy są wyłącznie podglądem aplikacji, bez zapisu ich treści, ID i powiązań. Frakcja i właściwe aspekty będą wybierane w edytorze karty. Starsze próbne obszary z listami aspektów nadal odczytywane, bez automatycznej konwersji.


Grafiki użytkownik eksportuje z InDesigna do PNG w 300 DPI. Nowe komponenty grafiki zachowują fizyczny rozmiar wynikający z pikseli przy stałym 300 DPI (pt = px × 72 / 300), zamiast automatycznego dopasowania do strony. Dopasuj do strony pozostaje ręczną opcją.


Kliknięcie elementu na planszy zaznacza pojedynczy element, bez automatycznego rozszerzania wyboru do grupy. Wybór całej grupy wyłącznie w lewym drzewku. Przeciąganie zachowuje wielokrotny wybór uprzednio wskazany w drzewku; samo kliknięcie bez ruchu wraca do pojedynczego elementu.


Prawy panel ma stały pasek Layout i kontekstowe grupowanie: Zgrupuj dla wielu elementów, Rozgrupuj dla całej zaznaczonej grupy. Pod nim zawsze widoczne ikony: góra, dół, środek w pionie i poziomie (min. 2 elementy), równe odstępy w poziomie i pionie (min. 3). Nieaktywne narzędzia wyszarzone. Wyrównanie względem zaznaczenia; bez przycisku otwierania, liczbowego odstępu i wyboru strony.


Domyślny obszar aspektów: szerokość 160 pt, Linux Libertine 9 pt, interlinia 10,8 pt i checkbox 6 pt. Nazwy otrzymują wspólne formatowanie Aspekt z talentów, w tym kolor tła. Ten sam model przepływu checkbox + nazwa przyjęto jako kierunek dla języków; języki jeszcze bez tej implementacji.


Biblioteka grafik: kosz przy miniaturach, z potwierdzeniem. Usunięta pozycja znika z biblioteki; oryginał i UUID pozostają, aby nie uszkodzić szablonów, historii i kopii w edytorze. To usunięcie logiczne (archived_at), bez dodatkowej blokady używanych grafik.


## Pierwszy etap edytora kart

Działa lokalna sekcja Projektowanie → Karty postaci: wybór zapisanego szablonu, nazwa/opis/ikonka, frakcja lub archetyp, wypełnienie obszarów aspektów z bazy, zmiana ich nazw na tej karcie i checkboxy aspektów/Żaru oraz tekst. Osobny zapis globalnych kart z wersjami i kontrolą konfliktów, bez zmiany szablonów i baz. Administrator i autor edytora mają dostęp. Karta używa aktualnego szablonu przez jego UUID. Talenty, obszary języków, wydruk i kopie klienta są kolejnymi etapami. [[Edytor kart postaci]].

Edytor kart: Wizytówka ma osobne opcje automatycznego uzupełniania aspektów i talentów frakcji, domyślnie obie włączone. Działają wyłącznie po kliknięciu Uzupełnij z frakcji; sam wybór frakcji zachowuje zawartość. Wyłączone zachowują zawartość. Talenty trafiają do istniejących slotów szablonu i są widoczne na podglądzie; brak miejsc zgłaszany komunikatem.

## Moje postacie — bieżący przepływ klienta

Kliknięcie udostępnionej karty predefiniowanej otwiera od razu podgląd do wypełnienia i wydruku A4. Bez tworzenia postaci, dialogu nazwy i zapisu na koncie. Zmiany pozostają w otwartej karcie. Zapis własnej kopii odłożony, kod i dane zachowane; docelowo tylko dla zalogowanych. [[Moje postacie]].

Edytor klienta ma własny układ dwóch kolumn: rozwinięte sekcje konfiguracji po lewej i duży podgląd karty po prawej, bez górnej belki otwartej karty. Drukuj w lewym panelu. Talenty listowane z nazw, z jednym checkboxem Dostępny, powiązanym z checksem w heksie na podglądzie i wydruku. Układ projektowania pozostaje osobny.

Panel klienta nie udostępnia edycji treści talentów. Pokazuje nazwy i istniejące pola użyć; edycja nazw, opisów, mechaniki i ograniczeń talentu jest wyłączona.

Klient: obok Drukuj działa PDF — eksport A4 z natywnymi checkboxami AcroForm (aspekty, Żar, dostępność talentów i pozostałe checkboxy). Zachowuje aktualne zaznaczenia i pozwala je przełączać w PDF, bez wypalania w tle i bez zapisu na koncie. Teksty talentów/aspektów wektorowe, oryginalne grafiki; bieżące pola tekstowe utrwalone, bez edycji tekstów w PDF.

Szablony mają wspólny mechanizm wariantów dla dowolnych komponentów: lista ID/nazwa w szablonie, element wspólny albo przypisany do dokładnie jednego wariantu. Wybór wyłącznie w Wizytówce karty w Projektowaniu; klient, druk i PDF dziedziczą zapisany zestaw. Nowe talenty dodawane z odstępem 0 pt, istniejące grupy można zewrzeć przyciskiem Odstęp 0. Bez nowych tabel.

Uproszczenie kreatora szablonu: usunięto przycisk Odstęp 0, Wczytaj ponownie oraz tekstowe statusy zapisanej wersji i niezapisanych zmian. Pozostaje Zapisz, czerwony gdy są zmiany, oraz Cofnij/Ponów. Nowe talenty nadal dodawane bez odstępów.

Checkboxy Żaru i pozostałe samodzielne pola nakładane na grafikę nie rysują własnej ramki ani białego wypełnienia; ramka należy do tła. Tylko aspekty mają własne ramki checkboxów. Kreator pokazuje techniczne placeholdery, niewidoczne w gotowej karcie/drukowaniu/PDF.


Techniczny edytor kart: dwie kolumny, rozwinięte sekcje interaktywnych pól po lewej i duży podgląd po prawej. Bez prawego panelu właściwości. Wizytówka, wariant, publikacja i uzupełnianie z frakcji w oknie Konfiguracja karty pod zębatką obok Zapisz. Talenty mają checkbox dostępności w heksie, bez edycji treści.

Techniczny edytor kart: konfiguracja pod dużym hamburgerem bez ramki obok Zapisz; status udostępnienia obok nazwy. Sekcje komponentów domyślnie zwinięte. Nazwy aspektów nieedytowalne na karcie — pochodzą z importu bazy, zmieniane w bazie aspektów; checkboxy pozostają aktywne.

Kreator szablonu startuje ze zwiniętym drzewkiem (warstwy/grupy/pola). Nowy komponent Użycia aspektów frakcji: trzy niezależnie rozmieszczane i zaznaczane checkboxy, działające jak Żar; bez zmiany danych istniejących kart.

Próba: usunięto ramkę checkboxów aspektów z gotowej karty (kreator bez zmian). Nowe Pole języków automatycznie składa języki z bazy przypisane do frakcji; uzupełnianie ręcznym przyciskiem Uzupełnij z frakcji z osobną opcją zakresu. Nazwy bez edycji, checkboxy interaktywne.

Języki: zwykły tekst po przecinku, bez formatowania aspektów, podświetlenia i checkboxów. Automatyczne zawijanie oraz import powiązań z bazy pozostają.

Docelowy format języków: opis z DB + nazwa w nawiasie kursywą, po przecinku, np. Wspólna mowa Unii (*slang*), język Soldatów (*narodnicki*).

Moje postacie: użytkownik może wyłączyć/włączyć każdy język oraz dodać dowolny aktywny z bazy. Zmiana lokalnej sesji wypełniania, bez edycji globalnej karty.

Pole języków: opcjonalny obszar nagłówka textExclusion ustawiany i skalowany na podglądzie kreatora. Tekst oblewa grafikę nagłówka, po jej zakończeniu zajmuje pełną szerokość pola; ten sam skład w edytorach, druku i PDF.

Moje postacie: opcja Skróć per język ukrywa opis i nawiasy, zachowując nazwę kursywą. Własny język użytkownik wpisuje lokalnie do karty, bez tworzenia rekordu bazy.

Komponent Zasoby: pojedyncza cyfra 0–9 albo puste pole, z identycznymi krzywymi cyfr jak koszt talentów. Edycja w Projektowaniu i Moich postaciach.


Twoja przestrzeń: Karty postaci jest katalogiem oficjalnych materiałów z folderami Klanarchia i Krew lodowej zmarzliny, z kolorowymi grafikami z okładek. Każda karta ma jeden katalog wybierany w konfiguracji Projektowania; obecne cztery frakcje w Klanarchii. Moje postacie to osobna sekcja na przyszłe zapisy użytkownika. Gotowe PDF-y i komplety ZIP przygotowywane wcześniej, pobierane bez generowania przez klienta; lokalne uzupełnianie/druk/eksport pozostają. Szczegóły: [[Katalogi kart postaci]].

Klanarchia: osobne nagłówki Karty frakcji (obecnie cztery) i Karty archetypów (na razie puste miejsce). Podział z rodzaju karty, bez ręcznego przypisywania do sekcji. Projektowanie → Karty postaci ma te same katalogi z okładkami i ten sam podział; nowa karta dziedziczy otwarty katalog.

Komponenty archetypu: Imię lub przydomek, Klan, Doświadczenie (5 checkboxów), Groźba (5 checkboxów), Żetony przewagi (0–3). Skaza wykluczona. Dostępne w kreatorze, edytorze i u klienta; bez automatycznego wstawienia do szablonu i bez nowych kart.

Gotowe PDF-y/ZIP-y przygotowywane wyłącznie ręcznie przyciskiem Przygotuj PDF-y. Zapis karty nie generuje ani nie przebudowuje plików. Zmiany źródła nadal unieważniają poprzedni plik do czasu ręcznego odświeżenia.

Archetypy mają dziewięć cech: Charyzma, Czujność, Fach, Krzepa, Mądrość, Parkour, Precyzja, Zaklinanie, Zimna krew. Domyślne wartości 1–9 zapisujemy osobno dla archetypu w bazie. Gotowa obsługa edycji i uzupełniania. 30.11.2026 zapisano 81 wartości dla dziewięciu archetypów ze stron 5–13 Klanarchia_karty_postaci_38__.pdf, po odczycie tekstowym i kontroli wizualnej.

30.11.2026: w katalogu Klanarchia jest komplet dziewięciu kart archetypów. Zachowano istniejącego Egzorcystę; utworzono osiem pozostałych na aktualnym szablonie Archetypy (rewizja 20), każdy z właściwym wariantem, dziewięcioma cechami z bazy oraz dziewięcioma talentami i dwoma pustymi. Nowe karty udostępnione lokalnie jak Egzorcysta, bez generowania PDF-ów.

Ikony archetypów: najpierw dopracowany raster, po ocenie wektoryzacja. Oryginały rastrowe zachowujemy na stałe razem z zasobami ikon w plugin/klanarchia-edytor/assets/icons/zrodla/; nie wyrzucamy ich po utworzeniu SVG.

2026-12-03: pola liczbowe w szablonie mają wybór koloru z zapisanej palety. Żetony przewagi domyślnie jasnoszare #d4d4d4, tak jak cechy, również w istniejących szablonach bez ustawionego koloru. Zasoby zachowują domyślny granat. Zero żetonów nadal niewidoczne na karcie. Zmiana wspólna dla podglądu, wydruku i PDF; zapisane PDF wymagają ręcznego ponownego przygotowania.

2026-12-03: zaznaczenie pól Groźba wypełnia ikonę z zatwierdzonego pliku `ikona-grozba-fill.svg`, zamiast ptaszka. Odznaczone pola pozostają przezroczyste nad obrysem z grafiki karty. Ten sam wzór w interaktywnym PDF; bez zmiany danych kart.

2026-12-03: także liczba Zasobów domyślnie jasnoszara #d4d4d4, jak cechy i żetony przewagi. Zastępuje wcześniejszy domyślny granat zasobów; ręczny wybór koloru z palety pozostaje dostępny.

2026-12-03: Zasoby mają w szablonie wybór czcionki liczby: domyślnie Jak koszt talentu, Linux Libertine lub Immortal. Jasnoszary kolor i wybór z palety pozostają. Czcionki renderowane jako ścieżki także na wydruku i w PDF; rozmiar dopasowany do pola.

2026-12-03: biblioteka grafik korzysta z prywatnych miniatur rastrowych do 320 × 320 px zamiast pełnych oryginałów; ładuje widoczne kafelki, a do 60 podglądów zapamiętuje w pamięci sesji. SVG pozostają wektorowe. Oryginały kart i PDF bez zmian. Upload porównuje SHA-256 zawartości (nie nazwę): istniejący plik jest ponownie używany, zarchiwizowany wraca do biblioteki pod tym samym ID. Operacja sprawdzenia i zapisu chroniona blokadą plikową. Bez porządkowania wcześniejszych duplikatów.

2026-12-03: po pomiarach biblioteka pobiera listę i 24 miniatury jednym żądaniem `sheet-assets?previews=1`, bez osobnego uruchamiania WordPressa dla każdego kafelka. Strony listy są zapamiętywane do 60 sekund (maks. 20); dodanie lub usunięcie pliku unieważnia cache. Pierwsze otwarcie w zmierzonym DEV około 5,4 s; ponowne otwarcie korzysta z pamięci.

2026-12-04: nowy komponent Mroczny Instynkt (darkInstinct): trzy niezależne checkboxy, domyślnie po 18 × 18 pt z rozstawem 28 pt. Obsługa jak Żar: wspólna grupa, osobne pozycje i identyfikatory, bez nadrukowanej ramki na karcie. Dostępny w Dodaj komponent; bez automatycznego zmieniania istniejących szablonów.

2026-12-04: osobny komponent Dary Ciemności (darkGift), niezależny od zwykłych talentów. Dodawanie układu domyślnie 4 miejsca 2 × 2, ten sam rozmiar miejsca co talent. Rodzaj miejsca wybieramy przy dodawaniu komponentu; istniejących grup i miejsc nie przekształcamy między talentami a Darami Ciemności. Puste miejsca niewidoczne na karcie, wydruku i PDF. Projektowanie i klient mają oddzielną sekcję Dary Ciemności z wyborem tylko talentów oznaczonych Dar Ciemności. Automatyczne uzupełnianie frakcji/archetypu obejmuje wyłącznie zwykłe miejsca talentów. Klient zmienia swoją lokalną kopię.

2026-12-04: wybór Darów Ciemności wyklucza talenty z flags.exclusive (również przez bezpośredni endpoint). Docelowo ekskluzywne talenty będą odblokowywane na koncie kodami, ale ten mechanizm pozostaje do wykonania. Sekcja darów pokazuje Miejsce 1–N, przycisk Usuń dar oraz wyróżnienie aktywnego pola. Gdy sekcja jest otwarta, podgląd pokazuje pomocnicze numerowane puste miejsca. Wstawione dary nie mają numeru na treści. Kliknięcie miejsca wskazuje odpowiadające mu pole konfiguracji. Pomocniki nie trafiają do wydruku i PDF.

2026-12-04: lokalnie dodano pięć szkiców kart archetypów w katalogu Klanarchia: Śniąca, Znachorka, Szturmowiec, Generał Milena i Guślarz. Każdy ma nową grupę w Talenty archetypów, własny wariant i nagłówek wspólnego szablonu Archetypy (35→36). Cechy bez wartości domyślnych, 11 miejsc z istniejącym pustym talentem, brak ikon. Szkice nieudostępnione klientom; bez generowania PDF. Dotychczasowe karty i zawartość talentów zachowane.

2026-12-04: Przygotuj PDF-y otwiera okno postępu od pobierania listy kart, przez kolejne karty, po komplet ZIP. Pasek i licznik obejmują pliki kart oraz komplety katalogów; widać aktualną nazwę. Po sukcesie lub błędzie okno pozostaje do zamknięcia przez użytkownika. Generowanie nadal wyłącznie ręczne i tylko dla kart udostępnionych.

2026-12-04: grafiki katalogów przygotowane ponownie ze źródeł SneakPeek. Zmarzlina korzysta z pełnej pionowej okładki V1, Klanarchia z kadru przedniej ilustracji PSD. Kafelki pokazują całe przygotowane obrazy (contain), bez powiększenia 1.3 i obcinania okładki. Wspólny format kafelków 4:3 zachowany. Tylko lokalnie.

2026-12-04: edycja szablonów kart postaci wyłącznie dla roli administrator (z manage_options). Osobne uprawnienie manageSheetTemplates z bootstrapu: menu i kreator ukryte dla pozostałych, zapis PUT chroniony tym samym sprawdzeniem. Projektanci zachowują odczyt gotowych szablonów do tworzenia kart. Uprawnień innych modułów nie zmieniano.

2026-12-04: na czas zamkniętego udostępnienia API katalogu, PDF/ZIP, grafik powiązanych z kartami i własnych kart wymaga istniejącego dostępu do edytora: manage_options albo klanarchia_editor_creator, wraz z zalogowaniem. Samo zalogowanie nie wystarcza. Moduł Edytor postaci na stronie startowej oraz pozycje aplikacji są ukryte dla pozostałych; bezpośrednie wejście wymaga tych samych uprawnień. Szablony nadal edytuje wyłącznie administrator. Zmiana przygotowana lokalnie, bez wdrożenia.

2026-12-04 — warunek przyszłego wdrożenia kart: użytkownik potwierdził, że na PROD są nowsze wersje talentów oraz nowe talenty do pięciu nowych archetypów. Produkcyjnych talentów, ich grup, wersji i powiązań nie nadpisujemy lokalną bazą ani eksportem całej bazy. Przypisanie nowych talentów do kart odłożone na później. Przed przeniesieniem szablonów/kart porównać kody talentów i identyfikatory grup archetypów; nie zakładać zgodności lokalnych i produkcyjnych ID ani nie tworzyć grup ponownie wyłącznie na podstawie lokalnych UUID. Zakres ewentualnego transferu danych ustalić na podstawie odczytu bieżącej produkcji.


2026-12-04: przy synchronizacji talentów dane PROD są nadrzędne wobec lokalnych zmian. Lokalne modyfikacje talentów należy odrzucić; nie przenosić ich na produkcję. Aktualnie 478 talentów zgodnych z PROD, dodatkowo lokalny pusty talent techniczny do kart.


2026-12-04: karty i szablony wdrożone na PROD po kopii bezpieczeństwa. Dostęp nadal zamknięty dla administratora/klanarchia_editor_creator; edycja szablonów wyłącznie dla administratora. 13 kart udostępnionych, 5 szkiców; 11 aktualnych PDF-ów przeniesionych bez generowania. Istniejące 478 talentów produkcyjnych bez zmian; dodano tylko pusty rekord techniczny i 5 pustych grup wymaganych przez szkice. Szczegóły kopii i weryfikacji w AI.md, narzędzia local-scripts/one-off/cards-release-20261204/.

2026-12-04: poprawna nazwa archetypu to Śniący, zgodna z istniejącą grupą talentów. Karta, wariant i nagłówek poprawione lokalnie i na PROD; błędna pusta grupa Śniąca zarchiwizowana. Bez automatycznego przypisywania talentów.

2026-12-04: Śniący ma zatwierdzoną ikonę dymnej twarzy po przekątnej ↗. Srebrny SVG w katalogu kart i biały SVG we właściwym wariancie szablonu, lokalnie i na PROD. Oryginał rastrowy zachowany.

2026-12-04: oficjalny pusty zwykły talent ma kod NK9U-3R6M (dawny test), pusty Dar Ciemności GS5F-YBRQ. Przechowywane w katalogu Puste talenty, z właściwymi szablonami i mapowaniem ról w ke_empty_talent_codes. Import zwykłych talentów używa wyłącznie NK9U-3R6M; puste miejsca darów domyślnie pozostają niewidoczne.

2026-12-06: Projektowanie ma kolejność Talenty, Karty postaci, Bazy, Słownik, Style i kolory, Szablony talentów, Szablony kart postaci. Przygotowanie PDF-ów poprzedza lista wyboru wszystkich kart w bieżącym zakresie ze statusem pliku; brakujące/nieaktualne domyślnie zaznaczone, aktualne opcjonalne. Szkice widoczne, bez możliwości generowania do czasu udostępnienia. Dopiero zatwierdzenie uruchamia eksport. Okno postępu zawiera Anuluj przygotowywanie; zachowujemy zapisane pliki. Zmiany lokalne, oczekują wdrożenia.

2026-12-06: mobilnie w Twojej przestrzeni podgląd jest pierwszy i automatycznie mieści całą kartę; pod nim Drukuj/PDF/zoom, dalej pola konfiguracji. Liczby można wpisywać bezpośrednio na karcie, tak samo tekst i checkboxy bez skoku do listy. Zmiany tylko w PersonalCards, bez rozszerzania obsługi talentów; desktop zachowuje dotychczasowe dwie kolumny i 200%. Lokalnie, przed wdrożeniem.

2026-12-06: trzy rodzaje kart: Karta archetypu, Karta frakcji, Karta Klanarchii. Karta Klanarchii jest odrębnym rodzajem bez przypisania frakcji lub archetypu; w katalogu ma sekcję Karty Klanarchii. Przygotowano pusty szablon Klanarchia do dalszego układania. Lokalnie; rodzaj określamy w edytorze karty, nie w szablonie.

2026-12-06: menu Dodaj komponent dzielimy według pochodzenia na Wspólne, Kartę archetypu, Kartę frakcji i Kartę Klanarchii. Podział wyłącznie porządkowy: dowolny komponent wolno dodać do dowolnego szablonu. Nazwa pozycji talentów: Talenty. Bez dodatkowych oznaczeń elementów już na szablonie. Lokalnie.

2026-12-06: komponenty Klanarchii: Nazwa Klanarchii, Spoiwo Klanarchii, Dalekosiężny cel i Hańba tekst (tekst); Ilość żaru i Status Klanarchii (liczby 0–10, jasnoszare do nadpisania ołówkiem, zero niewidoczne); Postęp dalekosiężnego celu, Chwała, Hańba (po 5 checkboxów), Przysługi (6). Grupy zachowują nazwy, poszczególne pola mają etykiety 1, 2, 3… Pola i checki pozycjonujemy samodzielnie w szablonie. Działają w edytorze/kliencie i PDF. Lokalnie.

2026-12-06: nowe checkboxy Klanarchii mają domyślnie 7 × 7 pt i krok 9,7 pt, czyli przerwę 2,7 pt, zgodnie z układem Chwały użytkownika.

2026-12-06: pola tekstowe wielowierszowe mają regulowaną interlinię w punktach (4–144), zapisywaną w szablonie i stosowaną w podglądzie, edycji oraz eksporcie. Bez ustawienia zachowują dotychczasowe 120%. Dodano komponent Klanarchii Tytuły: wielowierszowy tekst, domyślnie 240 × 48 pt. Zmiany lokalne, bez migracji istniejących pól i bez PROD.

2026-12-06: Przysługi to sześć par checkbox + opis. Nowy zestaw dodaje sześć niezależnie pozycjonowanych pól tekstowych powiązanych z ID checkboxów (pairedCheckboxId); istniejący zestaw ma przycisk Dodaj brakujące opisy przysług, bez zmiany pozycji checkboxów. W Projektowaniu i Twojej przestrzeni jedna sekcja z sześcioma wierszami checkbox/opis, bez oddzielnych sekcji dla opisów. Klonowanie zestawu kopiuje opisy i tworzy nowe powiązania. Build, składnia PHP oraz dwa testy przeglądarkowe z atrapą API przeszły: dodanie 12 elementów podglądu i synchronizacja tekstu/zaznaczenia. Bez zapisu bazy i PROD. Narzędzia: local-scripts/one-off/favours-20261206/.

2026-12-06: nowe Przysługi (6 checkboxów i 6 opisów) są automatycznie zamykane we wspólnej grupie Przysługi, widocznej w drzewku. Tak samo przy dodaniu brakujących opisów i klonowaniu zestawu; istniejący niezgrupowany zestaw ma Zgrupuj przysługi. Pozycje i ID pól bez zmian. Test przeglądarkowy z atrapą API potwierdził jedną grupę i zaznaczenie wszystkich 12 elementów. Kontrola lokalnego zapisanego szablonu Klanarchia nie znalazła zapisanych zestawów Przysług, więc bazy nie zmieniono; kopia/odczyt local-scripts/one-off/favours-group-20261206/. Bez PROD.

2026-12-06: do komponentów Klanarchii dodano Populację klanu (tekst wielowierszowy, domyślnie 240 × 72 pt, wspólne ustawienia czcionki i interlinii) oraz Tryb życia klanu (trzy niezależne checkboxy: Klan osiadły, Klan wędrowny, Włóczęga). Checkboxy domyślnie 7 × 7 pt, krok 9,7 pt; automatyczna wspólna grupa w drzewku, każdy element pozycjonowany osobno. Bez wymuszania wyłączności zaznaczeń. Lokalnie, bez zmian danych i PROD.

2026-12-06: kolor Klanarchii #6A4471 zapisano w lokalnej palecie jako Klanarchia i ustawiono w szablonie Klanarchia (rewizja 23). Nowe opcjonalne talentColourId szablonu nadpisuje wyłącznie ramkę i obrys heksu wszystkich talentów podczas renderowania na karcie, także druku/PDF. Nie zmienia źródłowych talentów, tekstów, innych ikon ani innych szablonów kart. W kreatorze po wybraniu miejsca talentu: Kolor ramek i heksów talentów, wyłącznie zapisana paleta; pusta opcja zachowuje kolory źródłowego szablonu talentu. Nie tworzono osobnego pustego talentu. Build, składnia PHP i test przeglądarkowy rzeczywistych danych przeszły: dziewięć ramek #6a4471, heksy z tym samym ID koloru, style tekstów i oryginał bez zmian. Kopia/narzędzia local-scripts/one-off/klanarchia-talent-colour-20261206/. Lokalnie, bez PROD i bez generowania PDF.

2026-12-06: Nazwa karty jest osobnym komponentem archetypu z obowiązkowymi dwiema jawnymi formami nazwy (męską/żeńską) i dotychczasowymi ustawieniami czcionki, koloru, wyrównania oraz geometrii. Formy wpisujemy w szablonie; domyślną wybieramy w Projektowaniu karty. Użytkownik wybiera jedną z nazw podczas wypełniania, bez zmiany wariantu, archetypu, cech lub talentów. Wybór trafia do wartości pola jako masculine/feminine i zmienia nagłówek w podglądzie, druku i PDF. Katalog pokazuje domyślną formę nazwy z karty; bazowa nazwa rekordu pozostaje bez zmian. Generał Milena na życzenie pozostaje stałym tekstem, bez wyboru. Lokalnie, bez PROD.

2026-12-06: nagłówek Nazwa karty automatycznie dopasowuje wspólny rozmiar czcionki dla obu form do istniejącego pola, z uwzględnieniem rzeczywistych obrysów liter i polskich znaków. Lista publiczna, lista Projektowania i nagłówek edytora używają wybranej formy; tak samo nazwa i tytuł eksportowanego PDF. Bez zmiany zapisanych nazw bazowych i geometrii pól. Przygotowane PDF-y szablonów zawierających Nazwę karty otrzymują nową wersję renderera (9); wymagają ręcznego odświeżenia.

2026-12-06: Twoja przestrzeń → Karty postaci zapisuje w historii przeglądarki otwarcie katalogu i karty. Wstecz wraca z karty do jej katalogu, następnie do listy katalogów; Dalej odtwarza widok. Przycisk Wróć korzysta z tej samej historii. Niezapisane zmiany wymagają potwierdzenia przy cofaniu, anulowanie zachowuje edycję i pozycję historii. Zmiany lokalne, bez bazy i PROD.

2026-12-06: w Twojej przestrzeni mobilnie Wróć i zoom znajdują się nad podglądem; Drukuj/PDF na końcu, pod polami do wypełnienia. Wybór formy nazwy archetypu jest stale widocznym przełącznikiem dwóch nazw przy Wróć, bez rozwijania sekcji i listy select; również na PC. Usunięto powtórną sekcję Nazwa karty w liście pól klienta. Wspólna kontrolka nazw używa dwóch opcji radio, obsługuje klawiaturę i blokadę podczas operacji.

2026-12-06: na wyraźne polecenie użytkownika wdrożono na https://whatthefrog.pl bieżący kod edytora (93 pliki), szablon i udostępnioną kartę Klanarchii, dwie potrzebne grafiki, fiolet #6A4471 oraz wybór form nazw 13 archetypów. Wdrożone: menu, wybór i anulowanie przygotowania PDF, układ mobilny, bezpośrednia edycja pól, komponenty Klanarchii, interlinia, Przysługi, nazwy męskie/żeńskie z dopasowaniem i historia przeglądarki. Zachowano wszystkie dane produkcyjnych talentów i dotychczasowe dane 18 kart, w tym sześć rzeczywistych talentów Śniącego. Publicznych kart: 14. Szablony edytuje tylko administrator, aplikacja/API wymagają uprawnienia twórcy lub administratora. Przygotowane pliki PDF wymagają ręcznego odświeżenia; nie generowano ich przy wdrożeniu.

2026-12-06: lokalnie dodano zapisywanie wypełnionych kart w Twojej przestrzeni. Zalogowany użytkownik z dotychczasowym dostępem do aplikacji ma Zapisz; pierwszy zapis pyta o nazwę postaci i tworzy prywatną kopię w Moich postaciach. Kolejne zapisy aktualizują tę samą kopię, a kliknięcie jej nazwy pozwala ją zmienić. Kopia przechowuje szablon i dane źródłowe w snapshot, własne wartości, checkboxy, dostępność talentów, formę nazwy, języki (także własne i skrócone) oraz wybór Darów Ciemności. Oficjalna karta i globalne talenty pozostają bez zmian. Lista i API pokazują wyłącznie karty bieżącego właściciela, zapis ma kontrolę rewizji; pierwszy zapis wykrywa zmianę źródła od otwarcia. Nie rozszerzano uprawnień dostępu do edytora. Bez wdrożenia na PROD.

2026-12-09: eksport TIFF używa na stałe Coated FOGRA39, zgodnie z poleceniem użytkownika. Usunięto wybór i przesyłanie profilu ICC z interfejsu; wybieramy tylko grupy talentów i katalog docelowy. Lokalny profil ze wskazanego standardu dostępny w prywatnym magazynie assets/profiles/CoatedFOGRA39.icc, poza kodem wtyczki. Build, składnia PHP i krótki test konwersji przeszły: CMYK, 600 ppi, kanał alfa i czarny 100% K. Temat geometrii/wychodzenia poza ramkę użytkownik odłożył; w tej zmianie nie zajmowano się nim. Bez PROD.

2026-12-09: eksport TIFF pobiera jedno archiwum ZIP, zamiast zapisu bezpośrednio do katalogu. Wybieramy grupy/podgrupy i klikamy Pobierz ZIP z TIFF-ami. Wewnątrz są pełne ścieżki grup, np. Dary Ciemności/Podgrupa/ABCD-1234.tif. Brak zależności od showDirectoryPicker, brak wyboru ICC; stały Coated FOGRA39, 600 ppi. Dotychczasowy PDF pozostaje bez zmian. Anulowanie lub błąd nie pobiera niekompletnego archiwum. Lokalnie, bez PROD.

2026-12-09: TIFF ma nazwany kanał maski Adobe Talent mask do wskazania w opcjach importu InDesign. CMYK FOGRA39 i 600 ppi bez zmian. Lokalna kontrola struktury i pikseli przeszła; rozpoznanie kanału w InDesign wymaga potwierdzenia.

2026-12-09: wycofano opisany wyżej eksperymentalny kanał Talent mask po odrzuceniu pliku przez InDesign użytkownika. Aktualnie standardowy TIFF CMYK z alfa unassociated; obsługa przezroczystości InDesign nadal wymaga naprawy i odbioru.

2026-12-09: lokalna opcja Eksportuj → PDF — pojedyncze talenty. Zaznaczanie grup jak w TIFF, jeden PDF według ID talentu, ZIP zachowuje grupy/podgrupy. PDF 1.4 zawiera raster 600 ppi, CMYK z osadzonym FOGRA39, białe wnętrze ramki i miękką maskę przezroczystości poza nią. Bez zmiany dotychczasowego eksportu zestawów PDF i bez PROD. Import do InDesign wymaga potwierdzenia użytkownika.

2026-12-10: usunięto opcję eksportu TIFF z menu i formularza oraz możliwość zwracania plików TIFF przez endpoint eksportowy. Pozostają dotychczasowe zestawy PDF i osobne talenty PDF w ZIP z katalogami grup. Konwersja CMYK używana wewnętrznie przez generator PDF bez zmian. Lokalnie, bez PROD. Build oraz PHP lint sprawdzone.

2026-12-10: odwołania do innych talentów w mechanice. Przycisk Talent oznacza zaznaczoną nazwę jako [talent: nazwa], pogrubionym Błękitem Zmroku. Drugi krok jest opcjonalny: lekki indeks bazy dopasowuje nazwy (wielkość liter i białe znaki pomijane), przycisk Powiąż zapisuje [talent: ID|nazwa]. Renderer HTML i wektorowy pokazują wyłącznie nazwę. Przy braku talentu, usuniętym ID lub kilku zgodnych nazwach panel informuje bez blokowania zapisu; przy duplikatach wybieramy ID. Zmiana nazwy powiązanego talentu jest pokazywana informacyjnie, bez samoczynnego przepisywania treści. Brak automatycznego wiązania i przechodzenia do innego edytora. Styl jest w lokalnej palecie; idempotentne narzędzie WP-CLI ke talent-reference-style (również ke seed). Kopia palety przed zmianą: local-scripts/one-off/talent-references-20261210/catalogue-before.json. Nie zmieniano istniejących talentów ani PROD.

2026-12-10: w edytorze talentu w Projektowaniu dodano wielowierszowe pole Komentarz dla dewelopera (do 10000 znaków), zapisywane głównym przyciskiem Zapisz razem z wersją talentu. Jedno pole wspólne dla języków, niezależne od notatek redakcyjnych i walidacji. Historia rozpoznaje zmianę komentarza; zapis ze starszego klienta bez tego pola zachowuje wcześniejszy komentarz. Nie dodano pola do treści renderowanej. Serwer usuwa developerComment z danych talentów w snapshotach kart użytkownika i odpowiedziach wyboru Daru Ciemności. Bez zmian schematu, istniejących danych talentów i PROD.

2026-12-10: usunięto automatyczne przeładowywanie biblioteki talentów na zdarzenie focus okna. Pozostawiono odświeżanie po zapisie i ke:templates-changed. Paleta nadal sprawdza aktualność po powrocie, ale nie podmienia tablic kolorów i oznaczeń, jeśli rewizja się nie zmieniła, co ogranicza ponowne składanie podglądów. Lokalnie, bez PROD. Build przeszedł; sprawdzono zależności efektów i zachowanie istniejących wyzwalaczy w kodzie, bez dodatkowego testu przeglądarkowego.

2026-12-10: rozszerzono poprawkę na całą aplikację. Usunięto pozostałe automatyczne odświeżanie na window.focus: w edytorze talentu i wspólnej palecie używanej przez wszystkie widoki. Zachowano początkowe pobranie danych, zmianę języka oraz zdarzenia ke:templates-changed i ke:palette-changed. Przeszukanie źródeł src i kodu wtyczki poza dist nie znalazło kolejnych listenerów focus/visibilitychange/pageshow odświeżających dane. Nie usuwano focus() służącego obsłudze klawiatury, formularzy i druku. Lokalnie, bez PROD. Kompilację sprawdzono.

2026-12-10: komentarz dla dewelopera wyróżniono przygaszonym granatem: tło #252D3B, obramowanie #526582 i jasny tekst #E4E8EF. Osobny stan focus #8DA7CF. Zmiana CSS lokalnie, bez zmian danych i PROD.

2026-12-10: komentarze deweloperskie są widoczne pod treścią na liście talentów w granatowym boksie, wyłącznie gdy istnieje komentarz. Edytuj otwiera pole z Zapisz komentarz i Anuluj. Zapis korzysta z istniejącego wersjonowania talentu: pobiera pełny bieżący rekord, porównuje rewizję i przesyła komentarz bez zmiany jego treści/ustawień. Przy braku tłumaczenia używa istniejącego PL, nie tworzy pustej wersji językowej. Konflikt zachowuje szkic i nie nadpisuje nowszej wersji. Element wspólny dla listy biblioteki i wyników wyszukiwania. Komentarze nadal poza kartą klienta i PDF. Lokalnie, bez PROD.

2026-12-10: bieżący kod wdrożony na PROD na polecenie użytkownika. Osobne PDF-y talentów, odwołania, komentarze i poprawki focus działają produkcyjnie. Bez zmian bazy; identyczne 27 tabel edytora i 25 opcji ke_*. Styl Talent dostarczany przez kod bez seedowania. Profil FOGRA39 w prywatnym magazynie. Kopia i wyniki opisane w AI.md, narzędzia local-scripts/one-off/editor-code-20261210/.

2026-12-13: lokalnie pole edycji liczb na podglądzie skaluje czcionkę do rzeczywistych wymiarów zamiast minimum 16 px. Sprawdzone w Firefoksie przy 54%, 32% i 200%, także dla 10. Dostęp publiczny na razie bez zmian — użytkownik chce najpierw sprawdzić wypełnianie kart.

2026-12-13: zgodnie z ostatecznym ustaleniem nie dodajemy flagi ani typu pustego talentu i nie wyłączamy walidacji. W Twojej przestrzeni przy każdym miejscu talentu (przypisanym lub pustym, również Dary Ciemności) dodano Zmień talent. Przycisk otwiera okno z nazwą miejsca/talentu oraz zapowiedzią przyszłej listy wyboru. Okno nie zmienia karty i nie pobiera listy; zamykane przyciskiem, Esc lub opuszczeniem karty. Zachowano wcześniejszy wybór Darów Ciemności. Docelowa metryka i dobór pasujących talentów pozostają do ustalenia z autorami. Build przeszedł po poprawce kolejności deklaracji stanu; bez testu przeglądarkowego. Bez zmian bazy i PROD.

2026-12-13: lokalnie Zmień talent także na podglądzie: dotknij talentu, następnie przycisku. Bez przewijania do panelu. Nakładka nie wchodzi do druku/PDF, otwiera wyłącznie zapowiedź listy wyboru.

2026-12-13: lokalnie wpisywany tekst w polach karty ma tę samą kursywę Linux Libertine co końcowy podgląd. Parametry rozmiaru, wyrównania, koloru i interlinii pozostają wspólne. Font kursywy osadzony w aplikacji, przejście edycja/podgląd sprawdzone w Firefoksie.

2026-12-13: w lokalnym katalogu Krew lodowej zmarzliny dodano osiem szkiców kart: cztery frakcje oraz Egzorcysta, Żerca, Kronikarz i Rzecznik. Kopie bazowych kart Klanarchii, bez udostępniania i bez PDF. Oryginały, talenty i szablony niezmienione; PROD bez zmian.

2026-12-13: osiem szkiców Krew lodowej zmarzliny uzupełnionych danymi z PDF użytkownika; porządek katalogu i przyszłego kompletu: Rytualiści, Egzorcysta, Soldaci, Żerca, Mechaniści, Kronikarz, Hanzyci, Rzecznik. Bez publikacji, generowania PDF i zmian PROD. Wszystkie cztery pola skaz/relacji wymagają jeszcze dopasowania typografii do długości tekstu. Karta Klanarchii ze strony 9 źródła poza obecnym zakresem.

2026-12-13: Projektowanie kart ma indywidualną wielkość czcionki pól tekstowych (4–72 pt, dziedziczenie/reset z szablonu), zapisywaną w document.textFontSizes. Działa w podglądzie/edycji, kliencie i eksporcie; bez kontrolki w Twojej przestrzeni. Długie opisy czterech kart przygody ustawiono na 9 pt i potwierdzono brak przepełnienia. Dodano pustą kartę Klanarchii jako dziewiąty szkic w katalogu przygody. Lokalnie, PROD bez zmian.

2026-12-13: dziewięć kart Krew lodowej zmarzliny udostępniono lokalnie w Twojej przestrzeni, w ustalonej kolejności. Treść i style bez zmian; PROD i ogólne uprawnienia aplikacji bez zmian.

2026-12-13: podgląd i aktywne pole tekstowe mają zgodne łamanie wierszy: bez automatycznego dzielenia wyrazów, wspólne logiczne wymiary/skala. Ręczne akapity zachowane. Sprawdzone w Firefoksie na czterech opisach w trzech skalach. Zmiana lokalna, bez danych i PROD.

2026-12-13: Na polecenie użytkownika wdrożono bieżący kod i otwarto Twoją przestrzeń dla wszystkich. Publiczne: wejście, bootstrap, katalogi, udostępnione karty, przypisane im grafiki i pobieranie gotowych PDF. Moje postacie i Moje talenty dla gościa pokazują wymóg logowania; Zapisz widoczne i przygaszone, z informacją po najechaniu/kliknięciu. API personal-cards wymaga zalogowania, odczyt/zapis sprawdza właściciela; Projektowanie nadal ke_can_access, szablony kart administrator. Nie otwarto biblioteki grafik ani roboczych kart. Zapis zalogowanych pozostaje aktywny; ostrzeżenia o wersji testowej i możliwym usunięciu prywatnych kart widoczne.
Wdrożenie: 11 zmienionych plików, 94 sumy SHA-256 zgodne. Wszystkie 27 tabel edytora i opcje ke_* identyczne przed/po; bez migracji, importu, seedowania i zmian treści PROD. Lokalnych kart przygody i ustawienia ich kolejności nie importowano. Kopia kodu/bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-124055/. Build, PHP lint i anonimowy test WWW/API lokalnie oraz na PROD przeszły. Kontrola ról klient/twórca/admin w pamięci CLI bez zapisu kont/sesji przeszła. Narzędzia/raporty: local-scripts/one-off/editor-public-20261213/.

2026-12-13: Na polecenie użytkownika selektywnie przeniesiono na PROD dziewięć udostępnionych kart katalogu Krew lodowej zmarzliny z localhost, z wartościami i indywidualnymi rozmiarami czcionek. Kolejność: Rytualiści, Egzorcysta, Soldaci, Żerca, Mechaniści, Kronikarz, Hanzyci, Rzecznik, Klanarchia. Zapisano cardOrder tylko tego katalogu w ke_card_folders. Wspólne szablony i 31 grafik były już identyczne na PROD, bez kopiowania/podmiany. Wszystkie użyte kody talentów istnieją na PROD; nie importowano treści talentów. Dodano tylko brakujące języki warkot i nekroryt oraz ich zdarzenia, bez powiązań domyślnych frakcji; lokalne ID 11/12 zmapowano na produkcyjne 10/11 w rekordach i fieldId kart.
Kopia bazy/kodu: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-124748/. Pierwsza transakcja została wycofana: brak istniejącej opcji katalogów (wcześniej działały wartości domyślne). Kontrola odcisków wszystkich 27 tabel i opcji potwierdziła pełny rollback. Poprawiona transakcja utworzyła tylko brakującą opcję i zatwierdziła import. Kontrola: +9 kart i wersji, +2 języki i zdarzenia; 23 pozostałe tabele bez zmian, wszystkie wcześniejsze wiersze czterech rozszerzanych tabel bez zmian. Pozostałe opcje bez zmian. Anonimowy odczyt wszystkich dziewięciu dokumentów porównany do lokalnych z mapowaniem języków; lista WWW i kolejność zgodne. Nie generowano ani nie przenoszono gotowych PDF. Narzędzia/plan/kopie/raporty: local-scripts/one-off/adventure-release-20261213/.

2026-12-13: Lokalnie zoptymalizowano otwieranie Kart postaci. Diagnoza: osobne żądania listy i katalogów budowały pełne snapshoty wszystkich kart na potrzeby sprawdzania PDF; powtarzano walidację tych samych szablonów i odczyty palety/talentów. Na wejściu z innej zakładki zdarzenie menu dodatkowo uruchamiało pobieranie przed aktywacją komponentu. Dodano pamięć zależności wyłącznie w obrębie pojedynczej odpowiedzi (card-read-cache.php, finally usuwa ją także po wyjątku), bez cache między żądaniami i bez zmiany aktualności PDF. Brak plików PDF sprawdzany przed budowaniem snapshotu; katalog z brakującym PDF nie oblicza odcisków pozostałych kart. Opcjonalne public-cards?folders=1 zwraca katalogi i listę razem, używane przez klienta; zachowane stronicowanie. Nieaktywny komponent nie obsługuje zdarzenia powrotu do katalogu. Dodano komunikat Wczytywanie kart.
Pomiary 23 lokalnych publicznych kart: lista 1816.6 ms / 7520 zapytań -> 353.2 ms / 857; katalogi 1860.9 ms / 7459 -> 3.2 ms / 3; połączone żądanie 369.2 ms / 860. Poprzednie odpowiedzi listy, katalogów i snapshotu porównane w całości: identyczne; sprawdzono izolację pamięci odpowiedzi i czyszczenie po wyjątku. Build i test przeglądarkowy przeszły: jedno żądanie na kliknięcie, dziewięć kart przygody i otwarcie karty, bez zapisów. Pełny czas od kliknięcia do katalogów w tej próbie 5424 ms; samo lokalne HTTP WordPressa nadal wolne (bootstrap 3804 ms, katalogi 2505 ms), więc pozostałego opóźnienia nie przedstawiamy jako naprawionego. Nie diagnozowano jeszcze szczegółowo kosztu startu WP. Bez zmian bazy i PROD. Narzędzia/raporty: local-scripts/one-off/catalogue-performance-20261213/.

2026-12-13: Po zgłoszeniu, że poprawy nie czuć, zmierzono cały przebieg w świeżej sesji, nie tylko PHP. Przed kolejną zmianą: kliknięcie -> katalogi 3.5–4.5 s, ikony listy dodatkowe 5.7–6.4 s, kliknięcie Wypełnij -> pełny podgląd 13.7–14.5 s. Profil CPU: 12.7 z 13.8 s bezczynności/czekania, więc nie zmieniano silnika składu. Użytkownik doprecyzował, że chodzi o wejście w zakładkę i pojawienie się katalogów.
Dane startowe uprawnień, publicznego katalogu i jego ikon są teraz przekazywane w konfiguracji strony wygenerowanej przez WordPressa; eliminujemy kolejne uruchomienia WP na bootstrap i pierwsze kliknięcie. W razie błędu pozostaje dotychczasowy REST. Pierwsze świeże kompletne dane są używane od razu; po upływie 30 s i przy kolejnych wejściach odświeżanie pracuje w tle, bez blokowania już wyświetlonych katalogów. Zapobieganie równoległym duplikatom refresh; odświeżanie w tle nie zmienia busy zapisu/otwierania karty. Nie zmieniano uprawnień ani danych źródłowych.
Opcjonalne icons=1 w public-cards zwraca mapę tylko ikon kart z danej publicznej strony (SVG <=128 KiB/szt., łącznie <=2 MiB oryginałów), bez powielania wspólnych ikon; pozostałe używają zwykłego pobrania. Eliminuje kilkanaście żądań WP. Oryginały bez zmian. Uprawnienie do grafiki sprawdza jej odnośnik w aktualnej publicznej karcie/szablonie zapytaniem SQL, zamiast wielokrotnie walidować każdy szablon. Pełne porównanie 70 lokalnych grafik: identyczne uprawnienia, 36 dozwolonych i 34 odmowy; 3778 -> 70 zapytań w tej kontroli. Prywatne kopie nadal sprawdzane po właścicielu. Dane ikon porównane bajtowo.
Fonty startują wcześniej; dodano bezstratne kopie WOFF 1.0 zgodne z https://www.w3.org/TR/WOFF/ (bez usuwania znaków i zmiany tabel), używane przez skład i CSS. Transfer pięciu fontów 3361536 -> 1703612 B. Oryginalne TTF zachowane; tabela po tabeli porównana do oryginału, a opentype.js porównał wszystkie kontury i szerokości 9395 glifów oraz próbki kerningu. Dodano ograniczoną do 48 MiB pamięć Blob grafik w sesji aplikacji, czyszczoną przy zmianie API/nonce; brak trwałego cache prywatnych danych.
Końcowy test lokalny: kliknięcie -> katalogi 166 ms, ponowne wejście 78 ms; celowo wstrzymane żądanie odświeżenia nie blokuje wyboru katalogu/karty. Zero dodatkowych żądań bootstrapu/ikon, dziewięć kart przygody i otwarcie karty poprawne, bez zapisów. Pełny podgląd w odrębnym pomiarze nadal 6.9 s, a pierwsze ładowanie całej strony w DEV/Vite 14.1 s; tych opóźnień nie przedstawiamy jako naprawionych. Build przeszedł. Konieczne pełne odświeżenie strony, by wczytać nową konfigurację SSR. Lokalnie, bez zmian bazy i PROD. Raporty/skrypty: local-scripts/one-off/catalogue-performance-20261213/ (catalogue-ux.json, waterfall-*.json, verified-assets.json, fonts-verified.json).

2026-12-13: Na polecenie użytkownika wdrożono na PROD optymalizacje katalogu (SSR danych startowych, nieblokujące odświeżanie, wspólne odczyty zależności/PDF, ikony w jednej odpowiedzi, szybka autoryzacja grafik, pamięć Blob i bezstratne WOFF). 21 zmienionych plików, zgodność 99 sum SHA-256. Kopia kodu/bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-140656/. Nowy helper instalowany przed plikiem głównym i pozostałymi zależnościami, manifest na końcu; zachowano starsze haszowane zasoby. Bez importów/migracji/seedowania. Odciski wszystkich 27 tabel i opcji ke_* identyczne bezpośrednio przed/po publikacji. Test anonimowy PROD: katalogi po kliknięciu 37 ms, ponowne wejście 38 ms, działają przy wstrzymanym odświeżaniu; brak dodatkowego bootstrapu/żądań ikon, dziewięć kart przygody i otwarcie karty poprawne. Kontrola ról klient/twórca/admin w pamięci CLI bez zapisu sesji/kont przeszła; szablony nadal tylko administrator.
Zdiagnozowano przygotowanie PDF Mechanistów na bieżących publicznych snapshotach PROD odtworzonych lokalnie. Zwykła karta eksportuje się poprawnie. Karta przygody da8f3434-7668-4dd7-9ccc-c1a79ba1d916 jest blokowana przez przepełnienie obszaru Pole języków (dcb6114e-93f4-471b-90af-a73bad2e7e4a): 176.5 x 38 pt, bazowe 9 pt / interlinia 10.8, cztery języki z opisami. Dodano w Projektowaniu indywidualną wielkość czcionki także dla języków, używając istniejącego textFontSizes; skala interlinii zachowana, brak zmian wspólnego szablonu. Serwer dopuszcza ten istniejący rodzaj komponentu. Błąd przygotowania/eksportu wskazuje teraz nazwę karty, konkretne pole i komunikat, zamiast ogólnego Popraw podgląd. Nie wyłączono ochrony przed obcięciem tekstu.
Próbne 8 pt nadal przepełniały obszar; 7.5 pt w kopii w pamięci zachowało pełną treść i przeszło eksport. Oba próbne PDF-y poprawnie odczytane pdf-lib: 1 strona / 27 interaktywnych pól, odpowiednio 24992576 i 25058545 B. Upload przechwycono lokalnie; nie wygenerowano pliku na PROD i nie zmieniono rozmiaru ani treści produkcyjnej karty (treść referencyjna). Użytkownik może ustawić 7.5 pt w Pole języków konkretnej karty przygody i ponowić przygotowanie PDF. Build i produkcyjny PHP lint przeszły. Narzędzia/raporty oraz próbne PDF-y: local-scripts/one-off/editor-performance-release-20261213/ (mechanists-*.json, pdfs-verified.json, catalogue-ux.json, published.json).

2026-12-13: Użytkownik doprecyzował, że cech archetypu nie można zmieniać w wynikowym interaktywnym PDF, a nie w edytorze WWW. Przyczyna: dotychczasowy eksport tworzył AcroForm wyłącznie dla checkboxów, cyfry były częścią statycznego SVG. Lokalnie dodano AcroFormTextField dla wszystkich istniejących pól liczbowych: stabilne fieldId, bieżące wartości/defaulty, centrowanie, ograniczenie długości 1 lub 2 znaków i walidacja zakresu AA/V w czytnikach obsługujących skrypty PDF. Zero nadal ukryte dla odpowiednich liczników. Opisy pól UTF-16 zawierają nazwę i zakres. Domyślna cyfra jest przeniesiona ze statycznej strony do pojedynczego strumienia AP pola (oryginalny wygląd renderowany do transparentnego PNG 600 dpi); po zmianie nie zostaje poprzednia cyfra pod spodem. W trakcie edycji/odtwarzania zmienionego wyglądu czytnik używa standardowego Helvetica i koloru pola. Checkboxy zachowują dotychczasowe wyglądy. XObject AP alokowany dopiero podczas serializacji, aby uniknąć kolizji numerów obiektów jsPDF.
Renderer przygotowanych PDF podniesiono lokalnie do wersji 10, by istniejące pliki bez pól liczbowych zostały oznaczone jako nieaktualne po wdrożeniu; bez automatycznego generowania. Próba na publicznym snapshotcie Egzorcysty z PROD odtworzonym lokalnie: 9 cech edytowalnych, razem 10 pól liczbowych (także przewaga), 21 checkboxów, jedna strona. pdf-lib i PDF.js odczytały pola jako Tx, bez readOnly, z maxLen=1; zmiany, zapis i ponowne otwarcie przeszły w obu bibliotekach. Wartości początkowe, pozycje i normalne strumienie wyglądu sprawdzone. Node PDF.js zgłosił brak natywnego OffscreenCanvas/Helvetica i użył fallbacku; odczyt i zapis przeszły. Próba uploadu przechwycona, żadnych zapisów karty/PDF na PROD. Raport i pliki: local-scripts/one-off/pdf-number-fields-20261213/. Poprawka tylko lokalnie, wymaga wdrożenia i ręcznego ponownego przygotowania PDF-ów.

2026-12-13: Na wyraźne polecenie użytkownika wdrożono na PROD pola liczbowe interaktywnego PDF: cechy, żetony przewagi i pozostałe liczniki. Zmieniono 8 plików; zgodność 99 sum SHA-256 potwierdzona. Renderer PDF v10 oznacza stare przygotowane pliki jako nieaktualne; nie usuwano ich ani nie uruchamiano automatycznej generacji. Kopia kodu/bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-143554/. Odciski wszystkich 27 tabel edytora i opcji ke_* identyczne bezpośrednio przed/po. Brak importów, migracji, zmian kart/talentów i zapisu sesji testowej.
Odbiór: anonimowy eksport PDF Egzorcysty z rzeczywiście wdrożonej strony PROD do lokalnego pliku przeszedł, bez żądań zapisu API. W tym pliku pdf-lib i PDF.js potwierdziły 9 edytowalnych cech, łącznie 10 pól liczbowych i 21 checkboxów; wartości początkowe, brak readOnly, długość i położenie pól oraz strumienie wyglądu zgodne. Zmiana wszystkich cech, zapis i ponowne otwarcie przeszły. Żetony: początkowe zero puste, wartości 3 i 0 zapisane i odczytane w obu przebiegach, walidacja AA/V dopuszcza 0–3 i odrzuca 4/9/10/litery. Kontrola ról klient/twórca/admin w pamięci CLI przeszła, szablony tylko dla administratora. Node PDF.js użył fallbacku Helvetica/OffscreenCanvas podczas przeliczania wyglądu, odczyt i zapis poprawne. Narzędzia/raporty, pobrany PDF i próby zapisu: local-scripts/one-off/editor-number-fields-release-20261213/. Przed przygotowaniem nowych plików użytkownik powinien odświeżyć edytor; dotychczas pobrane PDF-y nie zmieniają się.

2026-12-13: Zdiagnozowano zgłoszone 24 MB na jednostronicowy PDF. W rzeczywistym pliku z PROD 24294974 B: 19416844 B nieskompresowanych obrazów i masek (16 strumieni), 4729857 B nieskompresowanego opisu strony oraz ok. 93 KB skompresowanych obrazków pól. Przyczyną było globalne compress:false wprowadzone jako obejście błędu pustych słowników AcroForm w jsPDF. Pola formularza nie odpowiadają za główny rozmiar.
Lokalna poprawka: compress:true dla bezstratnej kompresji treści i oryginalnych obrazów, ale wrapper internal.putStream przekazuje filters=[] wyłącznie przy braku danych, żeby słowniki pól/AcroForm nie zamieniały się w niepoprawne puste strumienie. Nie zmieniano rozdzielczości, formatów źródłowych ani geometrii. Renderer v11 oznaczy duże przygotowane pliki jako nieaktualne po wdrożeniu; bez automatycznej generacji.
Próba Egzorcysty na aktualnym publicznym snapshotcie PROD odtworzonym lokalnie: 3653491 B zamiast 24291612 B przy identycznej ścieżce eksportu (~85% mniej). Po kompresji obrazy zajmują 2199111 B, opis strony 1396134 B. pdf-lib i PDF.js potwierdziły wszystkie 31 pól (10 liczb, 21 checkboxów), zmianę/zapis 9 cech i żetonów 0/3 oraz walidację zakresu. Ghostscript wyrenderował oba pliki tą samą ścieżką w 144 dpi: 1191 x 1684 px, zero różnic kanałów/pikseli. Build przeszedł. Bez nowych zależności, zmian danych ani PROD. Raporty/próbne PDF-y: local-scripts/one-off/pdf-size-20261213/ (before.json, after.json, visual.json, verified.json).

2026-12-13: Lokalnie poprawiono wygląd i edycję formularza PDF w rzeczywistym wbudowanym czytniku Firefoksa. Cechy i liczniki zachowują oryginalny rysunek do kliknięcia; dodano edytowalne pola tekstowe (m.in. imię, klan, skaza/relacje i aspekty warte odnotowania). Statyczne teksty i nazwa wariantu pozostają grafiką. Oryginał jest w readonly Tx/AP 600 dpi, przezroczysty przycisk otwiera ukryte Tx z właściwą wartością; po wyjściu bez zmiany wraca oryginał. Po zmianie zostaje wpisana wartość. Ten mechanizm wymaga włączonej obsługi skryptów PDF; czytniki bez niej nie otworzą tych pól. Nie deklarować zgodności z Chrome ani wszystkimi czytnikami.
Naprawiono brak DA i kodowanie V/DV UTF-16BE w jsPDF, podwójny AP generowany przez getter hasAppearanceStream oraz lokalny BBox podczas serializacji. Wbudowany Linux Libertine z zestawem znaków łacińskich/polskich i interpunkcją umożliwia dopisywanie: bez tego Firefox ustawiał NeedAppearances i po zapisie czyścił niezmienione readonly pola. Widoczność oryginału jest przechowywana w Tx, gdyż Firefox nie utrwala zmian widoczności push buttonów. Sprawdzono rzeczywisty zapis i ponowne otwarcie PDF w Firefoksie: cecha 5→7, przewaga pusta→3, imię i opis z polskimi znakami oraz przejście bez zmiany. Oryginalny wygląd pozostałych pól sprawdzony wizualnie. Kompresja bezstratna pozostaje; próbna karta Zmarzliny ok. 4.05 MB. Renderer lokalny v11 (razem z kompresją); bez wdrożenia, zmian danych ani automatycznego przygotowania plików. Narzędzia i próbne pliki: local-scripts/one-off/pdf-field-appearance-20261213/.

2026-12-13: Zgłoszenie 24 MB po kliknięciu Pobierz PDF dotyczyło Egzorcysty w katalogu Zmarzliny, nie podstawowego Egzorcysty. Potwierdzono lokalny aktualny plik 25202389 B, zapisany 13.12 o 15:37 UTC: tylko 31 pól, stary generator bez kompresji i bez nowych tekstów. Stara otwarta sesja mogła pobrać nowy fingerprint i zapisać stary format jako aktualny. Renderer podniesiono lokalnie do v12; klient przekazuje rendererVersion pochodzący z modułu generatora, a upload odrzuca brak/starą wersję przed zapisem z komunikatem o odświeżeniu edytora. Nie wywodzić wersji generatora wyłącznie z fingerprintu danych. W Twojej przestrzeni status pobierania zmieniono z Wczytywanie kart na Pobieranie pliku.
Przygotowano PDF wskazanej karty z bieżącego lokalnego snapshotu, zachowując dane: 4049674 B, jedna strona, 63 pola łącznie z pomocniczymi wyglądami, edytowalne teksty. Stary plik skopiowano do local-scripts/one-off/pdf-local-size-20261213/old-prepared-backup.pdf. Po kontroli fingerprintu opublikowano nowy plik atomowo w lokalnym magazynie; poprzedni pozostał zachowany. Kontrola odrzucenia renderera 11 przeszła, build przeszedł. Bez zmian treści/bazy ani PROD. Przygotowanie i narzędzia: local-scripts/one-off/pdf-local-size-20261213/.

2026-12-13: Lokalnie poprawiono pozycjonowanie ołówkowych cyfr w PDF. ResourceValue renderuje SVG jako display:block, również w technicznym podglądzie używanym przez Przygotuj PDF; usuwa to wpływ linii bazowej tekstu i przycinanie/przesunięcia cyfr. Domyślna szarość pól liczbowych i wariantu faint zmieniona #d4d4d4→#bfbfbf, zachowując indywidualnie przypisane kolory. Renderer klient/serwer v13 oznacza wcześniejsze pliki jako nieaktualne.
Próba bieżącego lokalnego Egzorcysty Zmarzliny: wszystkie 9 SVG pokrywa pola 13×13 pt bez przesunięcia (top/left=0), bez błędów podglądu; build przeszedł. Nowy PDF 4053976 B obejrzany w rzeczywistym Firefoksie i wyrenderowany Ghostscriptem 300 dpi — kompletne cyfry, także poprzednio brakująca Krzepa. W lokalnym magazynie opublikowano plik po kontroli fingerprintu, stare pliki zachowane. Pobranie przez publiczne API ma identyczny SHA-256. Bez zmian danych ani PROD. Raport position-result.json, position-firefox.png i number-position-crop.png w local-scripts/one-off/pdf-local-size-20261213/.

2026-12-13: Naprawiono wspólny błąd znikania zawartości pól PDF po wejściu/wyjściu bez zmiany. Poprzedni readonly Tx/AP po zmianie widoczności przechodził w Firefoxie na pusty natywny input (sandboxModified); test widoczności nie weryfikował samego rysunku. Zastąpiono go pomocniczym readonly checkboxem z własnym On/AP. Rzeczywista wartość nadal jest wyłącznie w edytowalnym Tx o pierwotnym fieldId, pomocnicze pola __original_* i __edit_* nie mają znaczenia mechanicznego.
Liczby otrzymują przygotowane rysunki wszystkich dozwolonych wartości (600 dpi, transparentne), w tym wybraną czcionkę i kolor; po wyjściu z edycji także nowa wartość wraca do ołówkowego wyglądu. Dotyczy cech, żetonów przewagi i innych liczników. Zero ukrywane zgodnie z konfiguracją. Warianty przechowywane w On/Off, widoczność odtwarzana przy otwarciu dokumentu. Off nie ma własnego strumienia AP, aby Firefox nie nakładał niebieskich filtrów pustych wariantów. Ukryty edytor ma pusty AP z zasobami fontów; zapobiega to NeedAppearances i zastępowaniu oryginalnych grafik standardowymi znacznikami po zapisie polskich znaków. Obowiązuje wcześniejsze ograniczenie: wymagane skrypty PDF, zgodność potwierdzona w Firefoxie.
Renderer klient/serwer lokalnie v14. Rzeczywisty Firefox: 14 pól, dwa cykle natywnego kliknięcia i wyjścia bez zmiany; sprawdzono On/Off, widoczność oraz hasze pikseli rysunków, nie tylko obecność inputa. Zapis i ponowne otwarcie bez zmian zachowują całość. Zmiana cechy na 7, przewagi na 3, ponowne wejście bez zmiany, polskie znaki i zapis/otwarcie przeszły; zero ponownie puste. Kontrola wizualna unchanged.png/changed.png i render druku Ghostscript potwierdzają ołówkowe 7/3 i pozostałe wartości; bez NeedAppearances. Ghostscript ostrzega tylko o celowo pustych przyciskach edycji bez AP. Build przeszedł.
Przygotowano i opublikowano lokalnie oryginalnego Egzorcystę Zmarzliny z bieżącego snapshotu: 4432389 B, 137 pól łącznie z pomocniczymi. Kontrola fingerprintu przed zapisem i SHA-256 pobrania publicznym API przeszła. Starsze pliki zachowane. Bez zmian treści/bazy ani PROD. Raporty/próby w local-scripts/one-off/pdf-restore-20261213/ (verified.json, downloaded.pdf, unchanged.png, changed.png, printed.png).

2026-12-13: Uproszczono lokalnie Pobierz PDF/ZIP zgodnie z decyzją użytkownika: udostępniana jest ostatnia przygotowana wersja pliku, z wersją wydrukowaną w dokumencie, niezależnie od późniejszych zmian danych/szablonów/talentów. Pobranie PDF odczytuje jedynie nazwę i publiczny status karty oraz najnowszy zapisany plik (mtime; normalny upload pozostawia jeden plik). Nie buduje snapshotu ani fingerprintu. Publiczny katalog sprawdza obecność plików, także ostatniego ZIP-a. Aktualność pozostała w Projektowaniu: public-cards?pdfStatus=1 wymaga ke_can_access; kreator PDF używa tego trybu i poprawnej paginacji z &. Walidacja i atomowe publikowanie nowych plików bez zmian.
Przeglądarka pobiera bezpośrednio z endpointu przez link download; usunięto fetch→Blob→ObjectURL i blokowanie aplikacji/komunikat Pobieranie pliku. Zachowano odmowę pobrania nieudostępnionej lub nieznanej karty. Weryfikacja: PHP lint i build przeszły, istniejąca starsza wersja pozostaje dostępna mimo statusu outdated w Projektowaniu, anonimowy dostęp do szczegółowego sprawdzania aktualności odrzucony. Backend pobrania: 2 zapytania/1.71 ms. Rzeczywisty przycisk Pobierz PDF: natywne pobranie 4412049 B, bez fetch i bez blokowania UI. Test przy starcie strony: nagłówki 6.7 s (kolejka/start WP); osobne pomiary HTTP po uspokojeniu: PDF 2.31 s, zwykłe REST 2.01 s — pozostały narzut dotyczy WordPressa, nie analizy PDF. Bez zmiany danych ani PROD. Raporty: local-scripts/one-off/pdf-direct-download-20261213/.

2026-12-13: Otwieranie karty sygnalizowane kręciołkiem i napisem „Wczytywanie karty…” na wybranym kafelku (katalog oraz Moje postacie), bez komunikatu nad listą.

2026-12-13: Na wyraźne polecenie użytkownika wdrożono ostatnie zmiany na PROD: kompresję i poprawki interaktywnych PDF (renderer v14, przywracanie oryginału i ołówkowych nowych liczb), pobieranie gotowego pliku bez porównywania aktualności/Blob oraz Wczytywanie karty z kręciołkiem na klikniętym kafelku. Zmieniono 10 plików (8 dist, card-folders.php i personal-cards.php); zweryfikowano 99 sum SHA-256. Kopia kodu i pełnej bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-164929/. Wszystkie 27 tabel edytora i opcje ke_* identyczne bezpośrednio przed/po wdrożeniu. Nie importowano danych, nie zmieniano kart/talentów i nie podmieniano gotowych plików PDF na PROD; nie uruchamiano automatycznej generacji. Oryginały ikon/source i jednorazowe narzędzia wykluczone z paczki.
Odbiór rzeczywistej strony PROD: wskaźnik tylko na wybranym kafelku, znika po błędzie; uprawnienia anonim/klient/twórca/admin sprawdzone w pamięci, szablony wyłącznie admin. Publiczne pobranie: status 200, dwa zapytania, handler 5.94 ms bez snapshotu. Z rzeczywiście wdrożonej aplikacji wyeksportowano anonimowo Egzorcystę do lokalnego PDF 4218987 B, jedna strona, 137 pól wraz z pomocniczymi, edytowalne cechy i skrypt otwarcia. Zero zapisów API. Dotychczas przygotowane PDF-y nadal mają wcześniejszą zawartość; poprawki generatora obejmują nowo przygotowane pliki. Narzędzia/raporty: local-scripts/one-off/editor-ui-pdf-release-20261213/.
