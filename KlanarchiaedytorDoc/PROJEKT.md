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
