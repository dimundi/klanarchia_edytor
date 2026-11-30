# Edytor kart postaci

Pierwsza wersja lokalna w Projektowanie → Karty postaci, dla administratora i klanarchia_editor_creator. To globalne karty wzorcowe; Moje postacie i kopie klienta są osobnym etapem.

Nowa karta wymaga nazwy i wyboru zapisanego szablonu. Podgląd zachowuje warstwy, grafiki i geometrię szablonu. Rodzaj karty (frakcja/archetyp), opis i ikonka należą do karty. Frakcje pochodzą z bazy, archetypy z istniejących grup talentów archetypów. Ikonki z prywatnej biblioteki; autor bez manage_options może wybierać istniejące, administrator także dodawać/usunąć zasoby.

Przycisk Uzupełnij z frakcji pobiera jej aspekty w języku edytora i wypełnia obszary Pole aspektów. Nazwy można zmieniać w prawym panelu, bez edycji bazy. Checkboxy aspektów działają bezpośrednio na podglądzie lub w panelu. Żar ma trzy osobne wartości, pola tekstowe również można wypełniać. Pusty obszar na karcie nie pokazuje przykładowych nazw z kreatora szablonu.

Zapis karty jest odrębny od zapisu szablonu. Karta wskazuje szablon przez UUID i korzysta z jego aktualnej geometrii; aktualizacja szablonu nie tworzy automatycznej wersji karty. Wartości są wiązane ze stałymi ID pól. Obszary aspektów mają wpisy fieldId/recordId/text; fieldId jest stabilnym połączeniem ID obszaru i ID rekordu. Nie są to jeszcze atrybuty eksportu Roll20.

Działają zapis/ponowne otwarcie, czerwony status niezapisanych zmian i kontrola konfliktu revision/409. Kliknięcie Karty postaci w menu wraca do listy; niezapisane zmiany wymagają potwierdzenia porzucenia. Historia wersji przechowywana w bazie, bez osobnego widoku historii.

## Zapis

Jawna inicjalizacja: wp ke sheet-cards-init, także w migrate-db.bat. Opcja ke_sheet_cards_schema_version=1. Dwie nowe tabele InnoDB:

- sheet_cards: UUID, nazwa, FK template_id, bieżąca wersja, lock_version, daty/autorzy i archived_at.
- sheet_card_versions: FK card_id, version_no, dokument JSON, data i autor; unikalne card_id/version_no.

Dokument 1: kind=sheet-card, name, description, templateId, type, faction, archetypeId, language, iconId, values i aspects. Bez kopii geometrii i bez zapisu do baz materiałów. Globalne karty nie mają jeszcze modelu własności kopii klienta.

GET sheet-card-options, GET sheet-cards, GET/PUT sheet-cards/{uuid}; sesja i dostęp autora wymagane. Walidacja szablonu, frakcji/archetypu, ikony, źródeł i ID aspektów. Transakcja i historia każdego zapisu.

## Zakres tej wersji

Ręczne wstawianie, zamiana i modyfikowanie talentów w slotach, pełne obszary języków, wydruk/PDF i kopie klienta pozostają w TODO. Slot pokazuje talent przypisany automatycznie z frakcji albo puste miejsce. Nie wdrażano online.

Układ edytora: dwie kolumny — konfiguracja pól po lewej (400 px na desktopie) i duży podgląd po prawej. Sekcje są domyślnie zwinięte; kliknięcie nagłówka je rozwija. Żar i pozostałe checkboxy zaznaczamy bezpośrednio w sekcji; aspekty pokazują wyłącznie nazwy importowane z bazy i checkboxy. Zmiany nazw wykonuje się w bazie aspektów. Talenty listowane wspólnie: checkbox dostępności w heksie i nazwa, bez edycji treści talentów. Kliknięcie pola na podglądzie otwiera i przewija odpowiadającą sekcję. Wizytówka jest w oknie „Konfiguracja karty”, otwieranym hamburgerem bez ramki obok Zapisz.

Wizytówka ma dwie niezależne opcje: Uzupełnij aspekty i Uzupełnij talenty, domyślnie obie włączone, zapisywane na karcie jako autoFill. Uruchamiają się wyłącznie przyciskiem Uzupełnij z frakcji. Wyłączona opcja zachowuje zawartość przy zmianie frakcji. Talenty pochodzą z istniejącej podgrupy frakcji w kolejności bazy i trafiają do slotów od góry, od lewej do prawej. Za mało slotów: komunikat o liczbie wstawionych talentów. Dokument talents wiąże ID slotu z kodem talentu; podgląd korzysta z aktualnej treści i szablonu talentu. Bez migracji tabel i bez zmian bazy talentów.

Wizytówka: „Udostępnij użytkownikom”, domyślnie false. Po zapisie karta jest wzorcem w katalogu Moje postacie; wyłączenie usuwa ją z katalogu nowych kopii, bez modyfikacji istniejących kopii. [[Moje postacie]].

Wizytówka: Wariant karty z listy szablonu, domyślnie tylko elementy wspólne. Wybrany wariant zapisuje się z kartą i steruje wszystkimi typami komponentów. Autor może przełączać warianty; klient otrzymuje zapisany zestaw bez selektora. Wypełnianie talentów z frakcji korzysta z widocznych dla wariantu slotów.

Nagłówek Projektowanie → Karty postaci ujednolicony z szablonami: nazwa po lewej, działający zoom wyśrodkowany nad podglądem, Zapisz po prawej. Bez tekstowych statusów wersji i niezapisanych zmian; czerwony Zapisz sygnalizuje zmiany. Siatka nagłówka zgodna z dwukolumnowym układem edytora; prawa kolumna właściwości usunięta. Obok nazwy karty wyświetla się status Udostępniona/Nieudostępniona. Część klienta bez zmian.

Wariant karty wyróżniony niebieską ramką jak wariant elementu w szablonie. Uzupełnij aspekty i Uzupełnij talenty to wyłącznie zakres działania przycisku Uzupełnij z frakcji. Zmiana frakcji ani zaznaczeń opcji niczego nie pobiera i nie podmienia. Zachowana zawartość może pochodzić z wcześniejszej frakcji i nadal poprawnie się zapisuje.

Podgląd startuje przy zoomie 200%. „Cała strona” dopasowuje kartę do dostępnej szerokości i wysokości widocznego okna.

„Pole języków” wypełnia przycisk „Uzupełnij z frakcji”, z niezależną opcją „Uzupełnij języki” domyślnie włączoną. Pobierane są aktywne pozycje z bazy języków przypisane do wybranej frakcji. Nazwy nieedytowalne na karcie; języki wyświetlane zwykłym tekstem po przecinku, bez checkboxów i podświetleń. Dane w document.languages, bez nowych tabel, brak pola w starszych kartach oznacza pusty zbiór.

Próba wizualna: checkboxy aspektów na gotowej karcie bez czarnej ramki, z białym tłem i zaznaczeniem. Kreator zachowuje ramki w podglądzie składu; języki są zwykłym tekstem, bez checkboxów. Wydruk/PDF dziedziczą wygląd karty.

Format języków: opis z bazy zwykłym pismem, nazwa w nawiasie kursywą, pozycje po przecinku i kropka na końcu. Przykład: Wspólna mowa Unii (*slang*), język Soldatów (*narodnicki*). Uzupełnianie umieszcza języki wspólne dla większej liczby frakcji przed lokalnymi. Nazwa konkretnej frakcji pochodzi z opisu DB, bez ogólnego „język swojej frakcji”. Starsze zapisane listy bez opisu otrzymują go przy odczycie.

Zasoby: pole na jedną cyfrę 0–9, możliwość wyczyszczenia. Wprowadzane w lewym panelu Projektowania i Moich postaci; podgląd rysuje tę samą cyfrę co koszt talentu, wyśrodkowaną w obszarze komponentu. Walidacja zapisu odrzuca inne wartości. Druk/PDF utrwalają bieżącą cyfrę jako krzywe.

Cztery lokalne karty frakcji mają przypisane ikonki SVG w prywatnej bibliotece: karta-soldaci.svg, karta-mechanisci.svg, karta-hanza.svg i karta-rytualisci.svg. Oryginalne symbole z src/assets/factions, jednolite złoto #d8bb79, przezroczysty kwadrat 512 × 512. Źródła ikonek w plugin/klanarchia-edytor/assets/icons/. Import jednorazowy i kopia kart sprzed przypisania w local-scripts/one-off/private-sheet-assets-20261129/.

Konfiguracja karty zawiera Katalog (jedna wartość): Klanarchia albo Krew lodowej zmarzliny. Udostępnione karty trafiają do Twoja przestrzeń → Karty postaci. Zapis karty tylko zapisuje dane. Gotowe PDF-y i komplety ZIP przygotowuje wyłącznie ręczny przycisk Przygotuj PDF-y na liście w Projektowaniu. [[Katalogi kart postaci]].

Domyślne cechy archetypów: Bazy → Archetypy, dziewięć liczb 1–9 na archetyp, zapis osobno dla wiersza. Parametry w opcjach WP ke_archetype_traits_<UUID archetypu>, z rewizją i ochroną przed nadpisaniem równoczesnego zapisu. Brak nowych tabel. Nowy komponent trait wiąże pole z cechą przez traitKey; wartości karty pozostają w values.

Wybór wariantu o nazwie archetypu (bez rozróżniania wielkości liter) ustawia archetyp karty. Można również wybrać archetyp bezpośrednio w konfiguracji; dopasowany wariant zostanie wybrany automatycznie. Wartości wypełnia wyłącznie przycisk Uzupełnij danymi z bazy, po zaznaczeniu zakresu. Zmiana wariantu i zapis nie podmieniają cech. Zmiana bazy nie przelicza zapisanych kart. Przy braku danych pokazujemy informację i pozostawiamy puste pola. Właściwe liczby zostały odczytane z PDF użytkownika i zapisane w bazie.

Domyślne wartości odczytane z Klanarchia_karty_postaci_38__.pdf (strony 5–13), porównane z podglądem i zapisane lokalnie 30.11.2026. Strony 14–15 nie zawierają archetypów.

| Archetyp | Strona | Charyzma | Czujność | Fach | Krzepa | Mądrość | Parkour | Precyzja | Zaklinanie | Zimna krew |
|---|---|---|---|---|---|---|---|---|---|---|
| Egzorcysta | 5 | 4 | 3 | 2 | 2 | 3 | 3 | 2 | 4 | 3 |
| Szabrownik | 6 | 2 | 3 | 4 | 2 | 3 | 4 | 3 | 2 | 2 |
| Wiedźmiarz | 7 | 3 | 2 | 2 | 3 | 2 | 3 | 2 | 4 | 4 |
| Siepacz | 8 | 2 | 2 | 3 | 4 | 2 | 3 | 4 | 2 | 3 |
| Rzecznik | 9 | 4 | 3 | 2 | 2 | 4 | 2 | 3 | 2 | 3 |
| Kronikarz | 10 | 3 | 4 | 3 | 2 | 4 | 2 | 2 | 3 | 2 |
| Żerca | 11 | 2 | 3 | 2 | 2 | 2 | 4 | 4 | 3 | 3 |
| Żarmistrz | 12 | 2 | 2 | 4 | 3 | 4 | 3 | 3 | 2 | 2 |
| Inkwizytor | 13 | 4 | 4 | 2 | 3 | 2 | 2 | 2 | 3 | 3 |

Baza archetypów domyślnie pokazuje same zapisane liczby. Przycisk Tryb edycji odsłania pola i zapis przy każdym wierszu; Zakończ edycję przywraca widok liczb. Niezapisane drafty pozostają w pamięci panelu, a widok odczytu pokazuje ostatnio zapisane wartości.

Panel Uzupełnij danymi z bazy jest stale dostępny nad polami w lewej kolumnie edytora projektowego. Zakresy dla frakcji: Aspekty, Talenty, Języki; dla archetypu: Cechy i Talenty. Checkboxy domyślnie zaznaczone, zapisane w autoFill. Operacja nadpisuje tylko zaznaczone zakresy po kliknięciu przycisku, cechy pobiera ze świeżego odczytu bazy. Bez wybranego źródła lub zakresu przycisk nieaktywny. Usunięto uzupełnianie z hamburgera. Cechy w edytorze projektowym i klienta tworzą jedną domyślnie zwiniętą grupę, z nazwą i polem każdej cechy. Kliknięcie cyfry na podglądzie rozwija grupę.

Wartości cech na karcie są jasnoszare (#d4d4d4), jako podpowiedź do nadpisania ołówkiem. Ten sam kolor jest w podglądzie, wydruku i PDF (kolor ścieżek SVG). Dotyczy tylko cech, nie pozostałych pól liczbowych.

Uzupełnianie talentów archetypu pobiera aktualne talenty z jego kategorii w kolejności bazy (sort_order/id). Wstawia w widoczne miejsca wybranego wariantu, od góry/lewej. Nadmiarowe miejsca dostają istniejący pusty talent (obecnie GS5F-YBRQ); przy jego braku pozostają bez przypisania. Pusty talent rozpoznawany po pustych wszystkich polach treści PL, bez tworzenia nowych rekordów. Dla nadmiaru talentów względem liczby miejsc wyświetla się informacja. Zakres Talenty działa niezależnie od Cech i nie zmienia ich wartości. Zmiana przypisanego talentu resetuje jego zaznaczenie dostępności do wartości nowego talentu. W liście pusty talent ma etykietę Pusty talent.

Każda karta ma automatyczną jednoliniową stopkę Klanarchia © WhatTheFrog.pl  wersja: RRRRMMDDGGMM. Numer pochodzi z updatedAt ostatniego zapisu karty, w strefie Europe/Warsaw (bez sekund i separatorów). Przed pierwszym zapisem wersja: niezapisana. Stopka 5,5 pt Linux Libertine, przy lewym dolnym brzegu (20 pt od lewej, obszar 17 pt od dołu), niezależna od komponentów i wariantu. Wspólny renderer SVG dla edytora/klienta, wydruku i PDF. Zmiana lokalnych checkboxów ani sam eksport nie zmienia daty wersji. Przygotowane wcześniej PDF-y wymagają ręcznego odświeżenia Przygotuj PDF-y (renderer 2); brak automatycznej generacji.

Żetony przewagi: wartość 0 pozostaje zapisana w danych, ale na karcie, wydruku i PDF pole jest puste. Cyfry 1–3 wyświetlane normalnie.

Lista kart w Projektowaniu jest sortowana alfabetycznie po nazwie, według polskiej kolejności liter, niezależnie od daty zapisu. Zachowany podział katalogów i sekcji typów kart.

Karta Egzorcysty ma przypisaną srebrną ikonę kadzielnicy SVG z przezroczystym tłem (prywatny asset 2a684962-3f58-45de-a100-40b58ee73699). Plik źródłowy w plugin/klanarchia-edytor/assets/icons/karta-egzorcysta.svg. To ikonka katalogu; nie dodano jej do grafiki samej karty.

Cały komplet dziewięciu kart archetypów ma przypisane srebrne ikony SVG bez narożników. Źródła w plugin/klanarchia-edytor/assets/icons/archetyp-*.svg, zarejestrowane w prywatnej bibliotece. Egzorcysta używa teraz kadzielnicy bez ramki (asset 4237d727-1359-48a7-999d-2a6aa8a3c09f); poprzednia ikona zachowana w bibliotece. To ikony katalogu, nie elementy grafiki kart.

Poprawiona kadzielnica Egzorcysty ma otwarte oczka łańcucha, odtworzone z pierwotnej srebrnej ilustracji i skorygowane w masce wektoryzacji. Aktualny asset ikony 40880d91-9ac2-4b30-a6d1-28906bd73fea. Wersje srebrna i biała SVG obok siebie w assets/icons/. Oryginalny złoty PNG, srebrny PNG z tłem i wcześniejszy PNG przezroczysty zachowane w assets/icons/zrodla/. Nowy Siepacz: siepacz-oryginal-raster-v1.png, dopracowana ilustracja tasaka w stylu kadzielnicy, na razie raster do oceny; nie podmieniono istniejącej ikony Siepacza.

Inkwizytor używa teraz srebrnego klucza z zaakceptowanej ilustracji rastrowej (asset 00a9829f-152f-4a66-8dfa-fa01a1f77ceb, archetyp-inkwizytor-klucz.svg). Egzorcysta ma poprawioną kadzielnicę z otwartymi ogniwami (40880d91-9ac2-4b30-a6d1-28906bd73fea). Obie ikony bez narożników.

Kronikarz ma ikonę samego pióra z zaakceptowanego rastra: archetyp-kronikarz-pioro.svg, asset 7d12b0d7-3fa4-4403-80f9-bc197eddedf4. Źródłowy PNG pozostaje w assets/icons/zrodla/.

Komplet ikon archetypów jest teraz oparty na ilustracjach rastrowych przekształconych na SVG: Rzecznik — półmaska na rączce, Siepacz — nóż, Szabrownik — kotwiczka z liną, Wiedźmiarz — naszyjnik-fetysz, Żarmistrz — szczypce z żarem, Żerca — kieł. Sześć ostatnich plików ma ograniczone drobne kreskowanie dla czytelności w katalogu.
