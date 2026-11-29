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
