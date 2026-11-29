# Bazy aspektów i języków

Ustalenia z 16.11.2026. Funkcje do wdrożenia w Klanarchia_edytor.

## Wspólne miejsce w aplikacji

- W sekcji „Projektowanie” dodamy pozycję „Bazy” z podmenu.
- Pierwsze ustalane bazy: aspekty i języki. Będzie można dodawać kolejne rodzaje baz.
- Talenty pozostają w obecnym miejscu menu. Podmenu Baz obejmuje Aspekty i Języki; Słownik jest osobną pozycją obok Baz.
- Bazy są edytowalne z poziomu aplikacji.
- Dane zapisujemy przez chronione API wtyczki w bazie WordPressa, nie w plikach JSON.
- Model tabel, migracje, uprawnienia i współpraca z istniejącymi stylami oznaczeń wymagają projektu przed implementacją.
- Dane mają współpracować z PL/EN. Sposób identyfikacji nazw w różnych językach pozostaje otwarty.

## Aspekty

- Aspekty frakcji od 17.11.2026 mają stałe numeryczne ID, zgodnie z nową decyzją użytkownika. Nazwa i kolejność są edytowalne bez zmiany ID. Wykrywanie aspektów w talentach nadal rozpoznaje znaczniki po nazwie; nie migrowano go do ID.
- Rodzaj jest osobnym polem: aspekt frakcji, aspekt talentu; przewidujemy kolejne rodzaje.
- Samo wystąpienie aspektu w talencie nie określa jego rodzaju.
- Korzystamy z istniejącego znacznika `[aspekt: nazwa]` w treści talentów i wspólnego stylu aspektu.
- Potrzebna jest funkcja przeszukująca talenty w poszukiwaniu tych oznaczeń i ustalająca powiązania po nazwie.
- Nazwa jest kluczem rozpoznania treści; ewentualny techniczny klucz tabeli nie zmienia tej zasady.
- Reguły porównywania nazw, zatwierdzanie nowych wpisów, zmiana nazw i możliwość kilku rodzajów jednego aspektu pozostają do ustalenia.
- Zmiana nazwy musi uwzględniać odwołania i istniejącą historię talentów. Nie przepisujemy historycznych wersji bez osobnej decyzji.

## Języki świata gry

- Baza języków używa stałego numerycznego ID w API i relacjach; nazwa jest edytowalna.
- Chodzi o języki postaci, nie język interfejsu PL/EN.
- Nazwy języków wyświetlamy kursywą, również w treści talentów.
- Język w treści wymaga rozpoznawalnego oznaczenia. Sama kursywa nie wystarcza, bo służy także innym fragmentom tekstu.
- W rozmowie zaproponowano `[język: nazwa]`; składnia wymaga potwierdzenia i podłączenia do obecnych oznaczeń oraz składu SVG/PDF.
- Przewidujemy przeszukiwanie talentów pod kątem oznaczonych języków i powiązanie ich z bazą.
- Karta Soldatów korzysta z listy języków z checkboxami i możliwością dopisania własnych. Dopisanie na karcie nie oznacza jeszcze ustalonej reguły zapisu do wspólnej bazy.

## Stan

Lokalnie dodano menu Projektowanie → Bazy z podmenu Aspekty i Języki. Ekrany baz są puste; edycja, zapis i skanowanie nie są jeszcze wdrożone. Osobna pozycja Słownik prowadzi do pustego ekranu. Talenty pozostają w obecnym miejscu menu. Rozwiązanie wykonane omyłkowo w Klanarchia_karty_postaci nie jest implementacją dla Klanarchia_edytor i nie jest przenoszone.

Powiązane: [[Szablony kart postaci]], [[Projekt bazy danych]], [[Skład tekstu i fonty]]. Zadania utrzymujemy w [[TODO]].

## 2026-11-16 — Lewy panel i wykrywanie aspektów talentów

Lokalnie działa stałe menu po lewej: Aspekty frakcji → Soldaci, Mechaniści, Hanzyci, Rytualiści oraz Aspekty talentów → Wszystkie. Bez wyboru widoczna jest prośba o wybór grupy. Listy aspektów frakcji nadal nie są wdrożone.

Wszystkie wykrywa aspekty przy pierwszym wejściu. Przycisk Wykryj ponawia odczyt. Przeszukujemy oznaczenia [aspekt: …] w fabule i mechanice aktualnych, niearchiwizowanych talentów całej biblioteki, również ze statusem Wycofany. Dla EN stosowany jest odczyt z fallbackiem do PL jak w narzędziach biblioteki. Wynik obejmuje wszystkie znalezione nazwy, liczbę wystąpień i źródłowe talenty. Wyszukiwanie po nazwie pomija wielkość liter i polskie znaki; sortowanie po nazwie lub liczbie wystąpień. Nazwy w wynikach nie są automatycznie scalane według podobieństwa.

GET aspects/detect korzysta z istniejącego ke_can_access i ke_api_run; tylko odczyt, bez nowych tabel, migracji, zapisu indeksu czy zmian treści talentów. Wynik pozostaje w pamięci interfejsu. Indeks w bazie, wyszukiwanie bez wyboru, podobieństwa i edycja aspektów frakcji pozostają dalszym zakresem w TODO.

Lista wykrytych aspektów ma zwarte wiersze: nazwa i liczba talentów. Kliknięcie rozwija źródłowe talenty; początkowo szczegóły są zwinięte. Liczba wystąpień jest dostępna w podpowiedzi licznika.


Nazwy talentów źródłowych otwierają szybki podgląd karty w oknie modalnym. Korzysta z bieżącego talentu, aktualnego szablonu i wspólnych stylów/składu. Zamknięcie krzyżykiem, Escape lub kliknięciem poza oknem wraca do listy. Bez otwierania edycji i bez zapisu danych.


## 2026-11-16 — Zapis aspektów frakcji

Wdrożono lokalnie listy frakcji: dodawanie, edycję i usuwanie, zapis z historią i kontrolą rewizji. Z PDF zaimportowano 34 wpisy PL. EN bez automatycznego tłumaczenia. Dokładne listy, tabele, API i kopia: [[Aspekty frakcji]]. Wcześniejsze wzmianki o pustych listach opisują stan przed tym etapem.

## 2026-11-16 — Relacyjna baza języków

Wdrożono lokalnie bazę języków i pism, edycję w aplikacji oraz powiązania wiele do wielu z frakcjami, chronione kluczami obcymi. Z kart zaimportowano 7 rekordów i 10 powiązań. Język własny wynika z frakcji danej karty. ID jest kluczem API i relacji. Nazwa służy do wyświetlania i rozpoznawania treści. Szczegóły: [[Baza języków]]. Wcześniejsze wzmianki o pustej bazie opisują poprzedni etap. Dotychczasowy zapis talentów i aspektów pozostaje bez zmian.