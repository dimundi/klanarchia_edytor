# Dziennik AI

Plik dla asystenta: zapis wykonanych zmian, wyników weryfikacji i kontekstu potrzebnego przy dalszej pracy. Nie zapisujemy tu haseł, sekretów ani danych osobowych.

## 2026-11-05 — Utworzenie dokumentacji

- Utworzono `PROJEKT.md`, `AI.md` i `AGENTS.md`.
- Obowiązująca nazwa i katalog: `Klanarchia_edytor` (wcześniej w rozmowie pojawiła się pisownia `Klanarchoa_edytor`).
- Przeczytano `AGENTS.md` oraz dokumentację `klanarchiaDoc` w projekcie `Klanarchia_karty_postaci`. Nie przeprowadzono audytu implementacji.
- Użytkownik potwierdził: stary projekt ma zostać 1:1, ponieważ nadal używa części jego funkcji. Będziemy z niego częściowo kopiować dane i bazę do nowego projektu.
- Nie zmieniono starego projektu. Nie wykonano migracji ani wdrożenia.
- Weryfikacja: sprawdzenie obecności i treści trzech nowych plików; zmiana dotyczy wyłącznie dokumentacji.
- Kolejny temat: zebrać od użytkownika konkretne poprawki wynikające z doświadczeń ze starym edytorem. Nie przyjmować wcześniejszej technologii i zakresu funkcji jako zatwierdzonych dla nowego projektu.

## 2026-11-05 — Przeniesienie dokumentacji

- Utworzono katalog `KlanarchiaedytorDoc` i przeniesiono do niego `PROJEKT.md` oraz `AI.md`.
- `AGENTS.md` pozostawiono w katalogu głównym. Zapisano w nim zasadę przechowywania pozostałych plików Markdown w katalogu dokumentacji.
- Poprawiono odwołania do przeniesionych dokumentów, instrukcji AI i dokumentacji projektu źródłowego.

## 2026-11-05 — Środowisko i pierwsza aplikacja

- Dodano React, TypeScript, Vite, plik blokady zależności, wtyczkę WordPressa, nakładkę Compose oraz skrypty startu i kompilacji.
- Uruchomiono lokalny WordPress i usługę `editor`. Wtyczkę zamontowano z tego projektu i aktywowano lokalnie; plików repozytorium `wtf_www` ani treści zajawki w bazie nie zmieniono.
- Przycisk w module postaci i aplikacja wymagają `manage_options`. API sprawdza sesję i uprawnienia. Konfiguracja aplikacji zawiera język i nonce REST.
- Usunięto reinstalację zależności ze skryptu kompilacji, ponieważ zakłócała pracę Vite korzystającego z tego samego wolumenu. Serwer ma kontrolę gotowości.
- Weryfikacja: Compose, PHP, TypeScript/build, przeglądarka (administrator/klient/gość, interakcja, nagłówek/stopka, szerokość 320 px, słownik EN) i ładowanie manifestu buildu przez PHP.
- Test EN podmienia wyłącznie konfigurację aplikacji w przeglądarce. Przechwytywanie całej odpowiedzi HTTP powodowało blokadę dostępu do loopback w Chrome; zastąpiono je zmianą konfiguracji w DOM. Stron EN nie publikowano.
- Instrukcja pracy: `Srodowisko-deweloperskie.md`. Nowe tabele, migracje i funkcje edytowania pozostają na dalsze etapy. Stary projekt pozostaje bez zmian; produkcji nie wdrażano.

## 2026-11-05 — Szerokość obszaru roboczego

- W `src/style.css` usunięto limit 1100 px dla aplikacji. Obszar roboczy zajmuje dostępną szerokość z marginesami po 16 px.
- Weryfikacja: kompilacja TypeScript i Vite przeszła poprawnie; zaktualizowano build wtyczki.

## 2026-11-05 — Oznaczenie aktualnego widoku

- Na polecenie użytkownika zmieniono polski nagłówek aplikacji na „Edytor postaci 2”, aby rozpoznać aktualną wersję w przeglądarce.
- Weryfikacja: kompilacja TypeScript/Vite zakończona poprawnie.

## 2026-11-05 — Naprawa odświeżania zmian w Dockerze

- Zdiagnozowano stary nagłówek i szerokość: Vite zwracał z cache stare transformacje, ponieważ nie odbierał zdarzeń zmian plików z Windowsa.
- Włączono `server.watch.usePolling` z interwałem 300 ms i zrestartowano usługę `editor`.
- Sprawdzono aktualne odpowiedzi HTTP oraz wykrycie tymczasowej zmiany CSS bez restartu; plik przywrócono po teście.
- Przeglądarka potwierdziła nagłówek „Edytor postaci 2” i szerokość aplikacji 1248 px przy oknie 1280 px, czyli marginesy po 16 px.

## 2026-11-05 — Pierwszy widok z menu

- Zastąpiono ekran Hello world pustym obszarem roboczym z bocznym menu. Domyślny widok: „Projektowanie → Talenty”.
- Dodano sześć pozycji zgodnych z ustalonym menu, słowniki PL/EN, aktywną pozycję, przejścia przez hash adresu i obsługę Wstecz. Na telefonie menu jest zwijane i zamyka się po wyborze widoku.
- Sekcja projektowania pojawia się po potwierdzeniu uprawnień przez API. Dotychczasowa serwerowa blokada całego edytora dla osób bez praw administratora pozostaje aktywna.
- Obszary poszczególnych widoków są puste. Nie dodano funkcji edycji ani tabel bazy.
- Weryfikacja: build TypeScript/Vite; przeglądarka — sześć przejść, Wstecz, nagłówek/stopka, brak przewijania poziomego na desktopie i przy 320 px, menu mobilne, EN i brak błędów JavaScript. Obejrzano zrzut desktopu. Jednorazowa kontrola: `../wtf_www/local-scripts/one-off/editor-dev/check-menu.cjs`.

## 2026-11-05 — Górne menu

- Na polecenie użytkownika przeniesiono menu z boku na górę. Usunięto boczną kolumnę, a obszar roboczy zajmuje pełną szerokość pod menu.
- Zachowano podział pozycji i mobilne zwijanie; uproszczono nagłówek aplikacji. Zaktualizowano ustalenie układu w dokumentacji.
- Weryfikacja: kompilacja TypeScript/Vite przeszła poprawnie.

## 2026-11-05 — Zwięzły pasek z logo

- Zastąpiono tekstowy nagłówek istniejącym logo Klanarchii z podpisem EDYTOR (EDITOR w EN). Logo skopiowano do zasobów projektu bez zmiany obrazu.
- Logo jest pierwszym elementem od lewej w wierszu menu. Usunięto oznaczenie Administrator oraz PL/EN. Na mniejszych ekranach menu pozostaje zwijane.
- Weryfikacja: build TypeScript/Vite poprawny. Przy szerokości 1280 px pasek ma ok. 85 px wysokości; logo wczytuje się, oznaczenie konta jest usunięte, brak poziomego przepełnienia.

## 2026-11-05 — Edytor na całe okno

- Dodano przycisk rozwijania edytora na całe okno przeglądarki. Tryb zasłania witrynę i pasek administratora WordPressa; menu edytora pozostaje dostępne.
- Powrót przyciskiem lub Escape, bez utraty wybranego widoku. Na czas rozwinięcia blokujemy przewijanie i interakcję z tłem; po wyjściu przywracamy wcześniejszy stan oraz fokus przycisku.
- Dodano etykiety PL/EN. Nie jest używane przeglądarkowe API Fullscreen — tryb zachowuje pasek adresu i karty przeglądarki.
- Weryfikacja: build TypeScript/Vite poprawny.

## 2026-11-05 — Strona Witaj

- Dodano domyślną stronę „Witaj” (Welcome w EN) z dużymi ikonami, opisami i skrótami do części użytkownika oraz projektowania. Skróty projektowania pojawiają się dopiero po potwierdzeniu praw przez API.
- Kliknięcie logo Klanarchii prowadzi do strony Witaj, zachowując tryb na całe okno. Bez wskazanej poprawnej sekcji w adresie otwieramy Witaj; bezpośrednie linki do sekcji pozostają obsługiwane.
- Przygotowano układ kafelków na komputer, tablet i telefon oraz teksty PL/EN. Pozostałe ekrany nadal są puste; nie dodano zapisu danych.
- Weryfikacja: kompilacja TypeScript/Vite; przeglądarka — domyślne wejście, skrót do talentów, powrót przez logo, pozostałe przejścia i tryb rozszerzony.

## 2026-11-05 — Informacja o prototypie na stronie Witaj

- Usunięto widoczne nagłówki Klanarchia/Witaj oraz wcześniejszy tekst powitalny ze strony startowej.
- Wstawiono informację o odblokowaniu edytora podczas zbiórki, możliwości korzystania w trakcie rozwoju, niepełnej funkcjonalności i prototypowym charakterze materiałów. Zaktualizowano PL/EN.
- Zachowano kafelki i dostępną nazwę sekcji Witaj. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Mały nagłówek powitalny

- Nad informacją o prototypie dodano niewielki nagłówek „Witaj w edytorze materiałów do RPG Klanarchia”, z odpowiednikiem EN.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Usunięcie Historii z interfejsu

- Usunięto pozycję Historia z menu, kafelków Witaj i routingu PL/EN. Nie zmieniono wymagania wewnętrznej historii zmian talentów ani projektu zapisu wersji.
- Usunięto pionową kreskę przy informacji o prototypie.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Rozjaśnienie palety

- Na prośbę użytkownika rozjaśniono niemal czarne tło do grafitu #343b3d, menu do ciepłego szarozielonego #444a47, a kafelki do jaśniejszych grafitów z oliwkowo-złotymi akcentami.
- Zwiększono czytelność opisów i obramowań. Zachowano stałą ciemną oprawę oraz tę samą paletę w trybie na całe okno.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Próba palety z pergaminem

- Po odrzuceniu szarozielonej palety przygotowano wariant: ciepły grafit #292827, brązowografitowe menu #35312d i jasne pergaminowe kafelki z ciemnym tekstem oraz mosiężnymi ikonami.
- Zmieniono również kolory najechania i tło informacji o prototypie. Stała ciemna oprawa strony pozostaje zachowana.
- Weryfikacja: build TypeScript/Vite oraz obejrzany zrzut działającej strony Witaj. Wariant pozostaje do oceny użytkownika.

## 2026-11-05 — Tło strony pod edytorem

- Usunięto jednolite tło i obramowanie głównego kontenera edytora, odsłaniając tło strony Klanarchii pod kafelkami. Menu zachowuje własne tło.
- W trybie na całe okno zastosowano tło odpowiadające stronie Klanarchii, aby nadal zasłaniać witrynę WordPressa.
- Weryfikacja: sprawdzenie reguł CSS i poprawna kompilacja TypeScript/Vite.

## 2026-11-05 — Skróty na stronie Witaj

- Usunięto wszystkie kafelki sekcji Projektowanie ze strony Witaj. Menu projektowania pozostaje dostępne w pasku górnym.
- Nagłówek nad kafelkami użytkownika zmieniono na „Na skróty” (Shortcuts w EN); nazwa grupy w menu nie została zmieniona.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Przygaszenie kafelków

- Na prośbę użytkownika zmniejszono jasność pergaminowych kafelków do beżu #b6aa91–#a79b84; przygaszono również najechanie i ikony. Przyciemniono opisy dla czytelności.
- Tło strony pozostaje bez zmian. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Tło menu dopasowane do strony

- Zastąpiono brązowe tło menu półprzezroczystym przyciemnieniem #181c1670, przepuszczającym tło Klanarchii. Zachowano zaakceptowaną paletę kafelków.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Komunikat bez brązowego tła

- Usunięto brązowe tło informacji o odblokowaniu i prototypowym charakterze edytora. Tekst jest na tle strony Klanarchii.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Podpowiedź powiększenia

- Dodano początkową podpowiedź ze strzałką wskazującą przycisk: „Więcej miejsca? Powiększ edytor na całe okno.” oraz wersję EN.
- Kliknięcie powiększenia ukrywa podpowiedź i zapisuje cookie `ke_expand_hint_seen=1` na rok (Path=/, SameSite=Lax, Secure dla HTTPS). Odczyt cookie blokuje kolejne wyświetlenia; brak możliwości zapisu nie blokuje samego powiększenia.
- Podpowiedź nie przechwytuje kliknięć i jest powiązana z przyciskiem przez aria-describedby. Strzałka dodana na wyraźne polecenie użytkownika.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Animowana, czasowa podpowiedź

- Podpowiedź pojawia się sekundę po gotowości aplikacji, płynnie wsuwa i rozjaśnia, strzałka kilkukrotnie wskazuje przycisk, a obramowanie przycisku delikatnie pulsuje.
- Po około sześciu sekundach widoczności podpowiedź wygasa i jest usuwana. Nie powtarza się w tej samej odsłonie. Cookie nadal zapisujemy wyłącznie po użyciu przycisku; samo wygaśnięcie go nie zapisuje.
- Preferencja ograniczenia ruchu wyłącza animacje, zachowując automatyczne znikanie. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Krótka podpowiedź

- Skrócono podpowiedź do „Powiększ” (Expand w EN), dopasowano szerokość do tekstu. Animacja, czas wyświetlania i cookie pozostają bez zmian.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-05 — Pierwszy kreator szablonu talentu

- Dodano `TalentTemplateCreator.tsx` i `talent-template.css`: ustawienia układu, podgląd SVG/HTML, fonty, kolory, dane testowe, powiększenie, wykrywanie przepełnienia i PL/EN.
- Zapis i odczyt własnego formatu JSON (schemaVersion 1, kind talent-template), walidacja pliku, limit 1 MB, obsługa Ctrl+S i ochrona niezapisanych zmian.
- Stan kreatora zachowujemy podczas nawigacji; usunięto klucz widoku wymuszający odmontowanie całej zawartości. Pola liczbowe pozwalają na przejściowy pusty lub niekompletny zapis podczas pisania, a limity egzekwują po zakończeniu edycji.
- Skopiowano ramkę, ikonę Daru Ciemności i trzy fonty Linux Libertine z licencją. Stary projekt pozostał bez zmian. Nie importowano biblioteki talentów, nie utworzono tabel i nie wdrażano produkcji.
- Test przeglądarkowy potwierdził JSON roundtrip, walidację, zachowanie stanu, anulowanie resetu, przepełnienie, mobile i EN. Obejrzano zrzuty. Szczegóły i ograniczenia: `Kreator szablonu talentu.md`.

## 2026-11-05 — Układ kreatora z podglądem pośrodku

- Zmieniono wyłącznie układ: ustawienia po lewej, podgląd pośrodku, dane testowe po prawej. Na mniejszych ekranach panele układają się pionowo.
- Usunięto wysoki nagłówek sekcji nad kreatorem, pozostawiając nazwę szablonu i działania w pasku roboczym. Zmniejszono odstępy w ustawieniach; podgląd jest przyklejony podczas przewijania na desktopie.
- Nie dodano pozycjonowania elementów ani nowych parametrów tekstu. Format JSON i obsługa danych pozostają bez zmian.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Pozycjonowanie i niezależne style szablonu talentu

- Dodano geometrię każdego elementu, wybór na liście i podglądzie, drag/resize z przeliczaniem ekran → punkty, liczbową edycję, strzałki, blokadę, widoczność i undo/redo (100 operacji).
- Trzy niezależne style tytułu, fabuły i mechaniki: font, rozmiar, kolor, bold/italic, interlinia i odstęp liter. Parametr textMode przełącza wspólny blok lub osobno pozycjonowane teksty.
- Nowy model i parser JSON 2, z konwersją formatu 1. Nie dodano bazy. Kontrakt TalentTextOverrides/resolveTextStyle pozwala przyszłemu edytorowi talentu nadpisywać interlinię bez zmiany szablonu; brak formularza talentów na tym etapie.
- Wykorzystano oryginalne ikony i czwartą odmianę Linux Libertine. Dopasowano viewBox nowych kopii SVG, źródła pozostały bez zmian. Kopia poprzedniego kodu w local-scripts/one-off/editor-layout-20261106/before w wtf_www.
- Test przeglądarkowy potwierdził drag/resize, klawiaturę, undo/redo, blokadę, zoom 100/300%, niezależne style, oba tryby tekstu, pełny roundtrip JSON 2, odczyt JSON 1, odrzucanie błędnych danych, kontrakt nadpisania, mobile, overflow i EN. Obejrzano zrzuty. Szczegóły w Kreator szablonu talentu.md.

## 2026-11-06 — Wybór obiektu i kontrolki pod podglądem

- Po lewej jest tylko wybór obiektu (tło/grafika/tekst); po prawej wyłącznie jego właściwości. Usunięto niezależny wybór stylu po prawej. Wspólny blok zachowuje osobne style wybierane przez tytuł/fabułę/mechanikę na liście.
- Pod kartą: przełącznik wszystkich obrysów, miniatury i włączniki grafik oraz jedna grupa Użycia z opcjami brak/na misję 1–3/raz na scenę. Dane testowe przeniesiono pod podgląd.
- Użycia i Raz na scenę nie mogą wyświetlać się jednocześnie. Geometrię obu wariantów zachowano w formacie JSON 2; importer normalizuje ich widoczność do wspólnego przełącznika.
- Weryfikacja: build TypeScript/Vite; test przeglądarkowy wyboru i kontekstowych właściwości, tła, grafik, niezależnych stylów, miniaturek, włączników, grupy Użycia, trybów tekstu, przepełnienia i szerokości 320 px. Obejrzano zrzut desktopu. Test: local-scripts/one-off/editor-layout-20261106/check-properties.cjs w wtf_www.

## 2026-11-06 — Rozdzielenie wyboru i widoczności w kafelkach

- Kliknięcie kafelka grafiki pod podglądem zaznacza obiekt i pokazuje jego właściwości. Aktywny kafelek jest wyróżniony.
- Checkbox jest osobnym elementem: przełącza widoczność bez zmiany zaznaczenia. To samo działa przy obsłudze klawiaturą.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Ikony i widoczność na lewej liście

- Przeniesiono miniatury i checkboxy widoczności do lewej listy obiektów. Kliknięcie wiersza zaznacza obiekt, a checkbox tylko przełącza widoczność.
- Usunięto zdublowane kafelki grafik spod podglądu. Pozostały tam obrysy i wybór wariantu użyć. Teksty mają własne symbole T i włączniki widoczności, także we wspólnym bloku.
- Tło ma próbkę koloru; jego kolor i wymiary edytujemy po wybraniu wiersza. Właściwości pozostają wyłącznie po prawej.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Rozdzielenie obiektów użyć

- Na polecenie użytkownika rozdzielono Pola użyć i Raz na scenę na dwa wiersze z własnymi ikonami, checkboxami oraz niezależną geometrią. Zaznaczenie nie zależy od aktywnego wariantu podglądu.
- Zachowano wykluczanie w podglądzie: włączenie jednego wariantu przełącza podgląd na niego, bez zmiany zaznaczenia. Wczytywanie JSON nie scala już widoczności obu elementów.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Proporcje i liczba pól po lewej

- Dodano opcję „Zachowaj proporcje” dla wybranego elementu. Zmiana szerokości, wysokości i uchwyt narożny zachowują proporcje oraz granice karty. Opcja jest zapisywana w elements.<id>.proportional; starszy JSON bez tego pola odczytujemy jako false.
- Liczba pól użyć (0–3, zgodnie ze źródłem) jest edytowana pod elementem Pola użyć w lewej kolumnie. Usunięto selektor spod podglądu. Wybór liczby aktywuje pola, a Raz na scenę nadal jest wykluczającym się wariantem.
- Doprecyzowano synchronizację pól liczbowych po ograniczeniu wartości przez proporcje, aby pokazywały rzeczywisty wymiar.
- Weryfikacja: build TypeScript/Vite i test przeglądarkowy proporcjonalnego wpisywania szerokości/wysokości, granic, uchwytu, zapisu flagi, odczytu starszego JSON, liczby 0–3, wykluczania wariantów i mobile. Test check-proportions.cjs w local-scripts/one-off/editor-layout-20261106 w wtf_www.

## 2026-11-06 — Łańcuch między wymiarami

- Zastąpiono checkbox proporcji przyciskiem między szerokością i wysokością: połączony łańcuch włącza proporcje, przekreślony je wyłącza. Stan ma aria-pressed i opis PL/EN.
- Zachowano mechanizm skalowania i zapis flagi w JSON. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Kłódki, Akcja i liczba użyć w jednym wierszu

- Blokadę pozycji zastąpiono ikonami kłódki w lewej liście obiektów. Kliknięcie kłódki nie zmienia zaznaczenia; powiązane pola po prawej są blokowane. We wspólnym bloku teksty korzystają z blokady wspólnej geometrii.
- Przełącznik Akcja przeniesiono do lewej listy. Usunięto go z danych podglądu.
- Liczba pól użyć znajduje się w jednym wierszu obok nazwy, bez dodatkowej etykiety i linii; dostępna nazwa formularza pozostaje zachowana.
- Weryfikacja: build TypeScript/Vite; przeglądarka — kłódka i blokada wymiarów, Akcja po lewej i dopisek w podglądzie, położenie pola liczby w wierszu, dotychczasowe proporcje, JSON, warianty i mobile.

## 2026-11-06 — Szerokość lewej listy

- Poszerzono lewy panel z 224 do 260 px (wariant pośredni: 250 px) i pole liczby użyć z 38 do 50 px, aby cyfra była widoczna obok przycisków.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Tylko wspólny blok tekstu

- Na polecenie użytkownika usunięto wybór osobnych bloków z interfejsu. Tytuł, fabuła i mechanika płyną wspólnie, zachowując własne style.
- Przy wczytaniu wcześniejszego pliku z trybem separate kreator przełącza go na flow. Pozostałe dane i starsza geometria pozostają w dokumencie; źródłowego pliku nie modyfikujemy.

## 2026-11-06 — Biblioteka i ekran wyboru szablonów

- Dodano ekran startowy kreatora: Nowy szablon, miniatury, nazwy, daty, Otwórz, Duplikuj i powrót z edycji.
- Bibliotekę zapisujemy jawnie w localStorage, kluczem według identyfikatora konta WordPressa. Identyfikator dodano do konfiguracji chronionej strony. Nie dodano bazy ani API zapisu.
- Zapisz/Ctrl+S aktualizują lokalny wpis; Zapisz JSON nadal pobiera kopię, a import rozpoczyna nowy projekt. Potwierdzenie chroni niezapisane zmiany przy powrocie do listy.
- Duplikat ma nowy UUID; zapisy chronią przed nadpisaniem nowszej edycji w innej karcie. Błędy magazynu nie są zastępowane pustą biblioteką ani oznaczane jako sukces. Dane z uszkodzonego localStorage pozostają bez zmian.
- Test check-library.cjs w wtf_www/local-scripts/one-off/editor-layout-20261106 potwierdził bibliotekę, zapis, kopię, reload, potwierdzenie odrzucenia, pliki, konflikt, mobile i uszkodzony magazyn. Obejrzano zrzut desktopu; PHP lint i build poprawne.
- Stan przejściowy: szablony są tylko w tej przeglądarce, a nie na serwerze. Informacja jest wyświetlana w interfejsie; eksport JSON służy zachowaniu kopii poza przeglądarką.

## 2026-11-06 — Zwięzły pasek nazwy szablonu

- Usunięto Nowy szablon z paska edytora; tworzenie pozostaje na ekranie biblioteki.
- Powrót do listy jest strzałką w lewo. Obok jest nazwa dokumentu i ołówek uruchamiający jej edycję. Enter lub opuszczenie pola zatwierdza, Escape anuluje; pusta nazwa nie zastępuje poprzedniej.
- Zapis i eksport uwzględniają bieżącą edycję nazwy; rozpoczęta zmiana nazwy bierze udział w ostrzeganiu przed utratą pracy.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Przyciski powiększenia

- Dodano minus i plus obok listy powiększenia podglądu. Przechodzą po tych samych wartościach 100/150/200/300/400% i są wyłączone na granicach.
- Dodano etykiety PL/EN i zwarty układ na telefonie. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 ? Niezale?ne t?o i?ramka

- Dodano checkbox t?a, zachowanie jego koloru po ukryciu oraz zapis widoczno?ci w?JSON i?bibliotece. Starszy JSON domy?lnie w??cza t?o.
- Wsp?lny komponent podgl?du i?miniatur przycina t?o do rzeczywistego zewn?trznego konturu SVG ramki; bez ramki wype?nia stron?. Usuni?to prostok?tne t?o CSS podgl?du.
- Weryfikacja: build TypeScript/Vite i?test przegl?darkowy przesz?y (?rodek/naro?nik konturu, przezroczysto?? SVG, niezale?ne prze??czniki, kolor, zapis i?ponowne otwarcie). Bez wdro?enia produkcyjnego. Grafika t?a pozostaje na p??niej.

## 2026-11-06 — Tło obszaru podglądu

- Dodano wybór tła podglądu: szachownica (domyślna), białe, szare, ciemne lub własny kolor. Ustawienie dotyczy wyłącznie obszaru roboczego, bez zmiany szablonu i eksportowanego JSON.
- Etykiety PL/EN, zwarty wybór pod podglądem. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Zwarte ustawienia podglądu

- Wybór tła przeniesiono do rozwijanego panelu pod małą ikoną ustawień obok nagłówka „Podgląd”. Escape zamyka panel.
- Dodano „Przygaszony beż” #b6aa91, zaczerpnięty z kafelków strony startowej. Nadal jest to ustawienie widoku, niezależne od szablonu.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Ustawienia podglądu i powiększenie

- Zastąpiono rysowaną ikonę standardowym kształtem zębatki SVG. Kliknięcie poza panelem zamyka ustawienia; kliknięcia wewnątrz pozwalają dalej wybierać kolor.
- Przygaszony beż jest domyślnym tłem obszaru podglądu, z delikatnym gradientem. Lista powiększenia poprzedza sąsiadujące przyciski minus/plus.
- Weryfikacja: kompilacja TypeScript/Vite poprawna przed końcową podmianą samego kształtu SVG.

## 2026-11-06 — Ciemniejszy gradient beżu i wspólny styl ikon

- Beż podglądu przechodzi teraz w ciemny grafit przy krawędziach. Konfiguracja używa tych samych reguł wymiarów, koloru i podświetlenia co ołówek przy nazwie szablonu.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Łagodny beż i stan przycisku konfiguracji

- Zmniejszono kontrast gradientu beżu; brzeg #968a75 zamiast grafitu. Ikona ustawień ma przezroczyste obramowanie w stanie zwykłym i identyczny hover jak ołówek (#c4a66a16, obrys #bda76b45).
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Usunięcie ramki kontenera konfiguracji

- Przyczyną widocznej ramki był kontener details, dziedziczący wygląd paneli elementów. Wyłączono jego border i tło; podświetlenie samej ikony pozostaje jak przy ołówku.
- Weryfikacja: build poprawny; test przeglądarkowy potwierdził border kontenera 0 px, przezroczysty obrys ikony w spoczynku i zamykanie kliknięciem poza panelem (check-config.cjs).

## 2026-11-06 — Konturowa zębatka

- Zmieniono ikonę konfiguracji na konturowe SVG (fill none, stroke currentColor), zgodne ze stylem ołówka. Zachowano brak ramki kontenera i działanie panelu.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Pozycja Style i kolory

- W menu Projektowanie dodano „Style i kolory” obok kreatora szablonów talentów, z ikoną i etykietami PL/EN. Pozycja otwiera pusty ekran i podlega tym samym uprawnieniom projektowania co pozostałe narzędzia.
- Bez implementacji konfiguracji stylów i palety. Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-06 — Edytor stylów i kolorów

- Dodano StylesColours.tsx i styles-colors.css: dwie zakładki, tworzenie/edycja/usuwanie nazwanych kolorów i oznaczeń, przypisanie koloru przez ID, pogrubienie/kursywa/podkreślenie i podgląd. Zmiana rozmiaru dotyczy wyłącznie podglądu.
- Lista startuje pusta. Domyślne parametry nowego elementu są robocze, bez narzuconego katalogu zasad gry. Zapis jawny do ke:styles-colors:<userId>, dane zachowane podczas przechodzenia między modułami.
- Walidacja danych i nazw, blokada usunięcia używanego koloru, wykrycie konfliktu zapisu z inną kartą, ochrona uszkodzonego zapisu i ostrzeżenie przy zamykaniu niezapisanej strony. Bez tabel i produkcji; integracja oznaczeń z tekstami talentów później.
- Weryfikacja: build TypeScript/Vite i test check-styles.cjs przeszły (tworzenie, style, odwołania do palety na żywo, zapis/odświeżenie, blokada usuwania używanego koloru, szerokość mobilna).

## 2026-11-07 — Znaczniki, dawne style oraz RGB/CMYK

- Wydzielono styles-colors-model.ts, format zapisu 2. Migracja wersji 1 zachowuje ID, kolory i style użytkownika; generuje unikalne znaczniki i uzupełnia brakujące formatowania. Nie zastępuje istniejącego oznaczenia o tym samym znaczniku. Nowa biblioteka zawiera Cecha/Aspekt/Stan oraz pogrubienie i kursywę.
- Znacznik jest odrębny od nazwy, unikalny i po zapisaniu tylko do odczytu. Podgląd składni. Dodano tło tekstu z palety, kapitaliki, grubość 600 oraz font LinLibertine_RZ skopiowany ze źródła bez jego zmian. Blokada usuwania koloru obejmuje tła oznaczeń.
- RGB HEX/kanały i opcjonalne CMYK zapisują się niezależnie. Ręczne orientacyjne przeliczenie bez ICC, możliwość wyczyszczenia CMYK. Podgląd używa RGB. Nie wdrożono eksportu druku ani podłączenia znaczników do treści talentów.
- Weryfikacja: build poprawny; check-styles-v2.cjs potwierdził 5 formatowań, znaczniki, dawne style, niezależność RGB/CMYK i zapis/odświeżenie, blokadę zapisanych znaczników, migrację wersji 1 i szerokość mobilną.

## 2026-11-07 — Korekta projektu bazy: style i kolory

- Projekt bazy uzupełniono o cztery proponowane tabele wspólnej palety, oznaczeń i ich nazw PL/EN. Uwzględniono stałe unikalne znaczniki, odwołania do koloru tekstu/tła, niezależne RGB/CMYK, dawne formatowania, indeksy i ochronę odwołań.
- Usunięto nieaktualne ograniczenie do jednego szablonu. Wyjaśniono brak stylów oznaczeń w szablonie i brak gwarancji historycznego wyglądu przy globalnej zmianie stylów.
- Aktualizacja wyłącznie dokumentacji, bez SQL, nowych tabel, migracji ani projektowania zestawów. Weryfikacja: odczyt zmienionego dokumentu i sprawdzenie spójności z ustaleniami panelu.

## 2026-11-07 — Lokalna baza palety, oznaczeń i szablonów

- Wtyczka 0.2.0: includes/database.php (jawna migracja 1, 7 tabel InnoDB, 5 FK, idempotentne ke migrate/ke seed), validation.php (walidacja i normalizacja), api.php (chronione trasy, transakcje, rewizje, archiwizacja, wersjonowane dokumenty szablonów). Konta, autorstwo i nonce pochodzą z WordPressa. Wspólna paleta ma dodatkową tabelę catalogue_state; dokument szablonu LONGTEXT/JSON walidowany po stronie serwera.
- Kopia całej lokalnej bazy w wtf_www/backups/klanarchia-editor/20261107/before-schema.sql poza Gitem. Migracja i inicjalizacja wykonane lokalnie; nie ma automatycznej migracji przy aktywacji ani zmian PROD/starego projektu.
- Oba panele podłączone do API, dane wspólne między kontami uprawnionymi i komputerami. Zapis szablonu dopisuje wersję, konflikt zachowuje szkic. editor-api.ts przekazuje nonce, nie poświadczenia bazy. Jawny migrate-db.bat.
- ImportPreview.tsx pokazuje i zatwierdza stare dane localStorage bez ich kasowania. Paleta scala po UUID/nazwie koloru i tagu oznaczenia z zachowaniem serwerowych ID; lista szablonów importuje wybraną partię transakcyjnie, bez zastępowania istniejących UUID. JSON nadal obsługiwany.
- Testy w wtf_www/local-scripts/one-off/editor-database-20261107/: check-database.cjs, check-palette-import.cjs, check-auth.cjs i verify-cleanup.php. Przeszły build, PHP lint, ponowna migracja/seed, zapis między kontekstami, RGB/CMYK, blokada tagu, konflikty, walidacja, autorstwo i numery wersji, podgląd/import, rollback partii, mobile, brak JS errors, realny klient z nonce 403, admin bez nonce 401, admin z nonce 200, no-store i EN. Potwierdzono 7 tabel/5 FK. Usunięto wyłącznie dwa szablony QA i ich wersje po weryfikacji (2 i 1 wersja); paletę przywrócono.
- Aktualna procedura i zakres w Baza danych.md; zaktualizowano projekt bazy, PROJEKT, środowisko i opis kreatora. Wersje zapisują się bez interfejsu historii; talenty, postacie i zestawy nie otrzymały tabel.

## 2026-11-07 — Stan zapisu szablonu i usunięcie plików JSON

- Przycisk zapisu pokazuje kręciołek, „Zapisywanie…” i aria-busy; jest wyłączony do zakończenia żądania, również przy błędzie. Nadal zapisuje nową wersję przez serwerowe API do bazy.
- Usunięto przyciski i obsługę wczytywania/pobierania plików JSON z biblioteki i edytora. Zachowano podgląd importu dawnych danych localStorage. Poprawiono teksty pomocy/błędów i dokumentację, aby nie proponowały eksportu JSON.
- Weryfikacja: build poprawny; check-save-feedback.cjs potwierdził brak kontrolek JSON, spinner/blokadę podczas opóźnionej odpowiedzi oraz przywrócenie przycisku po sukcesie i błędzie (odpowiedzi API przechwycone w teście, bez nowych danych w bazie).

## 2026-11-07 — Kolor ramki ze wspólnej palety

- Odczytano oryginalne SVG: #3e5074. Dodano do bazy PL/EN „Błękit Zmroku” / „Dusk Blue”, czarny i biały, ze stałymi UUID i idempotentnym poleceniem ke base-colours; ke seed również uzupełnia kolory. Błękit bez narzuconego CMYK; czarny 0/0/0/100, biały 0/0/0/0. Źródło bez zmian.
- Szablon i walidator serwerowy obsługują frameColourId (dawne dokumenty domyślnie UUID błękitu). Lista kolorów ramki wyłącznie z API palety. TemplateFrame.tsx renderuje oryginalne SVG maską alfa, identycznie w podglądzie i miniaturze. palette.ts odświeża kolory po zapisie panelu i powrocie do okna.
- Serwer odrzuca nieistniejący/archiwalny kolor i chroni kolory użyte we wszystkich wersjach szablonów. Blokada katalogu podczas zapisu szablonu zapobiega równoległej archiwizacji wskazanego koloru. Bez zmian schematu tabel.
- Weryfikacja: build i PHP lint poprawne; check-frame-palette.cjs potwierdził kolor źródła, bazową paletę, wybór tylko z listy, render, zapis/ponowne otwarcie, miniaturę, odświeżenie po zmianie RGB, odrzucenie obcego UUID i ochronę koloru użytego w poprzedniej wersji. Obejrzano screenshot czarnej ramki — kontur i przezroczystość zachowane. Przywrócono kolor testowo zmieniony, usunięto wyłącznie szablon QA z dwiema wersjami, pozostałe szablony zachowano. Powtórzenie base-colours bez duplikatów.

## 2026-11-07 — Wspólny komponent palety i kolory ikon

- Dodano PaletteSelect.tsx / PaletteSelect.css: rozwijana lista z próbkami, nazwami, HEX, zaznaczeniem, obsługą myszy, klawiatury (strzałki/Home/End/Enter/Escape), fokusowaniem i zamknięciem poza listą. Wykorzystano we właściwościach pięciu elementów graficznych.
- Dodano graphicColourIds dla hex/gift/uses/once w modelu, parserze i walidacji serwerowej. Dar Ciemności domyślnie wskazuje czarny UUID, pozostałe ikony podstawowy błękit. Starsze dokumenty są obsługiwane bez modyfikacji wcześniejszych wersji.
- TintedGraphic.tsx współdzieli maskę alfa SVG dla ikon i TemplateFrame.tsx; aktualizacja pełnego podglądu i miniatur. API sprawdza dostępność wszystkich kolorów i blokuje archiwizację kolorów użytych w dowolnej wersji (także domyślnych w dawnym dokumencie). Bez DDL i migracji źródła.
- Weryfikacja: build TypeScript/Vite i PHP lint poprawne. check-graphic-colours.cjs potwierdził próbki, kliknięcia, klawiaturę, zamykanie poza listą/Escape, domyślny czarny Dar Ciemności, kolorowanie każdego elementu, zapis i ponowne odczytanie z DB, odrzucenie nieznanego UUID, brak przewijania mobilnego i błędów JS. Obejrzano zrzut podglądu (czarna ramka/heks, błękitny Dar, czarne raz na scenę). Usunięto wyłącznie szablon QA z jedną wersją; szablony użytkownika zachowano.

## 2026-11-07 — Krótsze nazwy modułów szablonów

- Zmieniono etykiety menu na „Szablony talentów” i „Szablony kart postaci”, odpowiednio również EN. Zachowano dotychczasowe adresy widoków i funkcje.
- Weryfikacja: kompilacja TypeScript/Vite poprawna.

## 2026-11-07 — Wielokrotne zaznaczanie i wyrównanie

- TalentTemplateCreator: osobne zaznaczenie wielu pozycji, checkboxy po lewej, ikony oka/przekreślonego oka po prawej (widoczność niezależna od zaznaczenia), Shift + klik na liście i SVG. Obsłużono tło jako wybór bez geometrii i współdzieloną geometrię części tekstu.
- AlignmentToolbar.tsx i template-alignment.ts: sześć ikon między Podgląd i zoom, wyrównanie pojedynczego obiektu do karty lub kilku do granic zaznaczenia. Jedna operacja undo, poszanowanie blokad. Wspólny ruch przeciąganiem/strzałkami zachowuje odstępy i granice karty; Escape na podglądzie czyści zaznaczenie.
- Dodano obrysy wszystkich zaznaczonych geometrii i ramkę grupy; prawy panel dla wielokrotnego wyboru opisuje operacje grupowe. Poszerzono lewą kolumnę do 280 px, pasek narzędzi zawija się na małych ekranach. Bez zmian DB i bez skalowania całych grup.
- Weryfikacja: build poprawny; check-selection.cjs sprawdził checkboxy, Shift na liście i SVG, oczy bez utraty zaznaczenia, sześć wyrównań z jednorazowym Cofnij, ruch grupy i cofanie, blokady, wyrównanie do karty, Escape, odznaczanie tła, wybór stylu tytułu kliknięciem, mobile i brak błędów JS. Obejrzano screenshot listy i paska wyrównania. Testy bez zapisu do DB.

## 2026-11-07 — Oryginalny znacznik V na heksie

- Sprawdzono stary UserClanEditor/exportCharacterPdf: dla talentu domyślnie używano checked_v.svg jako osobnej nakładki. Plik skopiowano bajt w bajt do src/assets/talent-template/checked-v.svg, potwierdzono zgodność SHA-256 i brak aktywnej zawartości SVG. Stary projekt bez zapisów.
- Dodano HexMark.tsx i hexMark {colourId,size} w modelu oraz walidacji PHP. Znak wyśrodkowany w heksie, podąża za jego rozmiarem/pozycją; domyślnie czarny, 90% krótszego boku. Kolor przez PaletteSelect, rozmiar 10–150%. Ochrona archiwizacji palety obejmuje marker również w dawnych wersjach z wartością domyślną.
- Podgląd włącza „Heks zaznaczony” pod kartą lub „Pokaż zaznaczenie w podglądzie” we właściwościach heksa. Stan domyślnie wyłączony, nie zapisywany w szablonie. Miniatury nadal bez oznaczenia konkretnego talentu.
- Weryfikacja: build i PHP lint poprawne; check-hex-mark.cjs potwierdził przełączanie, podążanie za heksowym XY, paletę i rozmiar, ukrycie wraz z heksem, zapis/ponowny odczyt konfiguracji, brak zapisu stanu podglądu i odrzucenie nieznanego UUID. Obejrzano screenshot podglądu. Usunięto wyłącznie szablon QA z jedną wersją, materiały użytkownika zachowano.

## 2026-11-07 — Korekta: znak jako osobny obiekt

- Na polecenie użytkownika usunięto parametry znaku z okolicy podglądu i właściwości heksa. „Zaznaczenie heksa” to elements.hexMark na liście z checkboxem, okiem, blokadą, własną geometrią i kolorem graphicColourIds.hexMark. Właściwości wyłącznie po prawej po wybraniu obiektu.
- Niezależna widoczność i pozycja, udział w Shift/checkboxach, wyrównaniu, przeciąganiu i skalowaniu. Domyślnie znak wyśrodkowany na heksie, ale bez wiązania położenia ani widoczności z heksem. Miniatura pokazuje widoczny znak.
- Parser TS i walidator PHP konwertują starszy zapis hexMark {colourId,size} do osobnego obiektu. Dawne wersje w DB bez zmian; nowy zapis usuwa nieaktualne pole. Ochrona koloru uwzględnia obydwa formaty. Bez DDL.
- Weryfikacja: build i PHP lint poprawne; check-independent-marker.cjs potwierdził listę, brak dawnych przełączników, niezależne XY i oko, paletę, wielokrotny wybór/wyrównanie/Cofnij, zapis do DB i ponowny odczyt, konwersję dawnego formatu. Usunięto tylko dwie wersje szablonu QA; materiały użytkownika zachowano.

## 2026-11-07 — Kręciołek otwierania szablonu

- Kliknięcie Otwórz lub miniatury pokazuje spinner i „Otwieranie…” na przycisku wybranego szablonu (aria-busy). opening ref/state zapobiega równoległym otwarciom; na czas żądania blokowane są miniatury, otwarcia, duplikowanie i tworzenie nowego szablonu.
- Po błędzie spinner i blokady znikają; udane ponowienie czyści stan błędu biblioteki, odblokowując zapis.
- Weryfikacja: build poprawny; check-open-feedback.cjs potwierdził oba wejścia, blokady podczas opóźnionego żądania, powrót po błędzie i udaną ponowną próbę z aktywnym zapisem. Bez zapisów testowych do bazy.

## 2026-11-07 — Obiekt Nieodnawialny

- Dodano nonRenewable do listy za gift oraz geometrię i styl w modelu szablonu/walidacji PHP. Domyślnie widoczny tekst „nieodnawialny” (EN non-renewable), Linux Libertine 9 pt bold italic, po prawej od Daru Ciemności.
- TemplateLabel.tsx współdzieli render pełnego podglądu i miniatury. Obiekt ma standardowe XY/rozmiary/proporcje/oko/blokadę i niezależne właściwości typografii po prawej. Nie należy do przepływu tytuł/fabuła/mechanika, nie przesuwa ich podczas edycji.
- Parser i serwer uzupełniają nowe pola w starszych dokumentach; zapis przez istniejące API w wersji szablonu, bez DDL i zmiany dawnych wersji.
- Weryfikacja: build i PHP lint poprawne; check-label.cjs potwierdził kolejność listy, bold italic, niezależne XY/font, oko, zapis/ponowny odczyt, miniaturę i domyślne pola dla dawnego dokumentu. Obejrzano screenshot. Usunięto wyłącznie dwie wersje szablonu QA; szablon użytkownika zachowano.

## 2026-11-07 — Mniejszy napis Nieodnawialny

- Zmieniono domyślny font etykiety z 9 na 7 pt; min. 5 pt tylko dla tego obiektu w UI/parserze/serwerze. TemplateLabel centruje linię tekstu w pionie we własnym obszarze.
- Na polecenie użytkownika dopisano wersję 9 istniejącego szablonu e8cf7dd1-0a5d-47aa-9898-fca1dce5b89d: 7 pt i środek obszaru napisu na środku Daru Ciemności (y=7.55). Zapisano kopię poprzedniej wersji do wtf_www/backups/klanarchia-editor/20261107/before-smaller-label.json. Kontrola rewizji 8 przed zmianą, wcześniejsze wersje zachowane.
- Weryfikacja: build poprawny; check-smaller-label.cjs potwierdził zapisany rozmiar 7 pt, wyrównanie środków i dostępność edycji mniejszego rozmiaru, bez błędów JS. Test wyłącznie odczytujący; zmiana szablonu jest zmianą użytkową, nie rekordem QA.

## 2026-11-07 — Automatyczny rząd obecnych elementów

- Dodano headerRow {x,centerY,gap} i layoutHeader dla gift/nonRenewable. Ukryte elementy nie rezerwują miejsca; heks i hexMark zachowują własne XY. Docelowa kolejność obejmuje także Koszt/Zagrywkę/Zasady specjalne, ale tych obiektów jeszcze nie dodano.
- Podgląd i miniatury stosują automatyczny układ. Prawy panel elementu pokazuje ustawienia całego rzędu, indywidualne X/Y są wyłączone. Rozmiary, kolory i typografia pozostają indywidualne. Wspólne przesuwanie, strzałki i wyrównywanie traktują rząd jako jeden cel; blokada widocznego członu blokuje ruch rzędu.
- Parsery TS (formaty 1/2) i walidacja PHP normalizują XY; brak configu w starej wersji bierze start/środek z gift, gap=4. Za szeroki rząd odrzucany bez nakładania elementów na heks. Nowo dodany tekst w małej dawnej karcie otrzymuje dostępną szerokość lub ukrycie przy braku miejsca. Bez DDL i przepisywania historycznych wersji.
- Weryfikacja: build i PHP lint poprawne; check-header-flow.cjs potwierdził brak luk, przesuwanie napisu po ukryciu Daru, niezmienny heks/znak, odstęp i zmiany szerokości, ruch całego rzędu/Cofnij, blokadę indywidualnych XY, zapis/reload, miniaturę i normalizację dawnego układu. Usunięto wyłącznie dwie wersje szablonu QA; szablon użytkownika zachowano.

## 2026-11-07 — Niezależne Y i oba symbole użyć

- Odblokowano Y dla gift/nonRenewable; X nadal kontrolowany przez rząd. layoutHeader i serwer zachowują własne Y obiektów. Przeciąganie/strzałki/wyrównanie działa pionowo na zaznaczonych elementach, poziome operacje dla samych członów rzędu wyłączone. Wspólne centerY przesuwa elementy z zachowaniem ich różnic Y.
- Usunięto sample.usage jako wzajemnie wykluczający tryb. Oka uses/once niezależne, oba obiekty mogą być widoczne. Liczba pól 0 ukrywa tylko uses; włączenie oka przy zerze przywraca 3. Miniatura pokazuje oba symbole, jeśli są widoczne.
- Weryfikacja: build poprawny; check-independent-y.cjs potwierdził regulację Y, automatyczne X, zachowanie Y przy zmianie widoczności, strzałki/Cofnij, niezależne oka i zero pól, zapis/reload i obecność obu symboli w miniaturze. Usunięto wyłącznie rekordy QA po teście; szablon użytkownika zachowano. Bez nowych tabel i DDL.

## 2026-11-07 — Symbol Zagrywki z pliku użytkownika

- Skopiowano wskazany zagrywka.svg z Google Drive do src/assets/talent-template/zagrywka.svg. Brak aktywnej zawartości SVG. W kopii zmieniono tylko viewBox: oryginał miał marginesy strony 595,28 × 841,89; krzywa zajmuje ok. 318,79 × 316,91. Potwierdzono identyczność d ścieżki, źródło bez zmian.
- Dodano play do listy obiektów, kolorów palety i rzędu przed gift/nonRenewable. Domyślnie czarny, 22,1 pt, zachowanie proporcji; własne Y, automatyczne X, oko, blokada, miniatura i podgląd. Ustawienia rzędu uwzględniają nowy element. Koszt/Zasady specjalne nie są jeszcze dodane.
- Parser i serwer obsługują starsze dokumenty bez play; ikona startuje widoczna, a przy braku miejsca w dawnym układzie ukryta. API zapisuje element i kolor, chroni historyczne odwołania; bez DDL.
- Weryfikacja: build i PHP lint poprawne; check-play.cjs potwierdził symbol/kolejność, X/Y, paletę, przesuwanie przy ukrywaniu, nieruchomy heks/znak, zapis/reload, miniaturę i dawny format. Obejrzano screenshot. Usunięto wyłącznie dwie wersje szablonu QA, materiały użytkownika zachowano.

## 2026-11-08 — Ikona Zasad specjalnych

- Utworzono autorski special-rules.svg: wąski owal i wykrzyknik, nieregularny wypełniony kontur, bez fontów/rastra. Domyślny czarny, rozmiar 12,6 × 22,1 pt, proporcje połączone.
- specialRules dodano do listy, palety, renderowania i miniatury po gift, przed nonRenewable. Własne Y, X automatyczne; oko/rozmiar/blokada jak pozostałe ikony. Aktualny rząd play/gift/specialRules/nonRenewable. Koszt nadal brak.
- Serwer i parser normalizują dokumenty z nowym polem, chronią używany kolor i uzupełniają brakujące ikony w starszym formacie. Przy braku miejsca dodawane domyślnie specialRules/play są kolejno ukrywane, bez usuwania istniejącego układu. Bez DDL.
- Weryfikacja: build i PHP lint poprawne; check-special.cjs sprawdził wąskie proporcje, kolejność, paletę/XY, reflow, zapis/reload, miniaturę i dawny format. Obejrzano screenshot ikony na karcie. Usunięto wyłącznie dwie wersje szablonu QA; szablon użytkownika zachowano. Bez wdrożenia produkcyjnego.

## 2026-11-08 — Kolory tekstu wyłącznie ze wspólnej palety

- Tytuł/fabuła/mechanika/nonRenewable używają PaletteSelect z próbkami zamiast input color. TextStyle zawiera colourId; renderery podglądu, etykiety i miniatur pobierają RGB przez ID. color pozostaje wyłącznie kompatybilnym cache, nie niezależnym ustawieniem przy ID.
- Dodano i uruchomiono ke text-colours: Atrament #181818, Fiolet opowieści #403466 oraz brakujące historyczne odcienie, z nazwami PL/EN. ke_legacy_text_colour_map wiąże dawne HEX z ID mimo późniejszych zmian RGB. ke seed obejmuje tę inicjalizację. Dawne wersje bez przepisywania, odwołania normalizowane podczas odczytu API.
- Serwer odrzuca nieznane ID i niezdefiniowany HEX; dla poprawnego ID ignoruje dowolne przesłane cache RGB i zwraca kolor z palety. Ochrona usuwania obejmuje teksty w wersjach historycznych i stare HEX. Bez DDL i zmian źródła/PROD.
- Weryfikacja: build i PHP lint poprawne; check-text-palette.cjs sprawdził wszystkie cztery teksty, próbki, preview/miniaturę, zapis i reload, ID, odrzucenie nieznanego koloru/UUID, autorytatywną paletę i ochronę używanego Atramentu. Usunięto tylko dwie wersje szablonu QA; materiały użytkownika zachowano.

## 2026-11-08 — Ikona kosztu i cyfra 0–9

- Utworzono autorski cost.svg (nieregularna plama i trzy stosy monet z przezroczystymi nacięciami) oraz TemplateCost.tsx z nakładaną cyfrą. Inspiracja obrazem użytkownika, uproszczony SVG bez rastra. Domyślnie Błękit Zmroku i biała cyfra, oba kolory z palety. Domyślny rozmiar 28 × 16,55 pt, proporcje połączone.
- cost dodano przed play do listy i rzędu. Inline NumberInput przy nazwie, 0–9 całkowite, zero nie ukrywa symbolu. costValue i costTextColourId zapisują domyślny/podglądowy numer i kolor cyfry; elements.cost i graphicColourIds.cost zapisują geometrię/widoczność/kolor. Po prawej standardowe parametry, X automatyczne i Y własne. Miniatura używa tej samej cyfry.
- Domyślną szerokość napisu Nieodnawialny zmniejszono do 50 pt, bez zmiany fontu 7 pt. Przy dodawaniu kosztu do dawnego formatu zwężany jest wyłącznie poprzedni standardowy obszar 80 pt z Libertine 7 bold italic; niestandardowe ustawienia nie są zastępowane. Gdy nadal nie ma miejsca, nowy domyślny koszt startuje ukryty.
- Serwer/parsers obsługują starszy format i walidują koszt całkowity 0–9 oraz oba kolory; ochrona historycznych odwołań obejmuje cyfrę i tło kosztu. Bez DDL, zmian źródła i PROD.
- Weryfikacja: build i PHP lint poprawne. check-cost.cjs sprawdził wszystkie cyfry 0–9, widoczne zero, kontrolkę na liście, kolor/XY, przepływ po ukryciu, zapis/reload/miniaturę, odrzucenie -1/10/1.5 i stary format. Obejrzano screenshot kosztu 0 (plama, monety i jasna cyfra). Usunięto wyłącznie dwie wersje szablonu QA; szablon użytkownika zachowano.

## 2026-11-08 — Ograniczenie dostępności talentu

- Dodano osobny obiekt restriction do listy, zaznaczania, blokowania, widoczności, geometrii i typografii. Domyślnie prawy dolny róg, wyrównanie do prawej, Libertine 7 pt bold italic, kolor wyłącznie z palety. Przykład PL „Tylko Mechaniści”, EN „Mechanists only”; tekst próbny edytowany po prawej, bez zapisu w szablonie. Właściwa treść talentu pozostaje etapem edytora talentów.
- Widoczny obiekt rezerwuje dolny pas: wspólny tekst kończy się 4 pt nad jego obszarem. Ukrycie przywraca pierwotną wysokość. Obliczenie dotyczy renderowania, bez skracania zapisanej geometrii. Nadmiar tekstu uruchamia istniejące ostrzeżenie, nie zmniejsza automatycznie fontu. Podgląd i miniatury stosują tę samą regułę.
- Parser TS i walidacja PHP uzupełniają brakujący obiekt/styl starszych dokumentów; zapis wersjonowany obejmuje nowe parametry i ochronę koloru. Bez DDL i zmian starego projektu lub PROD.
- Weryfikacja: build i lint obu plików PHP poprawne. Playwright check-restriction.cjs potwierdził odstęp, odzyskanie miejsca po ukryciu, ostrzeżenie dla długiej mechaniki, zapis/reload i miniaturę. Obejrzano screenshot z długim tekstem. Usunięto wyłącznie jedną wersję testowego szablonu QA, pozostawiono jeden szablon użytkownika.
## 2026-11-08 — Czysty podgląd

- Pod kartą dodano przełącznik „Czysty podgląd” (PL/EN). Ukrywa obrysy, pojedyncze i grupowe zaznaczenie oraz uchwyty. Blokuje przesuwanie elementów myszą i klawiaturą w podglądzie. Zachowuje zaznaczenie i poprzednie ustawienie obrysów po wyłączeniu; nie zmienia szablonu ani bazy.
- Weryfikacja: build poprawny; Playwright check-clean-preview.cjs potwierdził brak nakładek i uchwytów, zachowanie treści karty oraz przywrócenie zaznaczenia. Bez zapisu danych i bez błędów JS.
## 2026-11-08 — Opcje nad podglądem

- Przeniesiono pasek z opcjami Czysty podgląd i Pokaż obrysy nad okno podglądu. Bez zmiany działania przełączników. Weryfikacja: build poprawny.
## 2026-11-08 — Dwa przełączniki w pasku narzędzi

- Doprecyzowanie układu: tylko Czysty podgląd i Pokaż obrysy przeniesiono do wspólnego górnego paska, obok narzędzi wyrównywania i powiększenia. Wymiary i wskazówka sterowania ponownie pod podglądem. Build poprawny.
## 2026-11-08 — Przykładowy talent Prymat potępieńca

- Podany przez użytkownika tytuł, opis fabularny i mechanikę ustawiono jako początkowe dane polskiego podglądu kreatora i treść miniatur. Wspólne źródło src/example-talent.ts; twarde spacje po jednoliterowych słowach. Bez tłumaczenia EN, zmiany zasad lub zapisu talentu do bazy. Build poprawny.
## 2026-11-08 — Tuszowa ramka, wariant eksperymentalny

- Utworzono frame-ink.svg: zamknięty nierówny kontur o zmiennej grubości, bez filtrów rastrowych. Oryginalnego SVG nie zmieniono. Wspólny zewnętrzny kontur ink-frame-contour.ts przycina tło, zachowując przezroczystość poza ramką.
- Obiekt Ramka ma wybór Oryginalna / Tuszowa — eksperyment. frameVariant zapisuje się w wersji szablonu i działa w miniaturach. Nowe szablony startują z ink; starsze bez pola zachowują original, bez przepisywania historycznych wersji. Paleta i geometria ramki pozostają wspólne.
- Weryfikacja: build i PHP lint poprawne; check-ink-frame.cjs potwierdził przełączanie, zapis ink, miniaturę i powrót starszego dokumentu bez pola do original. Obejrzano screenshot. Usunięto tylko dwie wersje szablonu QA; szablon użytkownika pozostał. Bez DDL, wdrożenia i zmian projektu źródłowego.
## 2026-11-08 — Uproszczony wariant kosztu

- Dodano cost-simple.svg: jedna plama, większa cyfra i jeden stos trzech monet z większymi prześwitami. Oryginalnego cost.svg nie zmieniono. Parametry Kosztu mają wybór Uproszczony / Poprzedni. costVariant (simple/original) zapisuje się w wersji, brak pola domyślnie simple, aby można było ocenić poprawkę w istniejącym szablonie. Wartość 0–9, paleta i geometria pozostają wspólne.
- Weryfikacja: build i PHP lint poprawne; check-cost-simple.cjs potwierdził przełączanie obu wariantów, cyfry 0–9, paletę i XY, reflow, zapis/reload/miniaturę, odrzucenie błędnych liczb i zgodność dawnego formatu. Obejrzano screenshot. Usunięto dwie wersje wyłącznie szablonu QA; jeden szablon użytkownika zachowany. Bez DDL i PROD.
## 2026-11-08 — Tuszowy zestaw ikon

- Dodano niezależny zestaw ink w assets/talent-template/ink: przerysowane heks, zaznaczenie, pola użyć, zasady specjalne i raz na scenę (cyfra 1 zamieniona na krzywe, bez zależności od fontu). Zagrywka i Dar Ciemności zachowują źródłowe kształty z lekkim pogrubieniem kreski. Koszt pozostawiono zgodnie z poprzednim odłożeniem jego wyglądu. Ramka ma nadal osobny wariant.
- Pole Zestaw ikon nad listą elementów wybiera Tuszowy — eksperyment / Oryginalny. iconVariant zapisywany w wersji szablonu, domyślnie ink również przy braku pola w dawnym dokumencie. Wspólny iconSource stosowany w podglądzie, miniaturach, heksowym zaznaczeniu i ikonografii listy. Geometria, kolory i widoczność bez zmian; oryginalne pliki zachowane.
- Weryfikacja: build i PHP lint poprawne; check-icon-set.cjs sprawdził siedem źródeł, przełączenie i powrót, zapis/reload oraz brak błędów JS. Obejrzano screenshot. Usunięto jedną wersję wyłącznie szablonu QA; szablon użytkownika zachowano. Bez DDL, zmian starego projektu i wdrożenia.
## 2026-11-08 — Ramka dopasowana do tuszowych ikon

- Poprawiono wariant ink: usunięto regularne sinusoidalne falowanie, zastępując je rzadszymi, nieregularnymi załamaniami i miejscowymi zgrubieniami. Zachowano wspólny kontur przycięcia tła i przezroczystość poza ramką. Oryginalna ramka bez zmian; kopia poprzedniej próby w wtf_www/local-scripts/one-off/frame-ink-before-refine.svg.
- Weryfikacja: build poprawny; check-refined-frame.cjs i screenshot podglądu z tuszowymi ikonami bez błędów JS. Bez zapisu do bazy, zmian geometrii elementów i wdrożenia.
## 2026-11-08 — Lżejszy symbol Raz na scenę

- Odchudzono łuk, grot i cyfrę 1 w tuszowym ink/once.svg. Wymiary obiektu i oryginalny wariant bez zmian. Weryfikacja: build poprawny.
## 2026-11-08 — Dynamiczna jedynka i zaznaczenie

- Jedynka w tuszowym Raz na scenę ma odręczny, pochylony kształt z wyciągniętym wejściem i zakrzywioną podstawą. Łuk i grot bez zmian. Checked w tym zestawie przerysowano na lżejszy, płynny gest ze zwężającym się długim ramieniem. Bez zmiany geometrii obiektów lub oryginalnych ikon.
- Weryfikacja: build poprawny, kontrola przeglądarkowa i obejrzany screenshot podglądu bez błędów JS. Bez zapisu do bazy i wdrożenia.
## 2026-11-08 — Różne pola użyć i poprawka Zagrywki

- Tuszowe pola użyć mają trzy odrębne kontury SVG; indeks przypisany do fizycznego miejsca w trójce, bez losowania przy renderowaniu. Podgląd i miniatury korzystają ze wspólnego useFieldSource. Oryginalny zestaw nadal powtarza dawny kwadrat.
- Zagrywka zachowuje źródłową spiralę; zastąpiono jednolite pogrubienie subtelnym, deterministycznym zróżnicowaniem krawędzi i grubości. Czyste krzywe/wektor bez filtrów. Oryginał bez zmian; kopia poprzedniej tuszowej próby w wtf_www/local-scripts/one-off/play-before-refine.svg.
- Weryfikacja: build poprawny; check-distinct-uses.cjs potwierdził trzy różne źródła pól, podgląd bez błędów JS; obejrzano screenshot z odsłoniętymi polami. Bez zapisu do bazy i wdrożenia.
## 2026-11-08 — Zasady specjalne bez owalu

- W tuszowym zestawie special.svg zastąpiono samym odręcznym, lekko pochylonym wykrzyknikiem o zmiennej grubości. Zachowano viewBox i geometrię obiektu, kolory palety oraz oryginalny wariant z owalem. Build poprawny.
## 2026-11-08 — Obrys Daru Ciemności

- W tuszowym gift.svg uproszczono wyłącznie pierwszy zewnętrzny kontur do nieregularnego, 40-węzłowego obrysu z mniej drobnymi wyszczerbieniami. Przywrócono środek bez dodatkowego stroke: wszystkie wewnętrzne podścieżki oraz oddzielne ścieżki są identyczne ze źródłowym dark-gift.svg. Oryginał bez zmian; kopia poprzedniej tuszowej próby w wtf_www/local-scripts/one-off/gift-before-outline.svg.
- Weryfikacja: porównanie wewnętrznych krzywych dokładne, build poprawny, podgląd i obejrzany screenshot bez błędów JS. Bez zapisu do bazy, zmian geometrii i wdrożenia.
## 2026-11-08 — Wyraźniejszy obrys Daru Ciemności

- Poprzednia korekta okazała się wizualnie zbyt subtelna. Tuszowy gift.svg otrzymał ręcznie zbudowaną sylwetkę z szerszymi nieregularnymi załamaniami zamiast drobnych ubytków. Wewnętrzne podścieżki nadal skopiowane bez zmian z oryginału.
- Build i podgląd przeglądarkowy poprawne; obejrzano screenshot. Bez zmiany oryginalnego wariantu, danych szablonu i wdrożenia.
## 2026-11-08 — Nowa płomienna otoczka Daru

- Na polecenie użytkownika zastąpiono owalną sylwetkę nową otoczką: nieregularne boki i płomienne zakończenia nad głową. Środkowy kształt i oczy nadal ze źródłowych krzywych. Zmiana tylko tuszowego gift.svg; oryginalny symbol zachowany.
- Build i kontrola podglądu poprawne; obejrzano screenshot. Bez zmiany danych, geometrii obiektu i wdrożenia.
## 2026-11-08 — Ciaśniejsze tło Daru bez dodatkowych płomieni

- Po akceptacji kierunku usunięto koronę z zewnętrznych płomieni. Nowy nieregularny kontur bliżej otacza kształt głowy. Zachowano centralną podścieżkę i osobne oczy; usunięto dawne drobne ubytki należące do poprzedniej otoczki. Oryginalny wariant bez zmian.
- Build i kontrola podglądu poprawne; obejrzano screenshot. Bez zapisu danych i wdrożenia.
## 2026-11-08 — Ostrzejszy obrys Daru Ciemności

- Zaostrzono zewnętrzną otoczkę tuszowego Daru: asymetryczne cięcia, zwężenia i ostre zakończenia zamiast łagodnych zaokrągleń. Centralna podścieżka i oczy bez zmian. Build i kontrola podglądu poprawne; obejrzano screenshot. Bez zmiany oryginalnego wariantu i danych.
## 2026-11-08 — Obrys Daru bez efektu znaczka

- Usunięto powtarzalne drobne ząbkowanie. Nowa otoczka ma kilka większych, asymetrycznych rozdarć połączonych dłuższymi odcinkami krzywych. Środkowy kształt i oczy bez zmian. Build poprawny; kontrola podglądu i screenshot. Bez zmiany danych i oryginalnego wariantu.
## 2026-11-08 — Koszt rozdzielony na symbol i wartość

- Dodano samodzielny cost-coins.svg: dwa stosy monet o różnej wysokości, bez plamy i cyfry. CostIcon renderuje sam znak w SVG; InlineCostIcon przygotowany do tekstu HTML (em, currentColor), bez wdrażania nowego znacznika tekstowego.
- Lista ma dwa niezależne obiekty: costAmount (Koszt — wartość) i cost (Koszt — symbol). Osobne oczy, blokady, rozmiary, Y i kolory palety. Wartość 0–9 regulowana przy costAmount. Automatyczny rząd: costAmount → cost → play → gift → specialRules → nonRenewable; X nadal automatyczne. Cyfra nie jest częścią SVG monet ani renderera symbolu. Podgląd i miniatura używają obu obiektów osobno.
- Domyślny costVariant coins, geometrię dawnego kosztu przy odczycie dzielimy na dwa obszary z uwzględnieniem odstępu, bez zwiększania całkowitej szerokości standardowego rzędu. Dawna biała cyfra na plamie otrzymuje domyślny kolor palety Błękit Zmroku, aby była widoczna na karcie. Wersje historyczne nie są przepisywane. Serwer waliduje nowy obiekt i wariant, brak DDL. Poprzednie assety kosztu zachowane. Ręcznie zmieniany przez użytkownika Dar Ciemności nietknięty.
- Weryfikacja: build i PHP lint poprawne; check-split-cost.cjs potwierdził cyfry 0–9, niezależne oczy symbolu i cyfry, zapis/reload/miniaturę i konwersję dawnego kosztu. Obejrzano screenshot. Usunięto wyłącznie dwie wersje szablonu QA; jeden szablon użytkownika zachowany. Bez wdrożenia.
## 2026-11-08 — Monety zamiast rurek

- Poprawiono samodzielny cost-coins.svg: dwa stosy z osobnych pełnych krążków (2 i 4 monety), z odstępami i przesunięciami. Usunięto otwarte elipsy oraz ciągłe pionowe ścianki powodujące efekt tubki. Wartość pozostaje osobnym obiektem. Build poprawny; bez zmiany danych lub Daru użytkownika.
## 2026-11-08 — Powrót do stosów z węższym wierzchem

- Zgodnie z korektą użytkownika przywrócono wcześniejszy projekt dwóch stosów. Zwężono tylko górne elipsy do szerokości dolnych elementów: lewy stos x=5–41, prawy x=53–94. Usunięto wariant osobnych krążków przypominających kamyki. Symbol i wartość pozostają rozdzielone. Build poprawny.
## 2026-11-08 — Wyrównanie stosów monet po ręcznej edycji

- Zachowano obie górne elipsy zmienione przez użytkownika. Wyrównano boczne krawędzie dolnych elementów do elips (lewy x=15.63–51.63, prawy x=53–94), spłaszczono łuki i ujednolicono odstępy. Usunięto pustą ścieżkę Illustratora.
- Build poprawny; obejrzano powiększony render SVG. Bez zmian wartości kosztu, bazy i pozostałych ikon.
## 2026-11-08 — Tuszowe monety i głębia ustawienia

- Zastąpiono idealnie równe krawędzie monet subtelnymi nieregularnościami krzywych, grubości i brzegów; bez ząbkowania. Mniejszy stos przesunięto o 5 jednostek w lewo i 7 w dół, aby stał wizualnie przed większym. Zachowano dwa stosy i oddzielną wartość.
- Build poprawny; obejrzano powiększony render SVG. Bez zmian bazy i pozostałych ikon.
## 2026-11-08 — Wartość w lewym górnym rogu monet

- costAmount i cost pozostają niezależnymi obiektami, ale przy wspólnej widoczności zajmują jedno miejsce w rzędzie: X wartości wyrównany do lewej symbolu. Domyślna wartość ma obszar 7 × 10 pt nad niższym stosem, Y=4.7 przy symbolu Y=6.2; własne Y/rozmiar/kolor/oko nadal edytowalne. Po ukryciu jednego drugi jest normalnym członem rzędu. Szerokość grupy jest maksimum obu szerokości, bez dodatkowej luki między cyfrą a monetami.
- TS i PHP stosują tę samą normalizację; poprzedni standardowy obszar wartości 8 × 16.55 jest dopasowany do nowego domyślnego układu przy odczycie, bez przepisywania historii. Same monety bez zmian rozmiaru.
- Build i PHP lint poprawne; check-cost-corner.cjs sprawdził pozycję XY, cyfry, niezależne oczy, zapis/reload/miniaturę i konwersję. Obejrzano screenshot. Usunięto wyłącznie dwie wersje szablonu QA; jeden szablon użytkownika zachowany.
## 2026-11-08 — Tuszowe cyfry kosztu zamiast fontu

- TemplateCostValue korzysta z krzywych 0–9 w hand-drawn-digits.ts zamiast tekstu Linux Libertine. Pochylenie i zmienna grubość kreski nawiązują do Raz na scenę; ścieżka jedynki identyczna z tą w ink/once.svg. Rozmiar, kolor, pozycja i niezależne oko wartości zachowane; zero ma własną ścieżkę, bez ukrywania.
- Build poprawny; sprawdzono komplet dziesięciu krzywych i identyczność jedynki, obejrzano planszę cyfr. check-vector-cost.cjs potwierdził zmianę wszystkich wartości 0–9 i niezależną widoczność w przeglądarce, bez błędów JS. Bez zmiany bazy, monet i innych ikon.
## 2026-11-08 — Duża wartość kosztu po lewej

- Zamiast cyfry nad niższym stosem ustawiono duży obszar wartości 12 × 18 pt po lewej monet, wyśrodkowany względem ich domyślnego Y. Między costAmount i cost nie doliczamy odstępu rzędu. Pozostałe odstępy i niezależność obiektów zachowane. Cyfry SVG mają ciasne viewBox wyliczone z krzywych i wyrównanie do prawej, bez marginesu fontu.
- Dawne standardowe rozmiary wartości dopasowywane przy odczycie; dane historyczne bez przepisywania. Build i PHP lint poprawne; check-cost-left.cjs sprawdził cyfry 0–9, niezależne oczy, zapis/reload/miniaturę, zerową lukę geometrii i konwersję. Usunięto tylko dwie wersje szablonu QA; jeden szablon użytkownika pozostał.
## 2026-11-08 — Zamiana stosów monet miejscami

- Przeniesiono wysoki stos na lewo, a niski na prawo. Zachowano kształty monet i pionowe przesunięcie niższego stosu. Build poprawny; bez zmiany cyfry i danych.
## 2026-11-08 — Podniesienie małego stosu

- Podniesiono mały prawy stos monet o 11 jednostek SVG, tak aby dolna krawędź była lekko powyżej dołu dużego stosu. Położenie poziome i kształty bez zmian. Build poprawny.
## 2026-11-08 — Spokojniejsza kreska Zagrywki

- Zmniejszono drobne poszarpania tuszowej Zagrywki. Zmienność krawędzi jest łagodniejsza i rozłożona na dłuższe odcinki; spiralny kształt zachowany. Kopia wcześniejszej kreski w wtf_www/local-scripts/one-off/play-before-smoother-line.svg. Monety i ręcznie poprawiony Dar bez zmian.
- Build i podgląd poprawne, obejrzano screenshot. Bez zapisu danych i wdrożenia.
## 2026-11-08 — Falowanie Zagrywki podobne do heksa

- Na potwierdzone polecenie użytkownika dodano szersze, nieregularne odchylenia krawędzi tuszowej Zagrywki, zachowując spiralę. Operacja na aktualnym SVG, kopia w wtf_www/local-scripts/one-off/play-before-hex-wave.svg. Bez drobnego losowego ząbkowania. Build i kontrola podglądu poprawne; obejrzano screenshot. Monety i Dar bez zmian.
## 2026-11-08 — Usunięcie marginesów ikon SVG

- Dopasowano viewBox 19 plików ikon z assets/talent-template oraz ink do kształtów. Zmieniono wyłącznie atrybut viewBox; automatyczne porównanie potwierdziło identyczność reszty każdego pliku, w tym ręcznych poprawek użytkownika. Granice wektorowe z getBBox, dla oryginalnego once.svg widoczny kanał alfa uwzględniający clipPath i cyfrę (próbkowanie 4096 px). Cyfry kosztu już miały własne ciasne viewBox.
- Ramki nie są ikonami i pozostawiono ich skoordynowane kontury tła bez zmian. Nie zmieniano zapisanej geometrii obiektów, zatem symbole z dawniej dużym marginesem zajmują teraz więcej swojego obszaru. Zachowane proporcje mogą nadal powodować wolne miejsce w prostokącie obiektu — to nie margines pliku SVG.
- Kopie wszystkich ikon przed zmianą i raport pomiarów: wtf_www/local-scripts/one-off/icon-margins-before-20261108/. Build poprawny; kontrola przeglądarkowa i obejrzany screenshot bez błędów JS. Bez zmiany bazy lub wdrożenia.
## 2026-11-08 — Minimalny odstęp kosztu i przycięcie Daru

- Między costAmount a cost dodano stały minimalny odstęp 1 pt, zgodnie w układzie TS i PHP. Pozostałe odstępy bez zmian.
- Tuszowy Dar Ciemności lekko przycięto pionowo przez viewBox: 1% dotychczasowej wysokości z góry i 1% z dołu. Krzywe ręcznie poprawione przez użytkownika bez zmian. To lekkie przycięcie obrysu, nie ponowne usuwanie marginesu, który był już zerowy.
- Build i PHP lint poprawne; check-cost-small-gap.cjs potwierdził 1 pt przerwy, cyfry i niezależną widoczność, bez zapisu danych i błędów JS.
## 2026-11-08 — Mocniej powykrzywiana Zagrywka

- Przerobiono aktualną tuszową spiralę: szersze nieregularne załamania, miejscowe zwężenie ciężkiej kreski i mniej drobnych węzłów. Zachowano charakter spirali i ciasny viewBox bez pustych marginesów. Kopia poprzedniej wersji w wtf_www/local-scripts/one-off/play-before-crooked.svg.
- Build poprawny; kontrola podglądu i obejrzany screenshot. Pozostałe ikony, dane i produkcja bez zmian.
## 2026-11-08 — Ograniczenie jako warstwa nad treścią

- Usunięto rezerwację całego dolnego pasa i odstęp 4 pt nad restriction. Mechanika otrzymuje pełną zapisaną wysokość niezależnie od widoczności ograniczenia. Człowiek odpowiada za brak kolizji tekstu z napisem.
- Restriction rysowane na końcu zarówno w podglądzie, jak i miniaturze. Pod samym tekstem (nie całym obszarem obiektu) dodano nieprzezroczyste tło w kolorze tła karty z małym poziomym odstępem. Parametry i krzywe ikon bez zmian, bez nowych pól bazy.
- Build poprawny; check-restriction-overlay.cjs potwierdził pełne 71.66 pt wysokości, niezmienność po ukryciu/pokazaniu, końcową warstwę, tło ograniczone do napisu i brak błędów JS. Obejrzano screenshot. Bez zapisu danych i wdrożenia.
## 2026-11-08 — Górne symbole wyżej, ograniczenie niżej

- Podniesiono o 1 pt heks, zaznaczenie, wartość i symbol kosztu, Zagrywkę, Dar, zasady specjalne, Nieodnawialny oraz oba symbole użyć. Ograniczenie dostępności obniżono o 1 pt. Odpowiada to ok. 3 px w domyślnym podglądzie 200%. Ramka i główny blok tekstu bez zmian.
- Dostosowano domyślny układ nowych szablonów i zapisano wersję 35 istniejącego szablonu e8cf7dd1-0a5d-47aa-9898-fca1dce5b89d, po sprawdzeniu rewizji 34. Kopia poprzedniego dokumentu: wtf_www/backups/klanarchia-editor/20261108/before-decoration-shift.json. Historia zachowana.
- Build poprawny; API potwierdziło zapis i niezmienność ramki oraz wszystkich pól głównego tekstu. Bez zmiany ikon SVG i wdrożenia.
## 2026-11-08 — Ograniczenie przy dolnej krawędzi, ramka L

- Domyślnie obszar restriction kończy się 3.5 pt nad dolną krawędzią karty; tekst wyrównany do dołu obszaru. Pod napisem zachowano tło, dodano tylko górną i lewą linię 0.45 pt w kolorze ramki z palety, z niewielkim odstępem od liter. Nadal jest warstwą bez rezerwacji miejsca na mechanikę.
- W istniejącym szablonie zapisano wersję 36 (wcześniej 35), kopia przed zmianą w wtf_www/backups/klanarchia-editor/20261108/before-restriction-bottom.json. Zmieniono wyłącznie Y ograniczenia, poprzednia historia zachowana.
- Build poprawny; kontrola API i przeglądarki potwierdziła zapis oraz obecność wyłącznie górnej i lewej linii. Obejrzano screenshot, brak błędów JS. Bez wdrożenia.
## 2026-11-08 — Połączenie obramowania ograniczenia i naprawa łamania tekstu

- Zastąpiono proste obramowanie CSS tuszową krzywą L. Po zmierzeniu napisu górna linia dochodzi do prawej ramki, lewa do dolnej; tło obejmuje dolny prawy narożnik i jest przycinane wspólnym konturem karty. Ponowne nałożenie głównej ramki zachowuje jej kreskę na połączeniach. Nadal brak rezerwacji miejsca w mechanice. Wspólne działanie w podglądzie i miniaturach, bez zmiany geometrii zapisanej w bazie.
- Przyczyna dziwnego łamania: regex z ASCII-owym \b uznawał końcowe w w słowie przodków za osobne słowo i wstawiał po nim NBSP, wiążąc przodków z i inkwizycją. Wspólny polish-typography.ts rozpoznaje granice Unicode i naprawia takie wcześniejsze błędne NBSP; nadal wiąże rzeczywiste jednoliterowe słowa z następnym wyrazem. Używany przez dane przykładowe i edytor.
- Build poprawny; regresje Unicode i naprawy NBSP przeszły. check-connected-restriction.cjs potwierdził połączenie obu końców ramki z obrysem oraz poprawne spacje w renderowanej mechanice. Obejrzano screenshot; brak błędów JS. Bez zapisu bazy i wdrożenia.
## 2026-11-08 — Delikatna plama pod ograniczeniem

- Zrezygnowano z obramowania L łączącego ograniczenie z ramką. Pod samym napisem jest jasna, nieprzezroczysta plama z nieregularnymi brzegami, bez konturu. Odcień to 11% koloru ramki zmieszanego z tłem karty; dopasowuje się do aktualnych kolorów bez nowego pola bazy. Zachowano warstwę nad mechaniką, brak rezerwowania miejsca i pozycję napisu.
- Build poprawny; check-soft-patch.cjs potwierdził plamę wewnątrz karty, brak poprzedniej ramki i brak błędów JS. Obejrzano screenshot. Bez zmiany danych i wdrożenia.
## 2026-11-08 — Jasne tło do prawej i dolnej ramki

- Rozciągnięto nieregularną jasną plamę do prawego i dolnego obrysu karty. Maska oparta o wspólny kontur tła zachowuje przezroczystość poza ramką, a ponowne nałożenie głównej ramki zachowuje jej krawędź. Bez przywracania obramowania L.
- Domyślny prawy margines obszaru napisu zmniejszono z 7 do 3 pt, dodatkowy prawy odstęp liter do 0.5 pt. W istniejącym szablonie zmieniono tylko X restriction i zapisano wersję 37; kopia w wtf_www/backups/klanarchia-editor/20261108/before-restriction-right.json. Y i reszta obiektów bez zmian.
- Build poprawny; zapis i podgląd sprawdzone. check-corner-patch.cjs potwierdził zasięg do brzegów i brak błędów JS; obejrzano screenshot bez okna cookies. Bez wdrożenia.
## 2026-11-08 — Prawy margines ograniczenia 4 pt

- Zwiększono prawy margines obszaru napisu z 3 do 4 pt, bez zmiany zasięgu jasnego tła do ramki. Dostosowano domyślny układ i zapisano wersję 38 bieżącego szablonu; kopia przed zmianą w before-restriction-right-4pt.json w lokalnym katalogu kopii 20261108. Build i zapis API poprawne.
## 2026-11-08 — Próbne uporządkowanie górnego pasa

- Zgodnie z poleceniem użytkownika zapisano eksperymentalny układ w istniejącym szablonie: rewizja 38 → 39. Wszystkie górne elementy mają wspólny środek Y=12.2 pt, wielkości dobrane optycznie; Dar i wykrzyknik mniejsze, heks pozostaje kotwicą. Rząd od X=27.25 z odstępem 3.2 pt (koszt zachowuje własny 1 pt). Pola użyć i Raz na scenę ustawione obok siebie po prawej. Nie wprowadzono reguły wykluczającej ich widoczność.
- Tytuł/fabuła/mechanika nadal w jednym ciągu. Ich geometria i style, ramka, ograniczenie dostępności oraz SVG ikon pozostają identyczne. Domyślnego układu nowych szablonów nie zmieniano — to próba do oceny na konkretnym szablonie.
- Pełna kopia przed próbą: wtf_www/backups/klanarchia-editor/20261108/before-header-arrangement.json; po próbie: after-header-arrangement.json. Gotowe przywracanie wyłącznie górnego pasa: local-scripts/one-off/editor-database-20261107/restore-header-arrangement.cjs (uruchomić z wtf_www tylko na polecenie użytkownika; zapisuje nową wersję, zachowuje późniejsze zmiany reszty szablonu).
- Weryfikacja: kontrola rewizji przed zapisem, porównanie niezmienności wszystkich pól treści i stylów, sprawdzenie dopasowania napisu Nieodnawialny, obejrzany screenshot bez okna cookies i brak błędów JS. To zmiana ustawień przez API; kod aplikacji i baza strukturalnie bez zmian. Bez wdrożenia.
## 2026-11-08 — Korekta wspólnego miejsca symboli użyć

- Użytkownik doprecyzował: na talencie Pola użyć i Raz na scenę wykluczają się, więc zajmują to samo miejsce. Edytor świadomie pozwala pokazać oba jednocześnie do projektowania; nie blokować ich oczu.
- Poprawiono próbę górnego pasa: wspólna prawa krawędź i środek Y obu obiektów, z zachowaniem ich różnych wymiarów. Zapisano rewizję 40 bieżącego szablonu. Kopia poprzedniej wersji w wtf_www/backups/klanarchia-editor/20261108/before-usage-overlap.json; pełne ustawienia przed całym eksperymentem nadal w before-header-arrangement.json.
- Kontrola API potwierdziła wspólne wyrównanie, niezależne stany widoczności i niezmienność reszty obiektów. Kod aplikacji bez zmian, bez wdrożenia.
## 2026-11-09 — Wyrównanie tekstu miniatury

- Dodano jawne text-align:left do kt-card-copy, aby tekst miniatury nie dziedziczył centrowania przycisku otwierającego szablon. Własne wyrównanie podpisu ograniczenia do prawej zachowane.
- Build poprawny; check-thumbnail-alignment.cjs potwierdził tekst do lewej, brak centrowania i podpis do prawej. Bez zmiany danych i wdrożenia.
## 2026-11-09 — Szybki eksport jednej karty do PDF

- Wygenerowano exports/Prymat-potepienca-proba.pdf: jedna strona A4, pojedyncza karta w rzeczywistym rozmiarze ok. 65.50 × 35.90 mm (185.67 × 101.76 pt), 10 mm marginesu arkusza, bez obrysów i uchwytów edytora. To plik próbny, bez dodawania interfejsu eksportu. Fonty Libertine i wszystkie SVG osadzone, bez zależności sieciowych przy druku.
- Eksport wiernie odtwarza zapisany szablon i podgląd przykładowego Prymatu potępieńca. Obecna pełna mechanika przekracza wysokość obszaru tekstowego; końcówka w PDF jest ucięta tak jak w podglądzie. Nie zmieniano wielkości fontu, treści ani geometrii w celu ukrycia przepełnienia.
- Weryfikacja: poprawny plik PDF (72 511 B), jedna strona, cztery osadzone strumienie fontów, pomiar rozmiaru wydruku w pt oraz obejrzany render karty. Skrypt jednorazowy: wtf_www/local-scripts/one-off/editor-database-20261107/export-single-talent-pdf.cjs. Bez zmiany bazy lub wdrożenia.
## 2026-11-09 — Przycisk Drukuj / PDF w kreatorze

- Po doprecyzowaniu użytkownika dodano przycisk Drukuj / PDF przy podglądzie. Otwiera okno z bieżącą kartą (także z niezapisanymi danymi do podglądu) i dialog drukowania przeglądarki z możliwością Zapisz jako PDF. A4, margines 10 mm, skala fizyczna 1:1 według wymiarów szablonu; bez obrysów, zaznaczeń i uchwytów. Nie dodano biblioteki PDF.
- print-talent.ts przygotowuje kopię SVG z osadzonymi grafikami i fontami Libertine, czeka na ich gotowość. Stan przygotowywania i blokada ponownego kliknięcia, komunikat błędu przy blokadzie okna, ponowna próba możliwa. Osobny widok ma ponowny przycisk druku i wskazówkę 100%, ukrywane na wydruku. PL/EN.
- Build poprawny; check-print-button.cjs potwierdził obsługę zablokowanego popupu i retry, bieżące niezapisane dane, czysty SVG, osadzone zasoby, fizyczny rozmiar oraz wygenerowany A4 PDF. Bez zapisu danych lub wdrożenia. Eksport nie zmienia układu ani nie usuwa przepełnienia tekstu widocznego w podglądzie.
## 2026-11-09 — Przycisk PDF obok Zapisz

- Przeniesiono przycisk wydruku z paska podglądu bezpośrednio za Zapisz w górnym pasku akcji. Etykieta spoczynkowa PDF w obu językach; stan przygotowywania i działanie bez zmian. Build poprawny.
## 2026-11-09 — Przywrócenie widoczności edytora lokalnego

- Przyczyna braku edytora: kontener WordPress uruchomiony wyłącznie z bazowego Compose wtf_www, bez bind mount wtyczki klanarchia-edytor. W logu Vite odnotowano również wcześniejszy błąd EIO obserwacji /workspace. Pliki projektu były zachowane; biblioteka nie została usunięta.
- Uruchomiono Klanarchia_edytor/start-dev.bat, który odtworzył kontener WordPress z compose.editor.yml i potwierdził aktywność wtyczki. Bazy i wolumenów nie usuwano. Konfiguracja Vite ma już polling; nie zmieniano jej.
- Przeglądarka administratora: strona HTTP 200, aplikacja renderuje się, brak błędów JS i nieudanych żądań. Sprawdzono odczyt zachowanych szablonów, otwarcie kreatora i dostępność przycisku PDF. Pliki testowe sesji odtworzono wyłącznie w /tmp kontenera, bez ujawniania tokenów. Bez zmian produkcji.
## 2026-11-09 — Ramka do łączenia, oparta na oryginalnym tuszu

- Wymaganie: pary góra/dół oraz lewy/prawy mają pasować przy układaniu kart bez odstępów. Użytkownik wymaga wyraźnie atramentowych zniekształceń jak w wariancie oryginalnym; pierwsza zbyt prosta próba została zastąpiona.
- Dodano frameVariant joined (Tuszowa — do łączenia), obok zachowanych original/ink. Środkowe 90% przebiegów poziomego i pionowego wyprowadzono z rzeczywistych zewnętrznych i wewnętrznych konturów oryginalnego frame.svg. Zachowano i lekko uwydatniono jego odchylenia i zmienną grubość; po 5% przy końcach służy przejściu do dopasowanych, łagodniejszych narożników. Przeciwległe przebiegi są dokładnymi translacjami, bez lustrzanego odbicia.
- frame-joined.svg zawiera dwa powtarzane boki i wspólną ścieżkę narożników. TemplateFrame renderuje te ścieżki inline, z overflow=visible w podglądzie/miniaturach/PDF, aby kreska przechodziła przez granicę nominalnej komórki i wspólne boki nakładały się zamiast sumować szerokość. joined-frame-contour.ts odpowiada rzeczywistemu zewnętrznemu obrysowi, więc tło nie wystaje prostokątem i zachowuje przezroczystość poza kreską.
- Wybrano joined w istniejącym szablonie: rewizja 41, zmieniono wyłącznie wariant ramki. Kopia poprzedniego dokumentu: wtf_www/backups/klanarchia-editor/20261109/before-joined-frame.json. Nowe szablony domyślnie joined, stare bez pola nadal original. TS i PHP walidują trzeci wariant; brak DDL. Oryginalne SVG niezmienione.
- Próba bez odstępów: exports/ramka-laczona-2x2.svg. Porównanie d potwierdziło identyczne pary oraz translacje o 185.67 i 101.76 pt; narożniki bez szczelin. Obejrzano oryginał, siatkę 2×2 i poprawiony podgląd karty. Build i PHP lint poprawne, test API/przełączania wariantów i niezmienności reszty szablonu przeszedł. Test przycisku PDF potwierdził fizyczne wymiary, osadzone zasoby i czysty wydruk. Bez wdrożenia.
## 2026-11-09 — Uproszczenie palety tekstów

- Na polecenie użytkownika Atrament zastąpiono kolorem Czarny (#000000), Fiolet opowieści kolorem Błękit Zmroku (#3e5074). Wycofano dwa stare rekordy z aktywnej palety, bez fizycznego usuwania historycznych odwołań. Aktualny szablon zapisany jako rewizja 42 z nowymi ID i RGB; geometria i treść bez zmian. W oznaczeniach nie znaleziono użyć wymagających podmiany.
- Dodano rozpoznawanie dawnych ID jako aliasów docelowych kolorów w odczycie/walidacji. Mapa historycznych HEX wskazuje nowe ID. Domyślne style nowych szablonów używają czerni i Błękitu Zmroku, a ke text-colours nie odtwarza wycofanych kolorów. Stary stan panelu nie może ponownie zapisać ich ID do palety.
- Kopia 7 tabel edytora i mapy HEX przed zmianą: wtf_www/backups/klanarchia-editor/20261109/before-retire-colours.json. Jednorazowa transakcyjna zamiana: local-scripts/one-off/editor-retire-colours.php, poza kodem wtyczki.
- Build i PHP lint poprawne. Test API/podglądu potwierdził brak obu nazw w palecie oraz czarne teksty i błękitną fabułę. Ponownie uruchomiono ke text-colours i potwierdzono brak odtworzenia kolorów. Porównanie 41 wcześniejszych wersji dokumentów i metadanych z kopią potwierdziło pełną niezmienność historii. Bez DDL i wdrożenia.
## 2026-11-09 — Wspólne warianty graficzne i katalogi zasobów

- Zastąpiono Zestaw ikon wspólnym wyborem Warianty graficzne. Usunięto niezależne selektory ramki i kosztu. Zmiana dotyczy wszystkich grafik, także konturu ramki i tła ograniczenia; teksty, pozycje, rozmiary, widoczność i kolory bez zmian.
- Cztery kompletne katalogi: original, ink, ink-experimental, ink-original-frame. Każdy ma identyczny zestaw 13 nazw SVG, bez używania plików zapasowych innego katalogu. Dwa wcześniejsze tuszowe zestawienia ramek zachowane dla zgodności historii. Ręcznie poprawiony przez użytkownika Dar Ciemności skopiowany bajt w bajt. Fonty i wspólne cyfry kosztu pozostają ustawieniem tekstu.
- Wspólny rejestr graphic-variants.ts obsługuje listę, podgląd, miniaturę, samodzielną ikonę kosztu w tekście i PDF. Kontury tła i źródłowe ramki przeniesiono do katalogów wariantów; usunięto nieużywany icon-set.ts i osobne moduły konturów. Wszystkie stare luźne SVG przeniesione poza aktywne źródło po sprawdzeniu kopii, bez zmiany starego projektu Klanarchia_karty_postaci.
- Zapis używa tylko graphicVariant. Stare trzy pola przyjmowane przez parser/API i mapowane na kompletny wariant; API nie zwraca osobnych ustawień. Bez nowych tabel. Aktualny szablon zapisano w rewizji 43 z graphicVariant=ink; geometria i style identyczne. Potwierdzono niezmienność 42 wcześniejszych wersji.
- Kopia kodu, źródłowych grafik i bazy: wtf_www/backups/klanarchia-editor/20261109/before-graphic-variants/. Szczegóły nazw i struktury: Warianty graficzne.md.
- Build i lint PHP poprawne. Test sprawdził równe zestawy plików, zgodność ręcznej grafiki, przełączenie wszystkich wariantów, brak osobnych selektorów, niezmienność geometrii/stylów, zapis/odczyt, konwersję starszych pól i odrzucenie nieznanego wariantu. Usunięto wyłącznie trzy wersje rekordu QA. Test PDF potwierdził działanie po reorganizacji. Bez wdrożenia.
## 2026-11-09 — Tylko Oryginalny i Tuszowy

- Pozostawiono wyłącznie original i ink w interfejsie, rejestrze i aktywnych katalogach. Dawne ink-experimental i ink-original-frame mapowane przy odczycie na ink; historyczne dokumenty bez zmian. Usunięte katalogi przeniesiono do wtf_www/backups/klanarchia-editor/20261109/retired-graphic-variants/ po sprawdzeniu ścieżek. Aktualny szablon już używa ink, bez zmiany wersji.
- Build i PHP lint poprawne; test menu potwierdził dokładnie dwie opcje oraz przełączanie. Bez zapisu danych lub wdrożenia.
## 2026-11-09 — Inicjalizacja lokalnego repozytorium Git

- Utworzono osobne repozytorium Klanarchia_edytor z gałęzią main. Nie tworzono commitu ani połączenia ze zdalnym serwerem; indeks pozostał pusty, pliki gotowe do pierwszego dodania.
- Uzupełniono .gitignore: zależności, dist, cache, próbne exports, kopie, sekrety, lokalne .env i pliki robocze. Wzorce .env.example/.sample/.template pozostają do wersjonowania. Rootowe dumpy SQL ignorowane, przyszłe schematy SQL w kodzie nie są blokowane. Źródłowe SVG, fonty, licencja, package-lock.json i dokumentacja pozostają w repozytorium.
- Dodano .gitattributes: LF dla tekstów/kodu/SVG, CRLF w katalogu roboczym dla bat/cmd/ps1, grafiki rastrowe/fonty/PDF/archiwa jako binarne bez konwersji. Nie zmieniano globalnej konfiguracji Gita ani kodowania istniejących plików.
- Weryfikacja: 21 sprawdzeń reguł ignore, kontrola atrybutów tekstowych i binarnych, 89 kandydatów do wersjonowania, git add --dry-run poprawny. Potwierdzono brak eksportów, dist i node_modules na liście oraz pusty indeks. Bez zmian aplikacji, bazy i wdrożenia.
## 2026-11-09 — Podłączenie GitHub i pierwszy push

- Na wskazany przez użytkownika adres ustawiono origin: https://github.com/dimundi/klanarchia_edytor.git. Repozytorium zdalne było puste. Utworzono i wysłano pierwszy commit fcb3efe (Initial Klanarchia editor project), gałąź main śledzi origin/main. Hash zdalnej gałęzi zgodny z lokalnym.
- Potwierdzono brak node_modules, dist, exports, secrets i .env w śledzonych plikach. Usunięto kilka końcowych spacji i dodatkową pustą linię wykrytych przez git show --check; bez zmiany działania aplikacji. Zaktualizowano opis środowiska. GitHub nie jest wdrożeniem strony — produkcji nie zmieniano.

## 2026-11-09 — Pierwsza grupa biblioteki talentów

- Zatwierdzono grupę Talenty archetypów z dziewięcioma podgrupami archetypów. Zapisano drzewo w Biblioteka talentów.md oraz odwołania w projekcie i propozycji bazy.
- Zachowano wcześniejsze polecenie niekodowania: istniejący projekt tabel kategorii pozostaje projektem, nie tworzono kodu, tabel ani rekordów w bazie. Dokument uwzględnia uzgodnione przeglądanie grup/podgrup, zaznaczanie, eksport/porównanie i wejście do kreatora z podgrupy. Widoki listy/kart nadal do dopracowania.
- Weryfikacja: jedna grupa i dziewięć nazw zgodnych ze zweryfikowaną listą archetypów; wyłącznie dokumentacja.
## 2026-11-09 — Uruchomiona biblioteka grup

- Moduł Talenty otwiera bibliotekę: drzewo grup/podgrup, rozwijanie, niezależne zaznaczanie i eksport struktury grup do JSON. Kliknięcie nazwy wybiera zakres. Przejście do innego modułu zachowuje kontekst podczas tej samej sesji aplikacji.
- Można tworzyć grupy i podgrupy. API zapisuje je w bazie; odrzuca puste/powtórzone nazwy i trzeci poziom. Dostęp nadal tylko dla administratora. PL/EN interfejs, nazwy kategorii mają fallback PL; nie wymyślano tłumaczeń archetypów.
- Dwie nowe tabele: ke_talent_categories oraz ke_talent_category_texts, klucze obce, UUID, autor/data utworzenia. Oddzielna wersja ke_library_schema_version=1; istniejący schemat palety/szablonów pozostaje w wersji 1. Jawna, powtarzalna inicjalizacja: `wp ke library-init --user=1 --allow-root`. Bez migracji przy odwiedzinach.
- Utworzono Talenty archetypów i dziewięć podgrup. Nie importowano treści talentów. Kreator talentu, jego zapis/historia, porównywanie, eksport kart i lista/karty pozostają kolejnym etapem. Obecny eksport dotyczy wyłącznie struktury grup.
- Kopia bazy: wtf_www/backups/klanarchia-editor/20261109/before-library/database.sql. Stary projekt bez zmian.
- Weryfikacja: PHP lint i build TS/Vite poprawne. Test przeglądarkowy: 10 kategorii, zaznaczanie, pobranie eksportu, zachowanie kontekstu, tworzenie grup/podgrup i odczyt po odświeżeniu, błędy nazw/głębokości, odmowa dostępu anonimowi/klientowi, szerokość mobilna, brak błędów JS. Usunięto wyłącznie dwie grupy QA; pozostało 10 kategorii, 1 szablon i 43 wersje. Ponowna inicjalizacja bez duplikatów. Bez wdrożenia produkcyjnego.

## 2026-11-09 — Uproszczenie biblioteki

- Usunięto nad biblioteką nagłówek Projektowanie / Talenty i eksport struktury grup (wraz z obsługą pobierania JSON). Pozostawiono zaznaczanie grup do przyszłych działań na talentach.
- Liczniki dotyczą talentów, nie podgrup. Aktualnie wszystkie wynoszą 0, ponieważ nie istnieją jeszcze rekordy talentów; po wdrożeniu ich zapisu należy podłączyć rzeczywiste zliczanie z bazy, z sumą potomków dla grupy nadrzędnej.
- Weryfikacja: kompilacja TypeScript/Vite i git diff --check poprawne. Bez zmian danych ani wdrożenia.

## 2026-11-09 — Bez widoku całej biblioteki

- Usunięto przycisk Cała biblioteka. Po wczytaniu wybierana jest pierwsza grupa nadrzędna (obecnie Talenty archetypów); dalsze przeglądanie przez grupy i podgrupy.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian bazy.

## 2026-11-09 — Usunięcie wyszukiwania z biblioteki

- Na polecenie użytkownika usunięto pole Szukaj talentu, jego stan i nieużywane style. Umiejscowienie i zasady wyszukiwania wymagają osobnego ustalenia.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian danych.

## 2026-11-09 — Miejsce przycisku tworzenia talentu

- Dodano + Utwórz talent po prawej stronie nagłówka wybranej podgrupy (PL/EN). W grupie nadrzędnej pozostaje + Podgrupa. To podgląd umiejscowienia: przycisk nieaktywny, z opisem o przygotowywanym edytorze talentu; bez pozornego zapisu i nowych danych.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian bazy.

## 2026-11-09 — Roboczy edytor talentu

- Przycisk Utwórz talent otwiera edytor w kontekście podgrupy. Trzy kolumny: treść, podgląd pośrodku, ustawienia. Wybór szablonu z istniejącej bazy, tytuł/fabuła/mechanika/ograniczenie, oznaczenia, koszt 0–9, wykluczające się pola użyć/raz na scenę, indywidualne nadpisanie interlinii fabuły/mechaniki.
- Podgląd korzysta ze współdzielonego renderera miniatur, rozszerzonego o opcjonalną treść; dotychczasowe miniatury szablonów zachowują przykład. Nie zmienia szablonów w bazie. Powrót wymaga potwierdzenia odrzucenia zmienionego szkicu; odświeżenie ostrzega przed utratą. Przejście do innego modułu zachowuje otwarty szkic w pamięci.
- Jawnie oznaczony szkic bez zapisu do bazy. Nie utworzono tabel/wersji talentów ani historii. Formatowania oznaczeń i zmienna liczba pól użyć pozostają do podłączenia; obecne pola użyć odtwarzają szablon. Brak importu talentów. Zapis i historia wymagają osobnego etapu.
- Weryfikacja: build TypeScript/Vite poprawny.
- Test przeglądarkowy przeszedł: wejście z podgrupy, podgląd szablonu z bazy, aktualizacja tekstu i kosztu SVG, tryby użyć, ograniczenie, potwierdzenie odrzucenia i powrót do tej samej podgrupy; brak błędów JS i zapisów do bazy. Dodano jednoznaczne etykiety dostępności pól wyboru.

## 2026-11-09 — Konfiguracja podglądu talentu

- Obok Podgląd dodano obrysową zębatkę zgodną z kreatorem szablonu. Panel: szachownica, biały, szary, ciemny, przygaszony beż z gradientem i własny kolor. Domyślnie beż; klik poza panelem i Escape zamykają ustawienia.
- Przełącznik Pokaż tło ramki dotyczy wyłącznie kopii do renderowania podglądu. Nie zmienia szablonu ani treści i nie oznacza talentu jako zmienionego. Domyślnie respektuje widoczność tła szablonu, ale pozwala ją nadpisać w obu kierunkach.
- Weryfikacja: kompilacja TypeScript/Vite poprawna; bez zmian bazy.

## 2026-11-09 — Koszt i użycia pod ręką

- Wartość kosztu przeniesiono do wiersza Koszt; pole 0–9 stale widoczne, aktywne po włączeniu kosztu. Zachowuje wartość po wyłączeniu symbolu.
- Listę rozwijaną użyć zastąpiono trzema widocznymi opcjami radiowymi z klikalnym całym wierszem: Brak, Pola użyć, Raz na scenę. Wybór nadal wzajemnie wykluczający.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian bazy.

## 2026-11-09 — Cztery tryby użyć talentu

- Użycia: Brak, Raz na misję (1 kwadrat), Trzy razy na misję (3 kwadraty), Raz na scenę. Jeden wybór radiowy, bez możliwości łączenia trybów.
- Renderer podglądu przyjmuje liczbę pól 1 lub 3; pojedynczy kwadrat zachowuje rozmiar i pozycję pierwszego pola szablonu. Miniatury szablonów nadal domyślnie pokazują trzy pola.
- Weryfikacja: TypeScript/Vite poprawne. Test przeglądarkowy potwierdził przełączanie czterech opcji i odpowiednią liczbę grafik (0/1/3/1), podgląd tekstu/kosztu, powrót z potwierdzeniem i brak błędów JS. Bez zmian bazy.

## 2026-11-09 — Ikony użyć w jednym rzędzie

- Zastąpiono kolumnę radio czterema przyciskami ikon: brak, 1 kwadrat, 3 kwadraty, raz na scenę. Symbole z bieżącego wariantu graficznego; nazwy w tooltipach i etykietach dostępności, aktywny tryb wyróżniony oraz aria-pressed.
- Raz na misję renderuje trzeci (prawy) kwadrat w jego pozycji szablonu, bez zmiany rozmiaru. Trzy razy na misję pozostawia wszystkie trzy pola.
- Weryfikacja: kompilacja TS/Vite i test przeglądarkowy czterech przycisków oraz liczby symboli poprawne, bez błędów JS i bez zapisów do bazy.

## 2026-11-09 — Pozostałe oznaczenia jako ikony

- Checkboxy oznaczeń zastąpiono przyciskami ikon z aktywnym stanem, tooltipem i etykietą dostępności. Grafiki pochodzą z wybranego wariantu szablonu. Koszt ma pole wartości bezpośrednio przy monetach. Nieodnawialny zachowuje tekst jako swoje właściwe oznaczenie.
- Spójna siatka przycisków o wysokości 48 px, zgodna z użyciami. Usunięto nieużywane style dawnych wierszy checkboxów.
- Weryfikacja: kompilacja TypeScript/Vite i test przeglądarkowy edytora (koszt, tekst, cztery tryby użyć, powrót) poprawne. Bez błędów JS i zmian bazy.

## 2026-11-09 — Podpis i prawa kolumna

- Podpis przycisku nieodnawialny zaczyna się małą literą. Pole Ograniczenie dostępności przeniesiono z kolumny treści do prawej kolumny ustawień, przed interlinią.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian danych.

## 2026-11-09 — Akcja i początkowa treść przykładowa

- Dodano przełącznik akcja w ustawieniach oznaczeń, dopisujący (akcja) przy tytule w podglądzie tak jak w kreatorze szablonów. Domyślnie wyłączony, bez przypisywania przykładowemu talentowi niezatwierdzonej cechy.
- Nowy szkic PL rozpoczyna się zatwierdzonym tytułem, fabułą i mechaniką Prymatu potępieńca ze współdzielonego example-talent.ts. Bez wymyślania tłumaczenia EN i bez tworzenia rekordu w bazie. Treść można od razu zmieniać.
- Dodano jawne etykiety dostępności pól fabuły/mechaniki, niezależne od ich wypełnionej treści.
- Weryfikacja: build TS/Vite poprawny; test przeglądarkowy potwierdził przykład oraz włączenie/wyłączenie (akcja), edycję treści, koszt/użycia i powrót; brak błędów JS i zapisów bazy.

## 2026-11-09 — Formatowanie treści talentu

- Sprawdzono odczytem stary TalentLibrary.tsx: prototyp używa **tekst**, *tekst*, [cecha: tekst], [aspekt: tekst], [stan: tekst]. Zachowano tę notację, bez zmian starego projektu.
- Wprowadzono wspólny komponent pola z paskiem B/I/Cecha/Aspekt/Stan przy tytule, fabule i mechanice. Przyciski formatują zaznaczenie, bez zaznaczenia wstawiają parę znaczników; ponowne kliknięcie po objęciu zaznaczenia zdejmuje oznaczenie. Zachowanie fokusu/karetki, limity długości; Ctrl/Cmd+B/I w polach wielowierszowych.
- Podgląd renderuje znaczniki z paletą i definicjami oznaczeń pobranymi przez usePalette ze wspólnego katalogu. Obsługuje kolory, tła, wagę, kursywę, podkreślenie, kapitaliki; rozmiar dziedziczy z szablonu. Odświeża po zapisaniu wspólnych stylów i po powrocie fokusu. Obsługiwane też własne znaczniki katalogu.
- Parser bez HTML, z limitem zagnieżdżenia; nieznane/niedomknięte oznaczenia pozostają widoczne. Łączenie oznaczeń i pogrubienia z kursywą działa. Miniatury szablonów bez treści talentu zachowują poprzedni sposób wyświetlania.
- Weryfikacja: TS/Vite i git diff --check poprawne. Test przeglądarkowy sprawdził 5 znaczników, otaczanie/zdejmowanie zaznaczeń, skrót B, style z bazy, zagnieżdżenia, jednoczesne bold/italic, błędne znaczniki i dosłowne HTML bez wykonania; brak błędów JS. Bez zmian bazy.

## 2026-11-09 — Białe znaki i style na pasku

- Formatowanie zawęża zaznaczenie do tekstu bez skrajnych białych znaków (także NBSP/tab/nowa linia). Zachowuje separatory poza znacznikami, aby nie sklejać wyrazów; samo zaznaczenie białych znaków nic nie wstawia.
- Nazwy Cecha/Aspekt/Stan na pasku pokazują faktyczny wspólny styl, łącznie z kolorem/tłem i kapitalikami. Współdzielona funkcja annotationStyle dla paska i podglądu, bez niezależnych ustawień.
- Weryfikacja: TS/Vite poprawne. Test przeglądarkowy potwierdził spacje poza [cecha: Wola], bold italic Cechy, tło Aspektu, small-caps Stanu; wcześniejsze testy parsera/formatowania nadal poprawne. Bez zmian bazy.

## 2026-11-09 — Formatowanie wyłącznie mechaniki

- Usunięto paski formatowania tytułu i fabuły. Znaczniki są interpretowane tylko w mechanice; pozostałe pola wyświetlają zwykły tekst ze stylem szablonu. Skróty formatowania w tych polach nieaktywne.
- Napis Aspekt na pasku ma ciemny kolor #202420 dla czytelności na tle oznaczenia. To lokalny wygląd przycisku; wspólnego stylu i podglądu talentu nie zmieniano.
- Weryfikacja: TS/Vite oraz test przeglądarkowy formatowania poprawne; potwierdzono jeden pasek przy mechanice i ciemny tekst Aspektu. Bez zmian danych.

## 2026-11-09 — Większa kolumna treści

- Poszerzono lewą kolumnę z 1fr/min.230 px do 1.5fr/min.340 px, przy podglądzie 1.6fr i ustawieniach .8fr. Zachowano progi responsywne 1000/600 px.
- Pola tytułu, fabuły i mechaniki: 18 px, interlinia 1.5, większy padding; etykiety 16 px, pasek formatowania 14 px. Bez zmiany typografii samej karty.
- Weryfikacja: kompilacja TS/Vite poprawna. Zmiana wyłącznie CSS, bez zmian danych.

## 2026-11-09 — Dzielenie wyrazów w ramce

- Włączono hyphens:auto dla tekstu karty, z jawnym lang PL/EN w podglądzie i kreatorze. Długie ciągi bez możliwości podziału mogą awaryjnie łamać się dzięki overflow-wrap:anywhere. Reguły zgodne również w oknie wydruku/PDF.
- Dzielenie słownikowe zależy od obsługi języka przez przeglądarkę/system; nie dodano własnego słownika ani zmian treści talentu.
- Weryfikacja: kompilacja TS/Vite poprawna. Bez zmian bazy.

## 2026-11-09 — Ostrzeżenie przepełnienia pod podglądem

- Dodano komunikat Tekst nie mieści się w ramce pod podglądem talentu, tylko po wykryciu przepełnienia pola treści. Pomiar scrollHeight/clientHeight i scrollWidth/clientWidth z tolerancją 1 px; bez automatycznego zmniejszania pisma.
- Pomiar odświeżany po zmianach DOM treści/stylów, zmianie rozmiaru i załadowaniu fontów. Kontrola obejmuje wspólny blok tytuł/fabuła/mechanika; celowe nakładanie ograniczenia dostępności nadal wymaga oceny człowieka. Niewidoczny blok nie zgłasza przepełnienia.
- Weryfikacja: TS/Vite poprawne. Test przeglądarkowy potwierdził komunikat dla długiej treści, jego usunięcie po skróceniu/wyczyszczeniu, pozycję pod podglądem oraz działanie przy szerokości mobilnej; bez błędów JS i zmian bazy.

## 2026-11-09 — Niezależne odstępy liter talentu

- Prawa kolumna: trzy pola Odstępy między literami (pt) — Tytuł, Fabuła, Mechanika. Niezależne lokalne nadpisania stylów kopii podglądu, bez zmiany szablonu; puste pole dziedziczy jego wartość. Zakres -2 do 10, krok .05 jak w kreatorze.
- Zmiana aktualizuje podgląd i pomiar przepełnienia; traktowana jako edycja szkicu. Zapis talentów do bazy pozostaje niewdrożony.
- Weryfikacja: kompilacja TS/Vite oraz test przeglądarkowy poprawne: niezależność trzech ról, wartości dodatnie/ujemne/0, powrót do szablonu po wyczyszczeniu. Bez błędów JS i zapisów bazy.

## 2026-11-09 — Trwały zapis talentów i historia

- Na polecenie użytkownika dodano zapis/otwieranie talentów w bazie WP zamiast szkicu wyłącznie w pamięci. Kopia bazy przed DDL: wtf_www/backups/klanarchia-editor/20261109/before-talent-save/database.sql. Jawna migracja CLI ke talents-init, cztery tabele, niezależna wersja modułu 1, siedem FK. Ponowna inicjalizacja bez zmian danych. Stary projekt nietknięty.
- API GET lista/rekord/historia i PUT UUID, admin+nonce/no-store, walidacja treści/oznaczeń/zakresów/podgrupy/szablonu. Wersje, teksty i zdarzenia w jednej transakcji; autor/czas z serwera; oczekiwana rewizja i 409 przy konflikcie. Oddzielne teksty PL/EN z zachowaniem innych języków przy każdej nowej wersji. Pola mechaniki i typografii obecnie w dokumencie ustawień; opisano różnicę wobec koncepcji kolumn w projekcie bazy.
- Przypięcie do template_version_id i odczyt dokładnie tej wersji, nie bieżącej wersji szablonu. Zapis wszystkich dotychczasowych pól/oznaczeń/odstępów; tło podglądu i przełącznik tła ramki nadal wyłącznie podglądowe. Nie zapisuje się wyrenderowanego HTML ani automatycznie wstawionych łączników.
- Przycisk Zapisz z kręciołkiem i blokadą wielokrotnego kliknięcia, status rewizji/niedopisanych zmian, błędy zachowujące szkic. Biblioteka listuje/otwiera talenty i sumuje rzeczywiste liczniki w grupach. Historia w edytorze: data, autor, wersja, czytelne nazwy zmienionych pól; bez przywracania.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne. Przeglądarka: zapis i spinner, wszystkie pola/flag/odstępy, powrót/odświeżenie/otwarcie, liczniki, historia, odrzucenie starej rewizji i błędnych danych, PL/EN, brak dostępu anonimowi/klientowi, brak błędów JS. Osobny test błędu sieci i konfliktu potwierdził zachowanie szkicu i możliwość ponowienia.
- Kontrola SQL potwierdziła niezmienione treści wcześniejszych wersji, autorów, komplet języków, atomową historię i wspólną przypiętą wersję szablonu. Usunięto wyłącznie talent QA z 3 wersjami/zdarzeniami; po sprzątaniu 0 talentów. Nie zmieniano szablonów ani ich historii. Nie importowano talentów, nie publikowano produkcji.

## 2026-11-09 — Naprawa przedwczesnego łamania tytułu w Firefoksie

- Odczytano jedyny zapisany talent 80974984-aaa4-4692-85df-77785c3ee387, przypięty do szablonu rewizji 44. Tytuł Prymat potępieńca bez nowych linii i ukrytych łączników. Ujemne odstępy title=-.25, flavor=-.4, mechanics=null. Kopia odczytanego rekordu w wtf_www/backups/klanarchia-editor/20261109/saved-wrapping-record.json.
- Chrome/Edge nie odtwarzały objawu. Osobny tymczasowy profil Firefox i dokładny SVG zapisanego talentu odtworzyły identyczne złamanie po potępień przy pustej reszcie wiersza. Problem występuje przy hyphens:auto i ujemnym letter-spacing w drobnych jednostkach układu SVG; zerowe odstępy lub wyłączone dzielenie usuwały objaw, ale zmieniałyby zamierzony wygląd. Samo white-space/overflow-wrap nie naprawiało problemu.
- Dodano wspólny textRenderScale=8: HTML treści układany w 8-krotnie większych jednostkach i jednolicie skalowany z powrotem. Wymiary pola, font i odstępy skalowane razem; wielkość na karcie i parametry zapisane w bazie pozostają te same. Poprawka obejmuje podgląd talentu, miniatury i kreator szablonu, a przez klonowanie SVG także PDF. Dzielenie słownikowe nadal aktywne. Nie zmieniano danych talentu/szablonu ani historii.
- Weryfikacja: build TS/Vite poprawny. Firefox na rzeczywistym zapisie: pierwszy wiersz zawiera pełny tytuł oraz początek fabuły, bez przedwczesnego urwania; zachowane dalsze dzielenie wyrazów. Testy formatowania i ostrzeżenia przepełnienia desktop/mobile przeszły. Test PDF potwierdził tekst, osadzone fonty/assety, oczyszczony SVG i fizyczny rozmiar 185.67×101.76 pt. Bez zapisów bazy i wdrożenia.

## 2026-11-09 — TODO Asystent Klanarchii

- W PROJEKT.md dodano TODO budowy asystenta dla wybranych użytkowników: pomoc przy talentach oraz korekta tekstu podręcznika, oparta na zatwierdzonych wzorcach i terminologii. Zmiany do zatwierdzenia, bez samowolnej modyfikacji mechaniki.
- Zapisano plan integracji API i kwestie do ustalenia; bez implementacji, zmian aplikacji lub bazy.
- Weryfikacja: odczyt dodanej sekcji i git diff --check; zmiana wyłącznie dokumentacji.

## 2026-11-09 — Wspólny skład, dzielenie PL/EN i własne fonty

- Zastąpiono tekst HTML w SVG deterministycznym silnikiem: metryki/kerning i kontury dołączonych TTF przez opentype.js 2.0.0, gotowe wiersze i glify jako ścieżki. Fonty regular/bold/italic/boldItalic z repozytorium; bez zamiany na systemowy. Brak glifu/pliku lub dawne Arial/Georgia daje jawny błąd. Nowy wybór systemowych fontów wyłączony. Usunięto niepotrzebne obejście textRenderScale=8.
- Dodano niezmienione wzorce TeX hyph-pl 3.0a i hyph-en-us 2005-05-30, oryginalne licencje w źródłach oraz public/licenses. Własny algorytm Liang/TeX, minima i wyjątki wzorców, NBSP i nowe linie. Podział wyznaczany w renderowaniu, bez automatycznych łączników w bazie. EN oznacza EN-US. Panel wyjątków Klanarchii pozostaje późniejszym etapem.
- Wspólny komponent dla talentu, miniatur, kreatora i napisów dodatkowych. Obsługuje znane oznaczenia mechaniki, kolory/tła, wagę, kursywę, kapitaliki, podkreślenie i nadpisania typografii. Kapitaliki: małe litery jako duże w .8 rozmiaru; automatyczne ligatury wyłączone. Ostrzeganie o przepełnieniu oparte o wynik silnika, bez pomiarów przeglądarki.
- Dodano PDF obok Zapisz w edytorze talentu. Klonuje gotowy SVG z bieżącego szkicu; blokada dla braku fontu/niegotowego tekstu. PDF zawiera krzywe liter, nie tekst do zaznaczania; źródło w edytorze pozostaje zwykłym tekstem. Powtarzalność dotyczy geometrii, nie antyaliasingu pikseli.
- Weryfikacja: TS/Vite poprawne (ostrzeżenie rozmiaru głównego chunka ok.537 kB; parser fontów ładowany oddzielnie). npm test: 6/6. Test Chrome/Edge/Firefox potwierdził identyczne wyniki PL/EN: linie, metryki i ścieżki, SHA256 617dc9fd5c1d180c6e9a554b7293f1360100c82255b62fa8fea2eb81e2de491e. Test realnego podglądu: pełny tytuł, ścieżki zamiast browser text, poprawne formatowania/napisy i przepełnienie. Test PDF: dokładnie te same linie/ścieżki co w podglądzie, fizyczne wymiary i A4; brak fontu wywołuje błąd, bez zamiennika.
- Testy przeglądarkowe i próbny PDF w ignorowanym wtf_www/local-scripts/one-off/editor-database-20261107/. Licencje i zachowanie opisano w Skład tekstu i fonty.md. Nie zmieniano bazy ani starego projektu, bez wdrożenia produkcyjnego.

## 2026-11-09 — PDF jako plik do pobrania

- Zgodnie z doprecyzowaniem użytkownika zastąpiono drukowanie bezpośrednim eksportem PDF w edytorze talentu i kreatorze szablonu. Usunięto print-talent.ts i wywołania okien/drukowania; wspólny export-talent-pdf.ts, dynamicznie ładowane jsPDF/svg2pdf.js z przypiętymi wersjami. Licencje w public/licenses. Komunikaty błędów nie odwołują się już do zgody na popup.
- Plik A4, 10 mm marginesu, bez zmiany rozmiaru karty i ponownego łamania tekstu. Litery i niezamaskowane ścieżki wektorowe. Maski alfa ikon i tła ograniczenia spłaszczane do PNG 600 dpi tylko w kopii eksportowej; wygląd zachowany. Źródło i dane bez zmian.
- Weryfikacja: TS/Vite poprawne. Test pobrał talent-direct.pdf i template-direct.pdf z obu przycisków, sprawdził nagłówek PDF oraz 0 wywołań window.print/window.open, brak popupów i błędów JS. Niezależne narzędzie pdfjs-dist w ignorowanym one-off potwierdziło prawidłową stronę A4 i wektorowe ścieżki; wyrenderowano i wizualnie sprawdzono oba PDF-y (także wszystkie ikony i ograniczenie). Bez zapisów talentów/szablonów i wdrożenia.

## 2026-11-09 — Nazwa fontu pod podglądem szablonu

- Dodano samą nazwę Linux Libertine w pasku pod podglądem kreatora szablonu talentu, obok wymiarów karty. Bez listy plików i odmian fontu.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Zmiana wyłącznie podpisu w interfejsie.

## 2026-11-09 — Zbiorcze TODO i ramowy plan

- Utworzono TODO.md jako jedną kolejkę: stan już działający, proponowane pięć etapów (redakcja talentów → dane/import → zestawy/arkusze → szablony kart postaci → część użytkownika), zadania ze stałymi ID i odłożone pomysły. Bez ustalania terminów ani automatycznego zlecania implementacji.
- Przeniesiono szczegóły Asystenta Klanarchii z PROJEKT.md do TODO. Dodano wcześniej odłożony słownik terminów, osobne wyjątki dzielenia i opcjonalny PDF z tekstem; obecny eksport w krzywych pozostaje zaakceptowany. Baza zestawów dopiero przy etapie arkuszy, import dopiero po ustaleniu zakresu, stary projekt 1:1, produkcja na osobne polecenie.
- PROJEKT.md wskazuje aktualne fundamenty i wspólne TODO; poprawiono mylącą wzmiankę o braku tabel. Biblioteka odsyła do kolejki i rozróżnia działający eksport pojedynczego talentu od przyszłych arkuszy. Starszy dokument kreatora oznaczono jako zawierający wcześniejsze etapy. AGENTS.md nakazuje utrzymywanie jednej kolejki bez duplikowania zadań.
- Zmiana wyłącznie dokumentacji. Weryfikacja: odczyt TODO i kontrola odnośników/statusów oraz git diff --check; nie uruchamiano testów aplikacji.

## 2026-11-09 — Odstępy liter w paskach pól treści

- Przeniesiono trzy niezależne odstępy liter z prawego panelu na prawy koniec pasków nad Tytułem, Fabułą i Mechaniką w lewej kolumnie. Przy tytule/fabule utworzono paski bez przycisków formatowania. Formatowanie nadal wyłącznie w mechanice.
- Kompaktowe pola A↔A z jednostką pt, zachowane etykiety dostępności, zakres -2…10, krok .05, dziedziczenie szablonu po wyczyszczeniu i dotychczasowy zapis parametrów. Usunięto starą sekcję i jej style z prawego panelu; interlinia pozostaje po prawej.
- Weryfikacja: TS/Vite poprawne. Test przeglądarkowy potwierdził 3 paski, wyrównanie kontrolek do prawej, formatowanie tylko w mechanice, brak duplikatów, edycję wartości i szerokość mobilną. Bez zapisów talentów i wdrożenia.

## 2026-11-09 — Ukryta edycja interlinii talentu

- Usunięto sekcję Odstępy między liniami i jej pomoc z edytora talentu. Zachowano odczyt/stosowanie/zapis dotychczasowych nadpisań, aby kolejny zapis nie kasował wcześniejszych ustawień. Brak nowych kontrolek interlinii.
- Weryfikacja: kompilacja TS/Vite poprawna. Bez zmian danych.

## 2026-11-09 — Zapamiętywane błędy talentów

- Dodano raporty dla wersji/języka: ke_talent_checks i ke_talent_issues, 2 FK i indeksy do przyszłego filtrowania/liczenia. Jawna migracja ke talent-checks-init, kopia bazy w wtf_www/backups/klanarchia-editor/20261109/before-talent-errors/database.sql. Raporty dopisywane, kompletne/niepełne i nieaktualne rozróżnione; rewizja wspólnych stylów i wersja silnika zapisane.
- Błędy: brak tytułu, przepełnienie treści/ograniczenia/nieodnawialnego, brak fontu/glifu i nieznany znacznik. Brak tytułu (także białe znaki Unicode) i nieznane oznaczenia nie blokują już szkicu. Typy/zakresy/relacje nadal blokują uszkodzone dane. Raport układu z przeglądarki walidowany strukturalnie, kontrole tytułu/znaczników po stronie serwera; diagnostyka nie jest uprawnieniem/publikacją.
- Przy zapisie raport atomowo powiązany z nową wersją. POST talents/UUID/check z oczekiwaną rewizją odświeża diagnostykę bez nowej wersji treści. Niezmieniony zapis ponownie sprawdzany przy otwarciu po unieważnieniu raportu lub zmianie aktualnych błędów (np. ustąpienie błędu fontu). Niezapisany szkic nie nadpisuje raportu wcześniejszej wersji.
- Lista pokazuje Błędy: N z rozwijanymi komunikatami, Jeszcze niesprawdzony lub Wymaga ponownego sprawdzenia. Błędy pod podglądem pochodzą ze wspólnej walidacji. Usunięto stary samotny hook przepełnienia. Liczniki zbiorcze/filtry dopisane do T-02, bez ich wdrażania teraz.
- Weryfikacja: PHP lint i TS/Vite poprawne. Test przeglądarkowy: przepełnienie zapisane/widoczne po odświeżeniu, poprawka usuwa bieżący badge, brak tytułu zapisuje szkic, nieznane oznaczenie zapamiętane, unchecked/checked/stale, ponowna kontrola bez zmiany wersji, 409/400 i odmowa anonimowi, brak błędów JS. SQL potwierdził dawne raporty po kolejnych poprawkach. Osobne testy sprawdziły Unicode blank title i font error (wycofana transakcja) oraz ustąpienie błędu fontu przy otwarciu.
- Usunięto wyłącznie 2 talenty QA wraz z ich wersjami i raportami; pozostał 1 rzeczywisty talent. Sprawdzono go i zapisano raport checked/0 błędów bez zmiany treści, ustawień ani rewizji. Ponowna inicjalizacja bez duplikatów. Stary projekt i produkcja bez zmian. Dokumentacja: Błędy talentów.md; aktualizowano TODO.

## 2026-11-09 — Import 81 talentów archetypów z PDF

- Zgodnie z poleceniem zastąpiono 1 dotychczasowy talent 81 talentami PL: po 9 na podgrupę, w kolejności bloków PDF Egzorcysta, Szabrownik, Wiedźmiarz, Siepacz, Rzecznik, Kronikarz, Żerca, Żarmistrz, Inkwizytor. Puste strony co 10 pominięto. Szablon Talent podstawowy / 44; grupy, paleta, style i szablony bez zmian. Źródłowy PDF i stary projekt bez zmian.
- Ekstrakcja PDFJS z oryginalnymi nazwami fontów, kolorami i geometrią podświetleń; przegląd arkuszy wszystkich 81 kart. Przeniesiono treść, pogrubienia/cechy/aspekty/stany, akcje i użycia; usunięto łamanie wyrazów ze składu PDF. Jedno pole użycia wyświetlane po prawej, raz na scenę rozpoznane jako ikona.
- Każdy talent ma wersję 1 i historię Import z PDF, z nazwą pliku, SHA-256 i stroną w metadanych zdarzenia. Etykieta importu widoczna w historii. Dodano trwały page_reference_missing w serwerowej i klienckiej kontroli treści. source_review_required odtwarzany z uwagi importu, dopóki nie zmieni się mechanika oznaczona hashem.
- Zapisano 8 błędów na 8 talentach: 5 brakujących numerów stron (także czarne odniesienie), 1 przepełnienie Tezy omni-maszyny, 1 urwany fragment Skryby nekrorytów i 1 nieobsługiwany symbol kosztu w tekście Zatuszowania sprawy. Pozostawiono jawny znacznik ikona-kosztu z błędem unknown_annotation; właściwa grafika w tekście nadal T-05. Bez zgadywania treści i pomniejszania fontu.
- Świeża kopia pełnej bazy i rekordów: wtf_www/backups/klanarchia-editor/20261109/before-pdf-import/. WP-CLI db export nie miał mysqldump w kontenerze PHP; poprawna pełna kopia wykonana w kontenerze Percony (28 085 573 B). Narzędzia/manifest/arkusze/QA w ignorowanym local-scripts/one-off/talent-pdf-import-20261109/. Potwierdzono ignorowanie danych i kopii przez Git.
- Import transakcyjny z kontrolą stanu przed usunięciem. Próba z rollbackiem, potem commit; 81 pełnych odczytów porównanych w transakcji, 9 na każdą podgrupę, 81 zdarzeń/wersji/tekstów/raportów, brak zmian 9 tabel niezwiązanych z talentami. Pierwsza próba QA odrzucona na kolejności kluczy ustawień w PHP; transakcja wycofana, porównanie map poprawiono, ponowna próba przeszła.
- Weryfikacja: PHP lint i TS/Vite poprawne, 6 testów silnika składu poprawnych. API: wszystkie 81 raportów, liczniki 9/81, kolejność, 17 reprezentatywnych pełnych treści/ustawień/historii. UI: otwarcie stron źródłowych 2/23/49/54/75, formatowanie, błędy, powrót do listy, historia importu; zrzut 23 sprawdzony wizualnie, brak błędów JS. Poprawiono wyłącznie selektor testu obejmujący ukryty podgląd kreatora. SQL QA na 6 talentach potwierdził zachowanie błędów po ponownej kontroli i ich usunięcie po korekcie; wszystkie te testowe raporty wycofano. Ponowna kontrola rzeczywistego talentu nie zmieniła treści ani wersji.
- Dokumentacja: Import talentów z PDF.md, PROJEKT, Błędy talentów i statusy D-04/D-05 w TODO; D-03 nadal dotyczy osobnej migracji starego projektu. Bez wdrożenia na produkcję.

## 2026-11-09 — Pełna treść na liście talentów

- Usunięto dodatkowy rząd przycisków podgrup w treści biblioteki; drzewo po lewej zachowane. Tytuł jest dostępnym klawiaturą przyciskiem otwierającym ten sam edytor co Otwórz; wspólna blokada/kręciołek i obsługa błędów. Powrót z talentu grupy nadrzędnej zachowuje jej kontekst, bez przełączania na podgrupę.
- Lista pokazuje pełną fabułę, mechanikę ze wspólnymi stylami, aktywne oznaczenia, koszt, akcję, użycia, ograniczenie dostępności, podgrupę, datę, wersję i raport błędów. Osobny TalentListContent, ikony wariantu tuszowego jako standard oznaczeń listy. Treść bez przycinania, responsywne wiersze.
- API listy pobiera treść i ustawienia wspólnym zapytaniem z wersji bieżącej, zachowując limit/paginację i sprawdzanie uprawnień. Bez dodatkowego odczytu każdego talentu. Brak tłumaczenia: fallback PL wszystkich pól z widoczną informacją; edytor nadal nie kopiuje tłumaczeń. Bez migracji i zmian treści w bazie.
- Weryfikacja: PHP lint, TS/Vite i git diff --check poprawne. Test przeglądarkowy porównał pełne treści/ustawienia 81 odpowiedzi listy, potwierdził formatowanie, brak przycisków folderów, otwarcie przez tytuł i Otwórz, zachowanie kontekstu nadrzędnego i 9 elementów podgrupy, fallback EN oraz 390 px bez poziomego przepełnienia. Brak błędów JS; desktop sprawdzony wizualnie. Bez zapisów talentów i wdrożenia. Zaktualizowano opis Biblioteki i bieżący stan T-02.

## 2026-11-09 — Zwarta lista talentów w dwóch kolumnach

- Po lewej wiersza tytuł, metadane, symbole i błędy; po prawej pełna fabuła, mechanika i ograniczenie. Przycisk Otwórz nadal na końcu. Zmniejszono odstępy, na wąskim ekranie kolumny układają się pionowo.
- Użycia pokazują wyłącznie symbole: bez napisów Raz/Trzy razy na misję i Raz na scenę. Opis pozostaje w title i aria-label.
- Weryfikacja: TS/Vite poprawne; przeglądarka potwierdziła dwie kolumny, brak widocznych podpisów użyć, 121 px wysokości pierwszego wiersza przy 1600 px, 390 px bez poziomego przepełnienia i brak błędów JS. Bez zmian danych i wdrożenia.

## 2026-11-09 — Aspekty na liście jak w pasku formatowania

- Lista i przycisk Aspekt korzystają ze wspólnego annotationUiStyle: ciemny tekst #202420 na skonfigurowanym tle aspektu. Ujednolicono czytelność w ciemnym interfejsie. Styl składu kart/PDF nadal pochodzi z annotationStyle i palety.
- Weryfikacja: kompilacja TS/Vite poprawna. Zmiana prezentacji, bez zapisów danych i wdrożenia.

## 2026-11-09 — Kody talentów i wersji z datą/licznikiem

- Na polecenie użytkownika zastąpiono UUID talentów kodem XXXX-XXXX (osiem losowych znaków bez I/O/0/1, jak w dawnej wysyłce). Publiczne id API to kod; usunięto kolumnę UUID talentu. Numeryczne PK/FK i UUID innych modułów zachowane. Nowe talenty tworzy POST /talents z kodem generowanym przez serwer; istniejące GET/PUT/history/check po kodzie. PUT nie tworzy brakującego kodu.
- Wersje mają version_day DATE i day_serial, unikalne per talent/dzień/licznik. API versionCode np. QH2M-YDUS-091126-01. Strefa Europe/Warsaw, licznik minimum dwie cyfry bez limitu 99; każdy kolejny zapis PL/EN zwiększa go, kolejny dzień zaczyna od 01. Wewnętrzny numer rewizji zachowany do blokad i kolejności, niewidoczny jako osobny identyfikator.
- Nowy talent-codes.php, jawne ke talent-codes-init i rozszerzone talents-init, schemat talentów 2. Etapowe DDL wznawialne; backfill pod blokadą, usunięcie UUID dopiero po przypisaniu/indeksach. Migracja 81 rekordów bez nowych wersji treści. Kody istniejących zapisów wyliczone z ich pierwotnych dat i kolejności; dotychczasowe daty, autorzy, treści, raporty i powiązania bez zmian.
- Kody widoczne w liście, edytorze, historii i nazwie eksportu PDF. Stały kod bazowy przeznaczony do Roll20; samej integracji nie wdrażano.
- Kopia przed zmianą: wtf_www/backups/klanarchia-editor/20261109/before-talent-codes/database.sql i records.json. code-map.json przechowuje stary UUID → nowy kod/PK poza Gitem. Narzędzia QA w local-scripts/one-off/talent-codes-20261109/. Stary projekt bez zmian.
- Weryfikacja: PHP lint, TS/Vite i git diff --check poprawne. Porównano wszystkie rekordy 15 tabel przed/po migracji (po odjęciu wyłącznie nowych/usuniętych kolumn) oraz po usunięciu QA: dane i FK zachowane, 81 talentów. Ponowna migracja bez zmian kodów. SQL sprawdził odrzucenie duplikatu kodu i duplikatu licznika, przejście daty przy północy zimą/latem, reset licznika i format powyżej 99; dane testowe wycofane.
- Test przeglądarkowy: 81 nowych id i oznaczeń listy; otwarcie/history importu po kodzie; PDF z kodem w nazwie; utworzenie QA i zapis w UI 01→02; równoległe zapisy jednej rewizji 200/409 i 03, trzy różne oznaczenia historii, kontrola błędów bez zmiany wersji; 404 brakującego kodu, odmowa anonimowi, brak błędów JS. Wyłącznie 1 utworzony talent QA usunięty z jego zależnościami; pozostało 81 rzeczywistych. Dokumentacja bazy/biblioteki/projektu/błędów i TODO zaktualizowana. Bez wdrożenia produkcji.

## 2026-11-09 — Bez osobnej daty na liście talentów

- Usunięto datę aktualizacji z metadanych wiersza listy; pozostają podgrupa i pełne oznaczenie wersji zawierające datę. Daty w historii i bazie zachowane.
- Weryfikacja: kontrola zmienionego JSX i git diff --check. Zmiana wyłącznie prezentacji.

## 2026-11-10 — Pole numeru wersji w szablonie talentu

- Dodano elements.version i styles.version, osobną pozycję Numer wersji po lewej, pełną geometrię/skalowanie/tekst/kolor palety po prawej, zaznaczanie, wyrównanie, blokadę i oczko. Domyślnie X7, Y=wysokość−9, szerokość do 90, wysokość 6 pt, Libertine 5 pt. Warstwa nie zmienia pola mechaniki, rysowana po ograniczeniu.
- TemplateVersion wspólny dla kreatora/miniatur i karty talentu; w kreatorze przykład, na zapisanej karcie rzeczywisty versionCode. Wersja obecna również w bezpośrednim PDF, gdy element widoczny. Niezapisany szkic/zmiany nie mają kodu na karcie ani starego kodu w nazwie PDF.
- Parser i PHP walidują/zapisują nowe pole i styl. Starsze dokumenty dostają pole ukryte bez zmiany surowej historii. W nowym szablonie element włączony. Ochrona kolorów palety obejmuje styles.version. Bez nowych tabel i migracji schematu.
- Po kopii database.sql/template.json w wtf_www/backups/klanarchia-editor/20261109/before-template-version-label zapisano Talent podstawowy / 45 z włączonym polem. 81 rzeczywistych talentów pozostało przypiętych do 44; nie przenoszono ich automatycznie.
- Dodano version_overflow do wspólnej diagnostyki i raportów serwera (do 5 kodów renderowania). Uzupełniono automatyczne sprawdzanie również po pierwszym zapisie nowego talentu: ref zapisanego rekordu zamiast wymagania initial, gdy nadany właśnie kod dopiero pojawia się w podglądzie. Recheck nie tworzy nowej wersji.
- Weryfikacja: TS/Vite, PHP lint validation/api/talent-checks i git diff --check poprawne. UI: pozycja, styl 5 pt, oczko, kłódka, undo, za wąskie pole i PDF kreatora. Poprawiono selektor QA obejmujący również ukryty panel stylów. W talencie rzeczywisty kod i PDF, brak przykładu w szkicu, ukrycie przy niezapisanych zmianach; serwer przyjmuje zapis version_overflow. Brak błędów JS. Zrzut kreatora sprawdzony wizualnie.
- Osobny test utworzył tymczasowy szablon o polu szerokości 1 pt i nowy talent przez UI: po pierwszym zapisie automatycznie utrwalił przepełnienie faktycznie nadanego kodu, zachowując revision=1. Usunięto 2 utworzone talenty QA (w osobnych przebiegach) i 1 szablon QA wraz z zależnościami. SQL porównał wszystkie 81 talentów, ich wersje/treści/zdarzenia/raporty oraz 44 starsze wersje szablonu — bez zmian. Pozostał 1 szablon z bieżącą wersją 45.
- Narzędzia/zrzuty/PDF-y w wtf_www/local-scripts/one-off/template-version-label-20261109/, poza Gitem. Dokumentacja kreatora/bazy/błędów/projektu/TODO uaktualniona. Bez zmian starego projektu i wdrożenia.

## 2026-11-10 — Przełączanie Lista / Kafelki

- Przełącznik w nagłówku biblioteki, domyślnie Lista, bez localStorage/cookie. Wybór pozostaje przy zmianie podgrupy i powrocie z edytora; przeładowanie zaczyna od Listy. Podgląd, tytuł i Otwórz prowadzą do wspólnego edytora; zachowane kody, podgrupy, symbole i raporty błędów. Responsywna siatka.
- API listy zwraca unikalne przypięte szablony w templates obok items/hasMore. Odczyt historycznych wersji zbiorczy, nie najnowszego dokumentu; bez N+1 żądań per talent. readTalents parsuje dokument raz i wiąże z elementami listy. Wspólny talentPreviewTemplate dla edytora i kafelków, z nadpisaniami odstępów/interlinii, flagami, kosztem, użyciami i ograniczeniem.
- LazyTalentCard: IntersectionObserver z 300 px marginesu; skład tylko w pobliżu ekranu. Gotowy SVG z krzywymi liter i osadzonymi obrazami przechowywany jako Blob w LRU do 96 kart. Poza ekranem bez ciężkiego drzewa SVG; URL-e obrazów zwalniane przy ukryciu/unmount. Klucz: talent/rewizja, szablon/wersja, paleta/rewizja, język. Oddzielna pamięć zasobów SVG; błędy pokazują lekki komunikat i nie blokują otwarcia talentu. Bez danych przykładowych zamiast treści talentów.
- Podczas kontroli wizualnej wykryto liczniki grup 0: warunek w library.php obsługiwał wyłącznie schemat talentów 1. Poprawiono obsługę także 2 po wcześniejszej migracji kodów; potwierdzono 81/9.
- Weryfikacja: TS/Vite, lint PHP talents/library i git diff --check poprawne. UI/API: Lista na starcie, 81 talentów i 1 wspólny historyczny szablon 44, liczniki grup 81/9; w pierwszym obszarze 9 gotowych obrazów, dalsze karty bez renderowania, 0 odczytów pojedynczego talentu podczas generowania. Lokalny pomiar pierwszego podglądu ok. 0,46–0,50 s (nie gwarancja wydajności innych środowisk).
- Zapisany SVG zawiera osadzone grafiki, bez zewnętrznych href. Porównano linie tekstu kafelka i edytora — identyczne. Test: otwarcie przez podgląd, powrót do Kafelków, zwolnienie DOM poza ekranem, powrót z tym samym podglądem, przełączenie Listy/Kafelków, filtr podgrupy 9 elementów, 390 px bez poziomego przepełnienia i ponowny start w Liście po odświeżeniu. Brak błędów JS; zrzut desktop sprawdzony wizualnie. Bez zapisów talentów, migracji ani wdrożenia.
- Narzędzia i zrzuty: wtf_www/local-scripts/one-off/talent-tile-view-20261110/. Dokumentacja biblioteki/bazy/projektu i bieżący stan T-02 zaktualizowane.

## 2026-11-10 — Większe kafelki otwierane całą powierzchnią

- Minimalna docelowa szerokość kafelka 300 → 480 px, z dopasowaniem do mniejszych ekranów; większy podgląd bez zmiany składu tekstu. Usunięto osobny Otwórz z kafelków. Kliknięcie podglądu, tytułu, metadanych lub wolnego miejsca otwiera edytor; rozwijanie błędów obsługiwane osobno. Status Otwieranie… i blokada kolejnych otwarć zachowane.
- Weryfikacja: TS/Vite i git diff --check poprawne. Istniejący przegląd przeglądarkowy potwierdził brak przycisku w kafelkach, szerokość co najmniej 480 px na desktopie oraz otwarcie kliknięciem kodu (metadane). Przewijanie/pamięć, powrót do widoku, podgrupy, telefon i domyślna Lista nadal działają; brak błędów JS. Zrzut większych kafelków sprawdzony wizualnie. Bez zmian danych i wdrożenia.

## 2026-11-10 — Bez powtarzania symboli w podpisie kafelka

- TalentListSymbols renderowane wyłącznie w widoku Listy; pod kafelkiem bez ponownego wyliczania ikon/użyć/akcji. Oznaczenia na wyrenderowanej karcie pozostają.
- Weryfikacja: kontrola warunku JSX i git diff --check. Zmiana prezentacji, bez zapisów danych.

## 2026-11-10 — Kafelki podzielone na podgrupy

- Usunięto przełącznik Lista/Kafelki, pozostawiono wyłącznie kafelki. Każda niepusta podgrupa ma własną sekcję z nazwą i liczbą talentów. Zachowane otwieranie kafelkiem, błędy i leniwe podglądy.
- Weryfikacja: TS/Vite oraz git diff --check poprawne. Przeglądarka: 9 sekcji po 9 talentów, brak przełącznika i powielonych symboli, gotowy podgląd, otwarcie/powrót, filtr podgrupy i telefon 390 px bez przepełnienia; brak błędów JS. Pierwszy przebieg QA zatrzymał błędny selektor powrotu; po poprawieniu skrypt przeszedł. Bez zapisów danych i wdrożenia.

## 2026-11-10 — Sama wizualizacja talentu

- Doprecyzowanie: usunięto cały podpis pod wizualizacją (tytuł, kod, podgrupę, raport) oraz zewnętrzną obudowę kafelka. Pozostają klikalna karta i sekcje podgrup; kręciołek otwierania nakładany na podgląd. Błędy w bazie i edytorze zachowane.
- Weryfikacja: TS/Vite i git diff --check poprawne. Bez zmian danych i wdrożenia.

## 2026-11-10 — Karty bez odstępów

- Siatka talentów bez odstępów poziomych i pionowych. Usunięto wewnętrzny margines 6 px podglądu i beżowe tło przycisku. Obraz/SVG wypełnia cały kafelek; podział na podgrupy zachowany. Geometria szablonów bez zmian.
- Weryfikacja: kontrola CSS i git diff --check. Bez zmian danych.

## 2026-11-10 — Historia przeglądarki przy edycji talentu

- Otwarcie talentu lub nowego szkicu tworzy wpis historii przeglądarki. Wstecz wraca do biblioteki, Dalej otwiera edytor; zachowane wybrana podgrupa i pozycja przewijania. Strzałka powrotu korzysta z tej samej historii. Zapis aktualizuje rekord we wpisie historii.
- Niezapisana treść wymaga potwierdzenia odrzucenia przy Wstecz; anulowanie przywraca wpis edytora bez utraty roboczych zmian. Dotychczasowe ostrzeżenie przy zamknięciu/odświeżeniu strony zachowane.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright: Wstecz do wybranej podgrupy (9 kart), Dalej, anulowanie odrzucenia z zachowaniem tekstu, potwierdzenie odrzucenia, powrót strzałką i ponowne Dalej; brak błędów JS. Pierwszy przebieg QA używał błędnego selektora pola liczbowego zamiast tytułu; poprawiony test przeszedł. Bez zapisu talentów ani wdrożenia. Skrypt lokalny: wtf_www/local-scripts/one-off/talent-tile-view-20261110/history.cjs.

## 2026-11-10 — Nawigacja katalogowa i nowy układ edytora

- Nowy TalentNavigator: jeden poziom kategorii/talentów, foldery, Wyżej, zaznaczenie aktualnego talentu, liczniki błędów, wczytywanie/błąd/retry. Początek w podgrupie otwartego talentu; bez pełnego rozwiniętego drzewa. Przewijana lewa kolumna.
- Podgląd w środku, ustawienia pod podglądem, tekst po prawej. Na mniejszych ekranach układ pionowy. Usunięto konflikt display:flex dziedziczony przez nav ze strony WordPress; końcowy zrzut sprawdzony wizualnie.
- Przełączanie talentu pobiera jego aktualny rekord i ponownie montuje edytor z poprawnymi danymi. Potwierdzenie odrzucenia roboczych zmian, blokada podczas zapisu i otwierania. Błąd otwierania pozostawia dotychczasowy talent.
- Historia przechowuje kolejne otwarcia, obsługuje oba kierunki i odmowę odrzucenia; strzałka biblioteki wraca przez całą serię otwarć do kafelków. Zapis odświeża rekord/aktywne oznaczenie i listę nawigacji. Bez nowych tabel i zmian struktury danych.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright: położenie trzech kolumn i ustawień pod podglądem; 9 talentów jednej podgrupy, poziom wyżej z 9 folderami bez list potomnych, przejście do Inkwizytora, poprawna treść/zaznaczenie, Wstecz/Dalej między talentami, anulowanie i potwierdzenie odrzucenia, powrót do 81 kafelków oraz 390 px bez poziomego przepełnienia. Brak błędów JS. Test powtórzony po poprawce stylu nav. Bez zapisu talentów ani wdrożenia. Narzędzia/zrzut: wtf_www/local-scripts/one-off/talent-tile-view-20261110/workspace.cjs i workspace.png.

## 2026-11-10 — Zagęszczenie kontrolek edytora

- Strzałka powrotu poziom wyżej przed nazwą grupy w jednym wierszu, bez tekstu Wyżej. Historia zmian przeniesiona na dół prawej kolumny pod Mechanikę. Szablon na końcu ustawień; usunięto nagłówek Ustawienia talentu.
- Mechanika: 5 wierszy zamiast 9, maksymalnie 190 px i przewijanie dłuższej treści, bez ograniczania zapisanych znaków. Około 300–400 widocznych znaków przy szerokiej prawej kolumnie; pojemność zależy od szerokości i tekstu.
- Oznaczenia i użycia w zwartym wspólnym pasku z zawijaniem; przyciski 34 px, ikony 22–24 px, koszt przy symbolu. Potrójne użycia mają szerszy przycisk, żeby zmieścić trzy kwadraty.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright compact.cjs: historia w prawej kolumnie, szablon ostatni, brak etykiety ustawień, strzałka bez tekstu, wysokość Mechaniki do 190 px i przyciski do 35 px; kontrole przełączania talentów, grup, historii przeglądarki, ochrony zmian i 390 px bez przepełnienia nadal poprawne. Zrzut sprawdzony wizualnie, następnie poszerzono przycisk trzech użyć. Bez zapisów talentów ani wdrożenia.

## 2026-11-10 — Widoczny status niezapisanych zmian

- Niezapisane zmiany i nowy niezapisany talent mają wyraźną złotą etykietę obok Zapisz: pełna nieprzezroczystość, pogrubienie, tło, obramowanie i kropka. Status ogłaszany aria-live; zapisany talent zachowuje spokojny status.
- Weryfikacja: kontrola JSX/CSS i git diff --check. Bez zapisów danych.

## 2026-11-10 — Napis statusu i czerwony Zapisz

- Status niezapisanych zmian jako zwykły napis, bez tła, ramki i kropki. Zapisz przy niezapisanej treści ma przygaszoną czerwień dopasowaną do ciemnej oprawy, z hover/focus. Zapisany stan bez czerwonego wyróżnienia.
- Weryfikacja: kontrola JSX/CSS i git diff --check. Bez zmian danych.

## 2026-11-10 — Dodaj talent w nawigacji edytora

- Przycisk na końcu listy w podgrupie, ukryty na poziomach zawierających podgrupy. Otwiera pusty szkic w przeglądanej podgrupie; szablon z ostatniego edytora, również historyczna przypięta wersja. Bez kopiowania danych talentu. Dotychczasowe tworzenie z biblioteki korzysta z tego samego przepływu.
- Nowy szkic jest niezapisany od początku i chroniony potwierdzeniem odrzucenia; ma roboczy klucz widoku dla poprawnego resetowania kolejnych szkiców, bez nadania kodu talentu. Tworzenie rekordu tylko istniejącym POST po Zapisz.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright add-talent.cjs potwierdził pustą treść, zachowanie wersji szablonu, brak kodu i POST przed Zapisz, ukrycie przycisku wyżej, anulowanie/potwierdzenie odrzucenia oraz zachowanie treści po symulowanym błędzie POST. Żądanie zapisu przechwycone w teście, bez utworzenia rzeczywistego talentu. Poprawiono selektory testowe natywnych option i folderu; końcowy przebieg poprawny. Bez wdrożenia i zmian starego projektu.

## 2026-11-10 — Spójna nazwa talentu bez tytułu

- Nagłówek edytora używa Bez tytułu / Untitled, tak jak lista talentów, również gdy wpisano same białe znaki. Nowy talent nie zastępuje już brakującego tytułu w nagłówku.
- Weryfikacja: kontrola JSX i git diff --check. Bez zmiany zapisanych danych.

## 2026-11-10 — Bez strzałki przy tytule talentu

- Usunięto strzałkę przy tytule i przypisany jej skok historii do biblioteki. Kliknięcie Talenty w menu otwiera bibliotekę, z ochroną niezapisanych zmian i blokadą podczas zapisu. Jest osobnym wpisem historii, bez wymuszania celu przycisku Wstecz przeglądarki. Strzałka poziomu grupy pozostaje.
- Weryfikacja: TS/Vite i git diff --check.
- Kontrola przeglądarkowa menu-return.cjs: brak strzałki przy tytule, menu Talenty otwiera kafelki, Wstecz po wejściu przez menu wraca do faktycznie poprzedniego edytora, anulowanie/potwierdzenie odrzucenia działa. Bez błędów JS i zapisu talentów.

## 2026-11-10 — Statusy talentów i kolorowe kropki

- Schemat talentów 3: osobna kolumna status w każdej wersji, domyślnie dev; jawna, powtarzalna migracja po kopii pełnej bazy. API waliduje dev/toCheck/approved/delete, odczyt listy/rekordu, zapis wersji i historia z from/to. Pominięty status nie resetuje istniejącego. Kontrola rewizji chroni równoległe zmiany. Zgodność migracji kodów i liczników kategorii ze schematem 3.
- Wybór w nagłówku obok zapisu, zmiana robocza do Zapisz. Kropki żółta/niebieska/zielona/czerwona na liście katalogowej i kafelkach; wspólny komponent z nazwą dostępną dla czytnika i podpowiedzią. Potwierdzenie wycofania oraz zatwierdzania z błędami. Kropki nie zmieniają składu karty i PDF.
- delete oznacza Wycofany, bez fizycznego kasowania; na tym etapie nadal widoczny do łatwego przywracania zmianą statusu. Osobny widok archiwum/ukrywanie w T-07.
- Weryfikacja: TS/Vite, PHP lint talents/talent-status i git diff --check poprawne, ponowna migracja poprawna. Playwright status.cjs utworzył wyłącznie tymczasowy talent QA: status początkowy dev, trzy kolejne zapisy toCheck/approved/delete, kropki odświeżane, dane przed Zapisz bez zmian, historia pełnych przejść, odrzucenie niepoprawnego kodu bez nowej wersji, konflikt 409 i zachowanie statusu przy pominięciu pola. Usunięto rekord QA i jego zależności przez skrypt z kontrolą kodu/nazwy. Brak błędów JS. Końcowy audyt osobnym eval-file, ponieważ bezpośrednie przekazanie PHP przez PowerShell miało błąd cytowania. Bez wdrożenia i zmian starego projektu.

## 2026-11-10 — Dodawanie i usuwanie pustych podgrup w nawigacji

- Dodaj podgrupę pod listą folderów grupy głównej, nazwa + Dodaj/Anuluj, obsługa zapisu/błędu i duplikatów. Lista/biblioteka odświeża się bez zamykania edytowanego talentu. Przy pustych folderach kosz z nazwą dostępną dla czytnika i potwierdzeniem. Brak kosza dla podgrup z talentami/potomkami i dla aktualnie edytowanego szkicu.
- Chroniona trasa DELETE kategorii, blokada katalogu i transakcja wspólne z tworzeniem/zapisem. Sprawdza wszystkie talenty bez względu na status/archiwizację i potomne kategorie; usuwa tylko pustą podgrupę wraz z nazwami. Grupy główne chronione. Bez zmian tabel.
- Weryfikacja: TS/Vite, PHP lint library i git diff --check poprawne. Playwright subgroups.cjs utworzył pustą podgrupę QA przez UI; duplikat 409, kosz tylko przy pustej, anulowanie/potwierdzenie usunięcia, brak rekordu po usunięciu (404). Próba usunięcia zajętej podgrupy 409, głównej 400. Porównano pełne listy kategorii przed/po — bez różnic; brak błędów JS. Podgrupa QA usunięta, bez zmian rzeczywistych talentów i wdrożenia.

## 2026-11-10 — Przywrócenie widoku listy

- Przywrócono Lista / Kafelki, domyślnie Lista. W obu widokach sekcje podgrup; wybór zostaje po powrocie z edytora. Lista: klikalny tytuł, kod, kropka statusu, oznaczenia, raport błędów i druga kolumna z treścią. Kafelki nadal bez podpisów, odstępów i dodatkowej obudowy.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright restore-views.cjs: domyślna Lista, treść i kropki, otwarcie tytułem, przełączenie na gotowe karty bez podpisów i gap=0, zachowanie widoku po powrocie przez menu, 390 px bez przepełnienia; brak błędów JS. Bez zapisów talentów i wdrożenia.

## 2026-11-10 — Kafelki bez statusu

- Usunięto kropkę statusu wyłącznie z widoku kafelków. Status i jego zmiana pozostają w edytorze, kropki na liście i w nawigacji bez zmian.
- Weryfikacja: kontrola JSX i git diff --check. Bez zmian danych.

## 2026-11-10 — Klikalna ścieżka grupy i okno przenoszenia

- Zamiast samej nazwy podgrupy przy tytule talentu pełne Grupa / Podgrupa, przycisk otwierający natywny modal dialog. Wybór grupy zawęża listę podgrup, zmiana grupy czyści poprzednią podgrupę. Anuluj/Escape bez zatwierdzenia, Wybierz aktualizuje tylko roboczy cel i oznacza niezapisane zmiany.
- Zapis przekazuje wybraną categoryId do istniejącego transakcyjnego API; bez migracji. Po sukcesie stan edytowanego talentu, wpis historii przeglądarki, nazwa i lewa nawigacja korzystają z docelowej podgrupy. Stały kod bez zmian; dotychczasowa historia zapisu obejmuje pole category.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright move-talent.cjs utworzył tymczasowy talent QA: pełna ścieżka, wstępny wybór, anulowanie/Escape, brak przeniesienia w bazie przed Zapisz; po zapisie nowa podgrupa, ten sam kod i treść, wpis historii, zniknięcie z listy źródłowej i obecność w docelowej, odświeżona lewa nawigacja. Brak błędów JS. Usunięto tylko talent QA i jego zależności, bez zmian rzeczywistych talentów i wdrożenia.

## 2026-11-10 — Import talentów frakcji z PDF

- Skopiowano wskazany Talenty_frakcje.pdf do ignorowanych narzędzi, bez zmiany źródła. Pierwszy odczyt ścieżki Google Drive zablokował sandbox; odczyt z eskalacją poprawny. 40 stron, pominięte 10/20/30/40. Ekstrakcja ujawniła tekst na 20/30; po renderowaniu rozpoznano przekreślenia, więc strony poprawnie pominięto zgodnie z poleceniem.
- Ekstrakcja fontów, kolorów i podświetleń, wizualna kontrola wszystkich stron; 36 kosztów w białych cyfrach SegoePrint, zero i checked Pisany bluzg, ręcznie zweryfikowane użycia z grafik. Zachowano tekst/formatowanie, złączono techniczne dzielenie; usunięto artefakt ekstrakcji T en → Ten. Bez własnych zmian zasad.
- Nowa grupa Talenty frakcji, podgrupy Soldaci/Mechaniści/Hanzyci/Rytualiści, po 9. Status dev, szablon 45, nowe krótkie kody i wersja 1; historia import_pdf z SHA-256/nazwą/stroną. Próba wycofana, następnie commit pod blokadą katalogu. Ochrona powtórzenia i kontrola niezmienionych wierszy wszystkich 15 tabel. Niczego nie kasowano. Kopia database.sql i records.json przed operacją.
- Cztery talenty z 7 zgłoszeniami: p8 body_overflow/page_reference_missing/unknown_annotation, p9 body_overflow, p19 page_reference_missing/unknown_annotation, p29 page_reference_missing. Dwa symbole kosztu w mechanice jako jawny znacznik do T-05. Rozszerzono wspólne wykrywanie braków stron o odnośniki bez nawiasów (s. xxx.).
- Weryfikacja: TS/Vite, PHP lint talent-checks, git diff --check poprawne; wzorce odnośników pozytywne/negatywne. API wszystkich 36 porównane z manifestem, po 9 i kolejność PDF; UI stron 1/4/8/9/14/19/29/36 z kosztami, heks/check, akcją, formatowaniem, błędami i historią; brak błędów JS, zrzut p4 sprawdzony wizualnie. Audyt potwierdził wszystkie poprzednie wiersze bez zmian: 82 wcześniejsze talenty, 118 łącznie. Test raportów numerów stron dla p8/19/29 wycofany; błędy trwają przy recheck i znikają po poprawieniu xxx. Narzędzia/manifesty/mapa/raporty: wtf_www/local-scripts/one-off/talent-factions-import-20261110/. Kopie: wtf_www/backups/klanarchia-editor/20261110/before-factions-import/. Dokumentacja i TODO zaktualizowane; bez wdrożenia i zmian starego projektu.

## 2026-11-10 — Talent używa aktualnego szablonu, bez zamrażania wyglądu

- Korekta wcześniejszego błędnego założenia: talent wskazuje szablon, zawsze bieżące ustawienia. Oddzielny/zachowany wygląd wymaga nowego szablonu. Historyczne rewizje szablonu pozostają wyłącznie do audytu i kontroli zapisu. Wcześniejsze wpisy o przypinaniu wersji opisują wycofany model, nie obowiązującą zasadę.
- Kopia pełnej bazy i 15 tabel przed migracją w wtf_www/backups/klanarchia-editor/20261110/before-live-templates/. Schemat talentów 4: nowy FK template_id w talent_versions, wypełniony z dawnej relacji. Surowe historyczne dokumenty i stare template_version_id zachowane do audytu, bez aktywnego przypięcia. Nowe ustawienia zapisują tylko templateId. API rekord/lista zawsze rozwiązuje templates.current_version_id; dawne templateRevision usuwane z odpowiedzi bez modyfikacji zapisanych JSON-ów.
- Schemat raportów 2: template_version_id w talent_checks jako znacznik sprawdzonego układu, z FK. Zmiana szablonu daje stale, a odczyt edytora uruchamia ponowną kontrolę bez zmiany wersji treści. API chroni przed raportem z nieaktualnego szablonu (409), bez znacznika nie uznaje kompletności składu. Rewizja diagnostyki nie zamraża wyglądu.
- Wybór szablonu wyłącznie po ID i nazwie, bez wersji i dodawania historycznej opcji po otwarciu starszego talentu/szkicu. Zapis kreatora emituje odświeżenie, ponowny fokus pobiera aktualne szablony bez utraty treści; zapis/PDF pobiera świeży dokument i czeka na gotowy podgląd. Kafelki grupują po templateId, pamięć unieważnia aktualna rewizja.
- Audyt porównał wszystkie wcześniejsze kolumny 15 tabel: bez zmian treści/historii/kodów/rewizji. 118 talentów używa bieżącego Talent podstawowy; 82 poprzednio związane ze starym dokumentem mają teraz widoczne pole numeru wersji. Powtórzenie migracji poprawne.
- Test check.cjs: 2 tymczasowe talenty i 2 tymczasowe szablony; aktualizacja wspólnego układu dociera do obu bez zapisu talentów, stary raport stale, błędny znacznik odrzucony, odświeżenie UI, PDF pobiera nowy układ nawet bez powiadomienia, wybór osobnego szablonu izoluje dalsze zmiany, kafelek aktualny, brak błędów JS. Pierwszy przebieg miał brak importu fs w QA przy kontroli PDF; po poprawieniu cały przebieg przeszedł. Każdy przebieg usuwał wyłącznie utworzone dane QA pod kontrolą kodu/nazwy.
- Test real-cards.cjs: rzeczywiste archetypy i frakcje pokazują prawdziwy kod na karcie, lista wyboru zawiera tylko nazwy, treść i rewizja talentu bez zmian; bez błędów JS. Zrzuty oraz PDF w wtf_www/local-scripts/one-off/live-talent-templates-20261110/. Dokumentacja projektu/bazy/kreatora/biblioteki/błędów poprawiona, dawne wpisy AI zachowane. Bez wdrożenia i zmian starego projektu.

## 2026-11-10 — Domyślnie zwinięte grupy i przełącznik statusów kafelków

- Pierwszy odczyt kategorii zwija wszystkie grupy główne; późniejsze odświeżenia nie resetują ręcznego rozwinięcia, nowa grupa domyślnie zwinięta. Nawigacja katalogowa wewnątrz edytora bez zmiany.
- Pokaż/Ukryj statusy tylko w Kafelkach, domyślnie wyłączone. Zwarty pasek pod grafiką: stały kod talentu, kropka/nazwa statusu, trójkąt ostrzegawczy i liczba zapisanych błędów (również przygaszone zero). Pełny versionCode w podpowiedzi kodu, komunikaty w podpowiedzi błędów. Kliknięcie paska otwiera talent, ukrycie przywraca same stykające się wizualizacje.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright tile-info.cjs: wszystkie grupy zwinięte, ręczne rozwijanie, przełącznik tylko dla Kafelków, brak pasków na start, poprawny kod/status/symbol i liczby, otwarcie kodem i powrót z zachowaniem ustawienia oraz zwinięcia grup, ukrycie i 390 px bez przepełnienia. Brak błędów JS, zrzut sprawdzony wizualnie. Bez zapisów talentów i zmian bazy.

## 2026-11-10 — ID na karcie tylko w opcjonalnym eksporcie

- TemplateThumbnail domyślnie ukrywa warstwę numeru dla treści talentu (biblioteka/edytor); kreator szablonu zachowuje próbkę jako pomoc pozycjonowania. Klucz pamięci kafelków z nowym znacznikiem, żeby odrzucić wcześniejsze obrazy z ID. Ukryta warstwa nie zgłasza przepełnienia w podglądzie. Pasek statusów/lista/historia bez zmian.
- Checkbox ID w PDF obok PDF, domyślnie wyłączony; dla szkicu/niezapisanych zmian i ukrytego pola szablonu niedostępny z wyjaśnieniem. Eksport klonuje gotowy podgląd i dołącza/usuwa warstwę numeru wyłącznie w kopii eksportowej. Nazwa PDF również zawiera kod tylko przy włączonej opcji. Bez zapisu danych i modyfikacji szablonu.
- Weryfikacja: TS/Vite i git diff --check poprawne. Playwright pdf-id.cjs: ukryte ID w buforowanym SVG kafelka i podglądzie, ID paska nadal widoczne, checkbox na start wyłączony, pobrane oba PDF-y, podgląd nie odsłania kodu po eksporcie, brak błędów JS. Oba pliki wyrenderowane PDF.js (render-pdf-id.mjs) i sprawdzone wizualnie — tylko wariant włączony ma numer przy dolnej krawędzi. Bez zapisów talentów i wdrożenia.

## 2026-11-10 — Wbudowana ikona kosztu w mechanice

- Parser obsługuje dokładny znacznik [ikona-kosztu: koszt] jako obiekt grafiki, także w zagnieżdżonych formatowaniach. Wbudowany znacznik niezależny od słownika stylów; nazwa zarezerwowana w walidacji katalogu klient/serwer. Niepoprawne warianty pozostają tekstem i błędem.
- Silnik tekstu 2 (klient/PHP): pojedynczy atom grafiki z jawną szerokością 1,05 em, bez kerningu do liter, rozmiar/kolor z kontekstu. SVG CostIcon z wariantu szablonu; HTML InlineCostIcon w liście i przycisku. Liczba i symbol pozostają w jednym wierszu przez spację nierozdzielającą tylko na etapie renderowania. Bufor kafelków unieważniany numerem silnika/formatu.
- Przycisk monet w Mechanice wstawia znacznik w kursorze/zaznaczeniu z respektowaniem maxLength. Brak przycisku w tytule/fabule. Nie zmieniano zapisanych tekstów, parametrów ani historii talentów.
- Odświeżono raporty trzech istniejących talentów: Zatuszowanie sprawy (bez błędów), Doraźny wierzchowiec i Prototypowy egzopancerz (zostaje brak numeru strony). Unknown_annotation zniknął ze wszystkich trzech; w Doraźnym zniknęło też przepełnienie po skróceniu znacznika do grafiki.
- Weryfikacja: TS/Vite, PHP lint talent-checks/validation, git diff --check. 10 testów npm test przeszło: dotychczasowy skład, parser/nesting/niepoprawne znaczniki, atom/szerokość/skalowanie/przepełnienie, dziedziczenie stylu i nierozdzielanie liczby od symbolu. Pierwsza próba testów zamykała serwer Vite przed późnymi importami SSR; przeniesiono inicjalizację przed rejestrowanie testów.
- Playwright dla 3 rzeczywistych talentów: lista, podgląd, raport silnika 2 bez unknown_annotation, stała treść/rewizja, wstawianie, bufor SVG i PDF, brak błędów JS. Pięć serwerowych przypadków walidacji sprawdzono w wycofanej transakcji. Wizualna kontrola wykryła brak cytowania URL maski przycisku dla osadzonego SVG i rozdzielenie 5/monet; poprawiono oba, ponowiono testy oraz kontrolę zrzutu i PDF. PDF renderowany PDF.js, symbol widoczny i liczba zachowana obok. Narzędzia/raporty/PDF/zrzuty: wtf_www/local-scripts/one-off/inline-cost-20261110/. Bez wdrożenia i zmian starego projektu. T-05 zamknięte.

## 2026-11-10 — Drugi szablon Dary Ciemności

- Na wyraźne polecenie utworzono w bazie kopię aktualnego pierwszego szablonu o nazwie Dary Ciemności (12441ea0-1a32-4258-816d-b181c5c8ba6d). Wszystkie graphicColourIds na Czarny z palety, również costTextColourId oraz tekst nieodnawialny. Reszta dokumentu identyczna: rozmiar, geometria, widoczność, ramka, teksty i typografia.
- Operacja w transakcji z blokadą katalogu; zabezpieczenie przed ponownym tworzeniem tej samej nazwy. Kopia źródła: wtf_www/backups/klanarchia-editor/20261110/before-dark-gift-template/source.json. Narzędzie/wynik: wtf_www/local-scripts/one-off/dark-gift-template-20261110/.
- Weryfikacja: porównanie znormalizowanego zapisu z oczekiwanym, wszystkich pozostałych pól dokumentu oraz źródłowego rekordu; sześć tabel talentów (treści, historia, raporty) porównane bez zmian. Nie importowano talentów. Potwierdzona zasada przyszłego importu: kody wspierających pozostają 1:1. Stary projekt i produkcja bez zmian.

## 2026-11-10 — Grupa promki

- Utworzono grupę promki (836c1087-1818-49f2-ba67-905cb183158f) i podgrupę Zbiórka - Dary Ciemności (4d805c9a-c32c-4c91-a3d4-2927cd73f5c0) standardowym zapisem kategorii. Ochrona przed ponownym dodaniem tej samej struktury.
- Weryfikacja: odczyt nazw i powiązania rodzica przez zapytania narzędzia; liczba talentów bez zmian (118). Nie importowano/przenoszono talentów. Narzędzie: wtf_www/local-scripts/one-off/promo-talent-group-20261110/create.php.

## 2026-11-10 — Import 228 Darów dla wspierających

- Odczytano starą bibliotekę 248 talentów: 19 ogólnych oraz 229 Ekskluzywnych. Do zleconej partii wybrano 228 z isDarkGift=true; jeden TESTOWY bez tej flagi pominięty. Wszystkie wybrane mają poprawne i unikalne kody, brak kolizji z nową bazą. Nie odczytywano ani nie przenoszono adresów z mailingu.
- Źródło skopiowane do ignorowanych narzędzi; plik starego projektu niezmieniony (SHA-256 przed/po be1c74f3852a2e23d9e7e995fe264c354b8673d0f45812fb1fb127eb6ee5ad79). Treści, formatowanie, akcje, użycia i raz na scenę zachowane. Brak konfliktów jednoczesnych użyć. dev_type, stare UUID i cały rekord źródła zachowano w metadanych zdarzenia import_legacy, kod zachowany jako aktualny code talentu.
- Docelowo promki / Zbiórka - Dary Ciemności, wyłącznie istniejący szablon Dary Ciemności (aktualna rewizja techniczna 2), czarne ikony. Nie edytowano szablonu ani kategorii. Status dev, pierwsza wersja talentu; wszystkie kody dokładnie oryginalne, bez generatora.
- Kopia pełnej bazy i 15 tabel w wtf_www/backups/klanarchia-editor/20261110/before-supporter-talents-import/. Najpierw dry-run/rollback, potem commit całej partii pod blokadą katalogu. Warunki kontrolują snapshot, liczbę 228, kody, szablon, kategorię, zgodność odczytu i niezmienność wszystkich wcześniejszych wierszy. Oryginalne 118 talentów zachowane, 346 łącznie.
- UI historii rozpoznaje Import ze starego edytora i nie powiela technicznego pola import.legacy. Weryfikacja: TS/Vite i git diff --check, preflight składu wszystkich 228 i raporty checked bez błędów. Końcowy audyt potwierdził 228 kodów/treści/ustawień/proweniencji, poprzednie wiersze bez zmian; pierwszy wariant audytu porównywał kolejność kluczy JSON zamiast kanonicznych ustawień API, poprawiono porównanie.
- Playwright: pełne 228 pozycji z paginacji w kolejności źródła, sześć rzeczywistych podglądów z kodem, treścią, czarnymi ikonami, właściwym szablonem i historią; leniwe kafelki, bez błędów JS. Zrzut Doczesnej zapłaty sprawdzony wizualnie. Narzędzia/manifesty/mapa/raporty: wtf_www/local-scripts/one-off/supporter-talents-import-20261110/. Bez zapisów testowych rzeczywistych talentów, wdrożenia i zmian starego projektu.

### 10.11.2026 — zmiana nazw grup
- Dodano ołówek przy nazwach grup i podgrup w bibliotece oraz nawigacji edytora. Okno pozwala zmienić nazwę w bieżącym języku, zapisać lub anulować.
- PUT talent-categories/{uuid} zachowuje identyfikator, hierarchię i przypisane talenty; blokuje puste nazwy, duplikaty wśród rodzeństwa i zapis nieaktualnej nazwy.
- Weryfikacja: build TypeScript/Vite i PHP lint poprawne. Test przeglądarkowy na tymczasowej podgrupie potwierdził zapis, trwałość po odświeżeniu, zachowanie ID/rodzica oraz odrzucenie duplikatu, pustej i nieaktualnej nazwy. Dane testowe usunięto; oryginalne kategorie bez zmian.


## 2026-11-10 — Oznaczenie talentu ekskluzywnego
- Dodano osobny tekstowy element „talent ekskluzywny” / „exclusive talent” za nieodnawialnym w automatycznym górnym pasie. Własna widoczność, geometria, styl i kolor palety; przełącznik także w edytorze talentu. Dotychczasowe talenty mają oznaczenie wyłączone.
- Rozszerzono walidację i zapis szablonu/talentu z kompatybilnymi wartościami domyślnymi. Górny pas może wykraczać poza kartę przy pokazaniu wszystkich elementów; nie zmniejszamy ich automatycznie.
- Weryfikacja: TS/Vite, PHP lint, 10 testów składu poprawne; Playwright potwierdził wyrenderowanie nowego napisu w kreatorze za nieodnawialnym. Bez zapisu rzeczywistych szablonów/talentów i bez wdrożenia.


## 2026-11-10 — Odznaka ekskluzywności
- Napis zmieniono na dwuwierszową odznakę z ikoną certyfikatu, delikatnym tłem i nieregularnym obrysem. SVG w obu katalogach wariantów; kolor dziedziczony z palety stylu elementu. Rozmiar napisu dopasowuje się do odznaki; zachowano pozycję za nieodnawialnym.
- Weryfikacja: TS/Vite oraz Playwright poprawne; sprawdzono zrzut odznaki i poprawiono dopasowanie napisu po pierwszej kontroli. Bez zapisywania rzeczywistych szablonów i talentów.


## 2026-11-10 — Czysty podgląd i ramka odznaki
- Czysty podgląd kreatora ukrywa element kodu talentu bez zmiany widoczności zapisanej w szablonie. Skrócono tło i obrys odznaki ekskluzywności do szerokości napisu i certyfikatu.
- Weryfikacja: TS/Vite oraz Playwright (ukrycie ID po zaznaczeniu czystego podglądu) poprawne, zrzut odznaki. Bez zapisu rzeczywistych danych.


## 2026-11-10 — Odznaka bez obrysu
- Usunięto zewnętrzny obrys odznaki ekskluzywności w obu wariantach SVG; pozostawiono nieregularne delikatne tło, certyfikat i napis.
- Weryfikacja: kontrola SVG potwierdziła usunięcie ścieżki zewnętrznego obrysu.


## 2026-11-10 — Ekskluzywność talentów promocyjnych
- Włączono settings.flags.exclusive dla wszystkich 228 aktywnych talentów w grupie promki, standardowym zapisem talentu z nową wersją i historią. Kody bazowe, treści, statusy, szablony i przypisania zachowane; automatycznie zmieniły się oznaczenia wersji. Innych grup nie zapisywano.
- Weryfikacja: porównano wszystkie pola każdego wyniku ze stanem sprzed zapisu (jedyna zmiana ustawień: exclusive=true), ponowny odczyt 228 flag poprawny. Raporty składu wymagają ponownego przeliczenia dla nowych wersji.
- Kopia rekordów sprzed zmiany: wtf_www/backups/klanarchia-editor/20261110/before-promo-exclusive/records.json. Próba pełnego eksportu przez wp db export nie powiodła się (brak mysqldump); zachowano kompletny snapshot odczytu talentów. Narzędzie lokalne: local-scripts/one-off/promo-exclusive-20261110/apply.php. Bez wdrożenia.


## 2026-11-10 — Import podstawowych Darów Ciemności
- Zaimportowano 19 talentów (strony 1–19) do nowej grupy Dary Ciemności / podstawowe, szablon Dary Ciemności; stronę 20 Cyrograf z placeholderami pominięto. Flaga daru włączona, ekskluzywność wyłączona. Przeniesiono formatowanie stanów, akcje, użycia i raz na scenę. Historię oznaczono import_pdf ze stroną i hashem źródła.
- PDF SHA-256: 40e2af4874beef7e2e4bf0ed91815fad8cc158b99d0c1b6893e6766376e435f7. Kopia pełnej bazy i 15 tabel przed operacją w wtf_www/backups/klanarchia-editor/20261110/before-dark-basic-import/. Transakcyjna próba z rollbackiem, potem commit; importer porównał wszystkie wcześniejsze wiersze bez zmian. Łącznie 365 talentów.
- Weryfikacja: preflight składu wszystkich 19; Prymat potępieńca ma zapisany body_overflow, pozostałe 18 bez błędów. Playwright porównał treści, ustawienia, status, kolejność, szablon, raporty i historię wszystkich 19, otworzył podglądy stron 1, 2, 12 i 16. Bez błędów JS; zrzut sprawdzony wizualnie. Nie modyfikowano źródła ani starego projektu, bez wdrożenia.


## 2026-11-10 — Import talentów ogólnych
- Źródło Talenty_ogolne_.pdf (110 stron), SHA-256 db8b74e235fd757c78cce729095c7e50cfbf092f1174b304fd61bb3e9ca27dd4. Utworzono grupę talenty ogólne i 11 podgrup z zakresów stron; 59 nazwanych talentów, 51 pustych kart pominięto. Relikwie puste, nazwane Hymn Dawnych Dni/Mantra stalowego tańca z brakami pozostawiono z błędami.
- Szablon Talent podstawowy, dev, przeniesione formatowania, koszty 0–9, akcje, heksy, użycia i ikony. Koszt 10 i dodatkowy koszt 3 obok 4 nie mieszczą się w modelu: wartości źródłowe zapisane w historii i notatkach, bez fałszywego kosztu na karcie. Dodatkowe znaki w tle, urwany tekst i brakujące opisy oznaczono source_review_required. Pełny raport w Import talentów z PDF.md; ograniczenia modelu w TODO T-08.
- Kopia SQL i 15 tabel w wtf_www/backups/klanarchia-editor/20261110/before-general-talents-import/. Pierwsza próba wykryła nowy zapis użytkownika i wycofała transakcję. Świeży snapshot records-current.json uwzględnia ten zapis; następnie dry-run/rollback i commit z kontrolą wszystkich poprzednich wierszy. Bez modyfikacji wcześniejszych 365 talentów, 424 łącznie.
- Weryfikacja: preflight wszystkich 59; 17 talentów z 19 błędami (4 body_overflow, 3 page_reference_missing, 12 source_review_required). Audyt odczytu treści/ustawień/źródłowych kosztów/notatek/historii wszystkich 59 poprawny; pierwszy audyt skorygowano do kanonicznej kolejności kluczy ustawień API. Playwright sprawdził 11 podgrup, liczby i kolejność, wszystkie rekordy i historię oraz podglądy stron 1, 11, 31, 73 i 101; bez błędów JS. Zrzuty sprawdzono wizualnie. Narzędzia, manifest, pominięcia, mapowanie: local-scripts/one-off/general-talents-import-20261110/. Źródło, stary projekt i produkcja bez zmian.


## 2026-11-10 — Import Krwi lodowej zmarzliny
- Talenty_krew_lodowej.pdf, SHA-256 2f2db69ac1cd9a0b52f8e213ab84bd22c5d4d795a3d9be72f54166bd2d674bd0, 21 stron. Zaimportowano 14 talentów z podanych zakresów do Krew lodowej zmarzliny: Lewiatan 3, Drzewiec 2, Szaman Żywicokrwistych 2, Ulepiacz 4, Sprężysta 3; 7 pustych kart poza zakresami pominięto.
- Strony 9, 11, 12, 13 mają Dar Ciemności i szablon Dary Ciemności; pozostałe Talent podstawowy. Zachowano treści, akcje, formatowanie cech/stanów/pogrubień i obsługiwane użycia. Bez kosztu/ekskluzywności. Pięć błędów source_review_required opisuje podwójną zagrywkę; strona 12 również dwa użycia. Faktyczne liczby symboli zachowane w source.symbols historii import_pdf; modelu podczas importu nie rozszerzano.
- Kopia SQL i 15 tabel w wtf_www/backups/klanarchia-editor/20261110/before-frozen-blood-import/. Najpierw próba z rollbackiem, potem transakcyjny commit i porównanie wszystkich poprzednich wierszy bez zmian. 424 poprzednie talenty zachowane, 438 łącznie.
- Weryfikacja: preflight wszystkich 14 na właściwych szablonach bez przepełnień; audyt treści, ustawień, szablonów, notatek, źródłowych symboli i historii poprawny. Playwright potwierdził wszystkie rekordy, kolejność i liczby 5 podgrup, raporty i historię, oraz podglądy stron 2, 9, 12, 21; bez błędów JS. Zrzut Daru Ciemności sprawdzony wizualnie. Narzędzia/manifest/mapa: local-scripts/one-off/frozen-blood-import-20261110/. Stary projekt, źródło i produkcja bez zmian.


## 2026-11-10 — Narzędzia biblioteki i raport nazw
- Menu Talenty otwiera Narzędzia bez domyślnej grupy i pobierania pierwszej listy. Wybranie grupy pokazuje talenty; menu resetuje wybór z zachowaniem ochrony szkicu. Naturalny Back wraca do poprzedniego widoku.
- Dodano Waliduj nazwy: chroniony GET talents/name-audit, normalizacja zapisu, identyczne nazwy, drobne różnice pisowni i puste tytuły. Wynik z kodem, ścieżką i statusem; otwieranie tytułem, czas raportu i ponowne sprawdzenie. Bez zmian w bazie i bez automatycznego przypisywania błędów.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne. Sprawdzono normalizację, polskie znaki, literówkę/usunięcie litery i odrzucanie krótkich/niepowiązanych nazw. Audyt 438 talentów wykazał jedną grupę trzech Trybów bojowych; brak innych podobnych i brak pustych nazw. Porównanie sześciu tabel talentów przed/po potwierdziło brak zapisów.
- Playwright: start bez żądań listy talentów, raport, otwieranie z wyniku, browser Back, ręczny wybór grupy, reset menu, anulowanie/odrzucenie niezapisanego szkicu i odmowa anonimowego API; bez błędów JS, zrzut sprawdzony wizualnie. Narzędzia: wtf_www/local-scripts/one-off/talent-name-audit-20261110/. Bez wdrożenia.


## 2026-11-10 — Wyszukiwanie talentów
- Dodano Szukaj talentów jako pierwsze narzędzie, przed walidacją nazw. Rozwijany formularz: fraza po tytule/kodzie bazowym lub kodzie wersji, opcjonalnie fabuła/mechanika, filtry grupy i podgrupy. Wyniki z kodem, statusem, ścieżką i fragmentem treści, stronicowane po 20.
- GET talents/search: admin/nonce, literalna fraza do 120 znaków, normalizacja wielkości liter/diakrytyki/spacji, fallback PL, bez zapisów. Znaczniki formatowania usuwane z porównania i fragmentu. Fraza, filtry, strona i wyniki zachowane w stanie biblioteki po powrocie z edytora.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne. Przypadki API: tytuł, kod i pełny kod wersji, zakres podgrupy, opt-in treści, polskie znaki, paginacja bez powtórzeń, pusty wynik i dosłowne wildcardy/tekst SQL. Porównanie sześciu tabel talentów przed/po potwierdziło brak zapisów.
- Playwright: formularz, wyszukanie trzech Trybów bojowych, ręczne filtry, fragment fabuły, brak wyników, strony 1/2, otwarcie i Back z zachowanymi wynikami/frazą, szerokość mobilna i odmowa anonimowego API; bez błędów JS. Ujednolicono dostępne nazwy filtrów; test dostosowano do aktualnej wielkości liter nazwy grupy po jej zmianie przez użytkownika. Zrzuty desktop/mobile sprawdzone wizualnie. Narzędzia w wtf_www/local-scripts/one-off/talent-search-20261110/. Bez wdrożenia i zmian danych talentów.


## 2026-11-10 — Wyszukiwarka od razu widoczna
- Usunięto przycisk rozwijania/zwijania wyszukiwania. Formularz z frazą i filtrami jest zawsze widoczny na ekranie Narzędzia. Bez automatycznego przejmowania fokusu.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Bez zmian API i danych.


## 2026-11-10 — Układ wyszukiwania i filtry statusu/błędów
- Wyszukiwarka na samej górze; nagłówek Narzędzia z opisem przeniesiony przed Waliduj nazwy. Checkbox fabuły/mechaniki domyślnie zaznaczony. Usunięto zbędny stan rozwijania formularza.
- Dodano status oraz Błędy: Wszystkie / Z błędami / Bez błędów / Wymagają sprawdzenia. API używa zapisanych raportów bieżącej wersji; Bez błędów wymaga aktualnego sprawdzenia. Wyniki pokazują liczbę błędów i nieaktualność raportu. Można wyszukiwać samymi filtrami bez frazy; stan filtrów zachowany po powrocie z edycji.
- Weryfikacja: TS/Vite, PHP lint, diff --check poprawne. Przypadki API potwierdziły statusy, tak/nie/nieaktualny raport, połączone filtry, puste q i odrzucenie nieznanych wartości; poprzednie przypadki tytułu/kodu/treści/paginacji i kontrola braku zapisów również poprawne. Playwright potwierdził kolejność układu, zaznaczony checkbox, filtrowanie z pustą frazą i zachowanie filtrów po Back; bez błędów JS. Zrzut sprawdzony wizualnie. Bez zmian danych i wdrożenia.


## 2026-11-10 — Wyniki wyszukiwania jak lista talentów
- Wydzielono wspólny TalentListRow używany w bibliotece i wyszukiwarce. Wyniki mają metadane, kod wersji, ikony/użycia i szczegóły błędów po lewej, pełną fabułę, sformatowaną mechanikę i ograniczenia po prawej. Dodatkowo ścieżka grupy. Wspólna paleta bez ponownego pobierania po powrocie z edytora.
- API wyszukiwania zwraca pełne dane tylko 20 trafień bieżącej strony i deduplikowane dokumenty szablonów, z zachowaniem filtrów i kompatybilnych pól dopasowania. Spójny odczyt transakcyjny, fallback treści PL, bez zapisu do bazy.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne; dotychczasowe przypadki API i kontrola braku zapisów przeszły. Playwright porównał identyczny HTML treści i ikon/użyć w wyniku oraz bibliotece, formatowanie aspektu, otwarcie/Back i szerokość mobilną; bez błędów JS. Pierwsze porównanie wykonano przed załadowaniem palety, następnie użyto wspólnej palety i oczekiwania na oznaczenia. Zrzut sprawdzony wizualnie. Bez wdrożenia.


## 2026-11-10 — Alfabetyczne grupy talentów
- Grupy i podgrupy sortowane alfabetycznie według języka interfejsu, z uwzględnieniem polskich liter i bez rozróżniania wielkości liter. Wspólna kolejność w bibliotece, sekcjach, nawigacji edytora i filtrach. Ponowne sortowanie po dodaniu lub zmianie nazwy; bez zmiany kolejności samych talentów i zapisów w bazie.
- Weryfikacja: TypeScript/Vite poprawne.


## 2026-11-10 — Znikające litery przy ujemnym trackingu
- Odtworzono brak drugiego y w ryzyko w Cesarskim dzwonie przy letterSpacing=-0.05. Kontur fontu poprawny, lecz opentype.js toPathData generował NaN dla współrzędnych bliskich liczbie całkowitej: roundDecimal doklejał wykładnik do liczby zapisanej już wykładniczo.
- Dodano glyphPathData: zapis skończonych współrzędnych konturu przez toFixed(4), bez wadliwego zaokrąglania biblioteki. Wspólne dla całego FixedCardText, podglądu i eksportu PDF. Klucz cache kafelków uwzględnia wersję zapisu konturów; układ i raporty przepełnień bez zmiany silnika, dane talentu bez zapisu.
- Weryfikacja: TS/Vite, 11 testów składu (w tym regresja konturów przy kilku ujemnych odstępach i pozycjach bliskich liczbom całkowitym) poprawne. Poprawiono pierwsze założenie testu o obowiązkowym końcowym Z — kontur fontu może być domykany niejawnie. Playwright potwierdził skończone ścieżki obu y w rzeczywistym rekordzie i pobranie PDF; zrzut podglądu i wyrenderowany PDF sprawdzone wizualnie. Narzędzia w wtf_www/local-scripts/one-off/negative-spacing-20261110/. Bez zmian źródła fontu, treści, ustawień talentu i wdrożenia.


## 2026-11-10 — Ikona przy liczbie błędów w nawigacji
- Licznik błędów na liście talentów w lewej kolumnie poprzedza trójkąt ostrzeżenia. Tooltip i etykieta dostępności podają liczbę błędów.
- Weryfikacja: kompilacja TypeScript/Vite.


## 2026-11-10 — Koszt do 10
- Rozszerzono zakres kosztu do 0–10 w talentach i kreatorze szablonu, parserze dokumentu oraz obu walidacjach PHP. Dziesiątka składana z istniejących tuszowych cyfr 1 i 0, w granicach pola wartości; 0–9 bez zmiany rysunku.
- Weryfikacja: TS/Vite, PHP lint; 0/9/10 zaakceptowane, -1/10.5/11 odrzucone dla talentu i szablonu. Playwright potwierdził max=10, render dwóch cyfr w podglądzie i parser szablonu, zrzut sprawdzony wizualnie. Bez zapisu rzeczywistych talentów/szablonów i bez wdrożenia.


## 2026-11-10 — Notatki redakcyjne
- Rozdzielono walidację automatyczną od notatek: dodawanie, edycja, wyłączenie/włączenie, poziomy error/warning/info. Zapis przyciskiem talentu, wersjonowany JSON editorialNotes PL/EN, historia autora/czasu; max 50 na język, 2000 znaków, unikalne ID. Anulowanie pustej nowej notatki. Bez migracji tabel.
- Uwagi sourceReview PDF odczytywane zgodnie z dotychczasowym warunkiem tekstu jako ręczne notatki error ze stabilnym ID. Oryginalna historia niezmieniona; nowy zapis notatek uniezależnia ich stan od rewalidacji i treści. Starszy klient bez pola nie usuwa istniejących notatek.
- Osobne ikony/liczniki automatycznych błędów i aktywnych notatek w nawigacji, liście i kafelkach ze statusami; poziom koloru i tooltip treści. errorCount/filter/zatwierdzanie obejmują również aktywne notatki error; warning/info nie zwiększają błędów.
- Weryfikacja: TS/Vite, PHP lint, diff --check poprawne. Tymczasowy talent: Playwright dodał/edytował/wyłączył notatkę, sprawdził wszystkie poziomy, blokadę pustej treści, zapis/reload i rewalidację, zachowanie EN i osobne liczniki; bez błędów JS. PHP potwierdził ochronę notatek przed starszym klientem, odrzucenie niepoprawnych poziomów/typów/pustych treści/duplikatów oraz rozdzielenie istniejących uwag PDF. Tymczasowy rekord z wersjami/raportami/historią usunięto guarded cleanup; rzeczywistych talentów nie edytowano. Zrzut sprawdzony wizualnie; narzędzia w wtf_www/local-scripts/one-off/editorial-notes-20261110/. Bez wdrożenia.


## 2026-11-10 — Ukrywanie nieaktywnych notatek i większy koszt 10
- Nieaktywne notatki domyślnie ukryte; Pokaż/Ukryj nieaktywne z licznikiem. Po pokazaniu zawsze na końcu, bez zmiany zapisanej kolejności/ID. Pod podglądem dodano 22 px odstępu przed walidacją.
- Dziesiątka ma wysokość cyfry pojedynczego kosztu; zajmuje szersze miejsce w automatycznym pasie i odsuwa monety. Wspólny koszt szerokości po stronie TS/PHP, bez zmiany zapisanych wymiarów szablonu. Klucz cache kafelków zmieniony.
- Weryfikacja: TS/Vite i PHP lint poprawne, kontrola zakresu kosztu 0–10 oraz stabilności serwerowego układu i braku kolizji. Playwright sprawdził ukrycie, pokazanie na końcu, ponowne ukrycie, odstęp 22 px i równą wysokość 10/0 (44.288 px). Test wykonano na roboczych notatkach bez zapisu; dostosowano go do natychmiastowego znikania wyłączonego checkboxa. Zrzut podglądu sprawdzony wizualnie. Bez zmiany rzeczywistych danych i wdrożenia.


## 2026-11-10 — Pasek ustawień bezpośrednio pod podglądem
- Przeniesiono ikony, użycia i ograniczenie dostępności bezpośrednio pod kartę, przed walidację automatyczną i notatki. Wybór szablonu pozostał na końcu kolumny.
- Weryfikacja: TypeScript/Vite poprawne; zmiana wyłącznie układu, bez danych.


## 2026-11-10 — Logotypy frakcji i propozycja kosztu
- Skopiowano 1:1 logo-soldaci.svg, logo-mechanisci.svg, logo-hanza.svg i logo-rytualisci.svg ze starego app/src/assets/clans do src/assets/factions. Zweryfikowano zgodność hashy kopii i brak aktywnych elementów/zewnętrznych odwołań SVG; źródło bez zmian.
- Przygotowano wyłącznie propozycję grafiki: koszt podstawowy 4, Soldaci 3; wariant A w pasie bez tła i B z delikatnym nieregularnym tłem pod kosztem frakcyjnym. KlanarchiaedytorDoc/grafiki/koszt-frakcyjny-propozycja.svg oraz PNG. Jeszcze bez wdrażania kosztów frakcyjnych w edytorze/bazie.
- Weryfikacja: render Chrome i kontrola wizualna PNG; cyfry i monety z bieżącego wariantu tuszowego. Bez zmian danych i produkcji.


## 2026-11-10 — Wybrany wzór kosztu frakcyjnego
- Użytkownik wybrał delikatne tło. W propozycji pozostawiono ten wariant, przysunięto liczbę do logo o 8 jednostek i dopasowano szerokość tła. Aktualizacja SVG/PNG; nadal wzór, bez implementacji kosztów frakcyjnych.
- Weryfikacja: render Chrome.


## 2026-11-10 — Naprawa SVG propozycji
- Poprzednia edycja wzoru przecięła strukturę zagnieżdżonych elementów SVG i wygenerowała obraz błędu przeglądarki. Odtworzono dokument z pełnych zasobów, zachowując delikatne tło i przysunięcie logo/liczby.
- Weryfikacja: parser Chrome bez parsererror, poprawny root SVG, ponowny render PNG i kontrola wizualna. Bez zmian aplikacji i danych.


## 2026-11-10 — Koszt frakcyjny w edytorze
- Wdrożono zaakceptowany wzór: delikatne tło, logo, liczba i monety. Osobny obiekt factionCost w kreatorze, automatyczny rząd po podstawowym koszcie, własna geometria i wzorcowa frakcja/cena. Wykorzystano cztery skopiowane logotypy. Kolor wspólny z symbolem kosztu.
- Talent: + Koszt frakcyjny przy włączonym koszcie, wybór jednej z czterech frakcji i ceny 0–10, usunięcie nadpisania. Wersjonowany zapis i historia, odczyt listy, podgląd i PDF. Starsze dokumenty zgodne; starszy klient nie usuwa pola przez pominięcie. Bez nowych tabel i migracji rzeczywistych talentów.
- Weryfikacja: TS/Vite, PHP lint i 11 testów składu poprawne. Tymczasowy talent: walidacja frakcji i cen 0/10, odrzucenie nieznanej frakcji/11/ułamka; Playwright sprawdził wzór 4 + Soldaci 3, zmianę na Mechaniści 10, zapis/reload, PDF, usunięcie/dodanie oraz obiekt i właściwości kreatora, bez błędów JS. PHP potwierdził zachowanie pola przy starszym kliencie, jawne null i przykład Hanzy 10 w szablonie.
- Tymczasowy rekord, wersje, raporty i historię usunięto guarded cleanup. Zrzut podglądu i wyrenderowany PDF sprawdzone wizualnie. Narzędzia: wtf_www/local-scripts/one-off/faction-cost-20261110/. Poprzednich talentów i szablonów nie zapisywano, stary projekt i produkcja bez zmian.


## 2026-11-10 — Uproszczenie kontrolek kosztów
- Koszty przeniesione z głównego paska do osobnego zwartego bloku: ikony wyboru frakcji, poniżej przełącznik i wartość kosztu podstawowego oraz frakcyjnego. Widoczność niezależna; wyłączenie nie gubi wartości w bieżącym szkicu. Usunięto tło grafiki kosztu frakcyjnego; odświeżono cache kafelków i niezależną informację na liście.
- Weryfikacja: TS/Vite i diff --check poprawne. Playwright sprawdził wszystkie cztery kombinacje widoczności, wybór frakcji, cenę 10, brak tła oraz pozycję kontrolek pod frakcjami; bez błędów JS i bez zapisu rzeczywistych talentów. Zrzut kontrolek sprawdzony wizualnie.


## 2026-11-10 — Niezależne ikony frakcji pomiędzy kosztami
- Jeden rząd: koszt podstawowy z wartością → cztery niezależne ikony frakcji → drugi koszt z wartością, bez powtarzania logo na przycisku kosztu. Każdy element przełączany osobno, w tym wiele frakcji i same frakcje bez kosztów. Podgląd, lista i PDF korzystają z tych samych oznaczeń; układ rezerwuje tylko potrzebną szerokość.
- settings.factions zapisuje tablicę frakcji; starsze rekordy odczytują logo dawnego kosztu frakcyjnego. Pusta tablica jawnie wyłącza wszystkie logotypy; starszy klient nie kasuje jej przez pominięcie. Bez nowych tabel.
- Weryfikacja: TS/Vite, PHP lint, 11 testów składu i diff --check poprawne. Playwright na tymczasowym talencie sprawdził 64 kombinacje, kolejność kontrolek w jednym rzędzie, zapis/reload samych dwóch frakcji i PDF, bez błędów JS. Zrzut kontrolek sprawdzony; rekord QA i historię usunięto. Rzeczywistych talentów nie zapisywano.


## 2026-11-10 — Jednakowy rozmiar i pion ikon kosztu
- Druga ikona monet pobiera wymiary oraz pozycję Y pierwszej z bieżącego szablonu, z kompensacją skali bloku frakcji. Dotyczy obu szablonów, podglądu, kafelków i PDF; odświeżono cache. Bez przepisywania danych.
- Weryfikacja: TS/Vite poprawne. Playwright zmierzył szerokość, wysokość i pozycję Y obu ikon w obu szablonach (różnica poniżej 0,01 px), bez błędów JS i bez zapisu danych.


## 2026-11-10 — Jednakowy rozmiar i pion wartości kosztów
- Druga wartość kosztu dziedziczy wymiary i pozycję Y pierwszej, z kompensacją skali bloku frakcji; monety odsuwają się o rzeczywistą szerokość liczby, również 10. Odświeżono cache kafelków.
- Weryfikacja: TS/Vite poprawne; Playwright porównał szerokość, wysokość i Y liczb 3/10 oraz monet w obu szablonach (różnica poniżej 0,01 px), bez błędów JS i zapisu danych.


## 2026-11-10 — Rozdzielenie błędnej grupy frakcji i kosztu
- Poprzedni wspólny SVG łączył logo, liczbę i monety, zostawiając szerokie marginesy i wspólne zaznaczenie. Zastąpiono go trzema obiektami: factionSymbol, factionCostAmount, factionCost. Własne oczko, blokada, geometria i Y; automatyczny X bez pustej grupy, odstęp liczba–monety 1 pt. Domyślne parametry kosztów takie same jak pierwszych; dalsza edycja niezależna. Stare szablony konwertowane przy odczycie bez przepisywania historii.
- Weryfikacja: TS/Vite, PHP lint, 11 testów składu, diff --check poprawne. Playwright sprawdził osobne zaznaczenie, niezależny Y/oczko, ścisłe granice symbolu monet i zrzut kreatora. W obu szablonach porównano geometrię cyfr 3/10 i monet oraz dodatni minimalny odstęp; eksport PDF pobrany, bez błędów JS. PHP sprawdził odczyt starych szablonów i stabilny roundtrip niezależnych geometrii/widoczności. Bez zapisów rzeczywistych talentów/szablonów. Narzędzia w wtf_www/local-scripts/one-off/faction-cost-20261110/.


## 2026-11-10 — Wyjątek odstępu logo–liczba
- Między factionSymbol a widoczną factionCostAmount odstęp 1 pt zamiast wspólnego odstępu rzędu. Po ukryciu liczby wraca zwykły odstęp do następnej ikony. TS i PHP zgodne, odświeżono cache kafelków.
- Weryfikacja: TS/Vite, PHP lint oraz kontrola serwerowego układu z widoczną i ukrytą liczbą poprawne; bez zapisu danych.


## 2026-11-10 — Logo–liczba bez odstępu
- Na polecenie użytkownika zmieniono wyjątek logo frakcji → liczba z 1 pt na 0 pt w TS/PHP i odświeżono cache kafelków. Liczba → monety pozostaje 1 pt.
- Weryfikacja: TS/Vite, PHP lint i kontrola odstępu 0 pt oraz zwykłego odstępu po ukryciu liczby poprawne. Bez zapisu danych.


## 2026-11-10 — Bez bocznych marginesów frakcji
- Zmierzono rzeczywiste getBBox czterech logotypów i przycięto viewBox do grafiki. Szczególnie Hanza miała puste boki (107,697–695,723 w polu 800), Soldaci puste pasy w pionie oraz fragment poza dawnym viewBox. Nie zmieniano ścieżek ani starego projektu.
- Szerokość obiektu frakcji wynika teraz z wysokości i rzeczywistych proporcji znaku; każde logo ma własną szerokość, również przy wielu oznaczeniach. Wyłączono rozpinanie proporcji logotypu w kreatorze. TS/PHP i cache kafelków zaktualizowane; logo–liczba nadal 0 pt.
- Weryfikacja: TS/Vite, PHP lint, diff --check poprawne; Playwright sprawdził wszystkie cztery frakcje, zgodność szerokości obrazu i obiektu oraz zerowy odstęp przed liczbą. Zrzuty sprawdzone wizualnie, bez błędów JS i zapisu danych. Serwer potwierdził 0 pt oraz zwykły odstęp przy ukrytej liczbie.


## 2026-11-10 — Odstęp 1 pt i drugi koszt po lewej
- Przywrócono 1 pt logo frakcji → liczba w TS/PHP; odświeżono cache kafelków. Wartość drugiego kosztu (0–10) przeniesiona z prawego panelu do wiersza Drugi koszt — wartość w lewej kolumnie, identycznie jak pierwszy koszt.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne. Playwright sprawdził zmianę drugiego kosztu na 10 bez zmiany pierwszego, pole na liście obiektów i odstęp 1 pt dla czterech frakcji, bez błędów JS i zapisów danych. PHP potwierdził odstęp przy widocznej i ukrytej liczbie.



## 2026-11-10 — Kolejność w podgrupie od 1
- Dodano talents.sort_order, indeks i jawną migrację schematu 4→5. Odtworzono 437 importów według source.page/index, ręczny talent na końcu; wszystkie 438 talentów w 30 niepustych podgrupach ma gęstą numerację 1..N. Snapshot i kopia SQL sprzed migracji zachowane w wtf_www/backups/klanarchia-editor/20261110/before-talent-order/.
- Lista/kafelki/nawigator sortują po sort_order,id. Pole w edytorze przed szablonem, zapis dopiero po Zapisz. Nowy/przeniesiony talent na końcu, zmiana pozycji przesuwa sąsiadów i porządkuje starą podgrupę. Zwykły zapis pomija order i zachowuje aktualną pozycję. Historia zawiera ruch i przesuniętych sąsiadów, bez sztucznych wersji sąsiadów. Aktualizacja guardów schematu (w tym liczników i ochrony usuwania podgrup) oraz ke talents-init.
- Weryfikacja: TS/Vite, PHP lint i diff --check poprawne. Audit przed/po potwierdził niezmienione treści/wersje/historię i wszystkie 437 źródłowych kolejności, gęstość 1..N i idempotencję migracji.
- Trzy tymczasowe talenty w dwóch tymczasowych podgrupach: append 1..3, ruch na początek/przesunięcia, stabilny zapis treści, ograniczenie pozycji do końca, przenoszenie z porządkowaniem obu podgrup i odrzucenie zera. Paginacja 228 rekordów poprawna.
- Playwright potwierdził minimum 1, zapis/reload pozycji 3, kolejność B/C/A w nawigatorze i zachowanie pozycji po korekcie mechaniki, bez błędów JS. Pierwszy selektor testu obejmował puste spany statusów; poprawiono test i powtórzono na tych samych rekordach QA.
- Guarded cleanup usunął testowe rekordy, wersje, raporty, historię i podgrupy. Ponowny audit 438 rzeczywistych rekordów poprawny. Narzędzia poza Git w wtf_www/local-scripts/one-off/faction-cost-20261110/order-*. Bez wdrożenia i zmian starego projektu.


## 2026-11-10 — Zwarta wyszukiwarka i podgląd notatek
- Cztery filtry w jednym rzędzie na szerokim ekranie, dwa na średnim i jeden na telefonie. Mniejsze odstępy i pola. Resetuj przywraca domyślne filtry, wyszukiwanie w treści i usuwa wyniki; token żądania zapobiega przywróceniu wyników przez opóźnioną odpowiedź.
- Notatki na liście i w wynikach wyszukiwania można rozwinąć/zwinąć bez otwierania talentu; treść i poziom aktywnych notatek. Nawigator zachowuje dotychczasową odznakę.
- Weryfikacja: TS/Vite poprawne (dotychczasowe ostrzeżenie rozmiaru paczki). Playwright: cztery filtry w rzędzie, otwarcie/zamknięcie rzeczywistych notatek, reset wyników i domyślnych ustawień, formularz mieści się przy 390 px, brak błędów JS. Bez zapisów do bazy i wdrożenia.


## 2026-11-10 — Druga zagrywka w kreatorze
- Osobny element play2 (Zagrywka 2), ta sama grafika wariantu, za pierwszą zagrywką. Niezależne oko, geometria/Y, blokada i kolor; X automatycznego rzędu. Model TS, walidacja PHP, miniatury i ochrona użytych kolorów obejmują nowy element. Starsze szablony otrzymują ukrytą kopię pierwszej zagrywki bez zmiany zapisanych danych.
- Zakres: kreator szablonów. W talentach druga zagrywka pozostaje ukryta do podłączenia osobnego ustawienia w kolejnym etapie.
- Weryfikacja: TS/Vite i PHP lint poprawne. Playwright: element dostępny, po włączeniu obok pierwszego z tym samym Y, niezależne wyłączenie, brak błędów JS; bez zapisów do bazy.


## 2026-11-10 — Zagrywka 2 w edytorze talentu
- Niezależny przełącznik drugiej zagrywki, zapis flagi play2 przez API, podgląd/PDF i symbole listy. Brak flagi w starych danych oznacza wyłączenie. Odświeżono cache kafelków.
- Przyciski frakcji i obu kosztów mają ten sam rozmiar 34 px, kolor, stan aktywny, hover i focus co pozostałe ikony; pola liczbowe dopasowane wysokością.
- Weryfikacja: TS/Vite oraz PHP lint poprawne; test przeglądarkowy opisany poniżej. Bez wdrożenia.
- Playwright: niezależne włączenie/wyłączenie Zagrywki 2, identyczny asset obu zagrywek, jednakowa wysokość przycisków kosztów/frakcji/oznaczeń, brak błędów JS. Bez zapisu danych testowych.


## 2026-11-11 — Import Talenty_wyzwan.pdf
- Lokalnie dodano 28 talentów do Splugawieni: Drzewiec 4 (strony 1–4), Wilkołaki 8 (11–18), Technoid 10 (21–30), Koroder 6 (31–36). Pominięto 12 kart wzorcowych. Kolejność w każdej podgrupie 1..N zgodna z PDF.
- Treści i formatowanie, akcje, zaznaczenie heksa, pojedyncze/podwójne zagrywki, użycia oraz trzy ograniczenia dostępności zachowane. Sześć Darów Ciemności korzysta z odpowiedniego szablonu. Historia import_pdf (Import z PDF), plik/hash/strona/symbole.
- Cuchnąca żywica: body_overflow; Zarażenie likantropią: brak numeru strony, zachowano s. xxx i notatkę. Statusy dev.
- Kopia SQL i snapshot: wtf_www/backups/klanarchia-editor/20261111/challenges/. Narzędzia i manifest: wtf_www/local-scripts/one-off/challenges-import-20261111/. Preflight oraz próbny rollback poprawne; import zatwierdzony, odczyt treści/ustawień zgodny, wcześniejsze rekordy wszystkich 15 tabel niezmienione. Bez wdrożenia i zmian starego projektu.
- Kontrola przez API/Playwright zakończona: wszystkie 28 treści i ustawień zgodne, historia importu, szablony, liczby podgrup i kolejność 1..N poprawne. Podgląd Żelaznej burzy z drugą zagrywką działa, brak błędów JS. Raport liczy trzy sygnały dotyczące dwóch talentów (brak strony ma walidację i notatkę).

## 2026-11-11 — Ikony bez podpisów na liście
- Usunięto etykiety przy graficznych oznaczeniach talentu na liście i w wynikach wyszukiwania. Pozostawiono title i aria-label, wartość kosztu oraz oznaczenia tekstowe (nieodnawialny, talent ekskluzywny).
- Weryfikacja: TS/Vite poprawne. Bez zmian danych i wdrożenia.

## 2026-11-11 — Tło ograniczenia dostępności
- Nieregularna, asymetryczna górna/lewa krawędź szarego tła; odsunięcie tekstu o dodatkowe 2 pt od prawej. Nadal warstwa nad treścią, przycięta ramką karty.

## 2026-11-11 — Zwykły tekst ograniczenia
- Ograniczenie dostępności renderowane bez kursywy i pogrubienia, również dla dotychczasowych szablonów. Odświeżony klucz cache kafelków uwzględnia nowe tło i styl. TS/Vite poprawne.

## 2026-11-11 — Ustalenia eksportu i SET-ów
- Utworzono Eksport talentów.md: zatwierdzony zakres, kluczowa kolejność SET-u, dwa układy arkuszy, opcje eksportu oraz oddzielnie kwestie otwarte. Zaktualizowano odnośnik PROJEKT i zadania T-03/A-01/A-03 w jedynym TODO.
- Wyłącznie dokumentacja; bez kodu, migracji i testów aplikacji. Sprawdzono spójność wymagań i diff dokumentacji.

## 2026-11-11 — Przyciski zaznaczania i eksportu
- Nad zawartością biblioteki dodano Tryb zaznaczania (aria-pressed) i zawsze aktywny Eksportuj. Tryb pokazuje istniejące checkboxy grup/podgrup i licznik; wyłączenie nie kasuje zaznaczenia.
- Eksportuj pokazuje na razie informację o przygotowywanym panelu zaznaczenia/SET-ów. Checkboxy talentów, drzewo talentów i właściwy eksport pozostają kolejnym etapem.
- TS/Vite poprawne; bez zmian bazy.

## 2026-11-11 — Zwarty nagłówek biblioteki
- Lista/Kafelki z ikonami przed ścieżką grupy/podgrupy i licznikiem w nawiasie, wspólny wiersz. Usunięto powtórzony tytuł sekcji dla widoku pojedynczej podgrupy; sekcje pozostają przy całej grupie. TS/Vite poprawne.

## 2026-11-11 — Menu działań biblioteki
- Tryb zaznaczania i Eksportuj przeniesione do hamburgera na prawym końcu wspólnego nagłówka, obok dodawania podgrupy/talentu. Dostępne także na ekranie narzędzi. Menu zamykane wyborem, kliknięciem poza i Escape; eksport niezależny od zaznaczania.

## 2026-11-11 — Dodawanie podgrupy przy grupach
- Przycisk + Podgrupa obok + Grupa w lewym panelu, widoczny po wybraniu grupy lub podgrupy. Przy wybranej podgrupie tworzy jej rodzeństwo w grupie nadrzędnej. Usunięto przycisk z nagłówka zawartości.
- Weryfikacja: TS/Vite poprawne; bez zmian danych.

## 2026-11-11 — Krótszy nagłówek
- Nagłówek lewego panelu Grupy talentów skrócony do Talenty (EN: Talents). TS/Vite poprawne.

## 2026-11-11 — Zaznaczanie pojedynczych talentów
- Wspólny zbiór kodów talentów dla drzewa, listy, kafelków i wyników wyszukiwania/raportu nazw. Checkboxy grup/podgrup operują na talentach, częściowe zaznaczenie indeterminate; licznik talentów, bez duplikatów. Wyłączenie trybu chowa kontrolki, zachowując wybór w sesji modułu.
- Podgrupy rozwijane do talentów w trybie zaznaczania, według kolejności podgrupy. Kliknięcie checkboxa nie otwiera edytora; tytuł nadal otwiera.
- Chroniony endpoint GET talents/selection-index zwraca tylko kod, podgrupę, nazwę i pozycję, bez dokumentów kart. Ładowanie/błąd blokują zaznaczanie, dostępna ponowna próba. Odświeżenie indeksu usuwa nieistniejące kody z wyboru. Bez tabel i zapisu SET-ów; kolejność SET-u pozostaje osobnym etapem.
- Weryfikacja: TS/Vite, PHP lint poprawne. Playwright: grupa 28, odznaczenie jednego 27 i stany częściowe obu przodków, synchronizacja lista/drzewo/kafelki/wyszukiwanie, zachowanie po wyłączeniu trybu, wyczyszczenie i brak otwierania talentu po checkboxie; brak błędów JS. Bez zmian bazy.

## 2026-11-11 — Lżejsze zaznaczenie talentu
- Usunięto ramkę zaznaczenia talentów; pozostają checkbox i delikatne podświetlenie tła. TS/Vite poprawne.

## 2026-11-11 — Większe checkboxy kafelków
- Checkbox kafelka powiększony z 18 do 32 px (również rzeczywiste pole kliknięcia), z ciemnym podkładem odróżniającym go od grafiki. Lista i drzewo bez zmian. TS/Vite poprawne.

## 2026-11-11 — Cieńsza obwódka checkboxa
- Ciemna obwódka checkboxa kafelka zmniejszona z 6 do 2 px; pole kliku nadal 32 px.

## 2026-11-11 — Okno SET-u i zapis w bazie
- Eksportuj: wybór z zaznaczenia lub z bazy, wspólne okno SET-u, nazwa, uporządkowana lista, przeciąganie/strzałki, usuwanie pozycji i zapis. Początkowy porządek nowego SET-u: ścieżki kategorii alfabetycznie, wewnątrz podgrupy sort_order. Zapisany porządek odtwarzany bez sortowania. Ochrona wyjścia i przeładowania z niezapisanymi zmianami.
- Dwie tabele talent_sets/talent_set_items, jawne sets-init (powtórzenie bez zmian), klucze obce, pozycje 1..N i brak duplikatów. Administrator-only GET/POST/PUT, transakcja i revision/409. Brakujące talenty nie znikają po cichu. Zapis nie modyfikuje treści talentów.
- Kopia SQL sprzed migracji zachowana w wtf_www/backups/klanarchia-editor/20261111/sets/database.sql. Pierwsze kopiowanie do katalogu nie powiodło się; zachowany wcześniejszy dump skopiowano po utworzeniu katalogu.
- TS/Vite, PHP lint i diff check poprawne. Playwright: nowy SET 28 talentów, strzałki, drag/drop, usunięcie pozycji, zapis 27 i otwarcie po reload z identyczną kolejnością; niezależne wejście bez zaznaczenia. API: aktualizacja kolejności, konflikt409, odrzucenie duplikatów i pustej listy, odmowa anonimowi. Poprawiono skrypt testowy (brak importu fs i oczekiwania na odczyt); końcowy przebieg przeszedł. Tymczasowe SET-y QA usunięte; bez zmian rzeczywistych talentów.
- Generowanie arkuszy, opcje CMYK/RGB i konfiguracja eksportu pozostają następnym etapem; przycisk wewnątrz SET-u komunikuje ten stan. Dokumentacja i TODO zaktualizowane.

## 2026-11-11 — Jawne przyciski zaznaczania i eksportu
- Usunięto hamburger z biblioteki. Tryb zaznaczania i Eksportuj widoczne bezpośrednio w nagłówku. Aktywny tryb podświetla przycisk i zmienia napis na Zakończ zaznaczanie; wybór pozostaje po wyłączeniu. TS/Vite poprawne.

## 2026-11-11 — Eksport SET-u na A4 RGB
- Z okna SET-u: ustawienia A4, ramka, pełne ID, podgląd stronicowany i pobranie PDF bez obowiązku zapisu SET-u. A4 pionowo, margines10mm, rozmiary kart zachowane, zero odstępów, kolejność wierszami. Odczyt talentów z ograniczeniem równoległości do3, brak karty blokuje eksport.
- PDF: wspólny przygotowany SVG arkusza na stronę, tekst w krzywych, maski600dpi, te same pozycje co podgląd. Pierwsza próba osobnych wywołań svg2pdf dla kart ujawniła brak części ramki na stronie2; skład całej strony usunął defekt.
- TS/Vite poprawne. Playwright: 28talentów, 2strony, identyczna kolejność, opcje ramki/ID i pobranie PDF, bez błędów JS i zapisów danych. PDF.js: poprawne 2strony A4, obie wyrenderowane; strona2 sprawdzona wizualnie po poprawce. Skrypty testowe poprawione o oczekiwanie na grupy i właściwe cleanup PDF.js. Narzędzia/plik próbny: wtf_www/local-scripts/one-off/sets-20261111/.
- CMYK i naklejki widocznie niedostępne, nie zaimplementowano konwersji ani geometrii naklejek. Bez wdrożenia.

## 2026-11-11 — Stabilny układ podglądu eksportu
- Konfiguracja i przyciski po lewej, arkusz po prawej. Miejsce A4 rezerwowane od razu; spinner i „Generuję podgląd…” zastępowane gotowym arkuszem bez zmiany geometrii. Na wąskim ekranie kolumny układają się pionowo.
- TS/Vite poprawne. Playwright: placeholder, położenie kolumn i identyczne x/y/szerokość/wysokość podglądu przed i po wczytaniu 28 talentów, bez błędów JS. Zrzut sprawdzony wizualnie. Bez zmian danych i wdrożenia.

## 2026-11-11 — Eksport na całą dostępną przestrzeń
- Okno eksportu niemal na cały ekran; arkusz proporcjonalnie dopasowany do wysokości i szerokości bez przewijania. Konfiguracja po lewej, numerowane przyciski stron po prawej z wyróżnieniem bieżącej strony. Placeholder zachowuje wymiary.
- TS/Vite i Playwright poprawne: szerokość okna, cały arkusz w ekranie, stabilność geometrii, przejście do strony 2, brak błędów JS. Bez zmian danych.

## 2026-11-11 — Proporcje eksportu i trzy kolumny A4
- Węższe okno zależne od wysokości arkusza, konfiguracja 320 px, podgląd przy górnej krawędzi, przyciski stron 8 px obok arkusza. Margines A4 zmniejszony do 5 mm bez skalowania kart.
- Build i Playwright poprawne: trzy karty w pierwszym rzędzie, czwarta w następnym, cały arkusz na ekranie, stabilny placeholder, bliskie przyciski, brak błędów JS.

## 2026-11-11 — Cienie miniatur w arkuszu
- Podgląd eksportu dziedziczył box-shadow klasy kt-thumbnail. Wyłączono cień i limity wymiarów miniatur wyłącznie w arkuszu eksportu.

## 2026-11-11 — Uprawnienie twórcy i WTF Edytor Ról
- ke_can_access dopuszcza administratora lub klanarchia_editor_creator. Własny lekki panel w wtf_www: Użytkownicy → WTF Edytor Ról, natywne uprawnienia indywidualne. URE wyłączony. Bez zmian uprawnień rzeczywistych kont.
- PHP lint poprawny. Test przeglądarkowy tymczasowego subskrybenta: brak dostępu → nadanie → dostęp do biblioteki → odebranie → brak dostępu; rola zachowana, zapis bez nonce i zapis przez subskrybenta odrzucone 403. Konto QA usunięte. Poprawiono skrypt testowy, aby wymuszał nawigację zamiast przejścia do tego samego hasha.

## 2026-11-11 — Cały boks wejścia do edytora
- Na stronie /klanarchia/edytor/ tytuł Edytor postaci jest natywnym odnośnikiem rozciągniętym na cały boks; usunięto dodatkowy przycisk. Tylko administrator i klanarchia_editor_creator. Hover/focus w klanarchia-header.css motywu WTF.
- PHP lint poprawny; przeglądarka: konto z uprawnieniem klika dolny narożnik boksu i wchodzi na ekran powitalny; brak dodatkowego przycisku, odebranie uprawnienia blokuje dostęp. Test poprawiony o cookies/przewijanie i oczekiwanie strony powitalnej zamiast biblioteki. Konto QA usunięte.

## 2026-11-11 — Pierwsze wdrożenie produkcyjne
- Jawnie zatwierdzone wdrożenie po próbie init/import na pustej bazie. Zarchiwizowano skrypty, paczkę i kopie; opis Wdrozenie produkcyjne.md oraz dokumentacja WTF.
- Poprawiono Vite base na względne ścieżki zasobów (wykryte w próbie bez Vite DEV), nieobniżanie schematu migracji walidacji i samodzielny styl wejścia we wtyczce. TS/Vite i PHP lint poprawne.
- Lokalna próba: 17 tabel/options/hash/FK/current pointers zgodne, idempotent init, odmowa importu do niepustej bazy; zapis i historia/409 poprawne. Początkowy test wymagał instalacji polskiego pakietu językowego. Odizolowana próba zatrzymana, dane zachowane.
- Produkcja: import 466 talentów, 2 szablonów i 2 SET-ów wraz z historią. Autor źródłowy 1 → wskazane konto 773. Pełna zgodność danych sprawdzona przed aktywacją. Chwilowa odmowa SSH przed aktywacją; wznowiono tylko aktywację, nie import.
- Test produkcyjny: anonimowi 403 strony/401–403 API, boks wejścia, nagłówki cache, biblioteka i PDF 28 talentów/2 strony A4, kolejność zgodna, bez błędów JS. PDF odczytany i wyrenderowany, pierwsza strona obejrzana. Produkcyjnych talentów nie edytowano w teście; testowe sesje unieważniono.

## 2026-11-11 — Wspólne liczniki komunikatów
- TalentMessages łączy issues i aktywne notes według error/warning/info; zastępuje osobne błędy/notatki w wierszach (także wyniki wyszukiwania), kafelkach i nawigatorze. Nie sumuje ponownie zbiorczego errorCount, więc brak podwójnego naliczania. Rozwijane szczegóły list/kafelków, zwarty wariant nawigatora.
- TS/Vite poprawne. Test przeglądarkowy na podstawionej odpowiedzi wyszukiwania: 2 automatyczne + 1 ręczny = 3 błędy, warning/info po 1, nieaktywna notatka pominięta, oba źródła widoczne po rozwinięciu; bez zapisów DB i błędów JS. Zmiana wyłącznie lokalna, produkcja bez aktualizacji.

## 2026-11-11 — Notatki pod mechaniką
- Przeniesiono EditorialNotes ze środkowej kolumny do prawej, bezpośrednio po polu mechaniki. Historia zmian pozostaje ostatnim elementem prawej kolumny. Logika zapisu bez zmian. TS/Vite poprawne; zmiana lokalna, bez wdrożenia.

## 2026-11-11 — Informacja o zapisie notatek
- Bezpośrednio pod nagłówkiem notatek jasna informacja o konieczności użycia Zapisz u góry edytora. Usunięto zdanie o historii wyłączonych notatek. Zmiana lokalna.

## 2026-11-11 — Zwarty panel wyszukiwania
- Wydzielony panel Znajdź talent, pole i Szukaj ograniczone szerokością, odstęp od Narzędzi. Statusy i komunikaty jako przyciski wielokrotnego wyboru zamiast selectów. Kliknięcie filtra odświeża wyniki; frazę wysyła Szukaj/Enter. Grupa i podgrupa pozostają selectami.
- API przyjmuje listy statusów/komunikatów: OR wewnątrz zestawu, AND pomiędzy zestawami. Obsługuje błędy, aktywne ostrzeżenia/informacje, bez uwag (sprawdzony i bez aktywnych komunikatów), do sprawdzenia. Zachowana zgodność dawnych filtrów. Bez migracji bazy.
- TS/Vite, PHP lint i test przeglądarkowy poprawne: fraza, bliskość przycisku, automatyczne wyszukiwanie, dwa statusy, filtr ostrzeżeń, szerokość panelu na 650 px. Bez zapisów danych. Wyłącznie lokalnie.

## 2026-11-11 — Ręczne uruchamianie wyszukiwania
- Zmiana filtrów nie uruchamia zapytania; dopiero Szukaj/Enter (paginacja nadal pobiera wybraną stronę). Statusy mają wspólne TalentStatusDot, komunikaty wspólne MessageIcon i kolory wagi, bez uwag zielony check, do sprawdzenia zegar.
- TS/Vite oraz Playwright poprawne: zmiana dwóch statusów, komunikatu i grupy = zero zapytań; Szukaj = jedno poprawne zapytanie. Sprawdzono cztery kropki i pięć ikon. Lokalnie, bez zmian produkcji/bazy.

## 2026-11-11 — Widoki wyników wyszukiwania
- Lista/Kafelki z ikonami przy liczniku wyników; lista domyślna. Kafelki korzystają z LazyTalentCard jak biblioteka, obsługują otwarcie i zaznaczanie. Wybór widoku w stanie wyszukiwania, zachowany przy otwarciu talentu. Zmiana widoku nie odpytuje API i nie zmienia wyników.
- TS/Vite i Playwright poprawne: lista domyślna, oba przełączenia, zgodne ID wyników i tylko jedno zapytanie wyszukiwania. Lokalnie, bez wdrożenia.

## 2026-11-11 — Wcześniejsze pobieranie SET-ów
- Okno eksportu pobiera indeks talentów i listę SET-ów równolegle. Wejście do zapisanych SET-ów korzysta z pobranej listy; ponowienie zapytania tylko po błędzie. Zapis SET-u aktualizuje też listę w pamięci. Ponowne otwarcie okna pobiera aktualne dane.
- TS/Vite poprawne. Playwright: jedno zapytanie o SET-y, dwa wejścia do listy bez kolejnych zapytań. Lokalnie, bez wdrożenia i zmian danych.

## 2026-11-11 — Zbiorczy odczyt eksportu
- Podgląd używa POST talents/batch: jedna odpowiedź z talentami w kolejności SET-u i unikalnymi aktualnymi szablonami. Odczyt we wspólnym snapshotcie bazy, zbiorcze pobranie tekstów/raportów/szablonów zamiast odczytów na każdy talent. Wspólna serializacja z listą. Limit 5000 zgodny z SET-ami; brak talentu/szablonu blokuje całość. Uprawnienia jak pozostałe API, bez migracji.
- TS/Vite i PHP lint poprawne. Test API: 59 talentów w odwróconej kolejności, jeden szablon, zgodność treści/ustawień/walidacji/wersji z odczytem pojedynczym; odrzucenie brakującego kodu i duplikatów. Playwright: 28 talentów, jedno zapytanie zbiorcze i zero pojedynczych, kolejność, dwie strony, opcje ramki/ID i pobranie PDF, bez błędów JS. Skrypt w wtf_www/local-scripts/one-off/sets-20261111/batch-ui.cjs. Lokalnie, bez wdrożenia i bez zapisów danych.

## 2026-11-11 — Krótsza ścieżka eksportu
- Nazwa Eksportuj talenty, wyszukiwanie SET-u w jednej linii. Zaznaczenie i zapisany SET prowadzą bezpośrednio do podglądu; Edytuj SET / kolejność otwiera edycję na żądanie. Brakujące pozycje nadal kierują do edycji. Sam podgląd zaznaczenia nie oznacza niezapisanych zmian SET-u.
- Blok kart na każdej stronie A4 wyśrodkowany poziomo, z zachowaniem wyrównania kolumn, kolejności i rozmiarów; te same współrzędne w PDF.
- TS/Vite i Playwright poprawne: obie ścieżki bezpośrednie, dostęp do edycji, wyszukiwanie w jednej linii i równe marginesy poziome. Lokalnie, bez wdrożenia.

## 2026-11-11 — Komunikat generowania i edycja SET-ów
- W podglądzie usunięto nadrzędny komunikat busy nakładający się na pozycjonowany nagłówek; postęp PDF pozostaje na przycisku pobierania. Dostosowano wielkość nagłówka. Lista zapisanych SET-ów ma osobny przycisk Edytuj, nazwa nadal prowadzi do podglądu.
- TS/Vite i Playwright poprawne: bezpośrednia edycja zapisanego SET-u, przejście do eksportu i pobranie PDF bez dodatkowego komunikatu nad podglądem. Test poprawiono o oczekiwanie asynchronicznego odczytu SET-u. Lokalnie, bez wdrożenia i bez zapisów danych.

## 2026-11-11 — Przeciąganie talentów w SET-ach
- Uchwyt przy wierszu, własny ghost z nazwą/kodem, przygaszenie źródła i złota linia miejsca upuszczenia. Górna/dolna połowa wiersza wskazuje przed/za; korekta indeksu przy ruchu w dół, brak oznaczania zmiany przy upuszczeniu w tym samym miejscu. Sprzątanie ghosta i oznaczeń przy zakończeniu/anulowaniu.
- TS/Vite poprawne; test zdarzeń drag/drop w Playwright: ghost i wskaźnik, ruch w dół/górę, kolejność i anulowanie, bez zapisów DB. Lokalnie, bez wdrożenia.

## 2026-11-11 — Status modułów osobistych
- Moje postacie i Moje talenty: komunikat o braku implementacji na ekranach i kafelkach powitalnych. Na powitaniu oraz w obu modułach informacja, że częściowo zaimplementowana jest tylko sekcja Projektowanie. PL/EN. TS/Vite poprawne; lokalnie, bez wdrożenia.

## 2026-11-12 — Zapis szablonów tylko dla administratora
- Natywne manage_options kontroluje ke_can_manage_templates, bootstrap manageTemplates i zapisy/import szablonów w API. Twórca nadal odczytuje szablony; interfejs ukrywa Zapisz, Duplikuj, Nowy i import. Funkcje zapisu/duplikowania oraz Ctrl+S również respektują uprawnienie.
- TS/Vite i PHP lint poprawne. Test REST z tymczasowym filtrem uprawnień bez zmiany kont: odczyt twórcy 200, zapis/import 403, administrator przechodzi autoryzację (niepoprawne dane 400, bez zapisów). Playwright z podstawionym bootstrapem: kontrolki twórcy ukryte, Ctrl+S bez żądania; administrator widzi kontrolki. Lokalnie, bez wdrożenia.

## 2026-11-12 — Wdrożenie aktualnych poprawek
- Na wyraźne polecenie skompilowano i wdrożono aktualny kod PHP oraz dist wtyczki. Kopia poprzedniej wersji w .wtf-staging/klanarchia-code-20261112/before-plugin.tar.gz; paczka i skrypty w wtf_www/backups/klanarchia-editor/20261112/code-release/. Bez migracji/importu bazy, stare hashowane assety zachowane.
- Build/PHP lint poprawne, 44 pliki zgodne z lokalnymi hashami. Produkcja: wejście i ochrona anonimowego, lista SET-ów z Edytuj, podgląd i PDF; uprawnienia szablonów: twórca GET 200, PUT/import 403, administrator przechodzi autoryzację. Bez zapisów talentów; testowa sesja unieważniona. Wszystkie wcześniejsze lokalne poprawki obecne w tej paczce są teraz wdrożone.

## 2026-11-16 — Ustalenia kart postaci przeniesione do właściwego projektu

- Dodano Szablony kart postaci.md: zakres Projektowania, składanie szablonów z elementów i innych szablonów, bez osobnych edytorów elementów, 10 obszarów karty Soldatów i źródło PDF.
- Dodano Bazy aspektów i języków.md: edycja w aplikacji, nazwa jako identyfikator, rodzaje aspektów, znaczniki i przyszłe skanowanie talentów, kursywa języków. Nierozstrzygnięte nazwy menu, składnia języka i reguły PL/EN oznaczone jako otwarte.
- Dostosowano ustalenia do istniejącego API i bazy WordPressa, stylów, składu SVG/PDF, biblioteki i kolejności talentów. PROJEKT, projekt bazy i TODO uzupełnione. Funkcje opisane jako niewdrożone.
- Weryfikacja: odczyt instrukcji i dokumentacji projektu oraz porównanie treści z ustaleniami rozmowy. Zmiana wyłącznie dokumentacyjna; testów aplikacji nie uruchamiano. Bez kodu, migracji, zapisów bazy, wdrożenia i zmian starego repozytorium w tym zadaniu.
## 2026-11-16 — Bazy i pusty Słownik w menu

- W main.tsx dodano po Szablonach kart postaci pozycje Bazy i Słownik, ikony i etykiety PL/EN. Bazy otwierają podmenu Aspekty/Języki. Nowe widoki mają osobne hashe i respektują dostęp do Projektowania; aktywny aspekt/język wyróżnia również Bazy w głównym menu.
- Ekrany są puste, bez formularzy, API i zapisów danych. Talenty pozostają w obecnym miejscu. Podmenu zawija się na wąskim ekranie.
- Weryfikacja: build.bat — TypeScript i Vite poprawne. Testów przeglądarkowych nie uruchamiano. Dokumentacja stanu i TODO uaktualnione; bez wdrożenia online i bez zmian starego projektu.

## 2026-11-16 — Bez powtórzonego nagłówka baz

- Usunięto nagłówek Projektowanie / Bazy, Aspekty lub Języki nad podmenu baz. Nazwa obszaru pozostaje dostępna dla czytników ekranu. Inne widoki zachowują dotychczasowe nagłówki.
- Zmiana lokalna, bez zapisów danych i wdrożenia. Weryfikacja: build.bat (TypeScript i Vite) poprawny. Bez testu przeglądarkowego.

## 2026-11-16 — Lewa kolumna i wykrywanie aspektów talentów

- Dodano AspectLibrary z lewym panelem grup/frakcji i Wszystkie. Pierwsze wejście do Wszystkie oraz Wykryj odczytują aspekty z całej biblioteki, bez osobnego indeksu w bazie. Lista nazw, źródłowych talentów, wystąpień, wyszukiwanie i sortowanie. PL/EN, zwijane grupy, układ mobilny jak biblioteka talentów. Listy aspektów frakcji pozostają puste.
- Nowe chronione GET aspects/detect skanuje znaczniki w fabule i mechanice aktualnych talentów bez archiwalnych rekordów. Wyniki po dokładnych nazwach, bez automatycznego łączenia podobnych. Bez zapisów treści i migracji.
- Weryfikacja: build.bat (TypeScript/Vite), PHP lint, odczyt 466 lokalnych talentów dający 56 aspektów, sprawdzenie parsera i odmowy dostępu anonimowego poprawne. Pierwsze dwie próby WP-CLI wymagały poprawienia cytowania i sposobu przekazania skryptu; końcowy przebieg przeszedł. Nie wykonano testu przeglądarkowego. Dokumentacja/TODO zaktualizowane. Bez wdrożenia online i zmian starego projektu.
## 2026-11-16 — Poprawka układu lewej kolumny aspektów

- Po zgłoszeniu poziomo rozciągniętych pozycji zmieniono kontener boczny z nav na aside i jawnie ustawiono układ blokowy, rozciągnięcie w pionie oraz szerokość wierszy. Ogranicza to wpływ globalnych stylów nawigacji WordPressa. Podgrupy pozostają wcięte w lewej kolumnie.
- Weryfikacja: build.bat (TypeScript/Vite) poprawny. Bez testu przeglądarkowego. Zmiana lokalna, bez zapisów danych i wdrożenia.

## 2026-11-16 — Zwarta lista aspektów

- Zastąpiono wysokie bloki wierszami z nazwą i liczbą talentów. Talenty źródłowe są domyślnie schowane w natywnym details/summary; liczba wystąpień w podpowiedzi licznika. Zmniejszono odstępy i typografię.
- Weryfikacja: build.bat (TypeScript/Vite) poprawny; bez testu przeglądarkowego. Lokalnie, bez zmian danych i wdrożenia.

## 2026-11-16 — Szybki podgląd talentu z aspektów

- Kliki w nazwach talentów źródłowych otwierają TalentQuickPreview w natywnym dialogu. Odczyt przez istniejące readTalent, obecny TemplateThumbnail/talentPreviewTemplate oraz paletę; bez osobnego renderera. Dla brakującego EN odczyt PL jak lista źródeł. Stan ładowania i błędu, zamknięcie X/Escape/tłem, natywna obsługa fokusu.
- Weryfikacja: build.bat (TypeScript/Vite) i git diff --check poprawne. Bez testu przeglądarkowego. Bez zmian danych i wdrożenia online.
## 2026-11-16 — Baza aspektów frakcji i import PDF

- Odczytano wizualnie sekcje aspektów pierwszych czterech stron PDF. Zaimportowano 34 wpisy PL z zachowaniem nazw i kolejności (9/9/9/7); ostatni wpis Rytualistów zachowany po jednym checkboxie, razem z przecinkiem. Manifest Aspekty frakcji.md.
- Dodano jawny schemat dwóch tabel (wpisy i migawki historii), chronione GET/PUT i FactionAspects z dodawaniem/edycją/usuwaniem. Nazwa jako identyfikator, kontrola duplikatów, rewizji i transakcja. Identyfikator Hanzytów zgodny z modelem hanza. Bez automatycznych tłumaczeń i zmian talentów.
- Kopia przed migracją w wtf_www/backups/klanarchia-editor/20261116/before-faction-aspects/database.sql. WP-CLI w kontenerze WP nie miał mysqldump; następna próba ze stdin nie utworzyła pliku. Finalnie kopia z kontenera Percona przez sh -c poprawna; dopiero potem wykonano migrację i import.
- Weryfikacja: TypeScript/Vite build, PHP lint; odczyt wszystkich zapisanych nazw identyczny z manifestem, konflikt rewizji 409, odrzucenie duplikatów, zapis bez zmian bez nowego zdarzenia, odmowa anonimowego GET/PUT. Bez testu przeglądarkowego. Dokumentacja, PROJEKT i TODO zaktualizowane. Bez zmian starego projektu, produkcji i istniejących talentów.

## 2026-11-16 — Rozdzielenie aspektów Rytualistów

- Zgodnie z korektą użytkownika rozdzielono przystosowanie do mroku oraz święty gniew. Zapis lokalny z kontrolą rewizji i zdarzeniem historii; bez zmiany pierwotnego zdarzenia importu. Manifest i PROJEKT poprawione.
- Weryfikacja odczytu: Rytualiści 8, łącznie 35, brak dawnej połączonej nazwy. Bez zmiany kodu i wdrożenia.

## 2026-11-16 — Relacyjna baza języków świata gry

- Odczytano z PDF slang, narodnicki, żargon, splendor, gnoza, pismo glificzne i echomena. Wyrażenie język swojej frakcji zinterpretowano zgodnie z poleceniem użytkownika jako język własny odpowiedniej frakcji. Import 7 rekordów i 10 relacji, w tym 4 własne; źródło, strony i hash w historii.
- Dodano ke_factions z niezmienionymi kodami soldaci/mechanisci/hanza/rytualisci, ke_world_languages, ke_faction_languages i ke_world_language_events. Trzy klucze obce, jawna migracja world-languages-init, osobna wersja schematu 1. Nazwa jest kluczem rozpoznania treści/API; techniczne ID języka zachowuje relacje po zmianie nazwy. Bieżące powiązania w tabeli, JSON tylko w audycie. Dotychczasowy zapis talentów i aspektów bez migracji.
- LanguageLibrary: zwarta lista, kursywa nazw, wyszukiwanie, filtr frakcji, dodawanie/edycja nazwy/opisu/rodzaju i relacji oraz wycofywanie z historią bez zrywania relacji. Chronione API, transakcje i rewizja 409. Etykiety PL/EN, treść ze źródła PL bez automatycznych tłumaczeń.
- Przed migracją kopia lokalnej bazy w wtf_www/backups/klanarchia-editor/20261116/before-world-languages/database.sql. Dane PDF zgodne po odczycie: 7/4/10/4. Bez zmian produkcji i starego projektu.
- Weryfikacja: build.bat TypeScript/Vite, PHP lint, tests/world-languages-wp.php (CRUD na tymczasowym wpisie QA i sprzątanie, rename z zachowaniem ID i JOIN, duplikaty, nieznana frakcja, rewizja, rzeczywisty FK, archiwizacja i historia, idempotencja oraz anonimowy GET/POST/PUT/DELETE). Wszystko poprawne.
- Chrome z podstawionym API: lista, kursywa, filtr i wyszukiwanie, dodanie/edycja/wycofanie, desktop i mobile 375 px, brak poziomego przepełnienia i błędów JS. Zrzuty obejrzane. Pierwsze próby harnessu wymagały wspólnego originu/wyłączenia blokady localhost w odizolowanej sesji testowej, importu default ReactDOM i poprawienia selektora filtra. Końcowy przebieg przeszedł; nie zmieniono konfiguracji przeglądarki użytkownika.
- Uaktualniono Baza języków, Baza danych, PROJEKT, TODO i opis Baz. Oznaczenia języków w talentach i analiza zależności dotychczasowych obiektów pozostają osobnymi zadaniami. Bez wdrożenia online.

## 2026-11-16 — Usunięcie języka własnego frakcji

- Usunięto checkbox, dopiski listy, native z API oraz kolumnę is_native. Jawna migracja schematu 1 → 2 po kopii before-remove-native-language. Zwykłe relacje i audyt historyczny zachowane; nazw języków nie zmieniano. Dokumentacja poprawiona.
- Weryfikacja: PHP lint, testy WP-CLI CRUD/relacje/uprawnienia oraz TypeScript/Vite poprawne. Bez wdrożenia online.

## 2026-11-17 — Obszar roboczy wspólnej karty frakcji

- Jeden szablon z przełącznikiem frakcji, bez dziedziczenia i bez Dodaj szablon/element. Układ wspólny, stan w pamięci. Początkowe obiekty z kodu: tło, prosta ramka, nazwa i istniejące logo SVG. Bez fikcyjnych zasad gry i bez podłączania kolejnych bloków karty.
- CharacterCardWorkspace, model w character-card/model.ts i lokalny CSS. Dotychczasowe style kreatora i wspólna paleta. Canvas A4, lista warstw i obiektów, zaznaczenie, D&D poprawnie przeliczone przy zoomie, X/Y, blokady/widoczność, cofanie/ponawianie, dopasowanie strony. Uprawnienie manageTemplates zgodne z kreatorem talentów.
- Chrome z podstawioną paletą: 4 obiekty, przesunięcie skalowane, undo/redo, blokady, ten sam układ po zmianie frakcji, granice strony, widoczność, zoom/fit i zaznaczenie. Zrzut desktopu i telefonu obejrzany. W teście naprawiono migawkę historii (asynchroniczny updater używał zmienionego ref); po zrzucie mobile poprawiono jawne wiersze/kolumny i rozszerzono test o minimalną szerokość canvasu i brak nakładania paneli. Końcowy test poprawny, brak błędów JS.
- Pierwszy TypeScript/Vite build poprawny. Dokumentacja, PROJEKT i TODO uaktualnione. Brak zapisu układu do bazy, migracji, eksportu i wdrożenia online; istniejące dane i stary projekt bez zmian.

## 2026-11-17 — Jedno miejsce blokady i widoczności

- Usunięto powtórzone checkboxy blokady i widoczności z prawego panelu właściwości. Pozostają na lewej liście obiektów. Symbol kółka zastąpiono SVG oka i przekreślonego oka. Ramka wyjaśniona jako robocze obramowanie strony. Dokumentacja uaktualniona.
- Weryfikacja: TypeScript/Vite build poprawny. Bez testu przeglądarkowego; lokalnie, bez zmian danych i wdrożenia.

## 2026-11-17 — Wersjonowany zapis układu karty frakcji

- character-templates.php: wspólny stały szablon character_card w istniejących templates/template_versions; układ JSON i osobne relacje character_template_factions/character_template_colours z czterema FK. Chronione GET/PUT, walidacja geometrii/ID/typów/kolorów, kontrola rewizji i transakcja. Archiwizacja palety uwzględnia referencje kolorów kart.
- Jawna migracja po kopii w wtf_www/backups/klanarchia-editor/20261117/before-character-template-save/database.sql. Nie tworzy szablonu przy odczycie; pierwszy zapis tworzy jeden wspólny rekord. Nie zmieniono talentów ani starego projektu.
- UI odczytuje układ, zapisuje przyciskiem/Ctrl+S, pokazuje rewizję i stan zmian, blokuje równoczesną edycję podczas żądania, zachowuje szkic po błędzie/409. Wczytaj ponownie z potwierdzeniem, ostrzeżenie beforeunload. Frakcja i zoom pozostają stanem podglądu.
- Weryfikacja: PHP lint, test tests/character-template-wp.php na tymczasowym szablonie QA (sprzątnięty): zapis/odczyt/aktualizacja, historia, autor, 409, błędna geometria/duplikat/kolor, relacje i FK oraz uprawnienia. Poprawne. Chrome z podstawionym API: zapis przyciskiem i Ctrl+S, reload, wspólny układ frakcji, konflikt dwóch okien i błąd zachowujące szkic, ponowne wczytanie oraz readonly. Bez błędów JS, zrzut obejrzany. Poprawiono zależność efektu skrótu od stanu dirty przed końcowym testem.
- TypeScript/Vite poprawne przed końcową aktualizacją dokumentacji. Dokumenty PROJEKT, Baza danych, Szablony kart postaci, TODO i opis zapisu uaktualnione. Bez wdrożenia online; relacje do przyszłych elementów treści będą dodawane przy ich implementacji.
## 2026-11-17 — Dwie warstwy i kolejność obiektów

- Zgodnie z poleceniem użytkownika Tło zawiera tylko tło, a Warstwa nr 1 ramkę, nazwę i logo. Usunięto podział rodzajów na Elementy/Ramki. Dodano nagłówek Warstwy i strzałki góra/dół przy obiektach; lista od wierzchu, SVG od spodu, tło zawsze pod drugą warstwą. Zmiana kolejności pozostaje w warstwie i korzysta z historii oraz zapisu.
- Dokument JSON 2 z warstwami background/layer-1. Klient i serwer odczytują dokument 1, normalizując trzy dawne grupy do dwóch warstw; bez przepisywania historii i zmiany schematu tabel. Nowy zapis używa schema_version=2.
- TypeScript/Vite i PHP lint poprawne. Rozszerzony test WP-CLI na sprzątanym szablonie QA: zgodność starego formatu, zapis/odczyt kolejności i odrzucenie złych warstw oraz dotychczasowe testy relacji/rewizji/uprawnień — poprawne. Chrome z podstawionym API: dwie warstwy i poprawne przypisania, zgodna kolejność listy/SVG, zapis i reload, Cofnij/Ponów, szerokość mobilna; dotychczasowe przypadki zapisu/konfliktu/readonly również poprawne. Zrzut obejrzany. Bez błędów JS i wdrożenia online. Dokumentacja uaktualniona.
## 2026-11-17 — Globalne oko i blokada warstw

- Oko/kłódka w nagłówkach Tła i Warstwy nr 1. Efektywna widoczność to iloczyn widoczności warstwy i obiektu. Blokada warstwy wyłącza przeciąganie, strzałki klawiatury, pola pozycji/koloru, zmianę kolejności oraz indywidualne przełączniki. Własne flagi obiektów pozostają bez zmian.
- Dokument 3 z layerState; stare dokumenty 1/2 odczytywane z domyślnie widocznymi i odblokowanymi warstwami. Historia interfejsu przechowuje migawki obiektów i ustawień warstw razem. Zapis/rewizje i relacje bez zmian, brak migracji tabel i przepisywania historii.
- Weryfikacja: TypeScript/Vite, PHP lint i rozszerzony test WP-CLI na sprzątanym QA poprawne (stan warstw zachowany, flagi obiektów niezmienione, walidacja błędnego typu). Chrome z podstawionym API: ukrywanie warstwy i tła, przywrócenie z zachowaniem ukrytego logo, blokada ruchu myszą/klawiaturą i kolejności, Cofnij/Ponów, zapis i reload z blokadą, odblokowanie z zachowaniem własnych blokad. Poprzednie przypadki zapisu/409/sieci i mobile poprawne. Zrzut obejrzany, bez błędów JS. Dokumentacja zaktualizowana. Bez wdrożenia online.

## 2026-11-17 — Grupa Aspekty frakcji

- Dodano grupę na Warstwie nr 1, z ramką, nagłówkiem, trzema polami użyć i listą aspektów. Rozwijana hierarchia w panelu; grupa przesuwana razem, dzieci mają względne X/Y. Oko/blokada grupy obejmują zawartość bez zmiany flag dzieci. Kolejność w obrębie wspólnego rodzica. Lista pobierana z istniejącego API po kodzie frakcji/języku; wspólny skład SVG tekstu, oznaczenia i paleta.
- Dokument 4 i zgodny odczyt 1–3 z dodaniem startowej grupy bez przepisywania historii. Schemat character_templates 2: tabela sources z FK do szablonu. Kopia before-aspect-group/database.sql. W trakcie testu wykryto konwersję object_id do liczby przez WordPress; nowa pusta tabela poprawiona na object_key przed zakończeniem testów. Dane użytkownika nie były objęte tym testem.
- Weryfikacja: TypeScript/Vite oraz PHP lint poprawne. Rozszerzony test WP-CLI na sprzątanym szablonie QA: zapis/odczyt, rodzic i granice grupy, pozycje względne, źródło, wcześniejsze testy rewizji/relacji/uprawnień — poprawne. Chrome z podstawionym API: ruch grupy, ruch dziecka strzałką, zachowanie lokalnych pozycji, rozwijanie, blokada/oko grupy i warstwy, podmiana treści frakcji, brak przepełnienia istniejących list, zapis i reload, readonly i mobile — poprawne, bez błędów JS; zrzut obejrzany.
- Dokumentacja uaktualniona. Zmiana lokalna, bez wdrożenia produkcyjnego. Interakcje zaznaczeń gotowej postaci i eksport pozostają poza bieżącym etapem.


## 2026-11-17 — Stałe ID baz i grupa języków z zasobami

- Na polecenie użytkownika aspekty frakcji otrzymały stałe BIGINT ID, niezależną kolejność i active. Migracja schematu 1→2 po kopii before-stable-aspect-ids: zachowano wszystkie 35 nazw i pozycji, ponowienie zachowuje ID. Dodano FK do factions. Zapis aktualizuje po ID, usunięcie wycofuje rekord, historia nowych zapisów obejmuje ID. Formularz ma strzałki kolejności. Wykrywanie aspektów talentów bez zmian.
- Języki miały już wewnętrzne ID; udostępniono je w API i przełączono formularz/PUT/DELETE na ID. Zachowano dotychczasowe siedem rekordów i relacje; bez migracji języków.
- Dodano grupę Języki i zasoby: języki powiązane z frakcją, dwie ramki/nagłówki, Status, ikona kosztu, Żar i trzy pola. Wspólne style i skład SVG. Dokument 5 z odczytem 1–4, sources dla języków bez nowej tabeli. Wygląd roboczy, docelowo kompozycja bliska oryginałowi.
- PHP lint i TypeScript/Vite poprawne. Testy WP-CLI faction-aspects-wp, world-languages-wp oraz character-template-wp poprawne na sprzątanych danych QA: stałe ID, zmiany nazw/kolejności, relacje, archiwizacja/historia, walidacja/409 i zgodność dokumentu 4. Chrome z podstawionym API: edycja/reorder/dodawanie aspektów po ID, edycja i wycofanie języka po ID; grupa języków, dane po zmianie frakcji/nazwy, zapis/reload, blokady/oko, dotychczasowe aspekty i mobile — poprawne, bez błędów JS. Po wykryciu przepełnienia wierszy języków zwiększono wysokość i ponowiono test; zrzut obejrzany.
- Dokumentacja uaktualniona. Wszystko lokalnie, bez wdrożenia online i zmian starego projektu.


## 2026-11-17 — Domyślne zaznaczenia i Inne języki

- Lista języków ma defaultChecked=true i widoczne zaznaczenia. Dodano languages-other jako osobny obiekt tekstowego pola postaci z pustą wartością domyślną, podpisem i linią wpisu. Bez wpisów do bazy języków. Pozycja w wolnym miejscu obok nagłówka; istniejąca geometria zachowana.
- Dokument 6, 25 obiektów. Klient i PHP odczytują 1–5, dodając pole i flagę. Zapis waliduje fieldType/defaultValue/defaultChecked. Bez migracji tabel.
- TypeScript/Vite i PHP lint poprawne. Rozszerzony test WP-CLI: defaults, konwersja dokumentu 5, typ pola, zapis/odczyt i wcześniejsze regresje — poprawne. Chrome: zaznaczenia odpowiadają liczbie języków, pole ma definicję text, pozycja i metadane przetrwały zapis/reload; wcześniejsze testy grup, blokad i mobile także poprawne, brak błędów JS.
- Dokumentacja i TODO uaktualnione. Definicja przygotowana pod interaktywny PDF; eksport AcroForm oraz obsługa danych postaci pozostają do wdrożenia. Lokalnie, bez wdrożenia online.


## 2026-11-17 — Dziewięć talentów na karcie frakcji

- PDF stron 1–4 odczytany pdfjs; potwierdzono siatkę 3×3 i porównano istniejące rekordy frakcji. Wykorzystano 36 istniejących kodów, bez importu/zmiany treści. Nowa grupa z nagłówkiem i 9 polami, oddzielnie wybieranymi i przesuwanymi; domyślnie zwinięta w panelu.
- CardTalentSlot korzysta ze wspólnego TemplateThumbnail oraz talentPreviewTemplate. Dodano opcjonalną geometrię SVG do TemplateThumbnail; dotychczasowi klienci bez zmian. Aktualne szablony, style, symbole, użycia, heksy i treści, bez kodu wersji na karcie postaci. Przełącznik frakcji i PL/EN z fallbackiem do PL, ochrona przed spóźnioną odpowiedzią.
- Dokument 7, 36 obiektów, zgodny odczyt 1–6. Schemat character_templates 3, tabela character_template_talents z trzema FK i 36 uporządkowanymi relacjami. Migracja jawna po kopii before-character-talents/database.sql. Nowe zapisy tworzą relacje atomowo. Chroniony endpoint odczytuje dziewięć kodów; treści przez istniejący batch.
- PHP lint, TypeScript/Vite oraz rozszerzony test WP-CLI na sprzątanym QA poprawne: relacje wszystkich frakcji i kolejność, FK talentu, konwersja dokumentu 6 bez zmiany wcześniejszej geometrii, dotychczasowe testy zapisu/409/uprawnień. Chrome z rzeczywistymi danymi talentów i katalogu w podstawionym API: dziewięć kart każdej frakcji we właściwej kolejności, siatka, blokada/oko, zapis i odczyt grupy, wcześniejsze przypadki języków/aspektów i mobile — poprawne, brak błędów JS. Podgląd obejrzany; Soldaci bez przepełnienia tekstu.
- Dokumentacja i TODO zaktualizowane. Zmiana lokalna; bez wdrożenia online i bez zmian starego projektu.


## 2026-11-17 — Oddzielne grupy Języki i Zasoby

- Rozdzielono wspólną grupę na languages/resources. Osobne przesuwanie, kolejność, oko i blokada. ID dzieci i ich pozycje na stronie zachowane przez przeliczenie względem obwiedni grupy. Dawne flagi rodzica dziedziczone przez obie grupy, własne flagi dzieci zachowane.
- Dokument 8, 37 obiektów. PHP i TS obsługują odczyt 1–7 oraz zapis nowego układu; bez migracji tabel i zmian historii.
- Weryfikacja: TypeScript/Vite, PHP lint i rozszerzony test WP-CLI poprawne; porównano bezwzględne pozycje wszystkich dzieci po podziale starego układu z przesuniętym/ukrytym/zablokowanym rodzicem. Chrome: niezależne przesuwanie i ukrywanie obu grup, wcześniejsze przypadki zapisu, talentów, języków, aspektów i mobile poprawne. Bez błędów JS.
- Dokumentacja i TODO uaktualnione. Zmiana lokalna.


## 2026-11-17 — Spirala splugawienia i Owładnięcia

- Dodano dwie grupy na Warstwie nr 1. Spirala: siedem pól, opis i grafika SVG. Owładnięcia: trzy pola, Mroczny Instynkt, opis wyzwolenia i podpis według materiału użytkownika. Pola osobno wybierane, fieldType=checkbox/defaultChecked=false. Wspólna paleta i ikona Daru Ciemności, bez obliczeń zasad i obsługi stanu postaci.
- Dokument 9, 54 obiekty. TS/PHP walidują pola i dodają grupy przy odczycie wersji 1–8. Bez migracji tabel i naruszania starego układu.
- TypeScript/Vite, PHP lint i rozszerzony test WP-CLI poprawne: liczby pól, typ/defaulty, konwersja dokumentu 8 zachowująca wszystkie wcześniejsze obiekty oraz dotychczasowe regresje. Chrome: 7+3 pola, niezależne przesuwanie i widoczność, blokada dzieci, zapis/reload, wcześniejsze przypadki talentów/języków/aspektów/mobile — poprawne, brak błędów JS. Podgląd obejrzany; dopasowano grafikę spirali do granic obiektu.
- Dokumentacja i TODO zaktualizowane. Lokalnie, bez wdrożenia online.


## 2026-11-17 — Cztery puste Dary Ciemności

- Grupa dark-gifts: nagłówek i 4 puste pola w siatce 2×2. Bez przypisanych talentów i bez nowych treści. Wspólna paleta, przesuwanie grupy/dzieci, oko, blokada i zapis. Położenie robocze w wolnej górnej części strony.
- Dokument 10, 60 obiektów, zgodny odczyt 1–9 bez zmiany dotychczasowej geometrii. Bez migracji bazy.
- TypeScript/Vite, PHP lint i test WP-CLI poprawne: konwersja dokumentu 9, liczba/geometria pól i dotychczasowe regresje. Chrome: siatka 2×2, wybór dziecka, blokada i widoczność grupy, zapis/reload położenia oraz wcześniejsze testy pozostałych grup/mobile poprawne. Brak błędów JS.
- Dokumentacja i TODO uaktualnione. Lokalnie, bez wdrożenia online.


## 2026-11-17 — GS5F-YBRQ jako wzorzec pustych Darów

- Potwierdzono pustą treść, flagę gift=true i aktualny szablon istniejącego GS5F-YBRQ. Na wyraźne polecenie użyto kodu bez końcówki wersji. Cztery pola renderowane wspólnym CardTalentSlot/TemplateThumbnail zamiast prostokątów, bez wersji na grafice. Bez zmiany źródłowego talentu i dotychczasowej geometrii.
- Schemat tabel 4: character_template_gift_slots, 4 relacje template/object_key/talent_id, dwa FK. Jawna migracja po kopii before-empty-gift-binding/database.sql. Nowy chroniony GET mapy pól; deduplikacja kodów i pobranie jednego talentu dla czterech pól przez batch, fallback PL. Powiązanie live, bez talent_version_id. Dokument wyglądu nadal 10.
- PHP lint, TypeScript/Vite i rozszerzony test WP-CLI poprawne: cztery relacje do GS5F-YBRQ, brak końcówki wersji, pusty talent/flag gift, FK i dotychczasowe regresje. Chrome z rzeczywistym talentem/szablonem: 4 podglądy GS5F-YBRQ, brak kodów wersji i treści, siatka, zapis/reload, blokady i wcześniejsze grupy/mobile poprawne. Bez błędów JS; zrzut obejrzany.
- Dokumentacja/TODO zaktualizowane. Lokalnie, bez wdrożenia online.


## 2026-11-17 — Siatka Darów jak talenty

- Na polecenie użytkownika ustawiono 4 Dary w siatce 2×2 w rozmiarze talentów 182.42×101.76 pt, skokach 188.42/108 pt i Y=24 pt. Grupa 370.84×240 pt. Powiązanie GS5F-YBRQ i pozostałe grupy bez zmian.
- Dokument 11, odczyt 1–10 normalizuje stare małe pola i dopasowuje powiększoną grupę do granic strony. Bez migracji tabel i przepisywania historii.
- TypeScript/Vite i PHP lint poprawne. Test WP-CLI porównał rozmiary i odstępy Darów z talentami oraz niezmienione pozostałe grupy po konwersji; wcześniejsze regresje poprawne. Test Chrome porównuje rzeczywiste wymiary SVG i skoki siatki, zachowanie GS5F-YBRQ i wcześniejsze przypadki zapisu/blokad.
- Dokumentacja uaktualniona. Lokalnie, bez wdrożenia online.


## 2026-11-17 — Kompozycja całej karty A4

- Ułożono 60 istniejących obiektów: góra logo/nazwa, aspekty, języki i zasoby; środek 9 talentów; dół 4 Dary oraz spirala i Owładnięcia. Rozmiary kart talentów i Darów identyczne. Pole Inne języki pod listą. Zmieniono tylko geometrię, zachowując flagi/kolory/ID/relacje i treści.
- Dodano jedną mapę assets/faction-card-layout.json, używaną przez TS composeFactionCard i PHP ke_character_compose_layout. Fabryka stosuje mapę jako układ domyślny. Standardowy odczyt nie narzuca jej na ponownie edytowane zapisy. Bez nowego schematu dokumentu/tabel.
- Po kopii before-card-composition/database.sql jawnie zapisano układ w bazie, rewizja 6. Odczyt po zapisie porównany z przygotowanym dokumentem; relacje i historia zachowane.
- TypeScript/Vite i PHP lint poprawne. Test tests/faction-card-layout-wp.php: 60 obiektów, granice strony/rodziców, brak kolizji obwiedni bloków, zachowanie metadanych, rozmiary kart i idempotencja kompozycji — poprawne. Chrome z aktualnymi danymi bazy: 4 frakcje, 9 talentów + 4 GS5F-YBRQ, pełne listy języków/aspektów, brak przepełnień tekstu i błędów JS, brak kolizji grup, zapis/reload i mobile — poprawne. Zrzuty Soldatów i Mechanistów obejrzane.
- Dokumentacja/TODO uaktualnione. Praca lokalna, bez wdrożenia online.


## 2026-11-17 — Makieta z oprawą i miejscem na notatki

- Po uwadze użytkownika przygotowano wyłącznie osobną makietę do oceny, bez zmiany zapisanej kompozycji ani komponentów edytora. design/card-proposal: Preview.tsx, dane, HTML, PNG i PDF A4.
- Z oryginalnego PDF wyodrębniono gotowe ozdobniki i faktury; źródło bez zmian. Makieta ma postać/sztandar, pędzlowe nagłówki, realne 9 talentów i 4 GS5F-YBRQ, spiralę oraz Owładnięcia. Zapiski: około 189×30 mm i 5 linii. Karty 172×94.27 pt, tekst około 8.3 pt — do oceny na wydruku.
- Chrome: 13 kart, brak przepełnienia tekstu/błędów JS; po pierwszym podglądzie poprawiono mieszczącą się listę wszystkich 9 aspektów, kontrast nagłówków i linie notatek. Końcowe pole aspektów 89 pt w dostępnych 110 pt. Podgląd obejrzany. PDF sprawdzony pdfjs: jedna strona A4.
- Dokumentacja i TODO wskazują propozycję jako niewdrożoną. Nie wykonano zapisu do bazy ani wdrożenia online.


## 2026-11-17 — Poziomy pas ramek, zakaz skalowania talentów

- Użytkownik odrzucił makietę i ustalił zasadę: talenty/Dary w oryginalnym rozmiarze. CardTalentSlot używa template.page; pola i fabryki kart ustawione na 185.67×101.76 pt, rozstaw kolumn 186.805. Stara makieta oznaczona jako odrzucona; nie proponować jej pomniejszenia jako sposobu oszczędzania miejsca.
- Dodano CardPanelFrame (wspólny TemplateFrame) i CardUseBox (wspólne useFieldSource oraz hexMark). Zastąpiono proste ramki i ręczne checkboxy w trzech panelach. Wspólna paleta, wariant z szablonu talentu, kolor checkboxów z jego pól użyć. Dopasowano obrys ramek do granic, bez kolizji nieregularnych krawędzi.
- CardFlowChoices mierzy nazwy przez cardRuns/layoutCardText i składa kolejne wpisy w wierszach. Font 9 pt, checkboxy w wymiarze źródłowym; bez CSS foreignObject i bez pomniejszania. Zachowane ID i domyślnie zaznaczone języki, pole Inne języki pod listą.
- Geometria: trzy panele 300/145/106.28 pt, odstępy 4 pt, wysokość 78 pt i szerokość robocza 559.28 pt. Logo/nazwa nad pasem. ke_character_compose_header zachowuje pozostałe grupy. Jawny zapis po kopii before-compact-card-panels/database.sql, rewizja 8; bez zmiany schematów.
- TypeScript/Vite, PHP lint, tests/character-header-wp.php i dotychczasowy tests/character-template-wp.php poprawne. Chrome na rzeczywistych danych: aspekty Soldaci/Rytualiści 36 pt, Mechaniści/Hanzyci 48 pt, języki 12/24 pt; brak przepełnień, błędów JS i kolizji bloków. Wszystkie 13 SVG kart mają width/height identyczne z viewBox, brak skalowania wewnętrznego. Sprawdzono wspólne źródła ramek/checkboxów, zapis/reload i mobile. Podglądy design/header-panels; Soldaci i Mechaniści obejrzani.
- Dokumentacja i TODO zaktualizowane. Lokalnie, bez wdrożenia online. Dalsze upiększanie całej karty i rezerwa na notatki pozostają do pracy z użytkownikiem.

## 2026-11-18 — Rozdzielenie szablonu, karty wzorcowej i własnej karty

- Zapisano nową decyzję użytkownika w Model kart postaci.md: ogólny szablon z placeholderami/oprawą; osobny wewnętrzny edytor kart wzorcowych z przypisaniami treści i wartościami domyślnymi; własna karta użytkownika bez nadpisywania wzorca.
- Wzorzec można drukować, eksportować do zwykłego/interaktywnego PDF, wcześniej uzupełnić albo użyć jako podstawy własnego zapisu. Samo uzupełnienie do wyjścia nie tworzy automatycznie trwałej własnej karty.
- PROJEKT i dokument modułu wskazują nowy model jako obowiązujący, jeszcze niewdrożony. Dotychczasowy wspólny układ frakcji oznaczono jako prototyp do przebudowy. W opisie obecnego zapisu zachowano fakty o implementacji; wcześniejsze wpisy historyczne pozostały.
- TODO K-01/K-02/K-03 i U-03 oraz Zakres prac uaktualnione. Zachowano zasadę oryginalnego rozmiaru talentów i Darów, rezerwę na notatki/oprawę oraz stałe identyfikatory. Otwarte: typy placeholderów, zakres własnych zmian, propagacja aktualizacji i model zapisu/migracji.
- Zmiana wyłącznie dokumentacji. Bez zmian kodu, bazy, kontenerów i wdrożeń. Sprawdzono treść zapisanych sekcji i odnośniki lokalne; testy aplikacji nie są potrzebne dla tego zakresu.
## 2026-11-18 — Placeholder jako element interaktywny z ID

- Doprecyzowanie użytkownika: każdy element interaktywny jest placeholderem i musi mieć własne ID. Każdy checkbox Żaru to oddzielne pole; może mieć domyślne zaznaczenie. Nazwa klanu na karcie klanu jest przykładem placeholdera tekstowego.
- Poprawiono Model kart postaci, skrót w PROJEKT, Zakres prac i TODO. Odróżniono definicję interaktywnego pola, jego wartość i statyczną oprawę. Przypisania wartości po stałych ID; zmiana położenia/podpisu/wartości nie zmienia tożsamości.
- Tylko dokumentacja; kod i baza bez zmian. Sprawdzono zapis definicji, przykładów i stanu wdrożenia.

## 2026-11-18 — Grupa logiczna Żaru i docelowy Roll20

- Zapisano ustalenie o trzech checkboxach Żaru: grupa logiczna z własnym ID, indywidualne ID i stany checkboxów oraz liczba zaznaczeń 0–3. Odróżniono grupę logiczną od graficznej.
- Dopisano wymaganie docelowego eksportu kart zgodnych z Roll20. Format, technologia i mapowanie nie zostały wybrane. Zaktualizowano Model kart postaci, PROJEKT, Zakres prac i TODO; bez twierdzeń o istniejącej integracji.
- Tylko dokumentacja, bez zmian kodu i bazy. Sprawdzono obecność nowych ustaleń w dokumentach.

## 2026-11-18 — HTML, SVG i powtarzalny eksport PDF

- W Model kart postaci zapisano wymaganie jednakowego składu PDF niezależnie od przeglądarki, druk z gotowego PDF oraz ponowne wykorzystanie SVG w podręczniku.
- Oddzielono model danych, proponowany widok HTML/CSS i dostosowany eksport Roll20. Nie wybrano biblioteki, miejsca generowania ani migracji renderera. Najpierw ocena istniejącego eksportu talentów.
- Dopisano wymagania interaktywnego PDF, jawnych ograniczeń obsługi i weryfikacji zgodności; aktualizacja PROJEKT i TODO U-03. Bez kodu, bazy i kontenerów.
- Zweryfikowano zapis sekcji, odsyłaczy i zadania w dokumentacji. Testów aplikacji nie uruchamiano: zmiana dotyczy wyłącznie dokumentów.

## 2026-11-18 — Równoległy docelowy kreator szablonu karty

- Decyzja użytkownika: osobny docelowy kreator bazujący na edytorze szablonu talentu; stary działa równolegle do późniejszego usunięcia. Dodano widok #card-layouts; #character-templates zachowany.
- Nowy model character-layout: warstwy, grupy wizualne, grafiki, teksty, ramki, pola z ID i grupami logicznymi. Wygląd checkboxa oddzielny od ID grupy. Geometria, D&D, strzałki, wyrównywanie, wielokrotny wybór, blokady, widoczność, kolejność, zmiana warstwy, cofanie, zapis i biblioteka.
- API card-layouts i typ character_layout w istniejących tabelach/wersjach; kolory z FK. Bez relacji frakcji i migracji prototypu. Transakcje, rewizje, walidacja i uprawnienia. Test potwierdza brak zmian starego zapisu.
- Kopia bazy backups/20261118-before-card-layouts/database.sql. Pierwszy szablon ca7d0000-0000-4000-8000-000000000002, rewizja 1, kopia aktualnej geometrii prototypu rewizji 9. Kompozycja do dalszego projektowania. Oryginalne postacie, logo, spirala i symbole dostępne; kolor/krycie bez przerysowywania. Faktury jeszcze bez osobnego ustawienia.
- Wspólny PDF spłaszcza maski w granicach grafik zamiast całej strony. Statyczny podgląd A4 sprawdzony w Chrome; pozostałe przeglądarki i interaktywny PDF/Roll20 otwarte.
- Kontrole: TypeScript/Vite, PHP lint, tests/card-layouts-wp.php, Chrome (D&D, historia, grupy/warstwy, ID, zapis/reload, readonly, mobile), 9 talentów w wymiarach źródłowych, 7 pól spirali i 3 Żaru. PDF odczytany i wyrenderowany jako jedna A4, wynik obejrzany. 11 testów składu tekstu poprawnych.
- Dokumentacja modelu, nowego kreatora, PROJEKT, TODO i bazy uaktualniona. Tylko lokalnie, bez wdrożenia online.

## 2026-11-18 — Przezroczysty eksport layoutu do Photoshopa

- Dodano Eksport PNG w nowym kreatorze: 300 ppi z metadanymi pHYs, pełny format strony, bez warstwy Tło i obiektów background. Pozostałe wypełnienia zachowane.
- Obrysy placeholderów można dołączyć niezależnie od przełącznika na planszy. Zaznaczenia i uchwyty zawsze pomijane. Obrazy osadzane w SVG przed rasteryzacją; wspólny skład tekstu, oczekiwanie na gotowość, limit 40 MP. Eksport nie zmienia dokumentu ani bazy.
- Weryfikacja Chrome: dwa rzeczywiste PNG 2480×3508, kanał alfa i widoczna grafika, pojedyncze pHYs 11811/11811 z poprawnym CRC, różne wyniki z obrysami/bez przy wyłączonych obrysach na planszy. Wynik obejrzano. TypeScript/Vite poprawne.
- Dokumentacja opisuje workflow Photoshop i ograniczenia: wypełnienia kart pozostają, dowolny import gotowego tła jeszcze do dodania. Stary kreator i dane bez zmian; tylko lokalnie.


## 2026-11-28 — Gotowe tło i placeholdery

- Decyzja użytkownika: gotowy plik graficzny jako tło, wyłącznie interaktywne placeholdery ze stałymi ID na wierzchu. Rezygnacja ze składania oprawy z komponentów w edytorze.
- Zaktualizowano PROJEKT, Model kart postaci, Kreator szablonu karty postaci i TODO. Zachowano podział szablon/wzorzec/własna karta. Wcześniejszy kreator oznaczono jako prototyp.
- Sprawdzono obecność decyzji w dokumentach. Bez testów aplikacji (tylko dokumentacja), zmian kodu/bazy, starego projektu i wdrożenia. Import/format tła, eksport i migracja do dopracowania.


## 2026-11-28 — Ikona oka

- Dodano design/assets/oko-skutek.svg: wektorową interpretację oka z wygenerowanej propozycji, bez pól i łącznika. Przezroczyste tło, kolor currentColor, viewBox 256×256.
- Sprawdzono poprawność XML. Bez podłączenia do aplikacji i zmian bazy.


## 2026-11-28 — Kontur K10

- Dodano design/assets/k10-krawedzie.svg: same widoczne krawędzie kości, bez cyfr i wypełnienia, kolor currentColor. Sprawdzono poprawność XML. Bez zmian aplikacji i bazy.

## 2026-11-29 — Aktualna dokumentacja kart postaci

- Na polecenie użytkownika usunięto stare założenia i opisy kompozycji kart z dokumentów roboczych, PROJEKT, TODO i projektu bazy. Zapisano trzy narzędzia: szablon każdej karty z gotowym tłem i placeholderami powiązanymi z bazą, kreator globalnej karty dla uprawnionych, edytor kopii klienta.
- Pozostawiono krótką inwentaryzację istniejących danych do późniejszego czyszczenia oraz wcześniejsze wpisy tego dziennika jako historię, nie aktualne wymagania. Bazy aspektów i języków zachowane.
- Zmiana tylko dokumentacji; kod i baza bez zmian, niczego nie skasowano. Zweryfikowano aktualne dokumenty i odnośniki. Testów aplikacji nie uruchamiano.

## 2026-11-29 — Placeholdery talentów i modyfikacje kopii

- Doprecyzowano wyjątek talentów: nie są częścią tła; szablon zawiera miejsca, konkretne talenty wstawiamy w kreatorze karty. Klient może wstawiać, zamieniać i modyfikować talenty w swojej kopii oraz obsługiwać ich pola interaktywne. Własny edytor talentów klienta to późniejszy etap.
- Zaktualizowano Model kart postaci, Kreator szablonu karty postaci, PROJEKT i TODO. Sprawdzono zapis ustaleń; tylko dokumentacja, bez testów aplikacji, zmian kodu i bazy.

## 2026-11-29 — Mechaniczne znaczenie pól i Roll20

- Potwierdzono docelowe karty Roll20. Pola reprezentują mechanikę niezależnie od grafiki: stałe ID, znaczenie, typ wartości, powiązania i grupy; dotyczy to także pól talentów. Mapowanie i format integracji do ustalenia, bez dopisywania automatycznych reguł.
- Zaktualizowano Model kart postaci, PROJEKT i TODO. Sprawdzono zapis; tylko dokumentacja, bez zmian kodu i bazy oraz testów aplikacji.

## 2026-11-29 — Etapy 1–3 nowego kreatora szablonów

- Uaktualniono model: jeden kreator, 4 szablony frakcji i 1 archetypów. Własne pozycje/powiązania pól, wspólne znaczenie mechaniczne. Logo i detale archetypów to przyszły kreator karty.
- Kopia bazy i kodu w backups/20261129-before-card-reset*. Usunięto 2 stare szablony, 10 wersji, 5 tabel relacji i opcję schematu; oba moduły, ich API oraz testy wycofanych funkcji. Odrzucona makieta archiwalna przeniesiona do backups/20261129-card-proposal, nowe ozdobniki zachowane. Raport liczb/sum w backups/20261129-card-cleanup-report.json.
- Nowy SheetTemplateCreator: lista/miniatury, tworzenie, nazwa/typ/frakcja, upload PNG/JPG/WebP do Mediów, pionowa A4 z dopasowaniem bez deformacji, zoom, zapis/odczyt i konflikt 409. Nowy typ sheet_template w wspólnych tabelach, bez nowej tabeli. Nie dodano placeholderów, kreatora wzorców ani części klienta.
- Walidacja: build TypeScript/Vite i PHP lint poprawne; 11 testów składu tekstu i tests/sheet-templates-wp.php poprawne. Chrome z rzeczywistym WP: upload/zapis/reload, archetyp, zoom, konflikt, mobile 390 px i odrzucenie fałszywego obrazu; brak błędów JS, zrzuty obejrzane.
- Pierwszy test WP-CLI utworzył nowy katalog uploads/2026/11 jako root; po błędzie uploadu przeglądarkowego ustawiono właściciela samego katalogu na www-data i test powtórzono poprawnie.
- Dane QA usunięte, tymczasowa sesja unieważniona. Końcowe sumy wszystkich zachowanych tabel edytora i opcji ke identyczne z bazą sprzed czyszczenia: m.in. 467 talentów, 35 aspektów, 7 języków, 2 szablony talentów/48 wersji. Tylko lokalnie; stary projekt referencyjny i produkcja bez zmian.

## 2026-11-29 — Neutralny szablon i warstwy grafik

- Na polecenie użytkownika usunięto wybór frakcji/archetypu z kreatora i nowego dokumentu; te dane należą do przyszłego kreatora karty. Plan liczby przygotowanych układów nie jest typem ani obowiązkowym polem szablonu.
- Dodano nakładanie wielu grafik: nazwy, kolejność, widoczność, blokada, krycie, pozycja, proporcjonalny rozmiar, przeciąganie, strzałki, dopasowanie, wymiana/usuwanie, Cofnij/Ponów oraz złożona miniatura. Bez generowania oprawy z ramek i napisów.
- Dokument 2: layers zamiast backgroundId/type/faction, bez nowych tabel i bez masowego przepisywania danych. Odczyt dokumentu 1 tworzy pojedynczą warstwę z zachowanym dopasowaniem; historia pozostaje niezmieniona. Kopia kodu/dokumentów sprzed zmiany: backups/20261129-before-sheet-layers-code.tar.
- TypeScript/Vite i PHP lint poprawne. Rozszerzony tests/sheet-templates-wp.php: geometria/kolejność/stany, walidacja, konflikty i uprawnienia, odczyt starej zapisanej wersji i ponowny zapis bez zmiany historii — poprawne. Chrome na rzeczywistym WP: 2 grafiki z alfa, kolejność, widoczność/blokada, wymiary/krycie, D&D i cofanie/ponawianie, zapis/reload, usunięcie/odtworzenie, zoom i mobile — poprawne; brak błędów JS. Zrzuty desktop/mobile obejrzane.
- Dane QA i sesja testowa usunięte. Zaktualizowano Model, PROJEKT, zakres, TODO i dokumentację zapisu/kreatora. Bazy treści i inne moduły bez zmian. Tylko lokalnie, bez wdrożenia online.

## 2026-11-29 — Warstwa jako pojemnik, komponenty i nazwa

- Poprawiono model według użytkownika: jedna warstwa mieści grafiki i pola. Góra: nazwa z ołówkiem i menu Dodaj komponent; lewa: drzewo warstw/komponentów; środek: plansza; prawa: właściwości zaznaczenia. Usunięto rozbudowane opisy importu z interfejsu. Wymagana nazwa w oknie przed utworzeniem, edycja ołówkiem.
- Dodano komponenty: grafika, Żar (3 ID pól i grupa), checkbox, tekst, miejsce na talent, aspekt i język z wyborem istniejącego rekordu. Przenoszenie między warstwami, kolejność, blokady/widoczność rodziców, geometria, cofanie i zapis. Bez stanów postaci i bez zmiany baz treści.
- Dokument 3: layers i components osobno. Konwersja odczytu dokumentów 1/2 zachowuje obrazy, geometrię i historię; nowa wersja powstaje dopiero przy zapisie. Kopia poprzedniego kodu/dokumentacji w backups/20261129-before-component-workspace.tar. Bez nowych tabel i opcji.
- PHP/API: mieszane komponenty, ID/źródła, walidacja, przenoszenie/kolejność/stany, konflikty, prawa i konwersja starych zapisów — poprawne. Chrome: wymagana nazwa/rename, menu, 2 grafiki i 6 rodzajów pól na warstwach, drag/undo, powiązania baz, przenoszenie, dziedziczenie blokady/widoczności, zapis/reload i stabilne ID, mobile — poprawne. Brak błędów JS. Zrzuty desktop/mobile sprawdzone.
- Dokumentacja uaktualniona. Tylko lokalnie, bez wdrożenia online.

## 2026-11-29 — Pasek zapisu i proste drzewko

- Usunięto przycisk Szablony. Status zapisanych/niezapisanych zmian przeniesiono bezpośrednio obok Zapisz; niezapisany stan i przycisk są czerwone. Usunięto osobny pas komunikatu po zapisie.
- Dodaj komponent przeniesiono nad warstwy do lewej kolumny. Warstwy mają płaskie drzewko z wcięciami i gałęziami zamiast ramek bloków; zwijanie i wybór zachowane.
- Build TypeScript/Vite i Chrome poprawne: położenie menu, brak przycisku powrotu, czerwony stan brudny i powrót po zapisie, status przy przycisku, drzewko/zwijanie oraz mobile bez przepełnienia. Brak błędów JS; zrzut sprawdzony. Bez zmian zapisu w bazie i backendu. Tylko lokalnie.

## 2026-11-29 — Docelowy katalog zasobów kreatora

- Ustalono osobny katalog grafik poza publicznym WWW, niewidoczny w Mediach WP Admin. Pliki udostępniane uprawnionym użytkownikom kreatora przez endpoint sprawdzający sesję i prawa, bez publicznego cache. Nie dodajemy osobnego mechanizmu blokady usuwania używanych plików.
- Zapisano decyzję w PROJEKT, dokumentacji kreatora i TODO K-09. Aktualny import załączników WP pozostaje bez zmian; przeniesienie zasobów i autoryzowane pobieranie są do wdrożenia. Zweryfikowano zapis ustalenia; bez testów aplikacji, zmian kodu, plików grafik i bazy.

## 2026-11-29 — Prywatny magazyn grafik kreatora

- Wdrożono sheet-assets.php: upload poza publicznym WWW, metadane w sheet_assets, UUID, oryginalne bajty/wymiary/SHA-256, bez załączników Mediów. Autoryzowany GET sheet-assets/{uuid}, sesja/nonce/prawa i no-store. Frontend pobiera Blob z nonce i zwalnia Object URL. Format importu nadal PNG/JPG/WebP.
- Dokument 4 wskazuje UUID zasobu. Starsze struktury odczytywane bez przepisywania historii; numeryczne ID wymagają mapowania legacy_attachment_id, bez publicznego fallbacku. Audyt przed zmianą: 0 wersji szablonów/0 grafik do przeniesienia. Kopie SQL i kodu w backups/20261129-before-private-assets*.
- Dodano prywatny trwały wolumen i konfigurację katalogu. Jawnie uruchomiono ke sheet-assets-init w DEV; start-dev ustawia prawa katalogu, migrate-db zawiera inicjalizację. Nie zmieniano produkcji ani starego projektu.
- Build i PHP lint poprawne. Testy sheet-templates-wp i sheet-assets-wp poprawne: zapis/konwersje/prawa, poza WWW, zgodne bajty, brak Mediów, brak publicznego cache, walidacja. Chrome: oryginał 3000×4200 bez zmiany SHA, autoryzowany odczyt, Blob/podgląd/reload, brak wpisu Mediów, anonimowy i bezpośredni URL odrzucone; brak błędów JS, zrzut obejrzany. Dane QA i sesja usunięte. Dokumentacja uaktualniona.


## 2026-11-29 — Okno biblioteki grafik

- Dodaj komponent → Grafika i Zmień grafikę otwierają wspólną prywatną bibliotekę: miniatury, nazwy/wymiary, wyszukiwanie, kolejne strony, dodanie pliku i zatwierdzenie wyboru. Ponowne użycie bez ponownego uploadu; anulowanie nie zmienia szablonu. Wgrany plik pozostaje zasobem biblioteki.
- Dodano chroniony GET sheet-assets z search/page i nazwą pliku w metadanych; bez nowych tabel. Podglądy używają wspólnego PrivateSheetImage i autoryzowanych Blobów. Dokumentacja uaktualniona.
- Build TypeScript/Vite i PHP lint poprawne. Test WP: lista/wyszukiwanie, prawa, oryginalne bajty, brak Mediów i cache — poprawne. Chrome: upload, wyszukiwanie/zero wyników, ponowne użycie bez uploadu, podmiana, anulowanie, zapis/reload, oryginalne 3000×4200, odmowa anonimowym i brak błędów JS — poprawne. Sprawdzono układ mobilny; przyciski pod listą pozostają widoczne. Tylko lokalnie, bez wdrożenia online.


## 2026-11-29 — Szerszy panel i prowadnice

- Lewa kolumna poszerzona z 250 do 290 px (w układzie dwukolumnowym 270 px). Na planszy pomocniczy margines 10 mm i osie środka strony, nad grafikami, bez przechwytywania kliknięć. Przycisk Prowadnice włącza/wyłącza nakładkę. Bez zapisu prowadnic w szablonie, miniaturach i wydruku.
- Weryfikacja: kompilacja TypeScript/Vite poprawna. Zgodnie z ustaleniem ograniczono testy podczas prac nad układem; bez pełnej regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Konfiguracja marginesów i prowadnic

- Obok Prowadnice dodano Konfiguruj: prawy panel z osobną sekcją marginesów (lewy, górny, mm) oraz listą właściwych prowadnic. Dodawanie, usuwanie, wybór pionowa/pozioma i pozycja od lewej/od góry w mm. Dotychczasowe osie środka są edytowalnymi prowadnicami. Kliknięcie komponentu wraca do jego właściwości.
- Marginesy i prowadnice są pomocą widoku w bieżącej sesji edytora, bez zapisu w dokumencie i bez wydruku. Konfiguracja nie zmienia pozycji komponentów.
- Weryfikacja ograniczona do poprawnej kompilacji TypeScript/Vite. Bez regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Zwarty panel Layout

- Usunięto przełącznik Prowadnice z paska planszy; Konfiguruj przemianowano na Layout. Prawa kolumna poszerzona z 230 do 310 px. Panel zawiera osobne marginesy oraz przyciski Schowaj/Pokaż prowadnice i Usuń prowadnice. Ukrywanie/usuwanie prowadnic nie usuwa marginesów.
- Prowadnice rozdzielono na poziome i pionowe. Każda grupa ma + Dodaj; pojedynczy zwarty wiersz zawiera tylko pozycję w mm, Schowaj/Pokaż i Usuń. Bez listy wyboru kierunku przy każdej pozycji. Nadal ustawienia bieżącej sesji widoku.
- Weryfikacja: TypeScript/Vite poprawne. Bez pełnej regresji, testów bazy i wdrożenia online.


## 2026-11-29 — Proporcje grafiki

- Między szerokością i wysokością grafiki dodano przełącznik łańcucha (aria-pressed). Domyślnie połączone; rozłączenie umożliwia zmianę każdego wymiaru niezależnie. Tryb pamiętany dla komponentu w sesji; ponowne połączenie bazuje na bieżących proporcjach. Bez zmian modelu/bazy.
- Podgląd planszy i miniatury wypełniają zapisane wymiary obrazu (object-fit: fill), także przy skalowaniu nieproporcjonalnym. Wybór w bibliotece pozostaje proporcjonalny.
- TypeScript/Vite poprawne. Zgodnie z ustaleniem bez pełnej regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Cztery niezależne marginesy

- Poprawiono panel Layout: lewy, prawy, górny i dolny margines edytowane osobno w mm, w zwartej siatce dwóch kolumn. Domyślnie po 10 mm; prawy i dolny mierzone od odpowiedniej krawędzi strony. Na planszy cztery linie niezależne od przełącznika prowadnic. Nadal ustawienia sesji.
- TypeScript/Vite poprawne. Bez pełnej regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Przeciąganie i blokada prowadnic

- Prowadnice pionowe i poziome można chwytać na planszy i przeciągać w odpowiedniej osi; położenie w mm aktualizuje się w panelu Layout. Obliczenia uwzględniają aktualny rozmiar planszy/zoom, zachowują punkt chwytu i ograniczają pozycję do strony A4. Pointer capture utrzymuje przeciąganie poza linią.
- Dodano kłódkę przy każdej prowadnicy. Blokada wyłącza przeciąganie i pole pozycji; odblokowanie przywraca edycję. Ukrywanie i usuwanie nadal dostępne. Zablokowane linie mają stonowany kolor. Marginesy bez zmian, nadal ustawienia sesji.
- TypeScript/Vite poprawne; bez pełnej regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Boks Roll20 i amber

- Znaczenie przemianowano na Identyfikator słowny i zamknięto z ID pola/grupy w boksie Roll20. Żar ma semanticKey=amber. Typ komponentu i stałe ID mechaniczne pozostają bez zmian.
- Backend akceptuje dawny heat i normalizuje go do amber przy odczycie/zapisie, bez masowej zmiany danych i historii. Nowe komponenty od razu używają amber.
- TypeScript/Vite poprawne; test zapisu szablonów WP obejmujący starsze dokumenty i uprawnienia poprawny. Bez pełnej regresji przeglądarkowej. Tylko lokalnie.


## 2026-11-29 — Ikony akcji komponentów

- W lewym drzewku każdy komponent ma osobne ikony: wyżej, niżej, kosz, widoczność i blokada. Przyciski nie są zagnieżdżone w przycisku zaznaczenia. Kolejność respektuje granice warstwy; blokady i uprawnienia zachowane.
- Z dołu prawego panelu usunięto tekstowe akcje komponentu. Kosz jest przy nagłówku Komponent. Oba kosze korzystają ze wspólnego potwierdzenia zawierającego nazwę komponentu. Operację nadal można cofnąć. Akcje warstw bez zmian.
- TypeScript/Vite poprawne. Bez pełnej regresji i testów bazy. Tylko lokalnie.


## 2026-11-29 — Żar: trzy osobne checkboxy

- Poszerzono kolumny do 330/350 px. Żar ma trzy osobne elementy na planszy i w miniaturze, z niezależną pozycją i wymiarami. Wybór myszą lub Żar 1/2/3; przeciąganie, strzałki, pola X/Y i rozmiar dotyczą tylko wskazanego checkboxa. Cofanie zachowane.
- Roll20 pokazuje wybrany amber_1/amber_2/amber_3, jego stały fieldIds[index] i ID wspólnej grupy. Nie zmieniono UUID. Model rozszerzono o heatPositions; backend waliduje trzy pozycje/wymiary i odtwarza starszą geometrię bez przepisywania historii.
- TypeScript/Vite i test WP zapisu/konwersji poprawne. Jeden ukierunkowany test Chrome: niezależny drag, rozmiar i X, niezmienione sąsiednie checkboxy, trzy różne ID, zapis/reload — poprawny, bez błędów JS. Dane QA i sesja usunięte. Bez pełnej regresji. Tylko lokalnie.


## 2026-11-29 — Korekta ember

- Poprawiono identyfikator Żaru na ember oraz oznaczenia checkboxów ember_1/ember_2/ember_3. Backend normalizuje dawne heat i błędne amber do ember; UUID i historia bez zmian. Aktualna dokumentacja poprawiona, historyczne wpisy zachowane.
- Kompilacja TypeScript/Vite i test WP zapisu szablonów poprawne. Tylko lokalnie.


## 2026-11-29 — Przełącznik proporcji komponentów

- Łańcuch wymiarów dostępny dla wszystkich skalowalnych komponentów, także checkboxów Żaru. Tryb dla Żaru pamiętany osobno dla każdego z trzech pól. Połączenie zachowuje aktualny stosunek wymiarów; rozłączenie pozwala zmieniać szerokość/wysokość niezależnie. Miejsce na talent nadal ma stały rozmiar.
- Zgodnie z zawężeniem użytkownika bez wyrównywania i wielokrotnego zaznaczenia. TypeScript/Vite poprawne; bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Wspólne przesuwanie i grupy układu

- Dodano wielokrotny wybór Shift/Ctrl/Cmd + klik na planszy/drzewku, wspólne przeciąganie/strzałki i wyczyszczenie kliknięciem pustej planszy. Checkboxy Żaru są niezależnymi obiektami zaznaczenia. Przesunięcie całego wyboru stanowi jeden krok Cofnij/Ponów, zachowuje odstępy i respektuje blokady.
- Zgrupuj/Rozgrupuj w prawym panelu. Grupa układu visualGroup zapisywana przy komponentach lub konkretnych heatPositions. Backend waliduje i zachowuje to opcjonalne pole; bez nowych tabel i bez zmiany mechanicznych ID/grup. Klik na członku grupy wybiera wszystkich jej członków.
- TypeScript/Vite i dotychczasowy test WP poprawne. Jeden ukierunkowany test Chrome: Shift wybiera 3 checkboxy Żaru i zwykły checkbox, wspólny drag/undo/redo, zapis/reload grupy, rozgrupowanie i niezmienione UUID — poprawny, bez błędów JS. Sesja i dane QA usunięte. Bez pełnej regresji i bez wdrożenia online.


## 2026-11-29 — Szablon bez identyfikatorów Roll20

- Żar pozostaje polem z trzema checkboxami. Wycofano dodawanie samodzielnego Checkboxa. Zachowano odczyt wcześniejszych dokumentów bez usuwania elementów i historii.
- Usunięto boks Roll20 i nadawanie/zapis semanticKey. Rodzaj pola wynika z kind; identyfikatory i powiązania Roll20 będą nadawane dopiero w edytorze karty. Wewnętrzne UUID elementów/checkboxów nadal służą stabilnej identyfikacji szablonu.
- TypeScript/Vite oraz test WP zapisu i zgodności starszych dokumentów poprawne. Bez pełnej regresji i bez wdrożenia online. Prace nad drzewem grup zatrzymane na poprzednią prośbę użytkownika.


## 2026-11-29 — Globalne grupowanie i drzewko grup

- Przeniesiono Zgrupuj/Rozgrupuj z inspektora komponentu na wspólny pasek planszy z licznikiem zaznaczenia. Funkcja niezależna od kind: aspekty, tekst, grafiki, miejsca na talenty, języki i checkboxy Żaru. Model visualGroup wspólny, bez zmiany bazy.
- Lewy panel pokazuje rozwijane grupy układu, liczbę członków i wybór całej grupy. Członkowie pozostają pod właściwymi warstwami, a Żar ma podpozycje checkboxów. Zachowano ikony akcji komponentów.
- TypeScript/Vite poprawne. Ukierunkowany Chrome: grupa aspektu i tekstu, wspólne akcje na pasku, drzewko/zwijanie/wybór, przesuwanie, zapis/reload i rozgrupowanie — poprawne; brak błędów JS. QA i sesja usunięte. Bez pełnej regresji i bez wdrożenia online.


## 2026-11-29 — Jednoznaczny wybór całej grupy

- Kliknięcie nazwy grupy w drzewku wybiera bezpośrednio wszystkich członków po visualGroup, także z innych warstw. Nagłówek ma stan zaznaczenia (aria-pressed i podświetlenie). Na planszy wspólna ramka obejmuje zaznaczone obiekty, bez przechwytywania myszy i bez wydruku.
- TypeScript/Vite poprawne. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Checkboxy zaznaczenia w drzewku

- Zastąpiono ikonki rodzaju komponentu checkboxami zaznaczenia. Grupy mają checkbox wszystkich członków, komponent Żar checkbox wszystkich swoich pól, a podpozycje osobne checkboxy. Zaznaczanie sumuje się bez Shifta, odznaczanie usuwa odpowiednie elementy z wyboru. Stan częściowy (indeterminate) pokazuje niepełny wybór grupy/komponentu. Ikony akcji pozostają.
- TypeScript/Vite poprawne; bez pełnej regresji i bez zmian bazy. Tylko lokalnie.


## 2026-11-29 — Dodawanie miejsc na talenty w układzie

- Wybranie Miejsce na talent otwiera okno przed dodaniem: liczba talentów, liczba wierszy i kolumn (domyślnie 4 / 2 / 2). Walidacja dodatnich liczb całkowitych, pojemności układu i limitu komponentów. Anulowanie bez zmian.
- Potwierdzenie dodaje wskazaną liczbę osobnych placeholderów wierszami na aktywnej warstwie, z odstępem 8 pt i stałym rozmiarem talentu. Osobne UUID, wspólne początkowe zaznaczenie; jeden krok Cofnij/Ponów. Bez automatycznej grupy i bez wyboru treści talentów.
- TypeScript/Vite poprawne. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Domyślne 9 talentów, pojedynczy i grupa

- Domyślne 9 miejsc na talenty w układzie 3 × 3. Dodano opcję Pojedynczy talent bez ustawiania liczby wierszy/kolumn; liczba 1 w trybie układu również ich nie wymaga. Więcej niż jedno miejsce dostaje wspólny visualGroup; pojedyncze bez grupy. Skorygowano początek układu, aby 3 kolumny mieściły się na A4 bez przycinania.
- TypeScript/Vite poprawne. Jeden krótki test Chrome: domyślne wartości, 9 miejsc/grupa, pojedynczy z opcji oraz z liczby 1 bez pól układu i bez grupy, cofanie — poprawne, bez błędów JS. Sesja QA usunięta. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Mniejsze odstępy talentów

- Odstęp między nowymi miejscami na talenty zmniejszono z 8 do 2 pt w obu osiach; dopasowanie początku układu i walidacja korzystają z nowego rozstawu. Istniejących układów nie zmieniano.
- TypeScript/Vite poprawne. Funkcja dotycząca całej grupy wymaga doprecyzowania niejasnej wiadomości użytkownika (ukrywanie/skalowanie/przesuwanie). Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Usuwanie całej grupy

- Użytkownik doprecyzował: chodzi o skasowanie. Kosz przy grupie w drzewku i na globalnym pasku usuwa wszystkie jej komponenty po potwierdzeniu, z jednym krokiem cofania. Blokady i uprawnienia respektowane. Jeśli grupa zawiera fragment Żaru, potwierdzenie jawnie mówi o usunięciu całego trzyczęściowego pola. Pliki biblioteki nieusuwane.
- TypeScript/Vite poprawne. Jeden krótki test Chrome: anulowanie zachowuje grupę, potwierdzenie usuwa 9 talentów, cofnięcie przywraca grupę i elementy — poprawny, bez błędów JS. QA/sesja usunięte. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Zbiorcze dodawanie aspektów frakcji

- Dodaj komponent → Aspekty otwiera wybór frakcji i podgląd jej aktualnej listy z bazy. Zatwierdzenie tworzy osobny komponent na każdy aspekt, z nazwą i recordId, w kolejności bazy. Wspólna grupa Aspekty, wszystkie nowe elementy zaznaczone, jeden krok cofania. Pusta lista/błąd/przekroczenie limitu blokują dodanie; anulowanie bez zmian.
- Dodano opcjonalne visualGroupName w dokumencie i walidację backendu; nazwa grupy zachowuje się po zapisie/reload. Ręczne przegrupowanie czyści starą nazwę. Bez nowych tabel i bez zapisu do bazy źródłowej aspektów.
- TypeScript/Vite poprawne. Ukierunkowany Chrome na rzeczywistej bazie Soldatów: okno frakcji, anulowanie, zgodne nazwy i ID rekordów, grupa Aspekty/checkbox, zapis/reload nazwy i zaznaczanie całej grupy — poprawne, brak błędów JS. Poprawiono selektor i obsługę asynchronicznych odpowiedzi w teście. QA/sesja usunięte. Bez pełnej regresji i bez wdrożenia online.


## 2026-11-29 — Grafiki w oryginalnym rozmiarze 300 DPI

- Potwierdzono eksport PNG z InDesigna w 300 DPI. Nowy komponent grafiki dostaje rozmiar px × 72/300 pt, bez automatycznego rozciągania do strony. Wyśrodkowanie zachowane, bez zmiany oryginalnych plików.
- Dodano Rozmiar oryginalny (300 DPI), przywracający wymiary z zachowaniem pozycji. Dopasuj do strony pozostaje osobno; podmiana i starsze zapisane obrazy zachowują geometrię. Biblioteka informuje o skali 300 DPI.
- TypeScript/Vite poprawne; bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Checkboxy aspektów 8 × 8 pt

- Nowe aspekty mają rozmiar 8 × 8 pt. Na polecenie użytkownika zmieniono również wszystkie 9 aspektów w jednym istniejącym lokalnym szablonie, przez standardowy zapis nowej wersji. Pozycje, ID i powiązania bez zmian; historia zachowana. Kopia poprzedniego dokumentu w backups/aspects-8pt-before-20261129.json, jednorazowy skrypt w local-scripts/one-off/private-sheet-assets-20261129/.
- Standardowy zapis zakończony poprawnie; TypeScript/Vite poprawne. Bez pełnej regresji i wdrożenia online.


## 2026-11-29 — Pojedynczy wybór na planszy

- Usunięto automatyczne wybieranie całej grupy przy wskazywaniu jej członka. Kliknięcie planszy wybiera jeden element; grupa wybierana przez nagłówek/checkbox w lewym panelu. Przeciągnięcie wcześniej zaznaczonego zestawu zachowuje wybór, natomiast kliknięcie bez ruchu wybiera tylko wskazany element.
- TypeScript/Vite poprawne. Jeden krótki Chrome: klik grupowanego talentu wybiera 1, checkbox grupy wybiera 9, wspólne przeciąganie zachowuje 9, następny klik wybiera 1 — poprawny, brak błędów JS. QA/sesja usunięte. Bez zmian bazy i pełnej regresji. Tylko lokalnie.


## 2026-11-29 — Wyrównywanie i odstępy

- Dodano panel Wyrównaj: 6 kierunków/krawędzi/środków względem zaznaczenia lub strony, równe odstępy w obu osiach oraz zadany odstęp w pt. Równe przerwy uwzględniają różne wymiary obiektów. Zmiana tylko wybranych pozycji, również pojedynczych checkboxów Żaru, w jednym kroku cofania. Blokady, limity geometrii i stałe ID zachowane. Bez zmian backendu/bazy.
- TypeScript/Vite poprawne. Krótka kontrola obliczeń: 6 wyrównań, różne rozmiary i równe przerwy, odstęp zadany poziomy/pionowy — poprawne. Jeden test Chrome: zaznaczenie 3 pól Żaru, góra, odstęp 6 pt, undo/redo, poprawny zapis geometrii i ID — poprawny, brak błędów JS. QA/sesja usunięte. Bez pełnej regresji i wdrożenia online.


## 2026-11-29 — Pasek inspektora i stałe ikony wyrównania

- Layout i grupowanie przeniesiono nad właściwości do prawej kolumny. Zgrupuj pojawia się dla wielu elementów, Rozgrupuj i kosz grupy tylko przy zaznaczeniu całej grupy. Pasek nad planszą zawiera wyłącznie zoom i Cała strona.
- Usunięto przycisk Wyrównaj, pole odstępu i wybór punktu odniesienia. Stale widoczne 6 ikon: góra/dół, środki pion/poziom, równe odstępy pion/poziom; nieaktywne wyszarzone. Odstępy dostępne dla min. 3 elementów, wyrównanie dla min. 2; względem zaznaczenia.
- TypeScript/Vite poprawne. Jeden krótki Chrome: położenie paska, brak przycisku Wyrównaj i pola odstępu, stałe ikony, stany dla 1/2/3 elementów, kontekstowe grupowanie, widok Layout — poprawne; brak błędów JS. Zrzut obejrzany. QA/sesja usunięte. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Powrót do biblioteki z menu

- Zgodnie z korektą użytkownika bez dodatkowego przycisku przy nazwie. Kliknięcie Szablony kart postaci w głównym menu otwiera listę także wtedy, gdy sekcja jest już aktywna. Zdarzenie ke:open-sheet-library pozwala komponentowi zamknąć edycję i odświeżyć listę.
- Przy niezapisanych zmianach potwierdzenie porzucenia; anulowanie pozostawia edycję. Operacja w toku blokuje powrót. Czyści zaznaczenie i lokalną historię po wyjściu, bez zmiany zapisanych danych.
- TypeScript/Vite poprawne. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Próba obszaru aspektów z tekstem

- Import Aspektów tworzy jeden komponent kind=aspects z aspectItems (osobny UUID, rekord źródłowy, tekst). Zamiast ręcznych pozycji checkboxów wspólny obszar z przepływem nazw jak akapit. Starsze komponenty aspect bez zmian i bez konwersji danych.
- AspectFlow korzysta z Linux Libertine, glyph-path i wspólnego layoutCardText. Silnik rozszerzono o atom checkbox o własnym rozmiarze i fieldId; NBSP łączy checkbox z pierwszym słowem. Ścieżki SVG, automatyczne łamanie, bez skalowania fontu. Przepełnienie widoczne. Obszar ma rozłączone proporcje; panel pozwala ustawić tekst, interlinię, wielkość checkboxa i odstęp. Treści z bazy; przyszła edycja w karcie nadal osobnym etapem.
- Backend waliduje listę, UUID pól, aktywne rekordy, tekst i typografię, zapisuje nowy rodzaj w istniejących dokumentach. Bez nowych tabel i bez zapisu do baz aspektów.
- TypeScript/Vite poprawne. 12 krótkich testów silnika tekstu (w tym nowy checkbox/łamanie/ID) i WP (obszar, źródła, styl, duplikaty ID) poprawne. Jeden Chrome: rzeczywista lista Soldatów, jeden obszar, zmiana szerokości zmienia liczbę wierszy bez zmiany wysokości, typografia, przepełnienie, zgodne ID/recordId i zapis/reload — poprawny, bez błędów JS. Zrzut obejrzany. Bez pełnej regresji i wdrożenia online.


## 2026-11-29 — Typografia i podświetlenie aspektów

- Nowe obszary: 180 pt szerokości, Linux Libertine 9 pt, interlinia 10,8 pt, checkbox 6 pt (zamiast 8). Wysokość 110 pt i odstęp 4 pt zachowane.
- Nazwy automatycznie korzystają z oznaczenia Aspekt z katalogu stylów talentów (tło, kolor, grubość, kursywa, kapitaliki i podkreślenie). SVG rysuje tło w każdym wierszu, z zachowaniem przepływu i ID. Jeden odczyt palety w kreatorze, kontekst dla planszy i miniatur; reaguje na zmiany wspólnych stylów.
- TypeScript/Vite poprawne. Jeden krótki Chrome: nowe domyślne wartości, mniejsze checkboxy i widoczne podświetlenie nazw — poprawne, brak błędów JS. Zrzut obejrzany; QA/sesja usunięte. Bez pełnej regresji i zmian bazy. Języki tym samym sposobem zapisane w TODO jako kolejny etap. Tylko lokalnie.


## 2026-11-29 — Tło checkboxa i białe przerwy w aspektach

- Checkbox otrzymuje to samo tło co przynależna nazwa. Podświetlenie nie wypełnia całej wysokości wiersza: wysokość paska ograniczona do rozmiaru tekstu, z przerwą między paskami (domyślnie 1,8 pt). Odstępy między aspektami pozostają bez tła. Bez zmiany geometrii i ustawionych szerokości istniejących obszarów.
- Potwierdzono metadane pliku LinLibertine_R.ttf: Linux Libertine Regular, wersja 5.1.3, PostScript LinLibertine. Wspólny parser fontów i glify w krzywych SVG nie korzystają z fontów systemowych, utrzymując ten sam skład na komputerach/przeglądarkach.
- TypeScript/Vite poprawne. Jeden krótki Chrome: tło przy checkboxie, białe przerwy między wierszami, domyślne 9 pt/180 pt — poprawne, brak błędów JS. QA/sesja usunięte. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Aspekty 160 pt i białe wnętrze checkboxa

- Nowe obszary aspektów mają szerokość 160 pt. Checkbox ma białe wnętrze i czarny obrys na podświetleniu aspektu. Tło zaczyna się 1 pt przed checkboxem, również na początku pierwszego wiersza; skład uwzględnia ten wewnętrzny margines. Białe przerwy między wierszami zachowane.
- TypeScript/Vite poprawne. Bez pełnej regresji i zmian bazy. Tylko lokalnie.


## 2026-11-29 — Neutralne Pole aspektów w szablonie

- Menu Pole aspektów dodaje od razu neutralny obszar; odłączono wybór frakcji i import bazy z kreatora szablonu. Nowe pole zapisuje pustą listę aspectItems, geometrię i typografię. Przykładowy skład z nazw użytkownika istnieje tylko w rendererze, bez zapisu nazw, przykładowych ID i powiązań. Informacja o tym w prawym panelu. Właściwe aspekty wybierane będą w edytorze karty.
- Backend dopuszcza pusty obszar; zachowano odczyt dotychczasowych próbnych pól ze wskazanymi aspektami bez migracji historii. Bez nowych tabel. Domyślne ustawienia 160 pt/Libertine 9 pt/checkbox 6 pt bez zmian.
- TypeScript/Vite i test WP pustego obszaru poprawne. Jeden krótki Chrome: bez okna frakcji i zapytań do bazy aspektów, widoczny przykładowy skład, zapis bez danych podglądu i poprawny reload — poprawny, brak błędów JS. QA/sesja usunięte. Bez pełnej regresji i wdrożenia online.


## 2026-11-29 — Kosz w bibliotece grafik

- Dodano kosz przy każdej miniaturze, osobny od przycisku zaznaczenia, z potwierdzeniem nazwy pliku. Anulowanie zachowuje pozycję; usunięcie odświeża listę i czyści wybór usuniętej grafiki. Błędy wyświetlane w oknie.
- DELETE sheet-assets/{uuid} wymaga manage_options i sesji/nonce. Usunięcie logiczne przez archived_at, bez blokowania używanych grafik i bez kasowania oryginałów potrzebnych szablonom/historii/bieżącym kopiom. Schemat assetów 2; jawnie uruchomiono lokalne ke sheet-assets-init, dodając kolumnę bez zmiany plików i dokumentów. Bez wdrożenia online.
- TypeScript/Vite i test WP poprawne: uprawnienia DELETE, brak na liście po usunięciu, dalszy autoryzowany odczyt dla szablonów. Jeden krótki Chrome: kosz, anulowanie, potwierdzenie, zniknięcie pozycji i wyczyszczenie zaznaczenia — poprawny, brak błędów JS. QA/sesja usunięte. Bez pełnej regresji.


## 2026-11-29 — Pierwszy etap edytora globalnych kart

- Dodano Projektowanie → Karty postaci: lista zapisanych kart, Nowa karta z nazwą i szablonem, podgląd A4/zoom, opis/ikonka, typ frakcja lub archetyp (istniejące dane). Powrót do listy przez główne menu, ochrona niezapisanych zmian i czerwony status przy zapisie. Biblioteka ikon respektuje osobne prawa zarządzania grafikami.
- Wybór frakcji wypełnia neutralne obszary aspektów z bazy; nazwy i zaznaczenia są własnością karty. SVG aspektów interaktywny, Żar ma 3 osobne stany; działają również pola tekstowe i starsze checkboxy. Pusty obszar karty nie pokazuje przykładowych nazw. Geometria pochodzi z aktualnego szablonu i nie jest edytowana na karcie. Wstawianie talentów, obszary języków, druk i kopie klienta nadal osobnymi etapami.
- sheet-cards.php: osobne tabele sheet_cards/sheet_card_versions, FK szablonu, historia, stałe ID, sesja/uprawnienia autora, walidacja źródeł aspektów, transakcje i revision/409. Jawnie uruchomiono ke sheet-cards-init w DEV; migrate-db.bat uzupełniony. Bez modyfikacji baz treści i szablonów, bez wdrożenia online.
- TypeScript/Vite poprawne. Test WP: niezależny zapis/odczyt, stan i zmiana nazwy aspektu, historia, konflikt, nieprawidłowe mapowanie, autor/admin oraz odmowa zwykłemu/anonimowemu; szablon i baza aspektów bez zmian — poprawne. Jeden Chrome: nowy szablon → karta → frakcja → zaznaczenia aspektu/Żaru → zmiana nazwy/opis → zapis/reload, identyczny dokument szablonu — poprawny; brak błędów JS, zrzut obejrzany. QA/karty/testowe wersje/sesja usunięte. Poprawiono lokalny helper sprzątania pod schemat grafik 2 i nowe FK kart. Bez pełnej regresji.

## 2026-11-29 — Układ paneli edytora kart

- Kolumny wspólne z kreatorem szablonów: 330/350 px. Lewa: Wizytówka i jawna lista komponentów interaktywnych; prawa: dane karty albo właściwości wybranego pola. Usunięto rozwijany wybór pola. Kliknięcie checkboxa aspektu na podglądzie wybiera jego komponent.
- TypeScript/Vite poprawne. Krótki Chrome: szerokości kolumn, lista bez selecta, przełączanie Wizytówki/właściwości, aspekty i żar, opis, zapis/odczyt oraz niezmieniony szablon — poprawne. Zrzut obejrzany; QA i sesja usunięte. Bez pełnej regresji, lokalnie.

## 2026-11-29 — Opcjonalne uzupełnianie frakcji

- Wizytówka: osobne Uzupełnij aspekty/Uzupełnij talenty, obie domyślnie aktywne; wybór frakcji lub przycisk uruchamia uzupełnienie. Wyłączone zachowują zawartość. Opcje i mapowanie slot–kod talentu zapisywane w dokumencie karty; starsze karty dostają domyślne opcje przy odczycie.
- Endpoint kodów talentów podgrupy frakcji, kolejność bazy; wypełnianie slotów od góry/lewej, komunikat przy niedoborze miejsc. Podgląd rzeczywistych talentów wspólnym rendererem; zapis nie zmienia biblioteki. Bez migracji tabel.
- TypeScript/Vite poprawne. Test WP rozszerzony o talenty, zapis opcji, odrzucenie niewłaściwego slotu i zachowanie zawartości przy wyłączonym uzupełnianiu — poprawny. Chrome: domyślne opcje, pobranie i podgląd talentu, wyłączenie obu opcji, zmiana frakcji, zapis/reload zachowanych aspektów/talentu i opcji — poprawny. Zrzut obejrzany, bez błędów JS; QA/sesja posprzątane. Bez pełnej regresji i bez wdrożenia.

## 2026-11-29 — Skalowanie talentów na karcie

- Nadpisano dla talentów osadzonych na karcie ograniczenia miniatur biblioteki (max-width 320 px i max-height 150 px). SVG skaluje się do rozmiaru slotu również powyżej 100%; usunięto cień miniatury.
- TypeScript/Vite poprawne. Chrome: 12 kroków powiększania aż do 200%, zgodność szerokości/wysokości SVG i slotu na każdym kroku, brak cienia, powrót do dopasowania i zapis/odczyt — poprawne. QA i sesja usunięte. Zmiana lokalna.

## 2026-11-29 — Udostępnianie wzorców i Moje postacie

- Globalna Wizytówka: Udostępnij użytkownikom, zapis public bool, domyślnie false także dla wcześniejszych kart. Katalog klienta filtruje publikację po stronie serwera. Bez zmiany nazwy Moje postacie.
- Część klienta dostępna zalogowanym bez praw Projektowania: katalog ikonek wzorców, własne postacie, tworzenie z nazwą i wzorcem, snapshot geometrii/treści/palety, edycja pól i treści przypisanych talentów, zapis/reload i revision/409. Odseparowano owner_id; własne kopie nie zmieniają wzorców ani bibliotek. Wycofanie publikacji zachowuje kopie. Dane redakcyjne talentów odfiltrowane.
- Nowa tabela personal_cards, jawnie uruchomiono lokalnie ke personal-cards-init; polecenie dodane do migrate-db.bat. Bootstrap i wejście aplikacji obsługują zwykłe konto; Projektowanie nadal wymaga dotychczasowych praw. Odczyt prywatnej grafiki klienta wymaga referencji z publicznego wzorca lub własnej kopii, bez udostępnienia biblioteki. Poprawiono odczyt pustych ID kolorów w palecie dla PHP 8.5.
- TypeScript/Vite poprawne. Test WP: publikacja, prywatny wzorzec odrzucony, klient tworzy/zapisuje/odczytuje tylko własne, inne konto i anonim odrzuceni, konflikt i walidacja pól, wzorzec/szablon niezmienione, wycofanie publikacji nie uszkadza kopii — poprawny. Chrome na zwykłym koncie: opublikowany katalog, tworzenie kopii, zmiana żaru i treści talentu, zapis/reload — poprawne; zrzut obejrzany. Test wymagał poprawienia nazw dostępności textarea i kafelków. QA i obie sesje/konto testowe usunięte.
- Nadal osobne etapy: zamiana/dodawanie talentów, interaktywne pola talentów, druk/PDF, praca anonimowa i historia własnych kopii. Zmiany wyłącznie lokalne.

## 2026-11-29 — Predefiniowane karty bez tworzenia postaci

- Skorygowano główny przepływ Moje postacie: kliknięcie udostępnionej karty → bezpośredni podgląd/uzupełnianie/Drukuj. Bez dialogu nowej postaci, listy własnych kopii, zapisu ani żądań tworzenia kopii. GET public-cards/{uuid} sprawdza publikację i zwraca migawkę do pracy w pamięci.
- Wcześniejszy interfejs własnych kopii zachowano w SavedPersonalCards.tsx, niepodłączony. Backend, tabela i dane zachowane. Trwały zapis odłożony przez użytkownika, docelowo tylko zalogowani. Dostęp do aplikacji pozostaje jak dotychczas, bez rozszerzania na anonimowych.
- Druk: izolowany dokument iframe, A4/margines 0, geometria w punktach niezależna od zoomu, bieżące wartości/treści, bez paneli, selekcji i cieni. Kontrola gotowości grafik/fontów, usuwanie iframe po wydruku.
- TypeScript/Vite poprawne. Test WP: nowy odczyt publicznego wzorca, odrzucenie prywatnego, brak utworzonej kopii; wcześniejszy backend własnych kopii nadal sprawny. Chrome zwykłego klienta: kliknięcie otwiera bez dialogu, brak zapisu/tworzenia, edycja żaru i talentu, przygotowanie i wywołanie wydruku z geometrią A4 po zmianie zoomu, aktualny checkbox i brak selekcji w dokumencie wydruku, zero żądań zapisu; reload przywraca wzorzec — poprawne. Wywołanie systemowego drukowania przechwycone w teście, bez fizycznego wydruku. QA i sesje usunięte. Bez wdrożenia.

## 2026-11-29 — Wyłączenie edycji talentów klienta

- Na polecenie użytkownika usunięto z bieżącego panelu klienta sekcję Edytuj treść oraz pola nazwy/opisu/mechaniki/ograniczeń talentu. Pozostały nazwy i checkboxy użyć.
- Weryfikacja: TypeScript poprawny; poprzedni test Chrome potwierdził układ dwóch kolumn, synchronizację checkboxów panel/SVG i stan w dokumencie wydruku. Po usunięciu formularza bez ponownej regresji przeglądarkowej. QA i sesje posprzątane.

## 2026-11-29 — Dostępność talentu w heksie

- Korekta znaczenia: chodzi o checksa w heksie oznaczającego dostępność talentu. Usunięto interaktywne pola użyć z panelu i rendererów klienta; grafika liczby użyć pozostaje bez zmian. Każdy slot ma jedno pole talent_SLOT_available z domyślnym stanem flags.hexMark.
- Dostępny w panelu i heks w SVG przełączają wspólny stan (kliknięcie/Space/Enter), znacznik wykorzystuje istniejącą grafikę HexMark. Stan trafia do wydruku, bez zmiany źródła talentu i bez edycji jego treści.
- TypeScript/Vite poprawne. Jeden Chrome: brak pól edycji treści i Użycie, stan początkowy zgodny z talentem, checkbox Dostępny↔heks, klawiatura i znacznik w dokumencie wydruku — poprawne. QA/sesje usunięte; lokalnie.

## 2026-11-29 — Zwarta lista talentów i szerokość konfiguracji

- Poszerzono lewy panel klienta z 340 do 400 px (320 px na mniejszych ekranach), wyśrodkowano podgląd w wolnym obszarze. Talenty jak aspekty: jeden wiersz checkbox + nazwa, bez indywidualnych rozwinięć i osobnego podpisu Dostępny. Kliknięcie heksa nadal synchronizuje checkbox; odsłanianie konfiguracji uwzględnia teraz wiersz zamiast details.
- TypeScript/Vite poprawne. Bez powtarzania regresji przeglądarkowej dla tej korekty układu. Lokalnie.

## 2026-11-29 — Eksport interaktywnego PDF klienta

- Dodano PDF obok Drukuj. A4, oryginalne grafiki i wektorowe SVG talentów/aspektów, pozycje niezależne od zoomu. Natywne pola AcroForm dla aspektów, Żaru, dostępności talentów i innych checkboxów. Stałe ID pól i bieżące stany; checkboxy można także odznaczać, bo ich znaczników nie ma w tle. Przezroczyste własne wyglądy On/Off zachowują heks. Bieżące pola tekstowe utrwalone z polskimi znakami.
- Użyto istniejących jsPDF/svg2pdf; współdzielono konwersję masek/grafik z eksportem talentów. Brak nowych zależności aplikacji i zmian bazy. Osobny moduł ładowany na żądanie. Podczas eksportu blokada zoomu; kontrola gotowości grafik/fontów. Wyłączona kompresja dokumentu zapobiega emitowaniu przez jsPDF pustych strumieni w miejsce słowników AcroForm.
- TypeScript/Vite poprawne. Chrome: pobranie PDF z aktualnymi stanami, bez błędów JS. Niezależny parser pdf-lib: 13 prawdziwych checkboxów, unikalne/stabilne ID, A4, pozycje, bieżące stany, wyglądy On/Off; przełączenie i zapis/reopen poprawne. PDF.js: render strony z 13 interaktywnymi adnotacjami, dodatkowa grafika rastrowa i tekst Zażółć gęślą jaźń poprawne; zrzut obejrzany. Narzędzia walidacji instalowane tylko w /tmp kontenera, poza zależnościami aplikacji. QA i sesje posprzątane. Bez wdrożenia.

## 2026-11-29 — Oryginalne checksy w interaktywnym PDF

- Zastąpiono własną ścieżkę znacznika PDF rzeczywistymi checksami renderera karty: HexMark talentu (źródłowy asset, maska i kolor), ścieżka aspektu i ścieżka Żaru. Udostępniono te same elementy także dla stanu odznaczonego przez visibility hidden. Wygląd On to przezroczysty obraz oryginalnego markera w 600 dpi z jego położeniem i skalą; Off nadal pusty. Wektorowe tło i teksty bez zmian.
- Wykorzystano istniejące PNG/XObject jsPDF, bez nowych zależności. Zaznaczenia nadal nie są wypalone w tle, a pola zachowują identyfikatory i bieżące wartości.
- TypeScript/Vite poprawne. Chrome: pobranie PDF, stany aspektu/Żaru/talentu poprawne. Niezależna walidacja pdf-lib: 13 pól, On odwołuje się do obrazu oryginalnego checksa, Off przezroczysty, przełączenie i zapis/reopen poprawne. PDF.js wyrenderował oba pliki (przed i po przełączeniu); zrzuty porównano wizualnie z oryginalnym talentem — poprawne, zaznaczenia znikają i wracają z tym samym wyglądem. Bez testu fizycznego wydruku/Acrobat. QA i sesje usunięte. Lokalnie.

## 2026-11-29 — Wykluczenie roboczych grafik z Gita

- Na polecenie użytkownika dodano /design/ do .gitignore; pliki pozostają lokalnie. git check-ignore potwierdził ignorowanie grafik i podglądów; git ls-files --others --exclude-standard nie zawiera design/. Bez commita.

## 2026-11-29 — Warianty komponentów i zerowy odstęp talentów

- Domyślny krok talentów 185,67 × 101,76 pt (odstęp 0). Dodano Odstęp 0 dla zaznaczonych talentów/grup do poprawiania istniejących układów, z Cofnij i kontrolą obszaru roboczego.
- Szablon: opcjonalna lista variants ID/nazwa, panel Warianty przy Layout, dodawanie/rename/usuwanie z potwierdzeniem. Każdy typ komponentu ma pojedyncze variantId albo jest wspólny. Usunięcie wariantu zmienia jego komponenty na wspólne; JSON wcześniejszych szablonów bez zmian przy odczycie.
- Karta: variantId wybierany tylko w Projektowaniu/Wizytówce, walidowany i zapisywany. Podgląd, konfiguracja klienta, druk i PDF pokazują wspólne + wybrany wariant; klient bez selektora. Uzupełnianie talentów uwzględnia aktywny wariant. Usunięty wariant przy odczycie karty daje wspólny zestaw. Bez zmian schematu tabel.
- TypeScript/Vite poprawne. Test WP szablonów: starsze schematy i dotychczasowy zapis poprawne. Nowy sheet-variants-wp.php: zapis/odczyt szablonu i wyboru karty, pojedyncze przypisanie, nieznane/powtórzone warianty odrzucone, klient dziedziczy wybór, usunięcie wariantu — poprawne. Chrome: nowe 9 talentów 3×3 bez przerw, definiowanie/przypisanie wariantów, przełączanie i zapis w workshopie, klient widzi wspólne + wybrany bez selektora — poprawne. Krótki dodatkowy Chrome: istniejąca grupa z przerwami 2 pt → Odstęp 0 → zapis, poprawne. QA/sesje usunięte. Lokalnie, bez wdrożenia.

## 2026-11-29 — Uproszczenie pasków kreatora szablonu

- Na polecenie użytkownika usunięto Odstęp 0 wraz z funkcją zwarcia, Wczytaj ponownie i tekstowe statusy zapisu/wersji/niezapisanych zmian. Usunięto zbędny stan message. Zapisz pozostaje z czerwonym stanem przy zmianach; domyślne dodawanie talentów bez odstępów zachowane.
- TypeScript/Vite poprawne; bez ponownej regresji przeglądarkowej dla usunięcia przycisków i napisów. Lokalnie.

## 2026-11-29 — Położenie i wyróżnienie wariantu elementu

- Wariant elementu przeniesiony na sam koniec właściwości każdego komponentu, za ustawienia zależne od typu i akcje grafiki. Osobna ramka, niebieskoszare tło i dopasowany select odróżniają ją od pozostałych pól.
- TypeScript/Vite poprawne. Korekta układu bez ponownej regresji przeglądarkowej; lokalnie.

## 2026-11-29 — Okno konfiguracji szablonu

- Zębatka Konfiguruj po prawej od Zapisz otwiera natywne dialog z sekcjami Layout i Warianty. Przeniesiono dotychczasowe marginesy/prowadnice i konfigurację wariantów, usunięto ich przyciski i widoki z prawego panelu. Prowadnice nadal przeciągane na planszy, bez otwierania okna. Właściwości komponentów i ich przypisania wariantów pozostają w prawym panelu.
- TypeScript/Vite poprawne. Jeden krótki Chrome: kolejność zębatki za Zapisz, brak dawnych przycisków, otwarcie okna, zmiana marginesu, dodanie wariantu, zamknięcie i ponowne otwarcie, Escape i powrót fokusu — poprawne, brak błędów JS. QA/sesje usunięte. Lokalnie.

## 2026-11-29 — Menu konfiguracji pod zębatką

- Skorygowano przepływ na polecenie użytkownika: zębatka rozwija menu z dwiema pozycjami Layout i Warianty. Dopiero wybranie pozycji otwiera jej okno, bez wewnętrznych zakładek. Zamykanie menu poza nim/Escape, wybór strzałkami, przywrócenie fokusu do zębatki po zamknięciu okna.
- TypeScript/Vite poprawne. Bez powtarzania pełnego testu przeglądarkowego dla korekty wejścia do istniejącej konfiguracji; lokalnie.

## 2026-11-29 — Położenie zoomu i wyrównywania

- Zoom przeniesiono nad planszę, do paska z nazwą szablonu i akcjami Cofnij/Ponów/Zapisz. Ikony wyrównania pod podgląd, usunięte z prawego panelu. Bez zmian działania narzędzi.
- TypeScript/Vite poprawne. Korekta rozmieszczenia bez ponownej regresji przeglądarkowej; lokalnie.

## 2026-11-29 — Wyśrodkowanie zoomu

- Zoom wyśrodkowany względem całego górnego paska, między równymi kolumnami nazwy i akcji. Na węższych ekranach osobny wyśrodkowany wiersz, bez nakładania na przyciski. Lokalna korekta CSS/klasy paska, bez testów przeglądarkowych.

## 2026-11-29 — Informacje o grupie po kliknięciu nazwy

- Rozdzielono wybór grupy do inspektora od wyboru komponentu. Nazwa grupy pokazuje nagłówek Grupa, nazwę, liczbę i listę elementów; checkboxy zachowują dotychczasowe zaznaczanie. Rozgrupowanie czyści wybór grupy.
- TypeScript/Vite poprawne. Krótki Chrome: komponent → nazwa grupy pokazuje informacje o 9 elementach bez starego formularza; checkbox nadal zaznacza elementy; rozgrupowanie usuwa panel grupy — poprawne, bez błędów JS. QA/sesje posprzątane; lokalnie.

## 2026-11-29 — Rzeczywiste centrowanie zoomu i wysokość podglądu

- Przyczyną przesuniętego zoomu było nadpisanie display:grid przez wspólny .ks-toolbar ze styles-colors.css. Dodano zakres kreatora i większą specyficzność; siatka nagłówka odpowiada kolumnom podglądu, zoom wyśrodkowany nad canvas.
- Canvas dopasowuje wysokość do dostępnego miejsca w oknie (resize/scroll/zmiana nagłówka). Stage wypełnia resztę jako flex:1 i przewija zawartość; align stanowi stały dół canvas bez wychodzenia pod ekran.
- Chrome: zmierzono środek zoomu względem canvas, styk align/stage i widoczność align przy 1700×1100, 1280×800, 1000×800 oraz trybie powiększonym — poprawne, bez błędów JS. Zrzut obejrzany; QA/sesje posprzątane. TypeScript/Vite poprawne przed końcową korektą specyficzności CSS; bez zmian TS po tym sprawdzeniu. Lokalnie.

## 2026-11-29 — Pokaż wariant w kreatorze szablonu

- Niebieski przycisk Pokaż wariant przed Cofnij, w kolorach sekcji przypisania wariantu. Lista wariantów i Wszystkie elementy; filtr pokazuje na planszy tylko elementy przypisane do wybranego wariantu. Bez zmiany dokumentu i jego widoczności. Zaznaczenia czyszczone przy zmianie filtra, operacje planszy ograniczone do widocznych elementów; drzewo pozostaje pełne. Nowy szablon/usunięcie aktywnego wariantu przywraca pełny widok.
- TypeScript/Vite poprawne. Chrome: izolacja A/B, przywrócenie wszystkich, zapisany dokument identyczny i brak dirty, zoom nadal wyśrodkowany przy 1700 i 1280 px — poprawne; brak błędów JS. QA/sesje posprzątane. Lokalnie.

## 2026-11-29 — Jeden wiersz akcji i ikony historii

- Poszerzono prawą kolumnę kreatora i odpowiadający jej obszar nagłówka z 350 do 400 px. Zablokowano zawijanie akcji. Cofnij/Ponów zastąpiono ikonami SVG, zachowując nazwy dostępności, podpowiedzi i działanie. Zoom nadal w siatce zgodnej z podglądem.
- TypeScript/Vite poprawne. Korekta układu bez pełnej regresji; lokalnie.

## 2026-11-29 — Wariant ze wspólnymi elementami i nazwą przycisku

- Filtr podglądu kreatora pokazuje wybrany wariant + wspólne elementy, używając tego samego matchesSheetVariant co gotowa karta. Zmieniono także filtrowanie elementów do operacji planszy. Przycisk pokazuje wybraną nazwę; długie nazwy skracane wizualnie, pełna nazwa dostępna w podpowiedzi i nazwie dostępności.
- TypeScript/Vite poprawne. Bez ponownej regresji przeglądarkowej dla tej korekty filtra i etykiety; lokalnie.

## 2026-11-29 — Nagłówek projektowania kart jak w szablonach

- Nazwa po lewej, zoom w środkowej kolumnie nad podglądem, Zapisz po prawej; usunięto napis wersji/zapisu/niezapisanych zmian. Czerwony stan przycisku pozostał. Siatka zgodna z kolumnami, prawa 400 px na desktopie. Zoom renderowany portalem z tego samego Canvas, bez powielania stanu. Domyślny zoom klienta bez zmian.
- TypeScript/Vite poprawne. Chrome: brak starej belki i statusów, zoom w nagłówku i wyśrodkowany względem canvas, powiększanie działa, zmiana danych daje czerwony Zapisz i poprawny zapis API — poprawne, brak błędów JS. QA/sesje posprzątane; lokalnie.

## 2026-11-29 — Niebieski wariant i ręczne uruchamianie uzupełnienia

- Wariant karty w takiej samej niebieskiej ramce jak wariant elementu szablonu. Zmiana frakcji zmienia wyłącznie przypisanie; checkboxy wskazują zakres. Dopiero Uzupełnij z frakcji pobiera zaznaczone sekcje. Usunięto opis wcześniejszego automatycznego działania i poprawiono wskazówkę pustych aspektów.
- Walidacja zachowuje aspekty z poprzedniej frakcji po zmianie przypisania bez uzupełniania (nadal wymaga istniejących aktywnych rekordów i poprawnych ID). Bez zmian bazy źródłowej.
- TypeScript/Vite i test WP kart poprawne. Chrome: niebieska ramka, zero pobrań po wyborze frakcji/opcji, przycisk pobiera tylko zaznaczoną sekcję, zmiana frakcji zachowuje aspekty i pozwala je zapisać, osobne pobranie talentów zachowuje aspekty — poprawne, brak błędów JS. QA/sesje posprzątane; lokalnie.

## 2026-11-29 — Ramka uzupełniania frakcji

- Checkboxy Uzupełnij aspekty/Uzupełnij talenty i przycisk Uzupełnij z frakcji zamknięte w jednej ramce z delikatnym tłem i odstępami. Bez zmiany działania. TypeScript/Vite poprawne; lokalnie.

## 2026-11-29 — Ikona żaru ember.svg

- Przygotowano wektorową interpretację płomienia z referencji użytkownika: plugin/klanarchia-edytor/assets/icons/ember.svg, przezroczyste tło, granatowy gradient, viewBox 100×144. Zweryfikowano XML i elementy/atrybuty bez aktywnej treści.
- Jednorazowy import poza kodem w local-scripts/one-off/private-sheet-assets-20261129/import-ember.php, idempotentny po nazwie i SHA. Ikona dodana do prywatnej biblioteki jako ember.svg (SVG, nie PNG). Odczyt plików biblioteki obsługuje rozszerzenie svg i ustawia CSP dla SVG; upload użytkowników nadal PNG/JPG/WebP. Bez WP Mediów i bez zmian schematu tabel.
- Sprawdzono listę i chroniony odczyt MIME SVG. Chrome: wyszukanie w bibliotece, podgląd, wstawienie do szablonu i eksport PDF — poprawne, brak błędów JS. PDF.js wyrenderował ikonę; obejrzano podgląd i PDF. QA/sesje posprzątane, ember.svg zachowany w bibliotece. Lokalnie.

## 2026-11-29 — Ember z podpisem

- Poprawiono płomień i zastąpiono gradient jednolitym granatem #3e5074 dopasowanym do karty. Dodano pod nim podpis ŻAR jako ścieżki Linux Libertine (bez zależności od fontu na komputerze). Przezroczyste tło, wymiary/viewBox 100×144 zachowane.
- Zaktualizowano istniejący prywatny ember.svg z zachowaniem UUID i odwołań. Poprzedni plik w backups/ember-20261129/ember-before.svg; jednorazowe narzędzia poza kodem w local-scripts.
- Walidacja XML/elementów SVG poprawna. Chrome: wyszukanie, podgląd z podpisem, wstawienie i PDF poprawne, brak błędów JS; zrzut obejrzany. QA/sesje posprzątane, ikona zachowana. Lokalnie.

## 2026-11-29 — Checkboxy jako placeholdery bez ramek

- Żar i samodzielne checkboxy/języki nie rysują ramki ani białego wypełnienia na gotowej karcie. Kreator pokazuje techniczne, półprzezroczyste pole z krzyżykiem, bez graficznej ramki. Zaznaczenie pozostaje nałożone na tło. Aspekty (obszar i starszy pojedynczy komponent) zachowują własne ramki. Bez nowej opcji i bez migracji dokumentów.
- TypeScript/Vite poprawne. Chrome: 3 placeholdery Żaru w kreatorze, brak fill/stroke samodzielnych pól, ramka aspektu zachowana, klikanie i eksport interaktywnego PDF — poprawne. PDF.js wyrenderował 4 formularzowe pola; zrzut obejrzany: Żar to sam checks, aspekt ma ramkę. QA/sesje posprzątane; lokalnie.

## 2026-11-29 — Zoom do 300%

- Maksymalne ręczne powiększenie kreatora szablonu oraz wspólnego podglądu kart zwiększone z 200% do 300%. Dopasowanie strony bez zmian. TypeScript/Vite poprawne; lokalnie.

## 2026-11-29 — Czytelne granice placeholderów checkboxów

- W kreatorze dodano wyraźną niebieską przerywaną ramkę, lekki niebieski podkład, biały obrys kontrastowy i niebieski krzyżyk. Edytor karty i eksport nadal bez ramek. Wyłącznie CSS, bez zmian wymiarów; bez regresji przeglądarkowej.

## 2026-11-29 — Kontrast placeholderów na granatowej karcie

- Niebieskie oznaczenia zastąpiono jaskrawym różem: przerywana ramka 2 px, różowe wypełnienie, biały i ciemny zewnętrzny obrys oraz ciemnoróżowy krzyżyk. Wyłącznie podgląd kreatora, bez zmian gotowej karty. Kontrola reguł CSS, bez ponownej regresji.

## 2026-11-29 — Żółte ramki placeholderów

- Przywrócono checkboxom w kreatorze kolory placeholderów talentów: żółtozłota przerywana ramka #a27d30 i delikatne tło #d0ab3c0a. Usunięto róż i kontrastowe obrysy. Gotowe karty i eksport bez zmian. Korekta CSS, bez testów przeglądarkowych.

## 2026-11-29 — Mocniejsza ramka checkboxów w kreatorze

- Ramka placeholderów checkboxów jest ciągła, 2 px, żółta #d0ab3c; delikatnie wzmocnione żółte tło. Wymiary pozostają bez zmian dzięki border-box. Korekta CSS, bez testów przeglądarkowych.

## 2026-11-29 — Pozycja checksa względem placeholdera

- Potwierdzono przesunięcie SVG samodzielnego checkboxa względem pola: inline SVG i dziedziczona linia tekstu 21 px przesuwały go w pionie. Przycisk wypełnia teraz pole absolutnie, bez marginesów i linii tekstu; SVG display:block. Analogiczny reset w wydruku. Bez zmian zapisanych współrzędnych i wymiarów.
- Chrome na rzeczywistych stylach edytora: przed poprawką offset 1 px przy 14×14; po poprawce 15 kombinacji rozmiarów 14×14/22×10/8×8 i zoomu 30/50/100/200/300% — zerowy offset i zgodność wymiarów SVG/pola. TypeScript/Vite poprawne. Sesje posprzątane; lokalnie.


## 2026-11-29 — Dwie kolumny technicznego edytora kart

- Zastąpiono listę komponentów i prawy panel rozwiniętymi sekcjami pól po lewej oraz dużym podglądem po prawej. Żar, aspekty i pozostałe pola uzupełniane bezpośrednio; talenty mają listę nazw z checkboxami dostępności w heksie. Zachowana edycja nazw aspektów, bez edycji treści talentów. Kliknięcie podglądu otwiera odpowiadającą sekcję.
- Wizytówka przeniesiona do modalnej konfiguracji pod zębatką obok Zapisz; zachowano wariant, publikację, ikonę i ręczne uzupełnianie z frakcji. Zoom nadal wyśrodkowany nad podglądem.
- TypeScript/Vite poprawne. Chrome: dwie kolumny, pole tekstowe synchronizuje podgląd, konfiguracja otwiera się i zamyka, zmiana nazwy i zapis działają, zoom wyśrodkowany; bez błędów JS. Testowe dane i sesje posprzątane. Lokalnie, bez wdrożenia.


## 2026-11-29 — Dopasowanie całej strony

- Podgląd kart w układzie klienta i technicznym startuje przy 200%. Cała strona dopasowuje jednocześnie szerokość i wysokość karty do widocznego obszaru okna; wcześniej dopasowywała wyłącznie szerokość. Przeliczenie również przy zmianie rozmiaru okna.
- Build TypeScript/Vite poprawny. Chrome: start 200%, po Cała strona cała karta mieści się w oknie 1700×1100; konfiguracja i zapis nadal działają. Dane i sesje QA usunięte. Lokalnie.


## 2026-11-29 — Uproszczenie konfiguracji kart

- Zębatkę zastąpiono większym hamburgerem SVG bez ramki. Przy nazwie wyświetlany jest bieżący status Udostępniona/Nieudostępniona. Wszystkie sekcje komponentów startują zwinięte, nadal rozwijają się po kliknięciu pola na podglądzie.
- Usunięto edycję nazw aspektów z karty; pozostają checkboxy i nazwy zaimportowane z bazy. Zmiany nazw wykonuje się w bazie aspektów.
- TypeScript/Vite poprawne. Bez dodatkowego testu przeglądarkowego dla tej korekty UI. Lokalnie, bez wdrożenia.


## 2026-11-29 — Zmiana nazwy grupy

- Dodano pole Nazwa grupy w inspektorze grupy kreatora szablonu. Nazwa aktualizuje drzewko, podlega Cofnij/Ponów i zapisowi szablonu. Mechanizm wspólny dla komponentów i grup obejmujących checkboxy Żaru; nazwy tych ostatnich zachowywane przy walidacji PHP. Rozgrupowanie usuwa przypisaną nazwę.
- Build TypeScript/Vite i kontrola składni PHP poprawne. Bez dodatkowego testu przeglądarkowego. Lokalnie.


## 2026-11-29 — Przywrócenie komponentów karty Soldatów

- Przyczyną braku talentów była zapisana niewidoczność warstwy Komponenty w szablonie. Przywrócono visible=true przez API z kontrolą rewizji; kopia szablonu sprzed zmiany w local-scripts/one-off/private-sheet-assets-20261129/template-before-layer-restore.json. Bez zmian kodu i zasad widoczności.
- Chrome po ponownym otwarciu Soldatów: 9 talentów, 3 checkboxy Żaru i pole aspektów obecne; pełny zrzut potwierdza również dolną grafikę Dary ciemności/Mroczny instynkt. Sesje testowe usunięte. Lokalnie.


## 2026-11-29 — Zwinięte drzewko i użycia aspektów frakcji

- Przy otwarciu szablonu zwijane są warstwy, grupy i pola zestawów checkboxów; dodano rozwijanie pól zestawu w drzewku. Nie zmienia to widoczności warstw.
- Dodano komponent aspectUses / Użycia aspektów frakcji z trzema osobnymi checkboxami na mechanizmie Żaru: niezależna geometria, grupowanie, wyrównywanie, warianty, zapis i obsługa w edytorze technicznym oraz klienckim. Eksport korzysta z istniejących danych checkboxów DOM. Bez nowych tabel.
- Build TypeScript/Vite i składnia PHP poprawne. Chrome: zamknięta warstwa i dzieci checkboxów po otwarciu; rozwijanie, dodanie komponentu i zapis szablonu, 3 pola na zestaw, zaznaczanie synchronizuje podgląd i zapisuje kartę. Pierwsza próba testu miała błąd przejścia między sekcjami; po poprawieniu nawigacji skrypt przeszedł. Dane i sesje QA posprzątane. Lokalnie.


## 2026-11-29 — Zapamiętywanie wariantu podglądu

- Kreator zapisuje ostatnio wybrany wariant w localStorage, według ID szablonu, i przywraca go przy otwarciu (również po odświeżeniu). Wybór Wszystkie elementy usuwa preferencję; nieistniejący wariant jest pomijany. Brak dostępu do localStorage nie blokuje edytora. Bez zmiany dokumentu szablonu.
- Build TypeScript/Vite poprawny. Bez dodatkowego testu przeglądarkowego dla tej drobnej zmiany. Lokalnie.


## 2026-11-29 — Wyrównanie drzewka checkboxów

- Usunięto osobny przycisk Pola pod Żarem/zestawem użyć. Trójkąt rozwijający znajduje się w wierszu komponentu, przed checkboxem. Wiersze bez rozwijania mają pusty odstęp tej samej szerokości, a trójkąty grup również 18 px, aby checkboxy na jednym poziomie miały wspólną linię.
- Build TypeScript/Vite poprawny. Korekta UI, bez dodatkowego testu przeglądarkowego. Lokalnie.


## 2026-11-29 — Pole języków i próba aspektów bez ramek

- Usunięto czarną ramkę checkboxów aspektów na gotowej karcie; biały podkład i zaznaczenie pozostają. Kreator nadal pokazuje ramki.
- Dodano languages / Pole języków: układ i typografia jak aspekty, niezależny document.languages i walidacja rekordów world_languages. Uzupełnij języki domyślnie włączone, pobranie przypisań do frakcji wyłącznie przyciskiem Uzupełnij z frakcji. Lista tylko do zaznaczania, wspólny podgląd klienta, druk/PDF korzystają z tego samego renderowania. Bez migracji tabel, starsze dokumenty obsługiwane.
- Build TypeScript/Vite i kontrola składni trzech PHP poprawne. Chrome: zapis szablonu pola języków, import Soldatów zgodny z powiązaniami DB, nazwy bez edycji, brak ramki aspektu, zaznaczenie języka zsynchronizowane z podglądem i zapisem karty. Dane i sesje QA usunięte. Lokalnie.


## 2026-11-29 — Języki zwykłym tekstem

- Pole języków renderuje nazwy zwykłym pismem po przecinku, bez checkboxów i formatowania aspektów. Panel karty/klienta pokazuje tę samą listę tekstową, a kreator ukrywa niepotrzebne ustawienia rozmiaru checkboxów i odstępu pozycji. Zachowano font, automatyczne zawijanie i import z bazy.
- Build TypeScript/Vite poprawny. Bez dodatkowego testu przeglądarkowego dla korekty formatu. Lokalnie.


## 2026-11-29 — Opis i kursywa nazw języków

- Języki składają się z opisu DB zwykłym pismem i nazwy w nawiasie kursywą, z przecinkami i kropką. Nazwy frakcji już wynikają z opisów bazy (np. Język Soldatów); wspólne języki przed lokalnymi przy uzupełnianiu. Backend utrwala opis z rekordu źródłowego i uzupełnia stare wpisy bez niego przy odczycie. Panel pokazuje ten sam zapis.
- Build TypeScript/Vite i składnia PHP poprawne. Chrome: pełne opisy i nazwy z DB w zdaniu, kursywa nazw w panelu, brak checkboxów/podświetleń, zapis zachowuje opisy. Poprawiono odczyt tekstu zwiniętej sekcji w skrypcie testowym. Sesje i dane QA usunięte. Lokalnie.


## 2026-11-29 — Własny wybór języków u klienta

- W Moich postaciach dodano włączanie/wyłączanie języków checkboxami oraz wybór dowolnego aktywnego języka z bazy. Wyłączone pozostają na liście; dodawanie nie duplikuje rekordów. Podgląd filtruje wyłączone pozycje, także dla druku/PDF. Nazwy/opisy i kursywa pozostają bez zmian.
- Publiczny snapshot zawiera minimalną listę aktywnych języków id/name/description, dostępną z uprawnieniami do kart; nie poszerzano dostępu do administracyjnego API bazy. Zmiany wyłącznie w lokalnym snapshotcie, bez zapisu na koncie ani globalnej karcie.
- Build TypeScript/Vite i składnia PHP poprawne. Chrome na zwykłym koncie: wyłączenie i ponowne włączenie slangu, dodanie innego języka z bazy, aktualizacja podglądu i wykluczenie duplikatu. Brak żądań zapisu; globalna karta pozostała bez zmian. Dane i sesje QA usunięte. Lokalnie.


## 2026-11-29 — Oblewanie nagłówka w polu języków

- Dodano textExclusion do pola języków i walidację PHP: lokalny prostokąt nagłówka. W kreatorze opcja Omijaj nagłówek, pola X/Y/wymiary oraz przeciąganie prostokąta i skalowanie narożnikiem. Widoczny tylko przy zaznaczeniu; gest tworzy jeden wpis Cofnij/Ponów. Bez automatycznego przesuwania istniejących pól.
- Silnik tekstu uwzględnia dostępną szerokość każdej linii przy nagłówku, wraca do pełnej poniżej i pomija całkowicie zasłonięte wiersze. Polskie dzielenie słów włączone dla języków. Skład SVG używa przesunięć linii, wspólnych dla kreatora, kart, druku/PDF.
- Build TypeScript/Vite i składnia PHP poprawne. 14 testów składu tekstu przeszło, w tym omijanie nagłówka, powrót pełnej szerokości, pełne zasłonięcie i obszar poza polem. Chrome: włączenie, przesunięcie i skalowanie nagłówka bez zmiany pozycji pola, zapis zachowuje geometrię. Dane i sesje QA usunięte. Lokalnie.


## 2026-11-29 — Układ checkboxa Omijaj nagłówek

- Etykieta checkboxa ma układ poziomy, wyrównanie do lewej i stały wymiar kontrolki 16 px. Usunięto dziedziczone ustawienie kolumnowe etykiet formularza. Korekta CSS; bez dodatkowego testu przeglądarkowego.


## 2026-11-29 — Dłuższy przykład języków

- Podgląd pola języków w kreatorze zawiera siedem nazw i opisów z udokumentowanego importu, zamiast dwóch krótkich etykiet. Umożliwia ocenę zawijania i oblewania nagłówka; nie zmienia zapisanych języków ani gotowej karty.
- Drobna zmiana danych przykładowych; bez dodatkowych testów przeglądarkowych.


## 2026-11-29 — Krótszy przykład języków

- Skrócono tekst podglądu języków do czterech pierwszych pozycji (około połowy poprzedniego tekstu). Bez zmian danych kart i mechanizmu ostrzegania o przepełnieniu. Zmiana wyłącznie danych przykładu, bez dodatkowych testów.


## 2026-11-29 — Skrócone i własne języki klienta

- Dodano Skróć przy języku z opisem: flaga short ukrywa opis i nawiasy w wspólnym składzie, pozostawiając nazwę kursywą. Dodano formularz Własny język (120 znaków), z kontrolą pustej/zdublowanej nazwy bez rozróżniania wielkości liter. Lokalne pozycje custom mają UUID pola i recordId=0, nie tworzą rekordu bazy.
- Panel języków wydzielono do ClientLanguages. Zachowano dodawanie z bazy i wyłączanie pozycji, wspólny podgląd/druk/PDF i brak zapisu na koncie/globalnie.
- Build TypeScript/Vite poprawny. Chrome na zwykłym koncie: Skróć i powrót pełnego opisu, dodanie własnego języka, wyłączenie i odrzucenie duplikatu; podgląd reaguje, globalna karta bez zmian i bez żądań zapisu. Skrypt dostosowano do dzielenia słów między wierszami. Dane i sesje QA posprzątane. Lokalnie.


## 2026-11-29 — Zwinięte sekcje klienta i wymaganie edytowalnych języków PDF

- Usunięto domyślne open ze wszystkich sekcji klienta, w tym Talentów. Kliknięcie podglądu nadal rozwija sekcję.
- Zapisano wymaganie języków jako jednego edytowalnego pola PDF na całą geometrię komponentu; użytkownik pytał o wykonalność przyszłego eksportu. Sprawdzono lokalną implementację AcroForm w jsPDF: obsługuje pole wielowierszowe, ale zwykły prostokątny tekst po edycji nie zachowuje oblewania nagłówka i kursywy tylko nazw. Nie zmieniano eksportu; zadanie otwarte w TODO.
- Drobna korekta stanu UI; bez dodatkowego testu przeglądarkowego.


## 2026-11-29 — Zasoby jako pojedyncza cyfra

- Dodano resources / Zasoby do kreatora i walidacji szablonu. Rozmiar domyślny 22,1 × 22,1 pt; placeholder 0 w kreatorze. Gotowa karta korzysta dokładnie z hand-drawn-digits używanego przy koszcie talentów, bez fontu systemowego.
- Wspólny ResourceInput przyjmuje cyfrę 0–9 albo pusty tekst. Obsługa w Projektowaniu i kliencie, walidacja globalnego zapisu oraz zachowanego API kopii. Druk/PDF dziedziczą krzywe bieżącej cyfry. Bez nowych tabel.
- Build TypeScript/Vite i składnia trzech PHP poprawne. Chrome: cyfra 8 na podglądzie i po zapisie, litera odrzucona w UI, 12 odrzucone przez API. Zwykły użytkownik zmienia lokalnie na 3, globalna karta nadal ma 8. Dane i sesje QA posprzątane. Lokalnie.


## 2026-11-29 — Ikonki czterech kart frakcji

- Przygotowano cztery statyczne SVG 512×512 z oryginalnych symboli frakcji, złoto #d8bb79 na przezroczystym tle. Źródła w plugin/klanarchia-edytor/assets/icons/karta-*.svg. Bez zewnętrznych grafik/fontów i bez zmiany oryginalnych logo.
- Jednorazowy idempotentny importer dodał ikonki do prywatnej biblioteki i przypisał je do czterech istniejących kart, przez standardowy zapis z rewizją. Kopia kart sprzed zmiany i skrypt w local-scripts/one-off/private-sheet-assets-20261129/. Ustawiono właściciela plików www-data po imporcie CLI. Nie poszerzano uploadu SVG ani nie zmieniano publikacji kart.
- Podgląd wszystkich symboli sprawdzony wizualnie. Chrome: wszystkie cztery ikonki dekodują się w Projektowaniu i na zwykłym koncie w Moich postaciach; bez błędów JS. Sesje testowe posprzątane. Lokalnie, bez wdrożenia.


## 2026-11-29 — Katalogi oficjalnych kart i gotowe PDF-y

- Dodano Twoja przestrzeń → Karty postaci z dwoma folderami: Klanarchia oraz Krew lodowej zmarzliny. Kolorowe okładki z istniejących materiałów, bez zmiany źródeł. Cztery obecne frakcje domyślnie należą do Klanarchii. Folder przygody pozostaje pusty. Moje postacie jest osobną pozycją na przyszłe zapisy; API/dane kopii zachowane, zapis na koncie nadal nieaktywny.
- folderId jest pojedynczym polem w konfiguracji karty i walidowanym dokumencie JSON; starsze karty odczytywane jako Klanarchia. Bez nowych tabel i kopiowania kart. Dodano rodzaj character obok faction/archetype. Definicje dwóch folderów po stronie serwera, bez panelu ich tworzenia na tym etapie.
- Gotowe PDF-y generowane po zapisie udostępnionej karty, zapisane poza katalogiem publicznym; Przygotuj PDF-y na liście Projektowania odświeża je po zmianach źródeł i buduje ZIP katalogu. Klient pobiera pojedynczy PDF albo komplet ZIP bez generowania. Uzupełnij otwiera dotychczasowy edytor, Wróć przywraca folder. Zmodyfikowana karta eksportowana lokalnie jak wcześniej.
- Klucz cache obejmuje kartę, bieżący szablon/talenty/paletę i wersję renderera. Nieaktualne/nieopublikowane pliki nie są udostępniane. Nowy upload zapisuje plik atomowo, stare wersje cache danej karty/kompletu usuwane z kontrolą ścieżki i nazwy. ZIP przez dostępne ZipArchive. Limit PDF 32 MB. Błąd przygotowania nie cofa zapisu karty.
- Przy przygotowaniu wykryto wcześniejsze przepełnienie aspektów Mechanistów (7 wierszy w 70 pt). W istniejącym polu szablonu zmniejszono interlinię 10,8 → 10 pt, bez zmiany fontu 9 pt i geometrii. Standardowy zapis z rewizją; kopia sprzed zmiany w local-scripts/one-off/private-sheet-assets-20261129/template-before-aspect-leading.json. Wszystkie cztery gotowe PDF-y przygotowane.
- Build TypeScript/Vite i PHP poprawne. Chrome: dwie okładki, cztery karty w Klanarchii, pusta przygoda, powrót z uzupełniania, sekcje zwinięte; zwykły użytkownik pobiera gotowy PDF i ZIP. PDF sprawdzony pdf-lib: 1 strona A4 i 24 interaktywne checkboxy; ZIP ma cztery PDF-y. Drugi test: zmiana katalogu w konfiguracji, zapis typu character, automatyczny PDF/ZIP, widok 390 px bez poziomego przewijania. Nieznany katalog odrzucony, użytkownik bez prawa przygotowywania PDF (403), wycofana karta z istniejącym PDF niedostępna (404). Czyszczenie cache zachowuje bieżący i niepowiązane pliki. Pierwsze próby wykryły przepełnienie i przerwanie testu przez HMR; po poprawce i ustabilizowaniu kodu scenariusze przeszły. Sesje i dane QA posprzątane. Lokalnie, bez wdrożenia.


## 2026-11-29 — Podział Klanarchii na rodzaje i foldery w Projektowaniu

- Klanarchia pokazuje sekcje Karty frakcji i Karty archetypów; pusta sekcja zachowuje nagłówek i wolne miejsce. Grupowanie pochodzi z istniejącego typu karty, wspólny helper dla katalogu klienta i Projektowania. Brak fikcyjnych kart/rekordów. Karty postaci mają osobną sekcję, jeśli są dostępne.
- Projektowanie → Karty postaci zaczyna się od tych samych dwóch folderów z okładkami. Liczby obejmują również nieudostępnione karty. Nowa karta dziedziczy wybrany katalog; Przygotuj PDF-y jest ograniczone do otwartego katalogu, z poziomu głównego działa na wszystkich.
- Build TypeScript/Vite poprawny. Chrome: klient i Projektowanie mają cztery frakcje i pustą sekcję archetypów; dwa katalogi w Projektowaniu, nowa karta utworzona lokalnie w przygodzie ma poprawny katalog w konfiguracji. Bez błędów JS; nie zapisywano danych testowych kart. Sesje QA posprzątane. Lokalnie.


## 2026-11-30 — Warianty szablonu Archetypy

- Na polecenie użytkownika uzupełniono wyłącznie listę wariantów istniejącego szablonu Archetypy: Egzorcysta, Inkwizytor, Kronikarz, Rzecznik, Siepacz, Szabrownik, Wiedźmiarz, Żarmistrz, Żerca. Nazwy z bazy archetypów, osobne UUID wariantów. Nie tworzono kart i nie przypisywano grafik/komponentów do wariantów.
- Standardowy zapis szablonu z kontrolą rewizji, kopia w local-scripts/one-off/archetype-variants-20261130/before.json. Odczyt potwierdza 9 wariantów, identyczne warstwy i komponenty, liczba kart bez zmian (4). Zmiana danych lokalnych, bez kompilacji i dodatkowych testów przeglądarkowych.


## 2026-11-30 — Pola archetypu: tekst, doświadczenie, groźba i żetony

- Dodano komponenty characterName / Imię lub przydomek, clan / Klan, experience / Doświadczenie, threat / Groźba, advantageTokens / Żetony przewagi. Skaza pominięta. Udostępnione w Dodaj komponent; nie wstawiano ich do istniejącego szablonu i nie utworzono kart.
- Wspólny mechanizm zestawów checkboxów rozszerzony z trzech do trzech/pięciu elementów. Dwa nowe zestawy mają po pięć niezależnych pozycji, wymiarów i ID; działają zaznaczenia, grupy, przesuwanie i wyrównywanie. Zestawy Żaru/użyć aspektów pozostają trzyelementowe.
- Żetony: domyślnie 0, zakres 0–3, cyfry kosztu talentów. Input i walidacja backendu ograniczają zakres; pusty draft normalizowany do 0 po blur. Teksty, nowe checkboxy i żetony obsłużone w edytorze technicznym/kliencie oraz zachowanym API kopii.
- Build TypeScript/Vite i PHP poprawne. Chrome: pięć pozycji menu, przesunięcie tylko piątego checkboxa, zapis/odczyt szablonu, unikalne ID, teksty i zaznaczanie 5+5 checkboxów, regresja Żaru 3, żetony odrzucają 4 i przywracają 0 po wyczyszczeniu. PDF sprawdzony pdf-lib: 13 checkboxów (5+5+3), dwa piąte zaznaczone. PHP: domyślne 0, wartości 0–3 poprawne, 4/-1/12/x i zestaw czterech checkboxów odrzucone. Liczba kart pozostała 4; testowy podgląd działał tylko w pamięci przeglądarki. Dane szablonu QA i sesje posprzątane. Lokalnie.


## 2026-11-30 — Wyłącznie ręczne przygotowanie PDF

- Usunięto z zapisu karty automatyczne generowanie PDF, pobieranie listy publikacji i przebudowę kompletów ZIP. Zapis wykonuje tylko PUT dokumentu. Istniejący przycisk Przygotuj PDF-y pozostaje jedynym wyzwalaczem przygotowania gotowych plików; eksport własnej wersji użytkownika nadal na żądanie. Unieważnianie nieaktualnych plików pozostaje.
- Kontrola kodu: save bez wywołań przygotowania; build TypeScript/Vite sprawdzony. Bez dodatkowych testów przeglądarkowych dla usunięcia automatyzacji. Lokalnie.

## 2026-11-30 — Ustawienia pól tekstowych

- Dodano sampleText i textStyle: przykład wyłącznie w szablonie, rozmiar 4–72 pt i wyrównanie lewo/prawo. Dotyczy ogólnego tekstu, imienia/przydomka i klanu. Backend zachowuje i waliduje ustawienia.
- Wspólny renderer Linux Libertine w SVG stosuje ustawienia w podglądzie, na karcie, wydruku i PDF; input służy wpisywaniu wartości. Eksport nie powiela tekstu inputa.
- Sprawdzono kompilację TypeScript/Vite oraz składnię PHP. Bez dodatkowej sesji testów przeglądarkowych. Lokalnie.

## 2026-11-30 — Skaza, relacje i ręczne aspekty

- Dodano scar, clanRelations i notableAspects do menu szablonu, wspólnego modelu i walidacji PHP. Duże textarea w edytorach, wielowierszowy renderer Linux Libertine, zapis w values. Nie zmieniano istniejących kart ani szablonów.
- Ręczne aspekty rozdzielane przecinkiem, podświetlane jak aspekty bez checkboxów i odwołań do bazy. Wydruk usuwa również textarea, pozostawiając wspólne krzywe tekstu.
- Build TypeScript/Vite i składnia trzech plików PHP poprawne. Krótki test Chrome: trzy textarea, render wielowierszowy, przecinki i podświetlenia ręcznych aspektów, brak pól checkboxów oraz błędów składu. Test bez zapisów do bazy. Lokalnie.

## 2026-11-30 — Domyślne cechy archetypów

- Bazy → Archetypy: dziewięć wartości 1–9 na istniejący archetyp, edycja tabeli, zapis kompletnego wiersza przez nowe API archetype-traits. Opcje WP per UUID, blokada transakcyjna i rewizje; bez nowych tabel. Brak danych pozostaje pusty — użytkownik zaproponował odczyt z PDF, pliku jeszcze nie dostarczono.
- Komponent Cechy tworzy dziewięć niezależnych pól trait w grupie; traitKey mapuje mechanikę. Wspólne cyfry talentów, pozycjonowanie, warianty i eksport. Zakres 1–9 w edytorach i walidacji backendu. Nie zmieniano istniejących kart i szablonów.
- Wybór wariantu o nazwie archetypu ustawia archetypeId i wypełnia wszystkie cechy; wybór archetypu dopasowuje wariant. Ponowne przełączenie pobiera domyślne liczby. Brakujące pola uzupełnia również walidacja karty po stronie serwera.
- Build i PHP lint poprawne. PHP w pamięci: dziewięć archetypów, zakresy/liczby całkowite, szablon trait, identyfikacja wariantu, domyślne 1–9, zachowanie nadpisanej wartości, odrzucenie 0. Chrome z atrapą API: dziewięć kontrolek na archetyp, wybór dwóch wariantów wypełnia i zmienia dziewięć wartości. Testowe liczby wyłącznie w pamięci; bez zapisów do bazy i bez nowych kart. Lokalnie.

## 2026-11-30 — Import cech z PDF

- Użytkownik wskazał wydanie kart 38, strony 5–15. Faktyczny plik zbiorczy w katalogu InDesign: Klanarchia_karty_postaci_38__.pdf. Dziewięć archetypów znajduje się na stronach 5–13; 14 to karta klanarchii, 15 narratora. Źródła zachowane bez zmian.
- Odczytano tekst z PDF i porównano wszystkie 81 cyfr z obrazami kolumn cech. Import dopasowany po nazwach do istniejących UUID archetypów, przez standardową funkcję zapisu z rewizją. Przygotowano kopię starych opcji; zweryfikowano odczyt wszystkich wartości i niezmienione liczby kart/szablonów oraz ich wersji.
- Dane i procedura jednorazowa poza Git: local-scripts/one-off/archetype-traits-20261130/ (source.pdf, import.json z SHA-256, obrazy stron, before-import.json, import-result.json, import.php). Tabela wartości w dokumencie Edytor kart postaci. Żadnych nowych kart, zmian układu, generowania PDF ani wdrożenia.

## 2026-11-30 — Podgląd liczb w bazie archetypów

- Domyślnie tabela cech wyświetla liczby, bez formularzy i kolumny zapisu. Przycisk Tryb edycji odsłania inputy oraz zapis wierszy; Zakończ edycję chowa je. Podgląd korzysta z zapisanych wartości, drafty zachowane do ponownego włączenia edycji w tej sesji panelu.
- Build poprawny; Chrome z atrapą API: brak inputów na starcie, obecne liczby, formularze po włączeniu, ponownie ukryte po zakończeniu. Bez zmian danych. Lokalnie.

## 2026-11-30 — Widoczne uzupełnianie danych i grupa cech

- Zgodnie z korektą użytkownika przeniesiono zakresy i przycisk do stałego panelu nad polami lewej kolumny. Frakcja: aspekty/talenty/języki, archetyp: cechy. Uzupełnij danymi z bazy uruchamia tylko zaznaczone zakresy. Nowa opcja autoFill.traits walidowana i zachowywana w dokumencie; cechy pobierane ze świeżego GET. Hamburger zawiera wybór źródła, bez uzupełniania.
- Usunięto podmianę cech przy samym wyborze archetypu/wariantu oraz domyślne dopisywanie brakujących wartości podczas zapisu backendu. Dopasowanie wariantu do archetypu pozostaje.
- Wspólny TraitFields w edytorze projektowym i kliencie: jedna zwinięta sekcja Cechy, dziewięć podpisanych pól w kolejności mechanicznej. Kliknięcie podglądu otwiera sekcję przez dotychczasowe reveal.
- Build i PHP lint poprawne. Chrome z atrapą API: jedna grupa z dziewięcioma inputami, uzupełnianie dwóch archetypów przyciskiem, wyłączenie zakresu blokuje przycisk. Bez zapisów prawdziwych kart i bez wdrożenia.

## 2026-11-30 — Delikatne cyfry cech

- Cyfry cech w szablonie i na karcie mają jasnoszary kolor #b8b8b8, aby można było nadpisywać je ołówkiem. Parametr faint wspólnego ResourceValue tylko dla trait; kolor zapisany w SVG przechodzi na wydruk i PDF.
- Build TypeScript/Vite poprawny. Dla zmiany koloru bez dodatkowych testów przeglądarkowych. Lokalnie.

## 2026-11-30 — Dalsze rozjaśnienie cech

- Na prośbę użytkownika rozjaśniono cyfry cech z #b8b8b8 do #d4d4d4 we wspólnym SVG podglądu, wydruku i PDF. Wyłącznie zmiana koloru, bez dodatkowych testów. Lokalnie.

## 2026-11-30 — Podgląd niepełnego układu talentów

- Istniejący generator już rozdzielał liczbę komponentów od wierszy/kolumn. Dodano w dialogu podgląd zajętych i wolnych miejsc oraz opis liczby tworzonych komponentów. 3 kolumny × 4 wiersze i 11 talentów zostawia prawy dolny narożnik wolny. Indywidualne pozycjonowanie po dodaniu pozostaje. Nie zmieniano zapisanych szablonów.
- Build poprawny. Chrome: 11 zajętych komórek i jedna ostatnia pusta, callback [11,4,3]; pojedynczy talent nadal [1,1,1]. Bez zapisów do bazy. Lokalnie.

## 2026-11-30 — Pobieranie talentów archetypów

- Nowe API sheet-archetype-talents/<UUID> zwraca aktywne talenty kategorii archetypu według kolejności bazy oraz opcjonalny kod pustego talentu. Rozszerzono panel archetypu o niezależny zakres Talenty; działa także przy wyłączonych Cechach. Przypisuje talenty do widocznych miejsc wybranego wariantu, nadmiarowe miejsca wypełnia pustym talentem. Brak pustego rekordu oznacza pominięcie. Raportuje brak miejsc.
- Odczyt bazy potwierdził pusty talent GS5F-YBRQ; nie tworzono nowego. Ten sam fallback dostępny dla frakcji. Listy autora/klienta wyświetlają etykietę Pusty talent. Przypisanie nowego talentu archetypu czyści wcześniejsze zaznaczenie dostępności tego miejsca.
- Build i PHP lint poprawne. Odczyt wszystkich dziewięciu kategorii: po dziewięć talentów, Egzorcysta dziesięć (dodatkowy istniejący talent o nazwie test); zachowano dane. Sprawdzono zgodność kategorii każdego kodu oraz pustą treść i dostępny szablon pustego talentu. Chrome z atrapą API: dziewięć rzeczywistych talentów i dwa puste w 11 miejscach, wartości cech bez zmian przy wyłączonym zakresie, przycisk blokowany przy braku zakresów. Bez zapisu prawdziwych kart i bez wdrożenia.

## 2026-11-30 — Jednoliniowa stopka kart

- Dodano wspólną stałą stopkę SheetCardFooter w Canvas: Klanarchia © WhatTheFrog.pl  wersja: RRRRMMDDGGMM, 5,5 pt Linux Libertine, lewy dół A4. Czas z updatedAt zapisu karty, Europe/Warsaw; przed zapisem niezapisana. Nie zależy od wariantów ani pól szablonu.
- Stopka jako wirtualny komponent SVG przechodzi przez dotychczasowy wydruk i eksport PDF. Fingerprint przygotowanych PDF-ów renderer 1→2 unieważnia pliki bez stopki; nie generowano ich automatycznie.
- Build i PHP lint poprawne. Chrome: treść i 12 cyfr czasu zimowego, zmiana dnia w czasie letnim, brak daty przed zapisem, udany eksport PDF z wyrenderowaną stopką. Bez zmian zapisanych kart i bez wdrożenia.

## 2026-11-30 — Immortal i tekst stały szablonu

- Skopiowano wskazany font systemowy Immortal do zasobów projektu (oryginał bez zmian). Oddzielny loader fontu na żądanie, wybór textStyle.fontFamily libertine/immortal w inspektorze tekstu; pozostałe renderery talentów/aspektów bez zmiany. Pola wpisywane używają dołączonego @font-face, podgląd/druk/PDF krzywych tego samego pliku.
- staticText / Tekst stały: treść w szablonie, domyślnie Immortal 12 pt, niezależny komponent z wariantami i grupami. Bez fieldId, bez inputa i bez pozycji w panelach edytora karty/klienta. Wartość nie zależy od values karty. PHP zachowuje treść i font, waliduje zakresy.
- PHP lint i build poprawne. Chrome z atrapą API: menu, wpisanie tekstu stałego, zmiana obu fontów, zapis modelu, polskie znaki, rendering karty bez inputa, eksport PDF. Odczyt fontu potwierdził polskie litery, cyfry i ©. PHP walidacja w pamięci: treść i Immortal zachowane, brak fieldId, nieznany font odrzucony. Bez zmian istniejących kart/szablonów i bez wdrożenia.

## 2026-11-30 — Środkowanie i kolor tekstów z palety

- Dodano align:center i colourId w textStyle. Inspektor oferuje wyłącznie zapisane kolory, bez pickera i własnego HEX; PHP waliduje UUID aktywnego koloru w bazie. Wyśrodkowanie liczone osobno dla każdego wiersza.
- Tekst stały, zwykłe pola i ręczne aspekty stosują kolor/środkowanie w SVG; input podczas wpisywania pokazuje ten sam kolor przez zmienną CSS. Wydruk i PDF korzystają ze wspólnego renderu. Domyślna czerń zachowana.
- Build i PHP lint poprawne. Chrome z atrapą API: tylko dwa udostępnione kolory w select, brak input color, zapis center/colourId, wyśrodkowany obrys liter i odpowiedni fill, udany eksport PDF. PHP w pamięci: ustawienia zachowane, dowolny HEX i UUID spoza palety odrzucone. Bez zapisów prawdziwych szablonów i bez wdrożenia.

## 2026-11-30 — Klonowanie komponentu bez przesunięcia

- Dodano Klonuj obok kosza w inspektorze. Głęboka kopia w tej samej pozycji/warstwie, zachowane ustawienia i źródło grafiki, nowe ID komponentu, pól, pozycji aspektów i grupy logicznej zestawu checkboxów. Grupowanie wizualne źródła odłączone. Kopia dodawana nad oryginałem i zaznaczana; jedno Cofnij. Limit i blokady respektowane.
- Build poprawny. Chrome z atrapą API: klon tekstu stałego ma identyczną geometrię/treść/styl, inne ID, działa Cofnij/Ponów i zapis modelu. Żar: sześć unikalnych pól po klonowaniu, osobne grupy logiczne i zachowane pozycje. Bez zapisu rzeczywistych szablonów i bez wdrożenia.

## 2026-11-30 — Nagłówki dziewięciu archetypów

- W szablonie Archetypy przemianowano istniejący Tekst stały z treścią EGZORCYSTA na Egzorcysta i przypisano do wariantu Egzorcysta. Utworzono osiem kopii w identycznej pozycji i stylu, z nazwami/treścią pozostałych archetypów i odpowiednimi variantId. Wszystkie treści wielkimi literami, Immortal 20 pt, środek i biały z palety.
- Zapis przez ke_sheet_save na najnowszym stanie użytkownika: rewizja 18→19. Odczyt kontrolny: dokładnie jeden nagłówek na wariant, osiem nowych komponentów, oryginalny ID Egzorcysty zachowany, geometria/styl i pozostałe komponenty/warstwy/warianty zgodne z kopią. Nie tworzono kart ani PDF-ów.
- Kopie i skrypty poza Git w local-scripts/one-off/archetype-labels-20261130/: before.json (pierwszy odczyt 17), before-latest.json (18) i after.json (19). Lokalnie, bez wdrożenia.

## 2026-11-30 — Komplet kart archetypów

- Na polecenie użytkownika utworzono osiem brakujących kart: Inkwizytor, Kronikarz, Rzecznik, Siepacz, Szabrownik, Wiedźmiarz, Żarmistrz, Żerca. Istniejący Egzorcysta pozostawiony bez zmian, razem dziewięć kart archetypów. Katalog Klanarchia, PL, udostępnione lokalnie jak karta wzorcowa. Ikon nie dopisywano, źródłowy Egzorcysta również bez ikonki.
- Każda nowa karta używa szablonu Archetypy w rewizji 20 i własnego wariantu; dziewięć cech z bazy, dziewięć talentów własnej kategorii w kolejności bazy oraz dwa puste talenty GS5F-YBRQ (11 miejsc). Tekstów testowych i zaznaczeń Egzorcysty nie kopiowano. Żetony domyślnie 0 przez walidator.
- Zapis przez ke_sheet_card_save z rewizją 0. Preflight wszystkich planów przed zapisem, odczyt kontrolny 72 cech i wszystkich przypisań talentów/wariantów; dziewięć unikalnych kart archetypów. Porównano wszystkie wcześniej istniejące karty i cały szablon — bez zmian. Nie generowano PDF i nie wdrażano online.
- Kopia stanu, plan i wyniki poza Git w local-scripts/one-off/archetype-cards-20261130/ (before.json, plan.json, result.json, create.php).

## 2026-11-30 — Ukrycie zera żetonów przewagi

- Canvas przekazuje pusty tekst do renderera cyfry dla Żetonów przewagi równych 0 lub bez wartości. Dane i kontrolka edycji zachowują 0, wartości 1–3 bez zmian. Wspólny SVG obejmuje wydruk i PDF. Wyłącznie lokalna zmiana warunku wyświetlania, bez dodatkowych testów.

## 2026-11-30 — Wygodniejsza edycja cech u klienta

- Poszerzono tylko panel Twojej przestrzeni z 400 do 500 px na desktopie, zwiększono litery kontrolek i nazw do 15 px, nagłówki 16 px. Cechy jako siatka dwóch kolumn z nazwą i polem cyfry; responsywne zwężanie panelu i jedna kolumna na małych szerokościach. Projektowanie bez zmiany szerokości.
- Kliknięcie cechy na preview rozwija istniejącą sekcję, ustawia fokus w odpowiednim input i zaznacza jego cyfrę. Pozostałe komponenty zachowują dotychczasowe reveal.
- Build poprawny. Chrome z atrapą API: panel 500 px, sekcja zwinięta na starcie, po kliknięciu cyfry fokus/selection 0–1, dwie kolumny, wpisanie 8 aktualizuje SVG, przy 390 px jedna kolumna. Bez zmian bazy i bez wdrożenia.

## 2026-11-30 — Alfabetyczna lista kart w Projektowaniu

- Lista autora sortuje wszystkie pobrane karty po document.name przez localeCompare pl, bez rozróżniania wielkości liter, z naturalną kolejnością liczb i stabilnym rozstrzyganiem remisu po ID. Podziały folderów i typów bez zmian; data edycji nie zmienia pozycji.
- Build poprawny. Prosta zmiana sortowania bez dodatkowych testów przeglądarkowych i bez zapisu do bazy. Lokalnie.

## 2026-11-30 — Kadzielnica Egzorcysty w SVG

- Przygotowano próbny prawdziwy wektor zaakceptowanej środkowej wersji PNG: jednokolorowe ścieżki, przezroczyste prześwity i tło, zachowane kadzielnica/dym/narożniki. Usunięto pozostałości tła przez maskę koloru i wektoryzację konturów; bez osadzania rastra. Narzędzie potrace 2.1.8 tylko w tymczasowym katalogu kontenera, bez zmiany zależności projektu.
- Pliki podglądowe output/archetype-icons/egzorcysta.svg i egzorcysta-bialy.svg: identyczne ścieżki, currentColor z domyślną srebrną/białą barwą. Zestawienie egzorcysta-podglad.png. SVG około 31 KB, kontrola brak image/data:image/script i wizualny przegląd renderu obu kolorów poprawne.
- Źródło i skrypt poza Git: local-scripts/one-off/archetype-icons-20261130/. To propozycja do oceny, bez importu do biblioteki i bez zmian szablonów, kart lub wdrożenia.

## 2026-11-30 — Ikona kadzielnicy przypisana Egzorcyście

- Na polecenie użytkownika skopiowano srebrny SVG do assets/icons/karta-egzorcysta.svg i zarejestrowano po ścisłej kontroli elementów/aktywnej treści w prywatnej bibliotece (1254 × 1254, UUID 2a684962-3f58-45de-a100-40b58ee73699). Właściciel/grupa www-data.
- Przypisano iconId do istniejącej karty Egzorcysty e727d787-9f19-4775-b7b9-ee45cc7905ba przez standardowy zapis, rewizja 6→7. Odczyt kontrolny ikony i SHA-256 pliku poprawny; pozostałe dane tej karty i wszystkie inne karty bez zmian. Bez modyfikacji szablonu i bez dodawania ikony na planszę.
- Kopie przed/po i skrypt poza Git w local-scripts/one-off/archetype-icons-20261130/. Bez generacji PDF i bez wdrożenia.

## 2026-11-30 — Propozycje pozostałych ikon archetypów

- Przygotowano do oceny osiem nowych rysunków wektorowych bez narożników: dokument/pieczęć Inkwizytora, księga/pióro Kronikarza, maska Rzecznika, tasak Siepacza, hak/lina Szabrownika, rytualny nóż/misa Wiedźmiarza, narzędzie/kryształ Żarmistrza i amulet z kłów Żercy. Kontury SVG tworzone bezpośrednio, bez generowania kolejnych bitmap.
- Do zestawienia dodano osobną kadzielnicę bez narożników, uzyskaną z dotychczasowej maski i wektoryzacji; pierwotny plik i przypisana ikona Egzorcysty zachowane. Nowe pliki tylko w output/archetype-icons/bez-ramki/: 9 srebrnych i 9 białych SVG, wspólne viewBox 512 × 512 i currentColor, przezroczyste tło. Podgląd zestaw-archetypow.png; paczka archetypy-bez-ramek.zip katalog wyżej.
- Kontrola 18 plików: brak rastra i aktywnej zawartości, identyczne ścieżki par biały/srebrny. Przegląd wizualny zestawienia poprawny. To propozycje stylistyczne do oceny, bez importowania do biblioteki i bez podmiany ikon kart. Skrypty robocze poza Git w local-scripts/one-off/archetype-icons-20261130/.

## 2026-11-30 — Przypisanie kompletu ikon archetypów

- Na polecenie użytkownika zaimportowano dziewięć srebrnych SVG bez narożników do prywatnej biblioteki i przypisano do odpowiadających kart. Egzorcysta 7→8, pozostałe karty 1→2. Źródła w assets/icons/archetyp-*.svg; wcześniejszy plik kadzielnicy z narożnikami i jego asset zachowane.
- Kontrola XML/aktywnej treści, SHA-256 i odczytu dziewięciu iconId poprawna; właściciel/grupa www-data. Porównanie dokumentów z kopią: zmieniono tylko iconId. Karty frakcji i szablony bez zmian. Bez dodawania ikon na plansze kart, bez PDF i bez wdrożenia.
- Kopia stanu i mapowanie UUID w local-scripts/one-off/archetype-icons-20261130/cards-before-all-icons.json i assigned-icons.json; skrypt assign-all.php poza Git.

## 2026-11-30 — Poprawione ogniwa Egzorcysty i rastrowy Siepacz

- Na prośbę użytkownika zachowano oryginały w assets/icons/zrodla/: egzorcysta-oryginal-zloty.png, egzorcysta-oryginal-srebrny.png oraz wcześniejszy egzorcysta-wersja-przezroczysta.png. Źródła w Codex również zachowane. Potwierdzono zasadę trwałego przechowywania rastrów przed wektoryzacją.
- Poprawiono kadzielnicę, wracając do pierwotnego srebrnego rastra z tłem (bez artefaktów automatycznego usuwania tła), przywracając siedem otworów ogniw i zachowując drobniejsze prześwity przy wektoryzacji. W SVG nadal brak narożników. Poprawiona srebrna i biała wersja zapisane w assets/icons/ oraz output/archetype-icons/bez-ramki/; paczka ZIP odświeżona. Stary SVG zachowany poza Git.
- Nowy asset Egzorcysty 40880d91-9ac2-4b30-a6d1-28906bd73fea przypisany standardowym zapisem, rewizja 8→9. Odczyt iconId i sumy pliku poprawny; inne dane karty i inne karty bez zmian. Render potwierdza przezroczyste środki siedmiu poprawionych oczek. Przegląd porównania przed/po wykonany.
- Imagegen: wygenerowano nową ilustrację Siepacza w stylu pierwotnej kadzielnicy — duży wyszczerbiony tasak, ręcznie ryta faktura, srebro/grafit, bez ramki. Zapisano PNG w assets/icons/zrodla/siepacz-oryginal-raster-v1.png. Raster pozostaje do oceny przed wektoryzacją; istniejącej ikony Siepacza nie zmieniano. Bez budowania aplikacji (zmiany assetów/danych), bez PDF i bez wdrożenia.

## 2026-11-30 — Raster Inkwizytora: klucz i sztylet

- Użytkownik zmienił motyw Inkwizytora z dokumentu/pieczęci na skrzyżowany klucz ze sztyletem. Wygenerowano rastrową ilustrację srebrnym tuszem na graficie, bez narożników. Pierwsza generacja niepotrzebnie dodała kadzielnicę; druga usuwa wyłącznie ten element i pozostawia skrzyżowane przedmioty.
- Zachowano oba PNG w assets/icons/zrodla/: inkwizytor-oryginal-raster-v1.png (propozycja właściwa) i inkwizytor-proba-z-kadzielnica.png (próba). Wersja właściwa pokazana użytkownikowi. Nie wektoryzowano i nie zmieniano przypisanej ikony karty.
- Poprzedzająca próba korekty rastrowego Siepacza dwukrotnie zablokowana przez generator (violence); nie powstała nowa wersja Siepacza. Jego oryginał zachowany.

## 2026-11-30 — Inkwizytor: nowy koncept samego klucza

- Użytkownik zastąpił koncept skrzyżowanych przedmiotów samym kluczem. Wygenerowano nową ilustrację rastrową: duży stary klucz, srebrne ryte kształty na graficie, bez ramki i dodatkowych przedmiotów.
- PNG zachowany jako assets/icons/zrodla/inkwizytor-klucz-raster-v1.png. Poprzednie rastry również zachowane. Propozycja pokazana do oceny, bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Wektor zaakceptowanego klucza Inkwizytora

- Użytkownik zaakceptował raster klucza na przeciwnej przekątnej (ucho prawy górny, zęby lewy dolny), z miejscem na osobne narożniki. Zachowano PNG jako assets/icons/zrodla/inkwizytor-klucz-raster-v2.png; wersja v1 i starsze koncepty pozostają.
- Wektoryzacja v2 do rzeczywistych ścieżek z przezroczystym tłem, bez przesuwania lub automatycznego kadrowania obiektu: viewBox 1254 × 1254, currentColor, około 112 KB. Srebrna/biała wersja w output/archetype-icons/inkwizytor-klucz*.svg oraz assets/icons/archetyp-inkwizytor-klucz*.svg. Narożniki nie są częścią pliku.
- Sprawdzono brak osadzonego rastra i aktywnej treści, przezroczyste ucho i dwa zarezerwowane narożniki; porównano wizualnie PNG/SVG (inkwizytor-klucz-porownanie.png). Bez przypisania nowej ikony do karty i bez wdrożenia.

## 2026-11-30 — Klucz jako ikona Inkwizytora

- Zaimportowano sprawdzony archetyp-inkwizytor-klucz.svg do prywatnej biblioteki (1254 × 1254, UUID 00a9829f-152f-4a66-8dfa-fa01a1f77ceb) i przypisano Inkwizytorowi, rewizja 2→3. Potwierdzono przypisanie poprawionej kadzielnicy Egzorcysty 40880d91-9ac2-4b30-a6d1-28906bd73fea; była już aktualna, więc bez kolejnego zapisu (rewizja 9).
- Kontrola XML/aktywnej treści, SHA-256, odczytu iconId i uprawnień www-data poprawna. Poza iconId Inkwizytora dokumenty kart bez zmian; wszystkie pozostałe karty i szablony zachowane. Kopie i wyniki w local-scripts/one-off/archetype-icons-20261130/cards-before-key-censer.json oraz key-censer-assigned.json. Bez PDF i wdrożenia.

## 2026-11-30 — Raster pióra Kronikarza

- Użytkownik wybrał dla Kronikarza samo pióro do pisania zamiast książki z piórem. Wygenerowano srebrną ilustrację w rytym stylu na graficie: pióro prawy górny, ścięta końcówka pisarska lewy dolny, wolne przeciwne narożniki, bez ramki.
- Oryginalny PNG zachowany w assets/icons/zrodla/kronikarz-pioro-raster-v1.png. Pokazano propozycję do oceny; bez wektoryzacji i bez zmiany przypisanej ikony karty.

## 2026-11-30 — Pióro SVG jako ikona Kronikarza

- Zaakceptowany raster pióra przekształcono na prawdziwe ścieżki SVG, bez tła i ramki, zachowując położenie oraz prześwity. Srebrna/biała wersja w assets/icons/archetyp-kronikarz-pioro*.svg i output/archetype-icons/kronikarz-pioro*.svg; raster źródłowy zachowany. ViewBox 1254 × 1254, około 98 KB.
- Kontrola braku rastra/aktywnej treści, przezroczystych narożników i wizualnego porównania PNG/SVG poprawna. Import do prywatnej biblioteki (UUID 7d12b0d7-3fa4-4403-80f9-bc197eddedf4), przypisano Kronikarzowi, rewizja 2→3. Odczyt iconId i sumy pliku poprawny; pozostałe dane kart i szablony bez zmian.
- Kopie przed/po i skrypty poza Git w local-scripts/one-off/archetype-icons-20261130/. Zmiana w aplikacji lokalnej, bez wdrożenia PROD i bez generacji PDF.

## 2026-11-30 — Raster maski Rzecznika

- Użytkownik wskazał maskę balową tylko na oczy, na patyczku do przykładania do twarzy. Wygenerowano srebrną, ryto zdobioną półmaskę z dwoma dużymi otworami na oczy i długą rączką; bez pełnej twarzy i ramki. Układ zostawia lewy górny i prawy dolny narożnik wolny.
- PNG zachowany w assets/icons/zrodla/rzecznik-maska-raster-v1.png. Propozycja pokazana do oceny, bez wektoryzacji i bez zmiany przypisanej ikony karty.

## 2026-11-30 — Raster noża Siepacza

- Użytkownik zaakceptował kierunek szerokiego krótkiego noża zamiast tasaka. Wygenerowano sam nóż z prostą rękojeścią, szerokim ostrzem, kilkoma wyszczerbieniami i rytymi śladami zużycia. Srebro/grafit, układ lewy dolny–prawy górny, wolne narożniki, bez ramki.
- PNG zachowany w assets/icons/zrodla/siepacz-noz-raster-v1.png. Starszy raster tasaka również pozostaje. Propozycja pokazana do oceny, bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Raster kotwiczki Szabrownika

- Użytkownik podtrzymał motyw kotwiczki. Wygenerowano bogatszą rycinę trójramiennego haka wspinaczkowego z liną i jedną luźną pętlą, srebro/grafit, bez ramki. Główka prawy górny, lina lewy dolny, przeciwne narożniki wolne.
- Oryginalny PNG zachowany w assets/icons/zrodla/szabrownik-kotwiczka-raster-v1.png. Propozycja pokazana do oceny, bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Raster trofeum Żercy

- Użytkownik wybrał trofeum bestii dla Żercy. Wygenerowano duży kieł obwiązany skórzanym rzemieniem, z małą pętlą, srebrna rycina na graficie, bez ramki. Korzeń prawy górny, czubek lewy dolny, przeciwne narożniki wolne.
- PNG zachowany w assets/icons/zrodla/zerca-kiel-raster-v1.png. Propozycja pokazana do oceny, bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Raster naszyjnika-fetyszu Wiedźmiarza

- Użytkownik wybrał fetysz w postaci naszyjnika z osobliwymi przedmiotami. Wygenerowano skórzany sznur z rozwidlonym korzeniem obwiązanym nicią, kościanymi paciorkami, kamieniem i małym zawiniątkiem. Srebrna rycina na graficie, bez ramki, pętla prawy górny, zawieszki lewy dolny.
- PNG zachowany w assets/icons/zrodla/wiedzmiarz-fetysz-raster-v1.png. Propozycja pokazana do oceny, bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Raster narzędzia Żarmistrza

- Użytkownik poprosił o mniej współczesne narzędzie z wbudowanym żarem. Wygenerowano ręcznie kute szczypce z nitowanym mechanizmem i dużym kryształem osadzonym przy przegubie w metalowych łapach. Srebrna rycina na graficie, bez ramki, układ lewy dolny–prawy górny, wolne przeciwne narożniki.
- PNG zachowany w assets/icons/zrodla/zarmistrz-narzedzie-raster-v1.png. Propozycja pokazana do oceny; bez wektoryzacji i bez podmiany przypisanej ikony karty.

## 2026-11-30 — Uproszczone SVG sześciu pozostałych ikon

- Użytkownik poprosił o wektoryzację nowych rastrów z mniejszą ilością detali. Przygotowano Rzecznika (maska na patyczku), Siepacza (nóż), Szabrownika (kotwiczka/lina), Wiedźmiarza (naszyjnik-fetysz), Żarmistrza (szczypce/żar) i Żercę (kieł). Wszystkie źródłowe PNG zachowane.
- Przed trasowaniem ograniczono mikrokreskowanie i drobne plamki, zachowując duże prześwity i sylwetki. Jednokolorowe SVG z przezroczystym tłem, bez ramki; oryginalny viewBox 1254 × 1254 i położenie obiektów zachowane. Rozmiary około 26–110 KB.
- Sześć par srebrny/biały w output/archetype-icons/uproszczone/ i assets/icons/archetyp-<motyw>*.svg; paczka output/archetype-icons/uproszczone-svg.zip. Podgląd sześciu ikon pokazany użytkownikowi. Sprawdzono brak rastra/aktywnej treści, zgodność geometrii par i kadrowania; przegląd wizualny poprawny.
- Nie podmieniono jeszcze iconId kart ani nie zmieniono trzech wcześniej zaakceptowanych SVG Egzorcysty/Inkwizytora/Kronikarza. Bez generowania PDF i bez wdrożenia. Skrypt roboczy vectorize-simplified.cjs poza Git.

## 2026-11-30 — Podmiana sześciu ikon na nowe SVG z rastrów

- Na polecenie użytkownika przypisano nowe srebrne, uproszczone SVG Rzecznikowi, Siepaczowi, Szabrownikowi, Wiedźmiarzowi, Żarmistrzowi i Żercy. Wszystkie sześć kart 2→3. Egzorcysta, Inkwizytor i Kronikarz zachowują wcześniej zaakceptowane ikony.
- Import do prywatnej biblioteki po kontroli XML/aktywnej treści, SHA-256 i właściciela www-data. Odczyt iconId oraz porównanie dokumentów poprawne: zmieniono wyłącznie ikony; pozostałe karty i szablony bez zmian. Źródłowe PNG oraz starsze ikony zachowane.
- Kopia stanu i mapowanie w local-scripts/one-off/archetype-icons-20261130/cards-before-simplified.json i simplified-assigned.json. Bez generowania PDF i bez wdrożenia PROD.

## 2026-11-30 — Etykieta Wypełnij w katalogu kart

- Zmieniono napis przycisku otwierającego kartę użytkownika z Uzupełnij na Wypełnij. Sama etykieta, bez zmiany działania i bez dodatkowych testów. Lokalnie.

## 2026-11-30 — Białe ikonki w wariantach szablonu Archetypy

- Użytkownik doprecyzował: tylko dodać białe ikony i przypisać warianty, układ zrobi sam; ikony mają być blisko nazw. Wstawiono dziewięć osobnych komponentów image w grupie Ikony archetypów, na tej samej warstwie co nazwy, po jednej grafice na właściwy variantId. Pozycja robocza tuż nad każdą nazwą, 28 × 28 pt.
- Nie przesuwano i nie zmniejszano żadnych istniejących tekstów. Wcześniejsza propozycja dopasowania nazwy do ikony nie została zapisana. Szablon zapisany przez ke_sheet_save 21→22. Odczyt kontrolny: dokładnie dziewięć ikon, jedna na wariant, wszystkie dotychczasowe komponenty/warstwy/warianty identyczne; dokumenty i rewizje kart bez zmian.
- Dziewięć białych SVG zaimportowano do prywatnej biblioteki po kontroli XML, aktywnej treści, SHA-256 i właściciela www-data. Kopie w local-scripts/one-off/archetype-icons-20261130/white-header-before.json i white-header-after.json. Bez generowania PDF i bez wdrożenia.

## 2026-11-30 — Wykluczenie podglądów i źródłowych rastrów z Gita

- Na wyraźne polecenie użytkownika dodano do .gitignore /output/ oraz /plugin/klanarchia-edytor/assets/icons/zrodla/. Pliki pozostają na dysku; oryginalne PNG nadal zachowujemy, ale nie wersjonujemy w Git. Docelowe SVG pozostają w repozytorium. Sprawdzono działanie reguł.

## 2026-12-03 — Kolor wartości liczbowych kart

- W szablonie dodano „Kolor liczby” dla żetonów przewagi, cech i zasobów: wybór z zapisanej palety, walidowany przy zapisie przez API. Pole numberColourId jest opcjonalne.
- Żetony przewagi bez wybranego koloru domyślnie #d4d4d4 jak cechy, także w istniejących szablonach. Zasoby pozostają granatowe; zero żetonów nadal ukryte. Wspólny renderer zachowuje kolor w podglądzie, wydruku i PDF.
- Wersja renderera gotowych PDF 2→3, ponowne przygotowanie wyłącznie ręczne. Bez zmian rekordów i bez wdrożenia produkcyjnego.
- npm run build (TypeScript i Vite), składnia PHP walidatora oraz git diff --check przeszły. Zapisu przez przeglądarkę nie testowano.

## 2026-12-03 — Wypełnienie ikony Groźby

- Użytkownik wskazał wzór `D:/GIT/Dimundi/wtf_www/output/ikona-grozba-fill.svg`. Skopiowano bez zmiany geometrii do src/assets. Pola threat wyświetlają tę sylwetkę po zaznaczeniu; pozostałe checkboxy bez zmian.
- Eksport przenosi również samodzielny element image do osadzonego data URL przy tworzeniu przezroczystego wyglądu pola. Dzięki temu interaktywny PDF korzysta z tej samej ikony. Renderer gotowych PDF 3→4; bez automatycznego generowania.
- Build TypeScript/Vite i git diff --check poprawne. Test przeglądarkowy bez bazy wyeksportował pięć pól z ikoną; pdf-lib potwierdził pięć checkboxów, jeden początkowo zaznaczony oraz możliwość zaznaczania i odznaczania wszystkich. Skrypty i PDF w local-scripts/one-off/threat-mark-20261203/. Bez wdrożenia PROD.

## 2026-12-03 — Podgląd Groźby w szablonie

- Każde pole threat w kreatorze i miniaturze pokazuje wskazane SVG z przezroczystością 50% oraz złotą ramką pomocniczą. Geometria obrazka taka sama jak w edytorze karty, bez pomniejszania o obramowanie CSS. Pozwala dopasować rozmiar i pozycję do obrysu na tle. Bez zmiany zapisanych danych.

## 2026-12-03 — Natychmiastowe zmiany pól pozycji

- Pola liczbowe kreatora wcześniej zatwierdzały wartość dopiero po utracie fokusu, więc kliknięcia małych strzałek nie przesuwały od razu elementu. Poprawne liczby przekazują teraz zmianę natychmiast, również przy strzałkach klawiatury. Puste pole nadal można poprawić; opuszczenie pustego pola przywraca bieżącą wartość. Blur nie powtarza już zatwierdzonej wartości.

## 2026-12-03 — Jasnoszare Zasoby

- Domyślny kolor liczby resources zmieniony z granatu na #d4d4d4, identyczny jak cechy i żetony przewagi. Wspólne renderowanie szablonu, kart, wydruku i PDF. Etykieta koloru w kreatorze ujednolicona. Jawnie wybrane kolory z palety zachowane; bez zmian danych i ikon Żaru. Renderer gotowych PDF 4→5, bez automatycznego generowania plików.

## 2026-12-03 — Czcionka liczby Zasobów

- Dodano numberFontFamily (handDrawn/libertine/immortal) oraz wybór Czcionka liczby w szablonie Zasobów. Walidacja i zachowanie pola po stronie API, bez zmiany rekordów.
- SheetNumberValue współdzielony przez szablon i kartę: dotychczasowe rysowane cyfry domyślne; pozostałe czcionki przez istniejący renderer ścieżek SheetTextValue z dopasowaniem do pola i kolorem liczby. Domyślna jasna szarość zachowana. PDF renderer 5→6. Bez wdrożenia.

## 2026-12-03 — Lżejsza biblioteka grafik i brak nowych duplikatów

- Endpoint grafik obsługuje preview=1: prywatny cache miniatur PNG do 320 px w podkatalogu previews, z osobną blokadą generowania i atomowym opublikowaniem. Uprawnienia i brak publicznego cache takie jak dla oryginałów; SVG przekazywane w oryginale. Małe rastry nie są powiększane.
- Kafelki ładują podglądy po wejściu w widoczny obszar (IntersectionObserver); do 60 Blobów zapamiętywanych w sesji. Pozostałe użycia PrivateSheetImage nadal pobierają oryginały.
- Upload pod blokadą .upload.lock wyszukuje SHA-256 przed utworzeniem pliku i rekordu. Także inna nazwa zwraca istniejące ID; archiwalny rekord jest przywracany. Oryginałów i istniejących duplikatów nie usuwano.
- Build TypeScript/Vite, składnia PHP i diff check poprawne. Test tests/sheet-asset-previews-wp.php potwierdził identyczne ID, jeden rekord, przywrócenie archiwalnego pliku, 320 × 240, 1 443 224 → 28 814 bajtów, identyczny SHA oryginału, ponowne użycie miniatury, poprawny REST i odmowę anonimowego dostępu. Tymczasowe pliki i rekord usunięto. Bez wdrożenia PROD.

## 2026-12-03 — Narzut żądań biblioteki grafik

- Użytkownik zgłosił brak odczuwalnego przyspieszenia po miniaturach. Pomiary wykazały około 2,5–3 s samej listy i dalsze 5,3–6,2 s na osiem osobnych podglądów. Próba zbiorczego endpointu podglądów nadal miała osobny narzut, więc nie pozostała w kodzie.
- Lista z previews=1 zwraca jednocześnie 24 dane miniatur; oryginalny format listy bez tego parametru zachowuje limit 50. Podglądy generowane raz w prywatnym katalogu. Kafelki używają inline data URL bez osobnych żądań.
- SheetAssetPicker zapamiętuje strony listy przez 60 s (do 20 stron), czyści cache po uploadzie i usunięciu. Deduplikacja uploadu bez zmian.
- Rzeczywisty pomiar DEV: 24 grafiki i metadane w 5,43/5,39 s jednym żądaniem, około 2 MB. Nie deklarujemy natychmiastowego pierwszego otwarcia. Izolowany test React/Playwright potwierdził 24 kafelki, jeden request przy pierwszym otwarciu, zero osobnych pobrań podglądów i zero nowych requestów po ponownym otwarciu. Build i składnia PHP poprawne. Narzędzia local-scripts/one-off/asset-performance-20261203/, bez zmian kart i wdrożenia.

## 2026-12-03 — Naprawa właściciela blokady uploadu

- Zgłoszenie Database operation failed: log PHP wskazał Permission denied przy fopen assets/.upload.lock, a HTTP 500 dotyczył POST sheet-backgrounds. Blokada została utworzona przez wcześniejszy test WP-CLI jako root:root 0644. To był błąd uprawnień, ukryty przez ogólny komunikat API.
- Naprawiono właściciela blokady i cache miniaturek na www-data. Dodano ke_sheet_asset_permissions: pliki tworzone przez root w CLI dziedziczą właściciela/grupę prywatnego katalogu (także oryginał, miniatura i jej blokada); pliki 0640, katalog podglądów 0750. Niepowodzenie otwarcia blokady uploadu zwraca teraz konkretny komunikat 503.
- Składnia PHP poprawna. Test jako www-data potwierdził upload, brak duplikatu, przywracanie archiwalnego pliku i miniaturę 320 × 240 bez zmiany oryginału. Dodano asercje właściciela oryginału oraz blokady, by wychwycić problem po testach jako root. Bez zmian istniejących danych kart i bez wdrożenia produkcyjnego.

## 2026-12-04 — Mroczny Instynkt

- Dodano darkInstinct do listy komponentów, modelu torów checkboxów i rendererów szablonu/karty. Trzy pola 18 × 18 pt (Żar ma 14), rozstaw 28 pt; osobne fieldIds i heatPositions, dostępne wspólne narzędzia grupowania i pozycjonowania.
- Walidacja komponentu szablonu, wartości globalnych i prywatnych kart rozszerzona o nowy tor. Standardowe zaznaczenie ptaszkiem działa również w istniejącym eksporterze interaktywnego PDF. Nie zmieniano zapisanych szablonów ani kart.
- Build TypeScript/Vite i składnia trzech plików PHP poprawne. Test walidacji bez zapisu w local-scripts/one-off/dark-instinct-20261204/validate.php. Bez wdrożenia.

## 2026-12-04 — Kolejność menu komponentów

- Menu Dodaj komponent sortowane alfabetycznie według polskich nazw, z locale pl. Bez zmiany kolejności elementów już ułożonych w warstwach szablonu.

## 2026-12-04 — Oddzielne miejsca na Dary Ciemności

- Nowy kind darkGift, osobne menu i grupa; wspólny dialog układu domyślnie 4 miejsca 2 × 2. Przeznaczenie grupy (tylko grupy miejsc talentów) lub pojedynczego miejsca można przestawić między talent/darkGift. Pozycje i identyfikatory zachowane, bez automatycznych zmian danych użytkownika.
- Projektowanie i PersonalCards mają DarkGiftFields poza sekcją Talenty; wybór, usunięcie i dostępność heksa. Puste miejsce darkGift nie renderuje niczego na karcie. Wstawiony dar używa wspólnego renderera talentów i PDF. Uzupełnianie z bazy nie zajmuje miejsc darkGift.
- Nowy endpoint card-dark-gifts i szczegóły /code: klasyfikacja wyłącznie flags.gift, brak archiwalnych i wycofanych rekordów. Klient dostaje zatwierdzone dary; projektant także pozostałe niewycofane. Szczegóły bez editorialNotes. Walidator zapisu karty odrzuca zwykły talent w miejscu darkGift. Nie rozszerzano przyszłego zapisu własnych kart o zmianę przypisania darów. Renderer przygotowanych PDF 6→7.
- PHP test bez zapisu: 258 oznaczonych darów dostępnych projektantowi, poprawne szczegóły, odmowa zwykłego talentu i dostępu anonimowego. Playwright z mock API potwierdził odrębną sekcję, brak grafiki pustego miejsca, wybór i usunięcie daru. Build TypeScript/Vite i PHP składnia przeszły. Narzędzia local-scripts/one-off/dark-gifts-20261204/. Bez wdrożenia PROD.

## 2026-12-04 — Usunięcie zmiany przeznaczenia miejsc talentów

- Na polecenie użytkownika usunięto przełączniki Przeznaczenie grupy i Przeznaczenie miejsca z właściwości szablonu. Talenty i Dary Ciemności pozostają odrębnymi komponentami wybieranymi podczas dodawania. Nie zmieniano zapisanych grup ani kart.

## 2026-12-04 — Ekskluzywne dary, usuwanie i numery miejsc

- Lista i walidacja szczegółów Darów Ciemności wykluczają flags.exclusive. W SQL zastosowano porównanie JSON_UNQUOTE do true: COALESCE na typie JSON z porównaniem liczbowym błędnie przepuszczał true i zostało to poprawione podczas testu. API zwraca 30 zwykłych darów zamiast 258 (228 promocyjnych ekskluzywnych wyłączone). Odblokowanie przez kody zapisane jako przyszłe zadanie, bez implementacji.
- DarkGiftFields: przycisk Usuń dar, jednoznaczne etykiety Miejsce 1–N i aktywne wyróżnienie. Klient po usunięciu czyści też nieużywane rekordy darów w swojej kopii, zachowując rekord używany w innym miejscu. Zmienianie Puste miejsce nadal działa.
- Podgląd podczas otwartej sekcji darów pokazuje numerowane placeholdery i znaczki numerów wstawionych darów. Kliknięcie ustawia zaznaczenie, rozwija i wskazuje odpowiednie pole konfiguracji. Pomocniki mają data-editor-only: druk usuwa je, eksporter SVG ich nie osadza. Po zamknięciu sekcji znikają. Renderer gotowych PDF 7→8.
- Build TypeScript/Vite i PHP składnia poprawne. Backend test odrzucił zwykłe i ekskluzywne talenty (również bezpośrednie URL) oraz anonimowy dostęp. Playwright na rzeczywistym komponencie PersonalCards z mock API i rzeczywistym rekordem daru: klik miejsca 3 wyróżnia wybór 3, wstawienie renderuje talent, przycisk Usuń dar i Puste miejsce oba usuwają go z podglądu, zamknięcie sekcji ukrywa numery. Bez zapisów w bazie i bez wdrożenia.

## 2026-12-04 — Jasne placeholdery i ładowanie Darów Ciemności

- Ciemne tło pochodziło ze specyficzniejszej reguły .ks-sheet button. Jawny selektor button.kc-gift-placeholder ustawia teraz delikatne złote tło #d0ab3c0a i kreskowaną ramkę jak w kreatorze, również przy hover/focus.
- DarkGiftFields przekazuje ID ładowanego miejsca do podglądu; w tym miejscu pojawia się jasna nakładka z kręciołkiem i tekstem Wczytywanie daru. Podgląd obserwuje też status składania SVG, więc sygnalizacja obejmuje czcionki/tekst po odebraniu danych. Wskaźnik jest tylko interfejsem (data-editor-only).
- Wczytane rekordy darów są zapamiętywane w instancji wyboru i ponowny wybór nie pobiera ich ponownie. Zabezpieczono callback po zamknięciu karty, żeby spóźniona odpowiedź nie zmieniała innej karty.
- Test rzeczywistego PersonalCards z mock API opóźnionym o 1,5 s: jasne tło potwierdzone przez computed style, wskaźnik widoczny w miejscu nr 3 podczas żądania, po wstawieniu znika, ponowny wybór bez drugiego żądania. Usuwanie i numeracja nadal poprawne. Build TypeScript/Vite poprawny. Skrypt client-loading-browser.cjs w local-scripts/one-off/dark-gifts-20261204/. Bez zmian bazy i wdrożenia.

## 2026-12-04 — Bez numerów na wstawionych darach

- Usunięto plakietkę numeru nakładaną na treść wstawionego Daru Ciemności oraz jej CSS. Numerowane pozostają puste placeholdery i pola konfiguracji; zaznaczenie właściwego miejsca nadal działa.

## 2026-12-04 — Pięć nowych archetypów w Klanarchii

- Użytkownik wskazał Śniącą, Znachorkę, Szturmowca, Generała Milenę i Guślarza; potwierdził katalog Klanarchia. Utworzono pięć podgrup Talenty archetypów, pięć wariantów szablonu i pięć szkiców globalnych kart (rewizja 1, public=false).
- W szablonie Archetypy dodano tylko warianty i pięć nagłówków staticText na podstawie aktualnego Egzorcysty, z zachowaniem jego pozycji i stylu Immortal. Font 18 pt; Szturmowiec 17,5 i Generał Milena 15 pt, aby zmieścić tekst w 160 pt. Metryki fontu i obecność polskich glifów sprawdzone przez opentype. Szablon 35→36. Istniejące komponenty i warstwy niezmienione.
- Nie zgadywano cech i talentów: brak domyślnych cech, 11 przypisań istniejącego pustego talentu na kartę, brak ikon. Bez nowych rekordów talentów i PDF. Odczyt po zapisie potwierdził nazwę, katalog, wariant, archetypeId i status szkicu; dokumenty/rewizje poprzednich kart niezmienione.
- Kopia przed, plan, narzędzia i wynik: local-scripts/one-off/new-archetypes-20261204/. Pierwsza próba zatrzymała się przed zapisem z powodu różnicy reprezentacji object/array w porównaniu JSON; po normalizacji sprawdzenie i utworzenie poprawne. Bez zmian starego projektu i PROD.

## 2026-12-04 — Okno postępu przygotowywania PDF-ów

- Dodano PdfPreparationDialog zamiast małego komunikatu pod nagłówkiem. Otwiera się natychmiast, pokazuje wstępne sprawdzanie kart, aktualną nazwę karty lub katalogu ZIP, pasek, licznik oraz końcowy sukces/błąd. W trakcie pracy Escape nie zamyka okna; po zakończeniu dostępne Zamknij.
- prepareFolderPdfs raportuje początek i zakończenie każdego PDF oraz ZIP, z ID etapu. Zlicza tylko ukończone etapy, zachowuje stan częściowego wykonania po błędzie. Nie zmieniano zakresu generowania i nie uruchamiano generowania na rzeczywistych kartach.
- Playwright z rzeczywistym SheetCardEditor i eksporterem, mock API: dwa PDF i ZIP, licznik 1/3 przy drugiej karcie, 3/3 po sukcesie, Escape chroniony; błąd ZIP pozostaje w oknie z 2/3. Uploady tylko do mocka. Build TypeScript/Vite i diff check poprawne. Narzędzia local-scripts/one-off/pdf-progress-20261204/. Bez wdrożenia.

## 2026-12-04 — Nowe grafiki katalogów ze źródeł SneakPeek

- Użytkownik wskazał Google Drive/Gry/Klanarchia/SneakPeek i zlecił przygotowanie kafelków. Źródła odczytano bez modyfikacji: Okladka/Krew_lodowe_zmarzliny_okladka_V1.jpg (1358 × 1920) i links/Okladka/Klanarchiacover_illustration_frontandback.psd (7631 × 3508). Wykorzystano istniejącą ilustrację, bez generowania nowej grafiki.
- Native export Imagick: PSD composite, kadr x3850/y0/w3000/h3508 z prawej części (front), sRGB i WebP 616 × 720, jakość 90, 69,7 KB; pełna okładka V1 do WebP 509 × 720, 59,4 KB. Podmieniono dwa pliki src/assets/card-folders. Oryginały Google Drive bez zmian; kopie poprzednich miniatur w output/folder-covers-before/.
- CSS katalogów: contain zamiast cover, usunięto zoom Zmarzliny 1.3 i przesunięcie Klanarchii, dodano 12 px odstępu. Pełne przygotowane obrazy widoczne w tej samej ramie 4:3. Bez zmian bazy, kart lub PDF.
- Playwright z rzeczywistym CardFolderTiles: 1440/390/320 px, obie grafiki załadowane, contain i transform none, bez przepełnienia. Podglądy output/folder-covers-new.png i -mobile.png. Build TypeScript/Vite poprawny. Skrypty local-scripts/one-off/folder-covers-20261204/. Źródłowy PSD roboczy pozostaje w ignorowanym output (reguła sprawdzona). Bez wdrożenia PROD.

## 2026-12-04 — Kolejność nawigacji projektowania

- Szablony kart postaci przeniesione na koniec designViews, bezpośrednio za Słownik.

## 2026-12-04 — Szablony kart tylko dla administratora

- Nowa funkcja ke_can_manage_sheet_templates sprawdza rolę administrator oraz manage_options. Bootstrap zwraca manageSheetTemplates; zapis PUT sheet-templates wymaga tego uprawnienia. Dotychczasowe ke_can_manage_templates pozostawione dla pozostałych modułów.
- Menu i montowanie SheetTemplateCreator wyłącznie dla administratora; bezpośredni hash card-layouts nie pokazuje kreatora pozostałym. Odczyt GET dla projektantów pozostaje, bo służy wyborowi szablonu podczas tworzenia kart.
- Test bez zapisu potwierdził administratora, odmowę PUT 403 dla nieadministratora nawet z manage_options, zachowany odczyt projektanta, poprawny bootstrap i odmowę anonimową. Role/capabilities zmieniane wyłącznie w pamięci na potrzeby testu, bez zmian bazy. Build i składnia PHP poprawne. Narzędzia local-scripts/one-off/sheet-template-admin-20261204/. Bez wdrożenia.

## 2026-12-04 — Dostęp do kart dla zamkniętej grupy

- Po akceptacji użytkownika ke_can_use_cards używa ke_can_access: administrator/manage_options lub istniejące klanarchia_editor_creator. Nie dodawano nowej roli ani capability, nie nadawano uprawnień kontom. Chroni bootstrap, public-cards, personal-cards, katalogi, PDF i ZIP oraz odczyt prywatnych grafik przez ke_can_read_card_asset.
- Nieuprawnionym ukryto moduł Edytor postaci (inne moduły strony pozostają) i menu aplikacji. Dotychczasowy warunek wejścia do ke_app=postaci automatycznie wymaga już uprawnienia, a nie samego zalogowania. Kreator szablonów nadal tylko dla administratora.
- Test DEV bez zapisu: dziewięć tras API odmawia zwykłemu zalogowanemu kontu (403) i anonimowemu; istniejący capability creator daje odczyt katalogu i poprawny bootstrap, ale nie zapis szablonu. W teście zmieniano jedynie obiekt użytkownika w pamięci, bez zapisu ról. Build TypeScript/Vite i PHP składnia poprawne. Narzędzia local-scripts/one-off/card-access-20261204/. Bez wdrożenia PROD.

## 2026-12-04 — Nowsze talenty na PROD

- Użytkownik ostrzegł o aktualizacjach talentów na produkcji i nowych talentach pięciu nowych archetypów. PROD traktujemy jako źródło aktualnej treści talentów; przyszłe wdrożenie kart nie może nadpisywać tych danych lokalną kopią. Dotyczy też grup, wersji i powiązań oraz mapowania lokalnych UUID nowych archetypów na istniejące rekordy produkcyjne.
- Przypisanie nowych talentów do kart pozostaje odłożone. W tej turze zapisano wyłącznie ustalenie, bez odczytu/modyfikacji produkcji, synchronizacji bazy lub przypisywania talentów.


2026-12-04: selektywna aktualizacja danych PROD → DEV. Dodano 12 talentów (6 Śniący, 6 Wiedźma Hurmy), dwie grupy oraz 18 wersji wraz z tekstami, zdarzeniami i kontrolami. Numeryczne ID przemapowano, kody talentów i UUID źródła zachowano. Wszystkie wcześniejsze rekordy lokalnego edytora i wartości cech porównane z kopią: bez zmian, w tym 18 kart, 4 szablony i pusty talent GS5F-YBRQ. Dwie nowsze lokalne wersje z notatkami (XXM9-9MEX, NK9U-3R6M) zachowane. Odczyt wszystkich 12 talentów przez ke_talent_record poprawny. Bez przypisywania do kart; Śniący pozostaje osobną grupą od Śniącej. PROD wyłącznie odczyt, bez importu całej bazy WP. Kopie, plan, mapowania i weryfikacja: local-scripts/one-off/prod-data-sync-20261204/. Raport: output/prod-data-sync-20261204/porownanie.html.

2026-12-04: korekta synchronizacji na polecenie użytkownika — dane talentów z PROD są nadrzędne, lokalne zmiany odrzucamy. Zastąpiono lokalne wersje i historię XXM9-9MEX oraz NK9U-3R6M danymi PROD, zachowując lokalne ID i powiązania. Zweryfikowano zgodność bieżącej treści, ustawień, statusu, wersji i kategorii wszystkich 478 talentów z PROD. Karty, szablony, aspekty i języki bez zmian. Pusty talent techniczny GS5F-YBRQ zachowany. Kopia przed operacją i wynik w local-scripts/one-off/prod-data-sync-20261204/*prod-priority*.json. PROD bez zmian.


2026-12-04: na wyraźne polecenie użytkownika wdrożono na PROD kod edytora (90 plików, SHA-256), 2 bieżące szablony kart, 18 kart (13 udostępnionych i 5 szkiców), 61 prywatnych grafik oraz bazy aspektów/języków i domyślne cechy. Import tylko bieżących zapisów kart i szablonów, bez przenoszenia ich lokalnej historii. Mapowanie numerycznych ID, UUID i kody zachowane. Dodano wymagane 5 pustych grup nowych archetypów i pusty talent techniczny GS5F-YBRQ; wszystkie wcześniejsze rekordy PROD, w tym 478 talentów i ich historie, porównane i bez zmian. Nie przypisano nowych talentów. Przeniesiono 11 już przygotowanych PDF-ów; bez generowania nowych. PDF-y Egzorcysty i Żarmistrza wymagają ręcznego odświeżenia. API sprawdzone: administrator edytuje szablony, creator ma karty bez zapisu szablonów, zwykłe konto i anonim odrzucani. Bez zmian kont, sklepu, treści WP i starego projektu.

Kopia pełnej bazy SQL gzip, wtyczki i wp-config.php: /home/oekkhvv-agent/.wtf-staging/cards-20261204-215129/ (before.sql.gz, before-plugin.tar.gz, before-wp-config.php), uprawnienia 0600. Sprawdzono integralność gzip/tar oraz niezmieniony hash wp-config.php. before-editor.json zachowuje wszystkie wcześniejsze rekordy edytora. Grafiki poza stroną w /home/oekkhvv-agent/.klanarchia-editor/assets; konfiguracja wyłącznie w wp-content/mu-plugins/klanarchia-editor-storage.php. Narzędzia, manifesty i wyniki lokalnie: local-scripts/one-off/cards-release-20261204/. Przy wycofaniu nie odtwarzać całej bazy sklepu: kod z archiwum, dane kart usuwać/odtwarzać selektywnie według mapowań i backupu.

2026-12-04: odbiór WWW wykrył inny alias ścieżki serwera niż w SSH. Konfiguracja prywatnego katalogu używa teraz dirname(rtrim(ABSPATH,'/')).'/.klanarchia-editor/assets', zamiast bezwzględnego aliasu SSH. Prywatność katalogu zachowana; po poprawce katalog 13 kart ładuje się w przeglądarce. Oryginalny wp-config.php pozostał bez zmian.

2026-12-04: końcowy odbiór PROD w przeglądarce przeszedł: katalog 13 kart, podgląd Soldatów z 9 talentami i prywatnymi grafikami, pobranie gotowego PDF (HTTP 200, nagłówek %PDF-), brak błędów JS i API 5xx. Anonimowy dostęp do aplikacji 403 i odmowa API. Tymczasowe sesje testowe unieważnione. Wyniki i zrzuty: local-scripts/one-off/cards-release-20261204/browser-result.json oraz production-*.png.

2026-12-04: poprawiono archetyp Śniąca → Śniący lokalnie i na PROD: nazwa karty, wariant i nagłówek szablonu. Karta powiązana z istniejącą grupą Śniący (e4f3b457-0b10-4b47-abe0-59d4665fb04f); pusta błędna grupa Śniąca zarchiwizowana. Zachowano ID karty, wariantu i elementu, wartości i przypisania talentów oraz widoczność. Porównanie sześciu tabel talentów potwierdziło brak zmian. Kopie i narzędzia: local-scripts/one-off/sniacy-20261204/, PROD podkatalog sniacy w kopii wdrożenia cards-20261204-215129.

2026-12-04: po odczycie sześciu talentów Śniącego przygotowano koncepcję ikony: pęknięta maska snu z księżycem i wydobywającym się duchem. Raster wygenerowany wbudowanym imagegen na wzorze srebrnego klucza Inkwizytora; zachowany w plugin/klanarchia-edytor/assets/icons/zrodla/sniacy-raster-v1.png. Prompt: output/sniacy-icon-v1/prompt.txt. Podgląd pokazany użytkownikowi; bez wektoryzacji i przypisania do karty.

2026-12-04: uproszczona koncepcja Śniącego v2: sama pęknięta maska z zamkniętymi oczami, bez ducha, księżyca i dymu. Raster imagegen zachowany jako assets/icons/zrodla/sniacy-raster-v2.png, poprzedni oryginał zachowany. Prompt output/sniacy-icon-v1/prompt-v2.txt.

2026-12-04: Śniący v3 zgodnie z korektą użytkownika — sam dym tworzący profil śpiącej twarzy, bez maski. Oryginał imagegen zachowany jako assets/icons/zrodla/sniacy-raster-v3.png, prompt output/sniacy-icon-v1/prompt-v3.txt. Poprzednie rastry zachowane.

2026-12-04: Śniący v4 — układ ukośny od lewego dolnego do prawego górnego rogu, profil odwrócony w lewo, bardziej dymne wstęgi. Oryginał imagegen zachowany jako assets/icons/zrodla/sniacy-raster-v4.png; prompt output/sniacy-icon-v1/prompt-v4.txt. Bez zastępowania wcześniejszych wersji.

2026-12-04: zaakceptowany raster Śniącego v4 zwektoryzowano dotychczasową metodą Potrace: jedna ścieżka, 15 KB, bez bitmapy, przezroczyste tło. Pliki assets/icons/archetyp-sniacy.svg (srebrny) i archetyp-sniacy-bialy.svg (biały). Lokalnie i na PROD przypisano srebrną ikonę do karty Śniący i dodano biały komponent Ikona archetypu — Śniący tylko do jego wariantu szablonu, w położeniu wzorcowej ikony (179.07, 48.36; 28 × 28 pt). Zachowano pozostałe komponenty, pola i widoczność karty, talenty bez zmian; kopie przed zmianą i narzędzia local-scripts/one-off/sniacy-icon-20261204/, PROD podkatalog sniacy-icon w kopii wdrożenia. Źródłowy raster v4 zachowany w assets/icons/zrodla/.

2026-12-04: ustalono oficjalne rekordy puste: NK9U-3R6M (dawny test Egzorcysty) jako zwykły pusty talent, GS5F-YBRQ jako pusty Dar Ciemności. Katalog Puste talenty z podgrupami Zwykłe i Dary Ciemności. Treści obu puste, bez kosztu/użyć; właściwe szablony i flaga gift, status approved. Zachowano stałe kody i historię, dopisano nowe wersje. Rejestr w opcji ke_empty_talent_codes; ke_sheet_empty_talent_code wybiera wyłącznie zarejestrowany kod, sprawdzając puste treści, rodzaj i szablon. Nie wyszukuje dowolnego pustego talentu. Lokalnie poprawiono 72 zwykłe miejsca na 14 kartach (GS5F-YBRQ → NK9U-3R6M); Dary Ciemności bez zmiany rodzaju. Egzorcysta importuje 9 właściwych talentów, test przeniesiony do katalogu technicznego. Pozostałe rekordy talentów bez zmian. Narzędzia i kopie: local-scripts/one-off/empty-talents-20261204/.

2026-12-04: poprawkę pustych talentów wdrożono także na PROD po kopii kodu i danych w /home/oekkhvv-agent/.wtf-staging/cards-20261204-215129/empty-talents/. Na PROD zmieniono 66 pustych miejsc na 14 kartach (lokalnie 72): sześć talentów Śniącego już wstawionych przez użytkownika na PROD zachowano. Nie generowano PDF; zmienione karty wymagają ręcznego ponownego przygotowania plików. Składnia PHP i migracja przeszły.

2026-12-06: lokalnie uporządkowano Projektowanie: Talenty → Karty postaci → Bazy → Słownik → Style i kolory → Szablony talentów → Szablony kart postaci. Przygotuj PDF-y najpierw sprawdza aktualny katalog (na poziomie katalogów wszystkie) i otwiera wybór kart z checkboxami. API rozróżnia brak PDF, nieaktualny i aktualny plik; domyślnie zaznaczone brakujące/nieaktualne, aktualne można wymusić ręcznie. Widoczne szkice są nieaktywne z opisem — generowanie nadal wyłącznie kart udostępnionych. Wybór nie rozpoczyna eksportu bez zatwierdzenia. Dodano anulowanie sprawdzania/generowania: AbortController dla API i uploadu, sprawdzanie przerwania w eksporcie i kolejce, sprzątanie podglądu; zapisane pliki pozostają. ZIP tylko dla katalogu, którego wszystkie karty będą gotowe po wybranej operacji; pominięte nieaktualne karty nie wywołują błędu ZIP. Build TS/Vite i składnia dwóch PHP poprawne. Test przeglądarkowy z atrapą API potwierdził statusy, domyślny wybór, brak generowania przed potwierdzeniem, eksport wyłącznie zaznaczonej karty, pominięcie niepełnego ZIP, anulowanie bez kolejnych eksportów/uploadu, sprzątanie i poziomy układ wierszy. Narzędzia/zrzut local-scripts/one-off/pdf-selection-20261206/. Bez zmian bazy i bez wdrożenia na PROD.

2026-12-06: lokalna optymalizacja telefonu wyłącznie w Twojej przestrzeni (PersonalCards). Przy szerokości do 650 px kolejność: podgląd całej karty, przyciski Drukuj/PDF i zoom, lista pól. Podgląd startuje z automatycznym dopasowaniem do ekranu, reaguje na zmianę szerokości; powrót na desktop zachowuje 200% i dwie kolumny. Kontrolki zoomu przeniesione pod podgląd, bez zasłaniania nagłówka. Kliknięcie liczby otwiera input na karcie (Zasoby, cechy, żetony przewagi); zmiany synchronizują listę, walidacja 1–9/0–9/0–3, zero żetonów nadal niewidoczne po rozmyciu. Pola tekstowe i checkboxy nie przewijają do listy, talenty bez zmian. Input liczb data-editor-only: druk/PDF zachowują wektorowy wzór liczby. Parametry mobileFit/inlineNumbers wyłącznie z PersonalCards; Projektowanie i kreator bez zmian. Klawiatura nie wymusza ponownego dopasowania karty podczas pisania. Build TS/Vite oraz test przeglądarkowy (390/320 px, kolejność i dopasowanie, edycja liczb/tekstu/checków, brak skoku do listy, walidacja, synchronizacja, desktop 200%) przeszły. Atrapa API, bez zapisu bazy i bez PROD. Narzędzia/zrzut: local-scripts/one-off/client-mobile-20261206/.

2026-12-06: przygotowano w imagegen dwie wersje poziomego tła na podstawie grafiki użytkownika. Białe kryjące wnętrze do pisania, bardzo delikatne szare przetarcia i krótsze ciemne akcenty u dołu, przezroczystość poza ramką. Pliki output/tla-kart/tlo-biale-ramka-v1.png i v2.png, prompt-v2.txt; bez zastępowania grafik w bibliotece ani wdrożenia.

2026-12-06: przygotowano w imagegen trzy warianty cienkiej szarej przetartej kreski na przezroczystym tle, według wzoru użytkownika. Arkusz PNG zachowany w output/linie/linie-trzy-warianty.png, prompt w output/linie/prompt.txt; bez zmian biblioteki i PROD.

2026-12-06: wygenerowano pięć cienkich szarych przetartych linii na przezroczystym tle, z mniejszym odstępem. PNG output/linie/piec-linii.png, prompt-piec-linii.txt; bez zmian biblioteki i PROD.

2026-12-06: próba ponownego namalowania ramki w wyższej natywnej rozdzielczości przez imagegen odrzucona: wynik nadal 1748 × 899 px, dodatkowo nieprawidłowo przezroczysty środek. Nie zastąpiono żadnego zasobu ani nie przedstawiono powiększenia jako poprawy szczegółów. Dalszy kierunek do uzgodnienia: odtworzenie ramki wektorowo i eksport PNG do druku.

2026-12-06: po kolejnym błędnym wycięciu środka przez imagegen przygotowano kryjącą wersję tła z delikatnym jasnoszarym brzegiem. Opaque PNG output/tla-kart/tlo-delikatne-biale-v3.png, prompt-v3.txt. Białe kryjące tło obejmuje również margines poza ramką; sprawdzono alfa 255 w środku i rogu. Bez deklarowania wyższej rozdzielczości niż rzeczywista; bez zastępowania zasobów i PROD.

2026-12-06: lokalnie dodano rodzaj karty Karta Klanarchii (type=klanarchia). Trzy rodzaje w konfiguracji: frakcja, archetyp, Klanarchia; dotychczasowe character odczytywane jako klanarchia bez przepisywania historii. Nowa sekcja Karty Klanarchii w katalogu Klanarchia zarówno Projektowania, jak i Twojej przestrzeni, także pusta. Utworzono pusty szablon Klanarchia a5d785ef-89ba-4b3c-a6d2-8b239f9679d4, A4, jedna warstwa, bez wymyślonych pól i grafik. Typ nadal wybierany na karcie, szablon bez mechanicznego powiązania z rodzajem. Walidacja PHP przyjęła nowy typ i stary alias, odrzuciła frakcję na karcie Klanarchii. Istniejące karty i talenty porównane bez zmian; kopia i wynik local-scripts/one-off/klanarchia-card-20261206/. Build TS/Vite poprawny. Bez wdrożenia na PROD.

2026-12-06: po doprecyzowaniu użytkownika pogrupowano wyłącznie menu Dodaj komponent według informacyjnego pochodzenia: Wspólne, Karta archetypu, Karta frakcji, Karta Klanarchii. Rozwijane grupy z licznikami i alfabetyczną listą; grupa Klanarchii na razie pusta, gotowa na nowe komponenty. Metadane componentCardGroup w modelu katalogu, bez powiązania z typem szablonu i bez blokowania dodawania między kartami. Komponent Miejsce na talent przemianowano na Talenty; nowe pojedyncze elementy nazywają się Talent 1…; istniejących nazw użytkownika nie przepisywano. Build TS/Vite i test przeglądarkowy: cztery grupy, dodanie Żaru z frakcji do Klanarchii i otwarcie układu Talenty — poprawne. Narzędzia local-scripts/one-off/component-groups-20261206/, atrapa API, bez zmian bazy i PROD.

2026-12-06: dodano 10 komponentów grupy Karta Klanarchii: Nazwa Klanarchii i Spoiwo Klanarchii (tekst), Ilość żaru (0–10), Dalekosiężny cel (tekst), Postęp dalekosiężnego celu (5 checkboxów), Chwała (5), Status Klanarchii (0–10), Hańba (0–10), Hańba — checkboxy (5), Przysługi (6). Liczby domyślnie jasnoszare #d4d4d4 do nadpisania ołówkiem; zero żaru i statusu niewidoczne, zero Hańby widoczne. Wspólne limity liczb i predykaty komponentów w frontendzie/backendzie, obsługa dwucyfrowego 10 w wektorowych cyfrach jak koszt talentu, zachowane wcześniejsze zakresy. Nowe checkboxy korzystają z dotychczasowego pozycjonowania pojedynczych pól i grupowania. Obsługa kreatora, edytora, klienta, zapisu i interaktywnego PDF. Nie wstawiano automatycznie do szablonu. Build TS/Vite i składnia PHP poprawne. Test przeglądarkowy: liczba komponentów, zero, 10, odmowa 11, 5/5/5/6 checków i eksport PDF; backend odrzuca zły zakres/liczbę checków, stare 3 szablony odczytują się poprawnie. PDF odczytany przez pdf-lib: 1 strona, 21 interaktywnych checkboxów. Narzędzia/artefakty local-scripts/one-off/klanarchia-components-20261206/. Atrapa API i walidacja bez zapisów bazy; bez PROD.

2026-12-06: domyślne rozmiary nowych checkboxów Klanarchii (Postęp dalekosiężnego celu, Chwała, Hańba — checkboxy, Przysługi) zmieniono z 14 × 14 na 7 × 7 pt. Dotyczy nowo dodawanych komponentów; istniejących pozycji i rozmiarów nie przepisywano. Zweryfikowano cztery wpisy rozmiarów w modelu. Bez zmian bazy i PROD.

2026-12-06: odczytano rozstaw Chwały z lokalnego szablonu Klanarchia, rewizja 6. Kolejne checkboxy są co 9,7 pt (przy 7 pt szerokości: odstęp 2,7 pt). Taki krok ustawiono domyślnie dla nowych grup Klanarchii: Postęp celu, Chwała, Hańba — checkboxy, Przysługi. Pozostałe rodzaje zachowują 22/28 pt, istniejących pozycji nie zmieniano. Narzędzia/odczyt local-scripts/one-off/checkbox-spacing-20261206/. Bez zapisu bazy i PROD.

2026-12-06: korekta według użytkownika: klanarchiaShame jest zwykłym polem tekstowym Hańba tekst, bez limitu 0–10; klanarchiaShameTrack ma nazwę Hańba. W nowych grupach checkboxów Klanarchii widoczne etykiety pól to tylko 1, 2, 3… zarówno w drzewku, jak i w konfiguracji klienta/Projektowania. Poprawiono też nazwy już zapisane w lokalnym szablonie Klanarchia, zachowując pozycje, rozmiary i identyfikatory oraz wartości kart. Historia/kopia: local-scripts/one-off/shame-text-20261206/. Build i test klienta z atrapą API potwierdziły dowolny tekst, grupę Hańba z etykietami 1–5, wcześniejsze zakresy żaru/statusu, checkboxy i eksport PDF. Karty i talenty niezmienione; bez PROD.

2026-12-06: Hańba tekst zmieniona na wielowierszowe pole tekstowe, jak Spoiwo Klanarchii: textarea w edytorze/kliencie i zawijanie tekstu na karcie. Domyślne nowe pole 240 × 48 pt, jak Spoiwo; istniejących pozycji i wymiarów nie zmieniano. Bez zmian bazy i PROD.

2026-12-06: pola tekstowe wielowierszowe mają regulowaną interlinię w punktach (4–144), zapisywaną w szablonie i stosowaną w podglądzie, edycji oraz eksporcie. Bez ustawienia zachowują dotychczasowe 120%. Dodano komponent Klanarchii Tytuły: wielowierszowy tekst, domyślnie 240 × 48 pt. Zmiany lokalne, bez migracji istniejących pól i bez PROD.

2026-12-06: Przysługi to sześć par checkbox + opis. Nowy zestaw dodaje sześć niezależnie pozycjonowanych pól tekstowych powiązanych z ID checkboxów (pairedCheckboxId); istniejący zestaw ma przycisk Dodaj brakujące opisy przysług, bez zmiany pozycji checkboxów. W Projektowaniu i Twojej przestrzeni jedna sekcja z sześcioma wierszami checkbox/opis, bez oddzielnych sekcji dla opisów. Klonowanie zestawu kopiuje opisy i tworzy nowe powiązania. Build, składnia PHP oraz dwa testy przeglądarkowe z atrapą API przeszły: dodanie 12 elementów podglądu i synchronizacja tekstu/zaznaczenia. Bez zapisu bazy i PROD. Narzędzia: local-scripts/one-off/favours-20261206/.

2026-12-06: nowe Przysługi (6 checkboxów i 6 opisów) są automatycznie zamykane we wspólnej grupie Przysługi, widocznej w drzewku. Tak samo przy dodaniu brakujących opisów i klonowaniu zestawu; istniejący niezgrupowany zestaw ma Zgrupuj przysługi. Pozycje i ID pól bez zmian. Test przeglądarkowy z atrapą API potwierdził jedną grupę i zaznaczenie wszystkich 12 elementów. Kontrola lokalnego zapisanego szablonu Klanarchia nie znalazła zapisanych zestawów Przysług, więc bazy nie zmieniono; kopia/odczyt local-scripts/one-off/favours-group-20261206/. Bez PROD.

2026-12-06: do komponentów Klanarchii dodano Populację klanu (tekst wielowierszowy, domyślnie 240 × 72 pt, wspólne ustawienia czcionki i interlinii) oraz Tryb życia klanu (trzy niezależne checkboxy: Klan osiadły, Klan wędrowny, Włóczęga). Checkboxy domyślnie 7 × 7 pt, krok 9,7 pt; automatyczna wspólna grupa w drzewku, każdy element pozycjonowany osobno. Bez wymuszania wyłączności zaznaczeń. Lokalnie, bez zmian danych i PROD.
Weryfikacja: kontrola składni PHP przeszła; nowe rodzaje korzystają ze wspólnej obsługi tekstów i checkboxów w edytorach/PDF.

2026-12-06: na polecenie użytkownika utworzono lokalny szkic Klanarchia (7c7840fb-61a1-4799-8b4d-7d06b5916508) z szablonu Klanarchia, rewizja 22. Wszystkie 9 zwykłych miejsc talentów uzupełniono oficjalnym pustym talentem NK9U-3R6M. Karta w katalogu Klanarchia, nieudostępniona. Odczyt po zapisie potwierdził 9 powiązań; istniejące karty, talenty i szablon bez zmian. Pierwsza kontrola po zapisie błędnie porównała obiekty PHP przez identyczność; ponowna kontrola danych po serializacji przeszła, bez ponownego tworzenia karty. Kopia i narzędzia: local-scripts/one-off/klanarchia-empty-nine-20261206/. Bez PDF i PROD.

2026-12-06: kolor Klanarchii #6A4471 zapisano w lokalnej palecie jako Klanarchia i ustawiono w szablonie Klanarchia (rewizja 23). Nowe opcjonalne talentColourId szablonu nadpisuje wyłącznie ramkę i obrys heksu wszystkich talentów podczas renderowania na karcie, także druku/PDF. Nie zmienia źródłowych talentów, tekstów, innych ikon ani innych szablonów kart. W kreatorze po wybraniu miejsca talentu: Kolor ramek i heksów talentów, wyłącznie zapisana paleta; pusta opcja zachowuje kolory źródłowego szablonu talentu. Nie tworzono osobnego pustego talentu. Build, składnia PHP i test przeglądarkowy rzeczywistych danych przeszły: dziewięć ramek #6a4471, heksy z tym samym ID koloru, style tekstów i oryginał bez zmian. Kopia/narzędzia local-scripts/one-off/klanarchia-talent-colour-20261206/. Lokalnie, bez PROD i bez generowania PDF.

2026-12-06: lokalnej udostępnionej karcie Klanarchia przypisano jako ikonę istniejące złote logo aplikacji src/assets/klanarchia-logo.webp. Import przez prywatną bibliotekę z deduplikacją SHA-256, bez tworzenia nowej grafiki. Zweryfikowano plik i odczyt zapisanej karty: udostępnienie zachowane, dziewięć talentów i wszystkie pozostałe dane bez zmian. Kopia/narzędzia local-scripts/one-off/klanarchia-card-icon-20261206/. Bez PROD.

2026-12-06: z logo.svg wskazanego przez użytkownika w InDesign/Links/Logo wyodrębniono istniejące wektorowe ścieżki samego symbolu Klanarchii. Usunięto osadzony obraz referencyjny, dopasowano viewBox i nadano złoty #bda46d; oryginału nie zmieniano. Plik plugin/klanarchia-edytor/assets/icons/karta-klanarchia.svg przypisano jako ikonę lokalnej udostępnionej karty Klanarchia. Podgląd wizualny i kontrola bezpiecznego SVG przeszły; pozostałe dane karty bez zmian. Kopia/narzędzia local-scripts/one-off/klanarchia-card-icon-20261206/. Bez PROD.

2026-12-06: Nazwa karty jest osobnym komponentem archetypu z obowiązkowymi dwiema jawnymi formami nazwy (męską/żeńską) i dotychczasowymi ustawieniami czcionki, koloru, wyrównania oraz geometrii. Formy wpisujemy w szablonie; domyślną wybieramy w Projektowaniu karty. Użytkownik wybiera jedną z nazw podczas wypełniania, bez zmiany wariantu, archetypu, cech lub talentów. Wybór trafia do wartości pola jako masculine/feminine i zmienia nagłówek w podglądzie, druku i PDF. Nie zmienia nazwy pozycji katalogu. Generał Milena na życzenie pozostaje stałym tekstem, bez wyboru. Lokalnie, bez PROD.
W lokalnym szablonie archetypów przekształcono 13 nagłówków ze stałego tekstu na Nazwę karty, zachowując ID komponentów, warianty, pozycje, rozmiary i style; nadano nowe ID interaktywnych pól. W 13 kartach ustawiono domyślną formę naprzemiennie. Pozostałe wartości, udostępnienie i talenty bez zmian; kopia/narzędzia local-scripts/one-off/card-name-forms-20261206/. Build i składnia trzech plików PHP przeszły. Test backendu odrzucił nieznaną formę i potwierdził typ pola klienta. Test przeglądarkowy z atrapą API potwierdził domyślną Śniącą, otwarcie konfiguracji kliknięciem nagłówka, przełączanie Śniący/Śniąca, eksport PDF i brak zapisów globalnych. Istniejących przygotowanych PDF-ów nie generowano ponownie.

2026-12-06: poprawiono niespójne nazwy listy i nagłówka oraz obcinanie żeńskich nazw archetypów. Katalog API oblicza nazwę z domyślnej formy (np. Inkwizytorka), bez zmiany nazwy rekordu Inkwizytor. Wspólna funkcja frontendu używana przez Projektowanie, klienta, wydruk i nazwę/tytuł PDF. Pole Nazwa karty mierzy obie formy w docelowej czcionce, zmniejsza wspólny rozmiar do pola i koryguje położenie obrysów z polskimi znakami. Inne pola tekstowe zachowują dotychczasowe renderowanie. Test wszystkich 26 form potwierdził brak overflow i pełne obrysy wewnątrz pól; test klienta potwierdził przełączanie i eksport PDF; rzeczywiste API pokazało Inkwizytorkę przy niezmienionej nazwie źródłowej. Build/PHP przeszły. Renderer PDF 9 tylko dla szablonów z cardName, bez automatycznej generacji. Narzędzia local-scripts/one-off/card-name-fit-20261206/. Lokalnie, bez zmian danych i PROD.

2026-12-06: Twoja przestrzeń → Karty postaci zapisuje w historii przeglądarki otwarcie katalogu i karty. Wstecz wraca z karty do jej katalogu, następnie do listy katalogów; Dalej odtwarza widok. Przycisk Wróć korzysta z tej samej historii. Niezapisane zmiany wymagają potwierdzenia przy cofaniu, anulowanie zachowuje edycję i pozycję historii. Zmiany lokalne, bez bazy i PROD.
Przyczyna: wcześniejsze otwarcie karty zmieniało tylko stan React, więc Wstecz cofało hash zakładki do poprzedniego widoku (np. szablonów). Dodano osobny stan history.keCardCatalogue, przywracanie podglądu i katalogu oraz pamięć pierwotnych kopii kart na czas sesji. Build i test przeglądarkowy z atrapą API przeszły: Wstecz/Dalej karta–katalog–katalogi, anulowanie/akceptacja porzucenia zmian i przycisk Wróć; brak zapisów API. Narzędzia local-scripts/one-off/client-card-history-20261206/.

2026-12-06: w Twojej przestrzeni mobilnie Wróć i zoom znajdują się nad podglądem; Drukuj/PDF na końcu, pod polami do wypełnienia. Wybór formy nazwy archetypu jest stale widocznym przełącznikiem dwóch nazw przy Wróć, bez rozwijania sekcji i listy select; również na PC. Usunięto powtórną sekcję Nazwa karty w liście pól klienta. Wspólna kontrolka nazw używa dwóch opcji radio, obsługuje klawiaturę i blokadę podczas operacji.
Build i test przeglądarkowy z atrapą API przeszły na 320/390 px i desktopie: przyciski nad/pod właściwymi obszarami, podgląd mieści się na szerokość, przełączanie Śniący/Śniąca bez otwierania sekcji działa w obu układach. Bez zmian bazy i PROD. Narzędzia local-scripts/one-off/client-mobile-toolbar-20261206/.

2026-12-06: użytkownik jednoznacznie polecił wdrożenie na PROD. Wdrożono 93 pliki samej wtyczki z potwierdzonymi SHA-256, bez źródłowych rastrów i innych projektów. Selektywna transakcja danych: nowy szablon i karta Klanarchii, aktualizacja szablonu archetypów, 13 pojedynczych wartości formy nazwy, dwa prywatne assety i jeden kolor. Produkcyjne talenty/autouzupełnienie Śniącego zachowane; pozostałych danych kart nie nadpisywano. Kontrola 19 chronionych tabel, 18 istniejących kart, niezmienionego szablonu Frakcje i szablonów talentów przeszła. Kopia pełnej bazy, wtyczki i wp-config: /home/oekkhvv-agent/.wtf-staging/cards-20261206-160146/ (gzip/tar sprawdzone). API i przeglądarka PROD: 14 publicznych kart, poprawne nazwy, mobilny toolbar, Wstecz/Dalej, dziewięć fioletowych ramek i oryginalny symbol SVG, prywatne grafiki; bez błędów JS/API 5xx i bez zapisów kart/talentów w teście. Potwierdzono admin-only szablonów, dostęp twórcy i odmowę zwykłemu użytkownikowi/gościowi; tymczasowa sesja unieważniona. Istniejące PDF-y: 11 nieaktualnych, 3 brakujące, bez generowania (ręczne wyzwolenie przez użytkownika). Pierwsza kontrola szablonu Frakcje porównywała tablicę po JSON z obiektami PHP; po normalizacji JSON potwierdzono pełną zgodność, bez zmian danych. Skrypty/paczki/raporty: local-scripts/one-off/cards-release-20261206/. Minigra, sklep i inne wtyczki poza zakresem.

2026-12-06: lokalnie dodano zapisywanie wypełnionych kart w Twojej przestrzeni. Zalogowany użytkownik z dotychczasowym dostępem do aplikacji ma Zapisz; pierwszy zapis pyta o nazwę postaci i tworzy prywatną kopię w Moich postaciach. Kolejne zapisy aktualizują tę samą kopię, a kliknięcie jej nazwy pozwala ją zmienić. Kopia przechowuje szablon i dane źródłowe w snapshot, własne wartości, checkboxy, dostępność talentów, formę nazwy, języki (także własne i skrócone) oraz wybór Darów Ciemności. Oficjalna karta i globalne talenty pozostają bez zmian. Lista i API pokazują wyłącznie karty bieżącego właściciela, zapis ma kontrolę rewizji; pierwszy zapis wykrywa zmianę źródła od otwarcia. Nie rozszerzano uprawnień dostępu do edytora. Bez wdrożenia na PROD.
Wykorzystano istniejącą tabelę personal_cards, bez zmiany schematu. Naprawiono POST, który wcześniej kopiował czystą kartę, oraz wspólną walidację POST/PUT; serwer nie przyjmuje szablonu ani dowolnego snapshotu od klienta. Dodano dozwolone pola dostępności talentów, walidację języków i nowych Darów, zachowano snapshoty istniejących talentów. Dwie instancje klienta mają osobną historię katalogu i Moich postaci; zapisana kopia odtwarza się także po odświeżeniu i nie jest pobierana jako karta oficjalna. Własne nazwy używane również przy wydruku i nazwaniu PDF. Test rzeczywistej bazy lokalnej potwierdził POST/PUT, wartości/checkboxy, język własny i bazowy, Dar, formę i tekst, 409 starej rewizji/źródła, odrzucenie obcych pól i zmiany zwykłych talentów oraz izolację dwóch kont; tymczasowe kopie usunięto, karty/talenty globalne bez zmian. Test przeglądarkowy z atrapą API potwierdził dialog nazwy, listę Moje postacie, ponowną edycję i aktualizację jednej kopii, historię oraz odświeżenie. Build i PHP lint przeszły. Narzędzia i kopia stanu testowego: local-scripts/one-off/personal-save-20261206/.

2026-12-09: eksport TIFF używa na stałe Coated FOGRA39, zgodnie z poleceniem użytkownika. Usunięto wybór i przesyłanie profilu ICC z interfejsu; wybieramy tylko grupy talentów i katalog docelowy. Lokalny profil ze wskazanego standardu dostępny w prywatnym magazynie assets/profiles/CoatedFOGRA39.icc, poza kodem wtyczki. Build, składnia PHP i krótki test konwersji przeszły: CMYK, 600 ppi, kanał alfa i czarny 100% K. Temat geometrii/wychodzenia poza ramkę użytkownik odłożył; w tej zmianie nie zajmowano się nim. Bez PROD.

2026-12-09: eksport TIFF pobiera jedno archiwum ZIP, zamiast zapisu bezpośrednio do katalogu. Wybieramy grupy/podgrupy i klikamy Pobierz ZIP z TIFF-ami. Wewnątrz są pełne ścieżki grup, np. Dary Ciemności/Podgrupa/ABCD-1234.tif. Brak zależności od showDirectoryPicker, brak wyboru ICC; stały Coated FOGRA39, 600 ppi. Dotychczasowy PDF pozostaje bez zmian. Anulowanie lub błąd nie pobiera niekompletnego archiwum. Lokalnie, bez PROD.
Pakowanie strumieniowe przez fflate 0.8.3 (wcześniej zależność pośrednia, teraz jawna). Usunięto uchwyty katalogów, blokadę zależną od przeglądarki i komunikat wymagający Chrome/Edge. Zachowano walidację nazw i kolizji katalogów oraz pliki według stałego ID. Build przeszedł. Test rzeczywistego endpointu TIFF z wyłączonym showDirectoryPicker potwierdził aktywny eksport, pobranie ZIP i anulowanie bez częściowego pobrania. Rozpakowanie testowe potwierdziło dwa rzeczywiste TIFF-y w dwóch podgrupach z polskimi znakami. Nie zmieniano geometrii ramek w tej poprawce ani danych talentów. Narzędzia/artefakty: local-scripts/one-off/talent-tiff-20261209/zip-browser.cjs, inspect-zip.cjs, zip-result.json.

2026-12-09: lokalny eksport TIFF zapisuje piąty kanał jako nazwaną maskę Adobe Talent mask (ExtraSamples=0, zasób Photoshop 1006 w tagu 34377), zamiast ogólnej przezroczystości ExtraSamples=2, której InDesign użytkownika nie rozpoznawał. Przy imporcie należy wybrać ten kanał alfa. Test binarnych metadanych i odczyt tych samych próbek jako alfa potwierdziły maskę 0 poza obrazem i 1 wewnątrz, CMYK, ICC FOGRA39 i 600 ppi. PHP lint przeszedł. Zwykły odczyt Imagick nie traktuje teraz nazwanego kanału jako automatycznej przezroczystości; to zamierzony kanał maski do wyboru w Adobe. Bez zmian geometrii, danych i PROD. Odbiór w InDesign pozostaje do potwierdzenia przez użytkownika; nie uznano samego testu metadanych za test aplikacji Adobe. Narzędzie: local-scripts/one-off/talent-tiff-20261209/adobe-mask.php.

2026-12-09: użytkownik zgłosił brak możliwości importu TIFF po dodaniu nazwanej maski Adobe. Wycofano zasób Photoshop i ExtraSamples=0; przywrócono standardowy kanał alfa unassociated. Poprzedniej zmiany nie uznajemy za zgodną z InDesign. Kontrola składni PHP przeszła; zgodność importu i przezroczystości w Adobe pozostaje otwarta. Bez zmian geometrii i PROD.

2026-12-09: dodano eksport osobnych PDF-ów do ZIP, z wyborem grup i pełnym drzewem katalogów, nazwami według ID. Wspólny lokalny endpoint przyjmuje format=pdf; zachowuje uprawnienia, limity i dotychczasowy TIFF. PDF 1.4: CMYK, profil ICC FOGRA39, raster 600 ppi i osobny SMask. Bez bibliotek PDF po stronie serwera i bez zmian geometrii. Build i PHP lint przeszły. Próbny PDF otwarto niezależnie w Ghostscript; raster potwierdził alfa 0 poza obrazem i nieprzezroczystą biel wewnątrz. Import do Adobe nie został przetestowany. Narzędzia: local-scripts/one-off/talent-tiff-20261209/pdf-*. Bez PROD i zmian danych talentów.
Test przeglądarkowy rzeczywistego endpointu PDF przeszedł: pobranie ZIP z dwoma talentami i anulowanie bez częściowego pobrania. Rozpakowanie potwierdziło nazwy ID.pdf i polskie nazwy grup; Ghostscript poprawnie otworzył również rzeczywisty talent QH2M-YDUS.pdf. Tymczasowa sesja testowa została unieważniona.

2026-12-10: usunięto opcję eksportu TIFF z menu i formularza oraz możliwość zwracania plików TIFF przez endpoint eksportowy. Pozostają dotychczasowe zestawy PDF i osobne talenty PDF w ZIP z katalogami grup. Konwersja CMYK używana wewnętrznie przez generator PDF bez zmian. Lokalnie, bez PROD. Build oraz PHP lint sprawdzone.

2026-12-10: odwołania do innych talentów w mechanice. Przycisk Talent oznacza zaznaczoną nazwę jako [talent: nazwa], pogrubionym Błękitem Zmroku. Drugi krok jest opcjonalny: lekki indeks bazy dopasowuje nazwy (wielkość liter i białe znaki pomijane), przycisk Powiąż zapisuje [talent: ID|nazwa]. Renderer HTML i wektorowy pokazują wyłącznie nazwę. Przy braku talentu, usuniętym ID lub kilku zgodnych nazwach panel informuje bez blokowania zapisu; przy duplikatach wybieramy ID. Zmiana nazwy powiązanego talentu jest pokazywana informacyjnie, bez samoczynnego przepisywania treści. Brak automatycznego wiązania i przechodzenia do innego edytora. Styl jest w lokalnej palecie; idempotentne narzędzie WP-CLI ke talent-reference-style (również ke seed). Kopia palety przed zmianą: local-scripts/one-off/talent-references-20261210/catalogue-before.json. Nie zmieniano istniejących talentów ani PROD.
Weryfikacja: build, PHP lint, rzeczywiste lokalne dodanie stylu i ponowne wywołanie bez duplikatów. Test przeglądarkowy z atrapą indeksu potwierdził przycisk formatowania, związanie ID, nazwę bez ID w podglądzie i wektorowych przebiegach tekstu, pogrubienie/kolor, brak dopasowania, duplikaty oraz brak zapisanego ID w bazie. Bez zapisu talentów testowych. Narzędzia: local-scripts/one-off/talent-references-20261210/.

2026-12-10: w edytorze talentu w Projektowaniu dodano wielowierszowe pole Komentarz dla dewelopera (do 10000 znaków), zapisywane głównym przyciskiem Zapisz razem z wersją talentu. Jedno pole wspólne dla języków, niezależne od notatek redakcyjnych i walidacji. Historia rozpoznaje zmianę komentarza; zapis ze starszego klienta bez tego pola zachowuje wcześniejszy komentarz. Nie dodano pola do treści renderowanej. Serwer usuwa developerComment z danych talentów w snapshotach kart użytkownika i odpowiedziach wyboru Daru Ciemności. Bez zmian schematu, istniejących danych talentów i PROD.
Weryfikacja: build, składnia trzech zmienionych plików PHP i test walidacji na rzeczywistym rekordzie odczytanym bez zapisu (wielowierszowy tekst, wyczyszczenie, odrzucenie przekroczenia limitu). Nie wykonywano zapisu testowego do bazy ani testu przeglądarkowego. Narzędzie local-scripts/one-off/developer-comment-20261210/validate.php.

2026-12-10: usunięto automatyczne przeładowywanie biblioteki talentów na zdarzenie focus okna. Pozostawiono odświeżanie po zapisie i ke:templates-changed. Paleta nadal sprawdza aktualność po powrocie, ale nie podmienia tablic kolorów i oznaczeń, jeśli rewizja się nie zmieniła, co ogranicza ponowne składanie podglądów. Lokalnie, bez PROD. Build przeszedł; sprawdzono zależności efektów i zachowanie istniejących wyzwalaczy w kodzie, bez dodatkowego testu przeglądarkowego.

2026-12-10: rozszerzono poprawkę na całą aplikację. Usunięto pozostałe automatyczne odświeżanie na window.focus: w edytorze talentu i wspólnej palecie używanej przez wszystkie widoki. Zachowano początkowe pobranie danych, zmianę języka oraz zdarzenia ke:templates-changed i ke:palette-changed. Przeszukanie źródeł src i kodu wtyczki poza dist nie znalazło kolejnych listenerów focus/visibilitychange/pageshow odświeżających dane. Nie usuwano focus() służącego obsłudze klawiatury, formularzy i druku. Lokalnie, bez PROD. Kompilację sprawdzono.

2026-12-10: komentarz dla dewelopera wyróżniono przygaszonym granatem: tło #252D3B, obramowanie #526582 i jasny tekst #E4E8EF. Osobny stan focus #8DA7CF. Zmiana CSS lokalnie, bez zmian danych i PROD.

2026-12-10: komentarze deweloperskie są widoczne pod treścią na liście talentów w granatowym boksie, wyłącznie gdy istnieje komentarz. Edytuj otwiera pole z Zapisz komentarz i Anuluj. Zapis korzysta z istniejącego wersjonowania talentu: pobiera pełny bieżący rekord, porównuje rewizję i przesyła komentarz bez zmiany jego treści/ustawień. Przy braku tłumaczenia używa istniejącego PL, nie tworzy pustej wersji językowej. Konflikt zachowuje szkic i nie nadpisuje nowszej wersji. Element wspólny dla listy biblioteki i wyników wyszukiwania. Komentarze nadal poza kartą klienta i PDF. Lokalnie, bez PROD.
Build i test przeglądarkowy z atrapą API przeszły: edycja/anulowanie/zapis, zachowanie treści i kosztu, konflikt rewizji bez dodatkowego PUT oraz zachowanie szkicu. Bez zapisu do rzeczywistej bazy talentów. Narzędzia: local-scripts/one-off/inline-comment-20261210/.

2026-12-10: na liście talentów ukryto widoczny nagłówek Komentarz dla dewelopera w podglądzie komentarza; pojawia się wyłącznie po Edytuj. Przycisk pozostaje po prawej. Zmiana JSX/CSS, sprawdzono warunek renderowania; lokalnie, bez PROD.

2026-12-10: zwarto podgląd komentarza na liście: Edytuj opływa tekst po prawej bez osobnego wiersza nagłówka; usunięto górny margines tekstu i zmniejszono padding. Pełny nagłówek pozostaje w trybie edycji. Lokalnie, bez PROD.

## 2026-12-10 — Wdrożenie kodu na PROD bez zmian danych

Na wyraźne polecenie użytkownika wdrożono bieżący kod edytora: osobne PDF-y talentów do ZIP z katalogami grup (CMYK FOGRA39, 600 ppi, maska przezroczystości), usunięcie eksportu TIFF z interfejsu, odwołania do talentów, komentarze deweloperskie i edycję ich na liście oraz usunięcie odświeżania na focus. Pozostałe bieżące zmiany kodu także objęto paczką. Zmieniono 16 plików; zgodność 94 plików paczki potwierdzona SHA-256. Starsze zasoby z hashami pozostawiono dla otwartych kart.

Bez importu, migracji, seedowania, tworzenia sesji testowej i próbnych zapisów do bazy. Identyczność wszystkich 27 tabel wp_ke_* i 25 opcji ke_* przed/po potwierdzona odciskami SHA-256. Produkcyjne talenty i ich historia pozostają źródłem referencyjnym. Styl Talent przy braku wpisu w palecie jest dostarczany w odpowiedzi przez kod; nie dopisywano go do bazy. Prywatny profil CoatedFOGRA39.icc dodany poza WWW do magazynu assets/profiles/.

Build, składnia produkcyjnego PHP 8.4, test generatora PDF na PROD i kontrola uprawnień przeszły. Anonimowy HTTP aplikacji/API: odmowa; nowe JS/CSS: 200. Szablony tylko dla administratora. Nie wykonywano zalogowanego testu WWW, aby nie tworzyć wpisów sesji w bazie; bezpośrednio przetestowano konwerter i uprawnienia w pamięci procesu CLI. Dwie końcowe kontrole SSH wymagały ponowienia po chwilowym odrzuceniu połączenia; bez ponownego kopiowania kodu.

Kopia prywatna: /home/oekkhvv-agent/.wtf-staging/editor-code-20261210-200912/ (before-plugin.tar.gz, before.sql.gz i backup.sha256). Narzędzia/manifesty i raporty: local-scripts/one-off/editor-code-20261210/ w projekcie Klanarchia_edytor. Ewentualne wycofanie: wyłącznie poprzednie pliki wtyczki; nie przywracać całej bazy działającej strony. Nie wdrażano minigry ani zmian innych wtyczek.

2026-12-10: wygenerowano przez image_gen dwie propozycje PNG ikon: Walka (skrzyżowane krótkie miecze) i Rozmowa (dwa zwrócone ku sobie profile). Styl srebrnej, lekko zużytej ryciny, przezroczyste tło. Źródła zachowane w plugin/klanarchia-edytor/assets/icons/zrodla/walka-raster-v1.png oraz rozmowa-raster-v1.png. Propozycje do oceny użytkownika; bez wektoryzacji, podmiany ikon i PROD.

2026-12-13: poprawiono edycję liczby bezpośrednio na karcie w mobilnym Firefoksie. Usunięto wymuszone minimum 16 px czcionki, które przewyższało pomniejszone pole. Rozmiar czcionki i interlinia zależą od skali, wysokości i szerokości komponentu oraz liczby cyfr; CSS zeruje min-height i natywny appearance. Nie zmieniano liczb renderowanych poza edycją ani eksportu. Test w rzeczywistym Firefoksie z osobnym profilem headless przeszedł dla 54%, 32% i 200%, jednej i dwóch cyfr: granice pola, szerokość i wysokość glifu, brak przewijania, zaznaczenie wartości i wpisanie nowej. Build przeszedł. Narzędzia/raport local-scripts/one-off/firefox-number-20261213/. Bez zmian bazy i PROD. Publiczny dostęp Twojej przestrzeni nadal wyłącznie omawiany, bez zmian wdrożeniowych.

2026-12-13: zgodnie z ostatecznym ustaleniem nie dodajemy flagi ani typu pustego talentu i nie wyłączamy walidacji. W Twojej przestrzeni przy każdym miejscu talentu (przypisanym lub pustym, również Dary Ciemności) dodano Zmień talent. Przycisk otwiera okno z nazwą miejsca/talentu oraz zapowiedzią przyszłej listy wyboru. Okno nie zmienia karty i nie pobiera listy; zamykane przyciskiem, Esc lub opuszczeniem karty. Zachowano wcześniejszy wybór Darów Ciemności. Docelowa metryka i dobór pasujących talentów pozostają do ustalenia z autorami. Build przeszedł po poprawce kolejności deklaracji stanu; bez testu przeglądarkowego. Bez zmian bazy i PROD.

2026-12-13: Zmień talent dostępne również bezpośrednio na podglądzie każdego miejsca talentu w Twojej przestrzeni. Dotknięcie talentu zaznacza go bez przewijania do panelu i odsłania przycisk otwierający to samo okno zapowiedzi; na komputerze przycisk widoczny także po najechaniu i przy fokusie klawiatury. Dotyczy talentów zwykłych i Darów Ciemności, bez klasyfikowania pustych rekordów. Przycisk ma data-editor-only: wydruk usuwa go z klonu, PDF pobiera tylko SVG talentu, a nie nakładkę HTML. Zmiana przez opcjonalny callback Canvas, bez przycisków w kreatorach i przygotowywanych PDF-ach. Build i mobilny test Chromium z atrapą karty przeszły: dotknięcie dwóch rodzajów miejsc, wyświetlenie przycisku w granicach miejsca, otwarcie okna, usunięcie nakładki z klonu wydruku. Narzędzia local-scripts/one-off/preview-talent-20261213/. Bez zmian bazy i PROD.

2026-12-13: ujednolicono formatowanie wpisywanych tekstów na karcie. Edytowalne pola Linux Libertine używają kursywy zarówno w podglądzie wektorowym, jak i aktywnym input/textarea; dostarczono rzeczywisty LinLibertine_RI.ttf jako wariant font-face, bez polegania na fontach systemowych. Rozmiar, interlinia, kolor i wyrównanie pozostają ze stylu komponentu. Nie zmieniano nagłówków cardName, tekstów stałych, liczb, fontu Immortal ani szczególnego formatowania aspektów wartych odnotowania. Build i test rzeczywistego Firefoksa przeszły: Linux Libertine italic, wyrównanie center, zgodny rozmiar, ukrycie SVG na czas wpisywania i przywrócenie tych samych ścieżek po blur. Bez zmian bazy i PROD. Narzędzia local-scripts/one-off/text-format-20261213/.

2026-12-13: na polecenie użytkownika utworzono lokalnie osiem szkiców w Projektowanie → Karty postaci → Krew lodowej zmarzliny: Soldaci, Hanzyci, Mechaniści, Rytualiści, Egzorcysta, Żerca, Kronikarz i Rzecznik. Kopie istniejących kart z katalogu Klanarchia, z tymi samymi szablonami, wariantami, ikonami, talentami, aspektami/językami i wartościami. Zmienione folderId i public=false; nowe UUID, rewizja 1. Standardowy walidator dopisał brakujące ustawienie autoFill.traits, bez zmian treści. Kontrola wykazała niezmienione wszystkie 19 kart źródłowych oraz sześć tabel talentów i szablonów (odciski SHA-256). Bez tworzenia PDF, zmian kodu i PROD. Kopia przed zmianą, plan UUID i wynik: local-scripts/one-off/adventure-cards-20261213/. Skrypt można wznowić według zachowanego planu bez duplikatów.

2026-12-13: odczytano wskazany PDF C:/Users/kotow/Downloads/Krew_wiecznej_zmarzliny_karty_postaci-2.pdf (9 stron, bez pól AcroForm). Tekst/pozycje odczytane PDF.js i Ghostscript; zaznaczenia oraz nadpisane wartości cech sprawdzone na rastrach. Uzupełniono osiem lokalnych szkiców przygody: Rytualiści → Egzorcysta (Baruch Małodobry / Klucznicy Ośmiu) → Soldaci → Żerca (Grzeczna / Szable Zmarzliny) → Mechaniści → Kronikarz (Iskra / Warsztaty Turoga) → Hanzyci → Rzecznik (Lord Troy / Liszaje Mordu). Przeniesiono cechy, skazy/relacje, wybrany aspekt każdej frakcji, zaznaczenia dostępności talentów, pierwszy Mroczny Instynkt Soldatów i języki; pozostałe liczniki puste/zero zgodnie ze źródłem. Dodatkowy opis truchła Grzecznej zachowano w tekście pola aspektów wartych odnotowania, bez odtwarzania oddzielnych stylów źródłowych. Dodano lokalnie warkot (język) i nekroryt (pismo), z opisami z PDF, bez domyślnych powiązań frakcji. Wyłączono automatyczne uzupełnianie na tych kartach, żeby nie nadpisywać danych scenariusza.
Kolejność zapisano jako cardOrder katalogu w opcji ke_card_folders. Wspólny helper TS obsługuje ją w Projektowaniu i katalogu użytkownika; PHP stosuje tę samą kolejność do części przygotowywanego kompletu. Klanarchia zachowuje dotychczasowy podział i kolejność alfabetyczną. Obecny komplet to ZIP osobnych PDF; scalonego PDF nie generowano ani nie dodawano w tej zmianie. Dziewiąta strona źródła (karta Klanarchii) nie była częścią ośmiu zamówionych kart i nie została dodana.
Weryfikacja: wszystkie osiem dokumentów przeszło normalny walidator/zapis, nadal są szkicami, kolejność backendu porównana do stron 1–8 PDF; build i PHP lint przeszły. Odciski ośmiu tabel talentów/szablonów/aspektów i wszystkie 19 kart źródłowych pozostały zgodne. Brak zmian PROD. Kopie, dane odczytane, strony PNG i raporty: local-scripts/one-off/adventure-fill-20261213/.
Otwarte dopasowanie: test rzeczywistym silnikiem fontów potwierdził przepełnienie pól clanRelations wszystkich czterech archetypów przy domyślnych 12 pt i wysokości 160 pt: potrzebne 187.2 / 230.4 / 230.4 / 216 pt. Treść zachowana, nie zmieniano wspólnego szablonu ani nie skracano tekstu. Układ/styl różni się od starego PDF; do osobnego dopasowania przed gotowym eksportem.

2026-12-13: dodano wielkość czcionki pola tekstowego na poziomie pojedynczej karty w Projektowaniu: 4–72 pt, puste ustawienie dziedziczy szablon, przycisk Przywróć z szablonu usuwa nadpisanie. Opcjonalne document.textFontSizes mapuje ID komponentu do rozmiaru; serwer sprawdza istniejące pola tekstowe, typ i zakres. Starszy klient pomijający właściwość zachowuje dotychczasowe nadpisania. Canvas stosuje rozmiar do tekstu SVG i edycji, więc działa także w Twojej przestrzeni, wydruku i PDF; w Twojej przestrzeni brak kontrolki rozmiaru. Bez zmian schematu i wspólnych szablonów.
W czterech lokalnych kartach przygody ustawiono 9 pt dla pola clanRelations. Test silnikiem fontów potwierdził brak przepełnienia: Egzorcysta 118.8/160 pt, Żerca 140.4/160 pt, Kronikarz 140.4/160 pt, Rzecznik 129.6/160 pt. Dodano pusty szkic Klanarchia UUID a47b26b9-0480-4f4c-9424-2bcccd8f9e6c, na podstawie istniejącej karty Klanarchii (logo, szablon i puste talenty zachowane), jako dziewiątą pozycję katalogu Krew lodowej zmarzliny. Strona 9 źródłowego PDF jest niewypełniona. Zachowano wszystkie 19 kart źródłowych i wersje szablonów; brak zmian PROD i generowania PDF.
Weryfikacja: build, PHP lint, rzeczywiste lokalne zapisy/odczyty rozmiarów i nowej karty, odrzucanie niepoprawnego typu/liczby poza zakresem oraz nieznanego pola. Kontrola dopasowania tekstu przez przeglądarkę i ten sam silnik składu co Canvas. Kopia, skrypt i raport: local-scripts/one-off/card-fonts-clan-20261213/; raport dopasowania local-scripts/one-off/adventure-fill-20261213/text-fit.json.

2026-12-13: na wyraźne polecenie użytkownika udostępniono na localhost wszystkie dziewięć kart katalogu Krew lodowej zmarzliny (public=true), zachowując kolejność: Rytualiści, Egzorcysta, Soldaci, Żerca, Mechaniści, Kronikarz, Hanzyci, Rzecznik, Klanarchia. Zmieniono tylko widoczność przez normalny zapis nowych wersji; treść, indywidualne rozmiary czcionek i przypisania bez zmian. Odczyt katalogu użytkownika potwierdził obecność dziewięciu kart, a ke_folder_cards właściwą kolejność. Wszystkie pozostałe 19 kart i sześć tabel talentów/szablonów pozostały niezmienione. Nie generowano PDF i nie zmieniano uprawnień dostępu całej aplikacji; publikacja dla wszystkich gości nadal osobnym, omawianym etapem. PROD bez zmian. Kopia/raport: local-scripts/one-off/adventure-publish-20261213/.

2026-12-13: poprawiono przeskakiwanie łamania tekstu przy wejściu w pole edycji karty. Zwykłe pola tekstowe w podglądzie SVG nie dzielą automatycznie wyrazów; input/textarea mają te same reguły zawijania, kerningu i brak ligatur. Pole HTML jest składane w logicznych wymiarach komponentu i skalowane transformem jak SVG, zamiast osobno zaokrąglać czcionkę/szerokość przy każdym zoomie. Zachowano ręczne podziały akapitów; pola jednowierszowe nie są zawijane tylko w podglądzie. Bez zmiany danych ani formatowania talentów/aspektów. Pełne opisy przygody nadal mieszczą się przy 9 pt (Kronikarz po wyłączeniu dzielenia: 151.2/160 pt).
Weryfikacja: build oraz test rzeczywistego Firefoksa na tekstach czterech postaci przy 54%, 100%, 200%. Porównano natywne wiersze z textarea (przez DOM Range/mirror) z wierszami silnika podglądu: identyczne we wszystkich 12 przypadkach. Focus/blur nie zmienia ścieżek podglądu ani podziału natywnego tekstu. Narzędzia/raport local-scripts/one-off/text-wrap-20261213/. Bez zmian bazy i PROD.

2026-12-13: Na stronie Witaj usunięto nieaktualną informację o częściowym wdrożeniu wyłącznie Projektowania. Zachowany tekst o prototypowych materiałach wyróżniono jako Wersja testowa: ikona ostrzeżenia, złota ramka i delikatne tło. Usunięto także użycie nieaktualnego zdania w placeholderze Moje talenty. Build przeszedł; bez testu przeglądarkowego. Lokalnie, bez zmian danych, uprawnień i PROD.

2026-12-13: W katalogu Karty postaci dodano boks Wersja testowa w stylu komunikatu strony Witaj: materiały i edytor w przygotowaniu, dostępne wypełnianie, druk i PDF. Widoczny na liście katalogów/kart, poza otwartą kartą i jej eksportem. Istniejący ręczny zapis prywatnej kopii pozostawiono bez zmian. Build przeszedł; bez testu przeglądarkowego. Lokalnie, bez zmian bazy i PROD.

2026-12-13: W Moich postaciach dodano ostrzeżenie Wersja testowa o możliwości usunięcia zapisanych kart podczas dalszych prac, z zaleceniem zachowania ważnych kart w PDF. Moje talenty: komunikat i opis skrótu Wkrótce dostępne (również EN). Bez zmiany funkcji zapisu, danych i uprawnień. Build przeszedł; bez testu przeglądarkowego. Lokalnie, bez PROD.

2026-12-13: Przygotowano interfejs gościa: menu Twoja przestrzeń widoczne niezależnie od uprawnień projektowania. Moje postacie i Moje talenty dla userId=0 pokazują wymóg logowania; komponent zapisanych kart nie jest wtedy montowany i nie pobiera prywatnej listy. Zapisz jest widoczne, przygaszone i aria-disabled; title oraz kliknięcie informują o wymaganym logowaniu, bez wywołania zapisu. Zalogowani zachowują dotychczasowe działanie. Build przeszedł, bez testu przeglądarkowego. Nie otwierano jeszcze dostępu do aplikacji/API dla gości; to nadal osobny etap publikacji. Bez zmian bazy i PROD.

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

2026-12-13: końcowy build poprawki pól liczbowych PDF przeszedł.

2026-12-13: Na wyraźne polecenie użytkownika wdrożono na PROD pola liczbowe interaktywnego PDF: cechy, żetony przewagi i pozostałe liczniki. Zmieniono 8 plików; zgodność 99 sum SHA-256 potwierdzona. Renderer PDF v10 oznacza stare przygotowane pliki jako nieaktualne; nie usuwano ich ani nie uruchamiano automatycznej generacji. Kopia kodu/bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-143554/. Odciski wszystkich 27 tabel edytora i opcji ke_* identyczne bezpośrednio przed/po. Brak importów, migracji, zmian kart/talentów i zapisu sesji testowej.
Odbiór: anonimowy eksport PDF Egzorcysty z rzeczywiście wdrożonej strony PROD do lokalnego pliku przeszedł, bez żądań zapisu API. W tym pliku pdf-lib i PDF.js potwierdziły 9 edytowalnych cech, łącznie 10 pól liczbowych i 21 checkboxów; wartości początkowe, brak readOnly, długość i położenie pól oraz strumienie wyglądu zgodne. Zmiana wszystkich cech, zapis i ponowne otwarcie przeszły. Żetony: początkowe zero puste, wartości 3 i 0 zapisane i odczytane w obu przebiegach, walidacja AA/V dopuszcza 0–3 i odrzuca 4/9/10/litery. Kontrola ról klient/twórca/admin w pamięci CLI przeszła, szablony tylko dla administratora. Node PDF.js użył fallbacku Helvetica/OffscreenCanvas podczas przeliczania wyglądu, odczyt i zapis poprawne. Narzędzia/raporty, pobrany PDF i próby zapisu: local-scripts/one-off/editor-number-fields-release-20261213/. Przed przygotowaniem nowych plików użytkownik powinien odświeżyć edytor; dotychczas pobrane PDF-y nie zmieniają się.

2026-12-13: Zdiagnozowano zgłoszone 24 MB na jednostronicowy PDF. W rzeczywistym pliku z PROD 24294974 B: 19416844 B nieskompresowanych obrazów i masek (16 strumieni), 4729857 B nieskompresowanego opisu strony oraz ok. 93 KB skompresowanych obrazków pól. Przyczyną było globalne compress:false wprowadzone jako obejście błędu pustych słowników AcroForm w jsPDF. Pola formularza nie odpowiadają za główny rozmiar.
Lokalna poprawka: compress:true dla bezstratnej kompresji treści i oryginalnych obrazów, ale wrapper internal.putStream przekazuje filters=[] wyłącznie przy braku danych, żeby słowniki pól/AcroForm nie zamieniały się w niepoprawne puste strumienie. Nie zmieniano rozdzielczości, formatów źródłowych ani geometrii. Renderer v11 oznaczy duże przygotowane pliki jako nieaktualne po wdrożeniu; bez automatycznej generacji.
Próba Egzorcysty na aktualnym publicznym snapshotcie PROD odtworzonym lokalnie: 3653491 B zamiast 24291612 B przy identycznej ścieżce eksportu (~85% mniej). Po kompresji obrazy zajmują 2199111 B, opis strony 1396134 B. pdf-lib i PDF.js potwierdziły wszystkie 31 pól (10 liczb, 21 checkboxów), zmianę/zapis 9 cech i żetonów 0/3 oraz walidację zakresu. Ghostscript wyrenderował oba pliki tą samą ścieżką w 144 dpi: 1191 x 1684 px, zero różnic kanałów/pikseli. Build przeszedł. Bez nowych zależności, zmian danych ani PROD. Raporty/próbne PDF-y: local-scripts/one-off/pdf-size-20261213/ (before.json, after.json, visual.json, verified.json).

2026-12-13: Lokalnie poprawiono wygląd i edycję formularza PDF w rzeczywistym wbudowanym czytniku Firefoksa. Cechy i liczniki zachowują oryginalny rysunek do kliknięcia; dodano edytowalne pola tekstowe (m.in. imię, klan, skaza/relacje i aspekty warte odnotowania). Statyczne teksty i nazwa wariantu pozostają grafiką. Oryginał jest w readonly Tx/AP 600 dpi, przezroczysty przycisk otwiera ukryte Tx z właściwą wartością; po wyjściu bez zmiany wraca oryginał. Po zmianie zostaje wpisana wartość. Ten mechanizm wymaga włączonej obsługi skryptów PDF; czytniki bez niej nie otworzą tych pól. Nie deklarować zgodności z Chrome ani wszystkimi czytnikami.
Naprawiono brak DA i kodowanie V/DV UTF-16BE w jsPDF, podwójny AP generowany przez getter hasAppearanceStream oraz lokalny BBox podczas serializacji. Wbudowany Linux Libertine z zestawem znaków łacińskich/polskich i interpunkcją umożliwia dopisywanie: bez tego Firefox ustawiał NeedAppearances i po zapisie czyścił niezmienione readonly pola. Widoczność oryginału jest przechowywana w Tx, gdyż Firefox nie utrwala zmian widoczności push buttonów. Sprawdzono rzeczywisty zapis i ponowne otwarcie PDF w Firefoksie: cecha 5→7, przewaga pusta→3, imię i opis z polskimi znakami oraz przejście bez zmiany. Oryginalny wygląd pozostałych pól sprawdzony wizualnie. Kompresja bezstratna pozostaje; próbna karta Zmarzliny ok. 4.05 MB. Renderer lokalny v11 (razem z kompresją); bez wdrożenia, zmian danych ani automatycznego przygotowania plików. Narzędzia i próbne pliki: local-scripts/one-off/pdf-field-appearance-20261213/.
2026-12-13: Końcowy build przeszedł. Powtórzony odbiór Firefoksa na docelowym PDF 4049785 B z ograniczonym zestawem znaków: edycja, zapis i ponowne otwarcie przeszły. Po zapisie NeedAppearances nie jest ustawione; niezmienione oryginały pozostają widoczne. Raporty firefox-result.json i verified-save.json.
2026-12-13: Po zgłoszeniu nadal 24 MB sprawdzono rzeczywistą ścieżkę klienta na localhost: wejście w katalog Klanarchia, Wypełnij Egzorcystę, przycisk PDF, pobranie bez przechwytywania generatora i bez zapisów API. Eksport przeszedł. Serwowany Vite ma compress:true. W magazynie przygotowanych PDF pozostał stary plik Egzorcysty 24295333 B (hash 4ee19b8d…); bieżący snapshot ma inny fingerprint 02e02574… i stary plik jest nieaktualny. Raport i faktycznie pobrany nowy PDF: local-scripts/one-off/pdf-local-size-20261213/. Bez zmiany danych ani PROD.

2026-12-13: Zgłoszenie 24 MB po kliknięciu Pobierz PDF dotyczyło Egzorcysty w katalogu Zmarzliny, nie podstawowego Egzorcysty. Potwierdzono lokalny aktualny plik 25202389 B, zapisany 13.12 o 15:37 UTC: tylko 31 pól, stary generator bez kompresji i bez nowych tekstów. Stara otwarta sesja mogła pobrać nowy fingerprint i zapisać stary format jako aktualny. Renderer podniesiono lokalnie do v12; klient przekazuje rendererVersion pochodzący z modułu generatora, a upload odrzuca brak/starą wersję przed zapisem z komunikatem o odświeżeniu edytora. Nie wywodzić wersji generatora wyłącznie z fingerprintu danych. W Twojej przestrzeni status pobierania zmieniono z Wczytywanie kart na Pobieranie pliku.
Przygotowano PDF wskazanej karty z bieżącego lokalnego snapshotu, zachowując dane: 4049674 B, jedna strona, 63 pola łącznie z pomocniczymi wyglądami, edytowalne teksty. Stary plik skopiowano do local-scripts/one-off/pdf-local-size-20261213/old-prepared-backup.pdf. Po kontroli fingerprintu opublikowano nowy plik atomowo w lokalnym magazynie; poprzedni pozostał zachowany. Kontrola odrzucenia renderera 11 przeszła, build przeszedł. Bez zmian treści/bazy ani PROD. Przygotowanie i narzędzia: local-scripts/one-off/pdf-local-size-20261213/.
2026-12-13: Końcowy odbiór rzeczywistego przycisku Pobierz PDF w katalogu Zmarzliny na localhost przeszedł: pobrano 4049674 B, identyczne SHA-256 z przygotowanym plikiem, poprawny status Pobieranie pliku. Raport download-verified.json. Bez zapisów API w odbiorze.

2026-12-13: Lokalnie poprawiono pozycjonowanie ołówkowych cyfr w PDF. ResourceValue renderuje SVG jako display:block, również w technicznym podglądzie używanym przez Przygotuj PDF; usuwa to wpływ linii bazowej tekstu i przycinanie/przesunięcia cyfr. Domyślna szarość pól liczbowych i wariantu faint zmieniona #d4d4d4→#bfbfbf, zachowując indywidualnie przypisane kolory. Renderer klient/serwer v13 oznacza wcześniejsze pliki jako nieaktualne.
Próba bieżącego lokalnego Egzorcysty Zmarzliny: wszystkie 9 SVG pokrywa pola 13×13 pt bez przesunięcia (top/left=0), bez błędów podglądu; build przeszedł. Nowy PDF 4053976 B obejrzany w rzeczywistym Firefoksie i wyrenderowany Ghostscriptem 300 dpi — kompletne cyfry, także poprzednio brakująca Krzepa. W lokalnym magazynie opublikowano plik po kontroli fingerprintu, stare pliki zachowane. Pobranie przez publiczne API ma identyczny SHA-256. Bez zmian danych ani PROD. Raport position-result.json, position-firefox.png i number-position-crop.png w local-scripts/one-off/pdf-local-size-20261213/.

2026-12-13: Naprawiono wspólny błąd znikania zawartości pól PDF po wejściu/wyjściu bez zmiany. Poprzedni readonly Tx/AP po zmianie widoczności przechodził w Firefoxie na pusty natywny input (sandboxModified); test widoczności nie weryfikował samego rysunku. Zastąpiono go pomocniczym readonly checkboxem z własnym On/AP. Rzeczywista wartość nadal jest wyłącznie w edytowalnym Tx o pierwotnym fieldId, pomocnicze pola __original_* i __edit_* nie mają znaczenia mechanicznego.
Liczby otrzymują przygotowane rysunki wszystkich dozwolonych wartości (600 dpi, transparentne), w tym wybraną czcionkę i kolor; po wyjściu z edycji także nowa wartość wraca do ołówkowego wyglądu. Dotyczy cech, żetonów przewagi i innych liczników. Zero ukrywane zgodnie z konfiguracją. Warianty przechowywane w On/Off, widoczność odtwarzana przy otwarciu dokumentu. Off nie ma własnego strumienia AP, aby Firefox nie nakładał niebieskich filtrów pustych wariantów. Ukryty edytor ma pusty AP z zasobami fontów; zapobiega to NeedAppearances i zastępowaniu oryginalnych grafik standardowymi znacznikami po zapisie polskich znaków. Obowiązuje wcześniejsze ograniczenie: wymagane skrypty PDF, zgodność potwierdzona w Firefoxie.
Renderer klient/serwer lokalnie v14. Rzeczywisty Firefox: 14 pól, dwa cykle natywnego kliknięcia i wyjścia bez zmiany; sprawdzono On/Off, widoczność oraz hasze pikseli rysunków, nie tylko obecność inputa. Zapis i ponowne otwarcie bez zmian zachowują całość. Zmiana cechy na 7, przewagi na 3, ponowne wejście bez zmiany, polskie znaki i zapis/otwarcie przeszły; zero ponownie puste. Kontrola wizualna unchanged.png/changed.png i render druku Ghostscript potwierdzają ołówkowe 7/3 i pozostałe wartości; bez NeedAppearances. Ghostscript ostrzega tylko o celowo pustych przyciskach edycji bez AP. Build przeszedł.
Przygotowano i opublikowano lokalnie oryginalnego Egzorcystę Zmarzliny z bieżącego snapshotu: 4432389 B, 137 pól łącznie z pomocniczymi. Kontrola fingerprintu przed zapisem i SHA-256 pobrania publicznym API przeszła. Starsze pliki zachowane. Bez zmian treści/bazy ani PROD. Raporty/próby w local-scripts/one-off/pdf-restore-20261213/ (verified.json, downloaded.pdf, unchanged.png, changed.png, printed.png).

2026-12-13: Uproszczono lokalnie Pobierz PDF/ZIP zgodnie z decyzją użytkownika: udostępniana jest ostatnia przygotowana wersja pliku, z wersją wydrukowaną w dokumencie, niezależnie od późniejszych zmian danych/szablonów/talentów. Pobranie PDF odczytuje jedynie nazwę i publiczny status karty oraz najnowszy zapisany plik (mtime; normalny upload pozostawia jeden plik). Nie buduje snapshotu ani fingerprintu. Publiczny katalog sprawdza obecność plików, także ostatniego ZIP-a. Aktualność pozostała w Projektowaniu: public-cards?pdfStatus=1 wymaga ke_can_access; kreator PDF używa tego trybu i poprawnej paginacji z &. Walidacja i atomowe publikowanie nowych plików bez zmian.
Przeglądarka pobiera bezpośrednio z endpointu przez link download; usunięto fetch→Blob→ObjectURL i blokowanie aplikacji/komunikat Pobieranie pliku. Zachowano odmowę pobrania nieudostępnionej lub nieznanej karty. Weryfikacja: PHP lint i build przeszły, istniejąca starsza wersja pozostaje dostępna mimo statusu outdated w Projektowaniu, anonimowy dostęp do szczegółowego sprawdzania aktualności odrzucony. Backend pobrania: 2 zapytania/1.71 ms. Rzeczywisty przycisk Pobierz PDF: natywne pobranie 4412049 B, bez fetch i bez blokowania UI. Test przy starcie strony: nagłówki 6.7 s (kolejka/start WP); osobne pomiary HTTP po uspokojeniu: PDF 2.31 s, zwykłe REST 2.01 s — pozostały narzut dotyczy WordPressa, nie analizy PDF. Bez zmiany danych ani PROD. Raporty: local-scripts/one-off/pdf-direct-download-20261213/.

2026-12-13: Lokalnie wskaźnik otwierania karty przeniesiony na kliknięty kafelek: kręciołek i „Wczytywanie karty…”, bez komunikatu nad listą. Dotyczy katalogu publicznego i Moich postaci; wskaźnik znika po sukcesie/błędzie oraz zmianie nawigacji. Zmieniono wyłącznie informację o ładowaniu, bez nowej procedury publikacji/pakietów. Build przeszedł. Próba przeglądarkowa ze wstrzymaną odpowiedzią: wskaźnik tylko na wybranym kafelku, brak globalnego komunikatu, poprawne usunięcie po błędzie. One-off: local-scripts/one-off/pdf-direct-download-20261213/tile-check.cjs, tile-loading.png. Bez zmian danych ani PROD.

2026-12-13: Na wyraźne polecenie użytkownika wdrożono ostatnie zmiany na PROD: kompresję i poprawki interaktywnych PDF (renderer v14, przywracanie oryginału i ołówkowych nowych liczb), pobieranie gotowego pliku bez porównywania aktualności/Blob oraz Wczytywanie karty z kręciołkiem na klikniętym kafelku. Zmieniono 10 plików (8 dist, card-folders.php i personal-cards.php); zweryfikowano 99 sum SHA-256. Kopia kodu i pełnej bazy: /home/oekkhvv-agent/.wtf-staging/editor-code-20261213-164929/. Wszystkie 27 tabel edytora i opcje ke_* identyczne bezpośrednio przed/po wdrożeniu. Nie importowano danych, nie zmieniano kart/talentów i nie podmieniano gotowych plików PDF na PROD; nie uruchamiano automatycznej generacji. Oryginały ikon/source i jednorazowe narzędzia wykluczone z paczki.
Odbiór rzeczywistej strony PROD: wskaźnik tylko na wybranym kafelku, znika po błędzie; uprawnienia anonim/klient/twórca/admin sprawdzone w pamięci, szablony wyłącznie admin. Publiczne pobranie: status 200, dwa zapytania, handler 5.94 ms bez snapshotu. Z rzeczywiście wdrożonej aplikacji wyeksportowano anonimowo Egzorcystę do lokalnego PDF 4218987 B, jedna strona, 137 pól wraz z pomocniczymi, edytowalne cechy i skrypt otwarcia. Zero zapisów API. Dotychczas przygotowane PDF-y nadal mają wcześniejszą zawartość; poprawki generatora obejmują nowo przygotowane pliki. Narzędzia/raporty: local-scripts/one-off/editor-ui-pdf-release-20261213/.
