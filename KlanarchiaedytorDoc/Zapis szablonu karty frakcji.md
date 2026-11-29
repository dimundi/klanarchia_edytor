# Czyszczenie danych poprzednich kreatorów

Wykonano lokalnie 29.11.2026 na polecenie użytkownika (etapy 1–3). Bez wdrożenia online.

## Usunięto

- 2 rekordy templates typów character_card/character_layout i ich 10 wersji.
- character_template_factions (4 relacje), character_template_colours (30), character_template_sources (2), character_template_talents (36), character_template_gift_slots (4). Tabele usunięte, bez wyłączania FK.
- Opcję ke_character_templates_schema_version.
- Oba ekrany, ich API, kod specyficzny dla prototypów oraz testy wycofanych funkcji. Odrzucona makieta kompozycji odłożona do kopii backups/20261129-card-proposal; materiały design/assets zachowano.

## Zachowano i sprawdzono

467 talentów i ich historię, 2 szablony talentów z 48 wersjami, SET-y, paletę i oznaczenia; 35 aspektów, 7 języków, 10 relacji język–frakcja, 4 frakcje i historię baz. Sumy kontrolne wszystkich pozostałych tabel edytora i opcji ke potwierdziły identyczność przed/po, również po usunięciu danych QA z testów.

## Kopie i narzędzia

- backups/20261129-before-card-reset.sql — pełna kopia lokalnej bazy; prywatna, poza Git.
- backups/20261129-before-card-reset-code.tar — kod, testy, dokumenty i materiały sprzed zmiany.
- backups/20261129-card-cleanup-report.json — liczniki i sumy kontrolne.
- local-scripts/one-off/card-reset-20261129 — audyt/czyszczenie, końcowe porównanie i narzędzia testowe. Nie powtarzać operacji w ciemno.

Przywracanie wymaga świadomej procedury; nie odtwarzać całej bazy na nowszych danych. Nowy zapis szablonów: [[Kreator szablonu karty postaci]].
