# Edytor kart postaci

Pierwsza wersja lokalna w Projektowanie → Karty postaci, dla administratora i klanarchia_editor_creator. To globalne karty wzorcowe; Moje postacie i kopie klienta są osobnym etapem.

Nowa karta wymaga nazwy i wyboru zapisanego szablonu. Podgląd zachowuje warstwy, grafiki i geometrię szablonu. Rodzaj karty (frakcja/archetyp), opis i ikonka należą do karty. Frakcje pochodzą z bazy, archetypy z istniejących grup talentów archetypów. Ikonki z prywatnej biblioteki; autor bez manage_options może wybierać istniejące, administrator także dodawać/usunąć zasoby.

Wybór frakcji pobiera jej aspekty w języku edytora i wypełnia obszary Pole aspektów. Nazwy można zmieniać w prawym panelu, bez edycji bazy. Checkboxy aspektów działają bezpośrednio na podglądzie lub w panelu. Żar ma trzy osobne wartości, pola tekstowe również można wypełniać. Pusty obszar na karcie nie pokazuje przykładowych nazw z kreatora szablonu.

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

Układ edytora: kolumny jak w kreatorze szablonów (330/350 px). Po lewej Wizytówka i stała lista wszystkich interaktywnych komponentów bez rozwijania. Po prawej właściwości wybranego komponentu albo formularz danych karty po kliknięciu Wizytówki. Nowa i otwierana karta domyślnie pokazuje Wizytówkę.

Wizytówka ma dwie niezależne opcje: Uzupełnij aspekty i Uzupełnij talenty, domyślnie obie włączone, zapisywane na karcie jako autoFill. Uruchamiają się przy wyborze frakcji albo przyciskiem Uzupełnij z frakcji. Wyłączona opcja zachowuje zawartość przy zmianie frakcji. Talenty pochodzą z istniejącej podgrupy frakcji w kolejności bazy i trafiają do slotów od góry, od lewej do prawej. Za mało slotów: komunikat o liczbie wstawionych talentów. Dokument talents wiąże ID slotu z kodem talentu; podgląd korzysta z aktualnej treści i szablonu talentu. Bez migracji tabel i bez zmian bazy talentów.

Wizytówka: „Udostępnij użytkownikom”, domyślnie false. Po zapisie karta jest wzorcem w katalogu Moje postacie; wyłączenie usuwa ją z katalogu nowych kopii, bez modyfikacji istniejących kopii. [[Moje postacie]].
