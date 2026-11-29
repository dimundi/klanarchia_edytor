# Aspekty frakcji — import z PDF

Import lokalny: 16.11.2026. Źródło: `Klanarchia_karty_postaci_38.pdf`, strony 1–4. SHA-256: `804277a6e4e668af3021780fa555e52d57da488585d32f6172329553451498b1`.

Odczyt sprawdzono na powiększonych obrazach sekcji aspektów. Zachowano kolejność i sformułowania źródła. Import wyłącznie PL; EN pozostaje puste. Po korekcie użytkownika łącznie 35 wpisów.

Korekta użytkownika: „przystosowanie do mroku” i „święty gniew” to dwa osobne aspekty. Rozdzielono je w bazie z zachowaniem historii; Rytualiści mają 8 aspektów.

## Soldaci

- odważne serce
- zastraszający wygląd
- dobrze się czuję w tłumie
- naprawdę mocny łeb
- niewyparzona gęba
- więź ze zwierzętami
- natchniony pieśniarz
- szelmowski uśmiech
- twardy jak skała

## Mechaniści

- wykształcenie alchemiczne
- zdolności manualne
- niepohamowana dociekliwość
- przekonująca logika
- naukowe metody badawcze
- specjalista technologii żaru
- biegłość w strzelaniu
- obwieszony metalem
- precyzyjne wyliczenia

## Hanzyci

- aura władczości
- wyrafinowane maniery
- ponad prawem
- ociekający przepychem
- gorąco namiętny
- wykształcenie historyczne
- trening szermierczy
- smykałka do interesów
- błyszczy w centrum uwagi

## Rytualiści

- zdyscyplinowany umysł
- subtelne gesty
- usypiam czujność
- wyczucie zła
- mistrz ceremonii i obrzędów
- ochronna moc Przodków
- przystosowanie do mroku
- święty gniew

## Zapis i obsługa

- Bazy → Aspekty → frakcja: lista, dodawanie, edycja nazwy i usuwanie z potwierdzeniem. Kolejność po imporcie jak w PDF; nowe wpisy na końcu. Strzałki góra/dół zapisują zmianę kolejności, zachowując ID.
- Aspekt frakcji ma stałe numeryczne `id`, nadawane przez bazę. Nazwa jest edytowalna; zmiana nazwy nie zmienia ID. Zmiany listy zapisują migawkę historii z autorem i datą. Historia importu zachowuje plik, stronę i hash źródła.
- Dwie nowe tabele: `ke_faction_aspects` (id, frakcja, język, nazwa, kolejność, active) oraz `ke_faction_aspect_events` (migawki, pochodzenie, autor/czas). Fizyczny prefiks zgodny z WordPressem. Unikalność `(faction,language,name)` z porównaniem nazwy uwzględniającym wielkość liter i znaki.
- Identyfikatory frakcji zgodne z obecnym modelem: `soldaci`, `mechanisci`, `hanza`, `rytualisci`.
- Jawna migracja `wp ke faction-aspects-init --user=1 --allow-root`. Nie uruchamia się przy wejściu na stronę.
- Chronione GET/PUT `aspects/factions/{faction}?language=pl|en`. Dostęp jak w wewnętrznym edytorze; nonce i kontrola serwera. PUT zapisuje listę transakcyjnie, odrzuca duplikaty i nieaktualną rewizję (409). Pusty zapis nie tworzy wersji. Zmiany nie przepisują talentów ani historycznych nazw.
- Kopia przed migracją: `wtf_www/backups/klanarchia-editor/20261116/before-faction-aspects/database.sql`. Brak zmian dotychczasowych talentów, szablonów i starego projektu. Bez wdrożenia online.

Zadania dalsze: [[TODO]]. Powiązane: [[Bazy aspektów i języków]].


## Stałe ID — 17.11.2026

- Schemat 2: id BIGINT jako PK; nazwa pozostaje unikalna w obrębie frakcji/języka. sort_order określa pozycję niezależnie od ID. faction ma FK RESTRICT do factions.code.
- Migracja zachowała 35 nazw i wszystkie pozycje. Ponowienie nie zmienia nadanych ID. Nie przepisano wcześniejszych migawek historii.
- API zwraca items: [{id,name,order}]. Zapis przyjmuje [{id,name}] (nowy wpis bez ID); pozycje wynikają z kolejności tablicy. ID nadaje serwer. Obce, powtórzone i wycofane ID są odrzucane. Stary zapis listą samych nazw jest odrzucany, żeby nie odtwarzać tożsamości po nazwie.
- Usunięcie z listy ustawia active=0; zachowuje rekord i ID. Nazwa pozostaje zarezerwowana także w archiwum. Historia nowych zapisów zawiera ID, nazwę i pozycję.
- Karta używa ID do identyfikowania wierszy. Nazwy nadal pochodzą z bazy, poza JSON-em wyglądu.
- Kopia: wtf_www/backups/klanarchia-editor/20261117/before-stable-aspect-ids/database.sql.
- Test tests/faction-aspects-wp.php: nadanie ID, zmiana nazwy/kolejności, archiwizacja, historia, obcy ID i konflikt rewizji, idempotencja. Dane QA sprzątane po teście.
