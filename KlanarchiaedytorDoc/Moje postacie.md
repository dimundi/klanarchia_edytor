# Moje postacie

Podstawowy przepływ: wybór predefiniowanej karty → przeglądanie i wypełnianie → drukowanie. Kliknięcie ikonki od razu otwiera kartę. Bez formularza tworzenia postaci i bez automatycznego zapisu na koncie.

Katalog pokazuje tylko globalne karty z zapisanym „Udostępnij użytkownikom”. GET public-cards/{uuid} zwraca podgląd z treścią talentów i paletą; nie tworzy własnej kopii w bazie. Prywatne wzorce pozostają niedostępne.

Wartości pól i zmiany treści talentów pozostają w otwartej karcie w pamięci przeglądarki. Odświeżenie ponownie wczytuje wzorzec; przy wyjściu z uzupełnionej karty jest ostrzeżenie. Wzorzec i biblioteki pozostają bez zmian.

Drukuj otwiera wydruk przeglądarki A4, bez paneli, przycisków, zaznaczeń edytora i cieni. Pozycje w punktach są odtwarzane niezależnie od aktualnego zoomu. Wydruk wykorzystuje bieżące checkboxy, teksty, grafiki i talenty. Grafiki/fonty muszą być wczytane. Zapis do PDF można wybrać w oknie systemowego wydruku; interaktywny PDF nie jest częścią tej funkcji.

## Układ klienta

Dwie kolumny: konfiguracja po lewej, duży podgląd po prawej. Bez górnego nagłówka otwartej karty i bez prawego panelu właściwości. Nazwa karty i Drukuj są w lewym panelu. Podgląd domyślnie dopasowany do szerokości, z wysokością wynikającą z proporcji A4; zoom to niewielkie narzędzie na podglądzie.

Sekcje pól są domyślnie rozwinięte i można je zwijać. Bez nazw Wizytówka/Komponenty. Aspekty mają checkboxy przy nazwach. Sekcja Talenty wyświetla nazwy talentów; checkbox Dostępny jest od razu dostępny. Edycja treści wyłączona. Kliknięcie pola na podglądzie rozwija jego konfigurację.

Dostępność talentu to zaznaczenie checksa w heksie, a nie liczba użyć. Każdy slot talentu ma jedno pole talent_SLOT_available. Domyślny stan pochodzi z flags.hexMark talentu. Checkbox Dostępny w panelu i interaktywny heks na podglądzie przełączają ten sam stan; wydruk zachowuje zaznaczenie. Pola/symbole liczby użyć pozostają grafiką talentu. Bez edycji treści talentów i bez zapisu na koncie.

## Zapis własnych kart — odłożony

Użytkownik odłożył tę funkcję. Przywrócenie zapisu wymaga osobnego polecenia; ma działać wyłącznie dla zalogowanych. Docelowo dopiero Zapisz ma utworzyć nazwaną kopię, kolejne zapisy mają ją aktualizować.

Kod wcześniejszego przepływu zachowany w SavedPersonalCards.tsx, bez podłączenia do interfejsu. Tabela personal_cards, dane i API własnych kopii pozostają zachowane, bez migracji usuwającej. Nie są używane przy otwieraniu i wypełnianiu predefiniowanej karty.

Bieżące wejście do aplikacji nadal wymaga konta WordPressa, bez praw Projektowania. Udostępnienie pracy anonimowej pozostaje osobnym zadaniem; samo odkładanie zapisu nie zmienia kontroli wejścia.

Panel klienta nie udostępnia edycji treści talentów. Pokazuje nazwy i istniejące pola użyć; edycja nazw, opisów, mechaniki i ograniczeń talentu jest wyłączona.

Panel konfiguracji poszerzony do 400 px na desktopie (320 px na mniejszych ekranach), podgląd wyśrodkowany w swoim obszarze. Talenty mają zwarty układ jak aspekty: checkbox dostępności i nazwa w jednym wierszu, bez osobnych rozwinięć i wiersza Dostępny.

## Interaktywny PDF

Przycisk PDF obok Drukuj pobiera kartę A4 z polami AcroForm dla checkboxów aspektów, Żaru, dostępności talentów i pozostałych checkboxów karty. Początkowe stany są zgodne z otwartym podglądem, a każde pole można osobno zaznaczyć i odznaczyć w czytniku obsługującym formularze PDF. Zapis wypełnionego PDF odbywa się w czytniku, bez zapisu karty na koncie.

Tło zachowuje oryginalne grafiki; teksty aspektów/talentów pozostają wektorowe. Zaznaczenia nie są wypalane w tle — także początkowo zaznaczony heks można odznaczyć. Przezroczyste wyglądy On/Off nie zastępują heksa prostokątem. Pozycje w punktach niezależne od zoomu. Wprowadzone pola tekstowe są utrwalone jako tekst z polskimi znakami; interaktywne w tym etapie są checkboxy.

Wygląd zaznaczeń PDF jest pobierany z oryginalnych checksów karty, nie z domyślnego znacznika czytnika. Dotyczy grafiki w heksie talentu, ścieżek checkboxów aspektów i Żaru, także gdy początkowo są odznaczone. Przezroczyste obrazy checksów w 600 dpi stanowią wygląd On pola AcroForm; Off jest przezroczyste. Kolor, geometria, maska i położenie pochodzą z renderera karty. Pozostałe elementy wektorowe karty nadal pozostają wektorowe.

Języki: checkbox w lewym panelu włącza/wyłącza każdą pozycję w podglądzie, wydruku i PDF. Domyślnie wszystkie języki wzorca włączone. Lista „Dodaj język z bazy” zawiera wszystkie aktywne języki, niezależnie od frakcji; dodany język jest od razu włączony, bez duplikowania rekordów. Wyłączona pozycja zostaje na liście do ponownego włączenia. Zmiany dotyczą tylko aktualnie wypełnianej karty w pamięci przeglądarki. Nie zmieniają wzorca ani bazy i nie uruchamiają zapisu na koncie. Nazwy i opisy nadal z bazy, format opisu + nazwa kursywą w nawiasie.

Przy języku z opisem jest opcja „Skróć”: na karcie pozostaje tylko nazwa kursywą, bez opisu i nawiasów. Można wrócić do pełnego zapisu. „Własny język” dodaje wpisaną nazwę (do 120 znaków), wyłącznie do aktualnej karty, bez dopisywania do bazy. Własny język jest od razu włączony i pokazywany samą nazwą; można go wyłączyć jak pozostałe. Nazwy nie są duplikowane (także przy innej wielkości liter). Skrócenie i własne pozycje trafiają do wspólnego podglądu, druku/PDF; zapis na koncie nadal nieaktywny.

Wszystkie sekcje pól w Moich postaciach startują zwinięte. Kliknięcie pola na podglądzie nadal otwiera odpowiadającą sekcję.

Wymaganie kolejnego etapu eksportu: języki jako jedno edytowalne, wielowierszowe pole PDF na całą geometrię pola języków, z możliwością dopisywania tekstu. Jeszcze niewdrożone. Standardowy AcroForm jest prostokątny; po edycji tekstu nie zapewnia oblewania grafiki nagłówka i jednoczesnej kursywy tylko nazw. Obecny eksport utrwala skład języków jako grafikę wektorową.

Aktualny podział: opisany wyżej katalog wzorców i edytor klienta są w Twojej przestrzeni → **Karty postaci**, w folderach. **Moje postacie** pozostaje osobną sekcją na przyszły zapis własnych postaci. [[Katalogi kart postaci]].

Publiczny edytor w Twojej przestrzeni: lewa kolumna ma 500 px na dużym ekranie i większą typografię (15 px, nagłówki 16 px). Cechy w dwóch kolumnach z nazwą i małym polem liczbowym; na wąskim ekranie jedna kolumna. Kliknięcie cyfry cechy na podglądzie rozwija Cechy, przewija do właściwego pola, ustawia fokus i zaznacza bieżącą cyfrę do zastąpienia. Zmiany tylko w lokalnej kopii użytkownika.
