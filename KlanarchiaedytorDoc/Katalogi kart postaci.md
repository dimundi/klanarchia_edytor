# Katalogi kart postaci

Twoja przestrzeń → **Karty postaci** to katalog gotowych materiałów. Dwa początkowe foldery:

- **Klanarchia** — podstawowe materiały oficjalne; obecne cztery karty frakcji.
- **Krew lodowej zmarzliny** — materiały przygody; na razie pusty.

Foldery mają kolorowe grafiki z okładek. Źródła: ilustracja frontu/tyłu z materiałów starego projektu (tylko odczyt i kopia, podgląd WebP przez edytor grafik WordPressa) i istniejąca okładka przygody z mediów WTF. Pliki w src/assets/card-folders/.

Każda karta należy do jednego katalogu. **Projektowanie → Karty postaci → Konfiguracja → Katalog**. folderId zapisuje się w dokumencie; starsze dokumenty bez niego należą do Klanarchii. Bez kopiowania kart, nowych tabel i zmian ich identyfikatorów. Obsługiwane rodzaje: karta frakcji, archetypu i postaci. Foldery są definiowane po stronie serwera (ke_card_folders); obecnie dwa ustalone, bez panelu zarządzania folderami.

W folderze można pobrać pojedynczy gotowy PDF, **Pobierz komplet (ZIP)** albo **Uzupełnij** — otworzyć dotychczasowy edytor klienta, zmienić lokalną kartę, wydrukować lub wyeksportować jej własną wersję. Wróć prowadzi do tego samego folderu. Sekcje pól startują zwinięte.

**Moje postacie** to osobna pozycja przeznaczona na przyszłe zapisy użytkownika. Zapis na koncie pozostaje odłożony; zachowano istniejące API i dane, nie reaktywowano starego interfejsu edycji talentów.

## Gotowe pliki

Gotowe PDF-y i komplety ZIP powstają wyłącznie po ręcznym uruchomieniu. Zapis karty nie generuje plików. Po zmianie karty, szablonu, talentów lub stylów użyj **Przygotuj PDF-y** na liście kart w Projektowaniu. Przycisk przygotowuje brakujące/nieaktualne pliki i komplety ZIP. Klient tylko pobiera zapisane pliki; generuje PDF dopiero po wybraniu eksportu własnej wersji.

Pliki są poza katalogiem publicznym, w prepared-pdfs pod prywatnym katalogiem grafik. Nie trafiają do biblioteki mediów WordPressa. Klucz obejmuje kartę, aktualny szablon, talenty, paletę i wersję renderera. Zmiana źródła unieważnia pobieranie starego pliku. Publikacja kontrolowana przy każdym pobraniu — ukryta karta nie udostępnia również starego PDF. Po przygotowaniu nowej wersji starsze pliki cache tej karty/kompletu są usuwane; źródła i baza pozostają bez zmian.

Przygotowanie korzysta z istniejącego renderowania SVG i AcroForm, zachowuje checkboxy. Przepełnienie tekstu lub błąd podglądu blokuje przygotowanie danego PDF; komunikat podaje nazwę karty. Zapis karty i przygotowanie plików są niezależnymi operacjami. Limit pliku 32 MB. ZIP wymaga rozszerzenia PHP ZipArchive (sprawdzone lokalnie). Zmiana sposobu renderowania wymaga podniesienia renderer w ke_card_pdf_fingerprint.

Kod: card-folders.php, card-catalogue.ts, CardFolderBrowser.tsx, prepare-card-pdf.tsx; układ sekcji w main.tsx. API GET card-folders, GET public-cards oraz chronione pobieranie public-cards/{id}/pdf i card-folders/{id}/pdf. Przygotowywanie plików dostępne tylko autorom Projektowania.

Klanarchia ma stałe sekcje **Karty frakcji** i **Karty archetypów**, rozdzielone nagłówkami. Pusta sekcja archetypów zachowuje wolne miejsce, bez fikcyjnych rekordów/przycisków. Przypisanie do sekcji wynika z rodzaju karty; sekcja Karty postaci pojawia się, kiedy istnieją takie materiały.

Projektowanie → Karty postaci rozpoczyna się tymi samymi dwoma folderami z okładkami, z liczbą wszystkich kart autora (także nieudostępnionych). Wewnątrz Klanarchii identyczny podział na rodzaje. Nowa karta dziedziczy aktualnie otwarty katalog; z poziomu listy katalogów domyślnie Klanarchia. Przygotuj PDF-y w folderze działa na jego udostępnionych kartach; z listy folderów na wszystkich.
