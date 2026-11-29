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

Konfiguracja karty zawiera Katalog (jedna wartość): Klanarchia albo Krew lodowej zmarzliny. Udostępnione karty trafiają do Twoja przestrzeń → Karty postaci. Zapis udostępnionej karty przygotowuje gotowy PDF; lista w Projektowaniu ma Przygotuj PDF-y do odświeżenia plików po zmianach źródeł. [[Katalogi kart postaci]].
