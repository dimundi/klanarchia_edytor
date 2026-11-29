# Baza języków świata gry

Stan lokalny: 16.11.2026. Wejście: Projektowanie → Bazy → Języki.

## Źródło i import

Odczytano sekcje Języki na stronach 1–4 `Klanarchia_karty_postaci_38.pdf`. Sprawdzono powiększone obrazy. SHA-256: `804277a6e4e668af3021780fa555e52d57da488585d32f6172329553451498b1`.

Nie stosujemy kategorii „język własny frakcji”. Została usunięta na polecenie użytkownika.

| Nazwa | Opis ze źródła | Frakcje na kartach |
| --- | --- | --- |
| slang | Wspólna mowa Unii | Soldaci, Mechaniści, Hanzyci, Rytualiści |
| narodnicki | Język Soldatów | Soldaci |
| żargon | Język Mechanistów | Mechaniści |
| splendor | Język Hanzytów | Hanzyci |
| gnoza | Język Rytualistów | Rytualiści |
| pismo glificzne | Alfabet żarowych inskrypcji | Mechaniści |
| echomena | Mowa splugawionych i upiorów | Rytualiści |

Łącznie 7 rekordów, 10 powiązań. Pismo glificzne ma rodzaj „Pismo”; pozostałe rekordy „Język”. Nie wyprowadzamy z tego dodatkowych zasad znajomości języków.

## Model relacyjny

Wszystkie tabele mają prefiks WordPressa:

- `ke_factions`: `code` — klucz główny; `name` — nazwa. Rekordy `soldaci`, `mechanisci`, `hanza`, `rytualisci` zachowują identyfikatory używane wcześniej w aplikacji.
- `ke_world_languages`: techniczny `id`, unikalna `name`, `kind`, `description`, `active`, `lock_version`, autorzy i daty utworzenia/zmiany.
- `ke_faction_languages`: relacja wiele do wielu — `faction_code` i `language_id`, złożony klucz główny. Obie kolumny mają klucze obce z RESTRICT.
- `ke_world_language_events`: niezmienne migawki wersji, źródło importu, autor i czas. `language_id` ma klucz obcy do języka.

Stałe numeryczne `id` jest identyfikatorem w API, interfejsie i relacjach. Wykorzystujemy dotychczasowe ID rekordów; nie nadajemy nowych i nie dodajemy UUID. Zmiana nazwy nie zrywa powiązań ani historii. Rozpoznawanie zapisanych słownie nazw w talentach pozostaje osobnym zagadnieniem.

Powiązania bieżące są w tabeli relacyjnej. JSON jest używany tylko do migawek audytowych i opisu pochodzenia w historii, nie jako magazyn bieżących zależności.

Nowa tabela frakcji jest używana przez bazę języków. Odwołania w talentach pozostają bez migracji. Aspekty frakcji mają teraz FK do tej samej tabeli frakcji. Ich ujednolicenie wymaga osobnego zadania i zakresu.

## Obsługa

- Zwarta lista; nazwy języków kursywą.
- Wyszukiwanie nazwy/opisu, z pomijaniem wielkości liter i polskich znaków.
- Filtr frakcji korzystający z rzeczywistych powiązań.
- Dodawanie i edycja nazwy, rodzaju, opisu oraz powiązań z frakcjami.

- Wycofanie z potwierdzeniem ukrywa wpis. Rekord, jego powiązania i historia pozostają w bazie.
- Zapis transakcyjny, walidacja frakcji i duplikatów, kontrola rewizji 409. Konflikt zachowuje roboczy formularz; trzeba odświeżyć listę po anulowaniu formularza.

Interfejs ma etykiety PL/EN. Importowane nazwy i opisy są treścią PL z materiału, bez automatycznego tłumaczenia. Model tłumaczeń treści baz pozostaje do uzgodnienia.

## Migracja i API

Jawna migracja: `wp ke world-languages-init --user=1 --allow-root`. Opcja `ke_world_languages_schema_version=2`. Migracja tworzy tabele i cztery frakcje; nie importuje automatycznie języków i nie wykonuje się przy wejściu na stronę.

API `klanarchia-editor/v1/world-languages`:

- GET — aktywne języki z `id` i frakcje.
- POST — nowy język.
- PUT — aktualizacja po `id` i `revision`.
- DELETE — wycofanie po `id` i `revision`.

Dostęp jak wewnętrzny edytor: `ke_can_access`, nonce REST i prywatny cache odpowiedzi. Serwer nadaje autorstwo i daty. Historia importu wskazuje plik, strony i SHA-256.

Kopia przed migracją: `wtf_www/backups/klanarchia-editor/20261116/before-world-languages/database.sql`. Import i testy tylko lokalnie. Bez zmian starego projektu i bez wdrożenia online.

## Weryfikacja

- TypeScript/Vite i PHP lint.
- Odczyt zgodny z manifestem: 7 języków, 4 frakcje, 10 relacji.
- Test `tests/world-languages-wp.php`: tworzenie, edycja, zachowanie relacji po zmianie nazwy, walidacja, konflikty rewizji, klucze obce, historia, archiwizacja, idempotencja migracji i odmowa anonimowego dostępu. Używa tymczasowego wpisu QA, sprzątanego na końcu.

Znaczniki języków w treści talentów i ich wykrywanie nie są częścią tego etapu. Zadania: [[TODO]]. Powiązane: [[Bazy aspektów i języków]], [[Baza danych]].

- Chrome, odizolowany komponent z podstawionym API: 7 wpisów, kursywa, wyszukiwanie bez polskich znaków, filtr frakcji, dodanie/edycja/wycofanie, desktop i 375 px bez przewijania poziomego. Zrzuty obejrzane. Bez błędów JS w końcowym przebiegu. Integrację zapisu z rzeczywistą bazą sprawdza osobny test WP-CLI opisany wyżej.


Korekta: usunięto pole is_native z bieżącej relacji, API i interfejsu. Migracja schematu 1 → 2 zachowuje wszystkie zwykłe powiązania i historyczne migawki. Kopia przed zmianą: wtf_www/backups/klanarchia-editor/20261116/before-remove-native-language/database.sql.


## ID w całej aplikacji — 17.11.2026

Dotychczasowe ID siedmiu rekordów pozostają bez zmian. API teraz je udostępnia; edycja i wycofanie wskazują ID zamiast nazwy. Formularz zachowuje ID podczas zmiany nazwy. Nie wymagało to zmiany schematu tabel ani przenoszenia relacji.

Języki i pisma mają stałe ID i relacje do frakcji. Docelowe wykorzystanie bazy w kartach opisuje [[Model kart postaci]]; szczegóły placeholderów języków pozostają do dopracowania.
