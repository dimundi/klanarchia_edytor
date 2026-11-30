# Kreator szablonu karty postaci

## Układ

- Góra: nazwa z ołówkiem, Cofnij/Ponów, ponowne wczytanie i zapis. Status znajduje się bezpośrednio przy Zapisz. Niezapisane zmiany i przycisk mają czerwone wyróżnienie; po zapisie wracają do zwykłego wyglądu. Bez przycisku powrotu Szablony.
- Lewa kolumna: Dodaj komponent nad warstwami; poniżej proste drzewko z wcięciami i liniami gałęzi. Bez oddzielnych ramek warstw. Po rozwinięciu warstwy lista jej komponentów. Najwyższa warstwa/pozycja jest na wierzchu.
- Środek: plansza A4 z powiększaniem i przesuwanymi komponentami.
- Prawa kolumna: właściwości zaznaczonego komponentu lub warstwy.

Nazwa jest obowiązkowa przed utworzeniem szablonu. Zmieniamy ją ołówkiem u góry. Nie zajmuje miejsca w bocznym panelu.

## Warstwy i komponenty

Warstwa jest pojemnikiem. Może zawierać wiele grafik i pól, w dowolnym zestawieniu. Ma nazwę, widoczność, blokadę i kolejność; jej blokada/widoczność obowiązuje wszystkie dzieci. Można ją zwinąć lub usunąć z dziećmi, a operację cofnąć. Jedna warstwa pozostaje zawsze.

Dodaj komponent rozwija listę: Grafika, Żar, Pole tekstowe, Miejsce na talent, Aspekt, Język. Wybrany komponent trafia na aktywną warstwę; grafikę wybieramy w oknie prywatnej biblioteki: miniatury, wyszukiwanie po nazwie, Dodaj nową grafikę i Wstaw grafikę. To samo okno obsługuje podmianę. Ponowne użycie wskazuje ten sam zasób, bez kopiowania pliku. Anulowanie nie zmienia szablonu; wgrany plik pozostaje w bibliotece. Można przenosić komponent między warstwami.

Grafika jest zwykłym komponentem wskazującym prywatny zasób edytora. PNG/JPG/WebP do 32 MB i 40 mln pikseli; dla całej strony zalecane A4 2480 × 3508 px. Grafiki mogą mieć przezroczystość. Przycisk łańcucha między szerokością i wysokością przełącza skalowanie proporcjonalne i niezależne. Domyślnie proporcje są połączone; ponowne połączenie zachowuje aktualny stosunek wymiarów. Wybór trybu jest ustawieniem sesji dla komponentu. Wymiary zapisują się w szablonie, a podgląd i miniatura odzwierciedlają także rozciągnięcie. Nie ma osobnego rozbudowanego panelu dodawania grafik.

Każdy komponent ma pozycję i rozmiar w pt, krycie, widoczność i blokadę. Można go przesuwać myszą, strzałkami (1 pt, Shift 10 pt) lub liczbowo. Cofnij/Ponów obejmuje ruch jako jedną operację. Miejsce na talent zachowuje 185,67 × 101,76 pt.

## Znaczenie pól

Komponenty pól są placeholderami, nie danymi postaci. Żar ma ID grupy i trzy niezależne ID checkboxów. Inne pola mają własne ID; aspekt i język mogą wskazywać rekordy istniejących baz, wybierane we właściwościach. Baz nie modyfikujemy z kreatora. Nazwy na grafice pozostają grafiką.

Talenty wstawiamy dopiero w kreatorze karty. Podgląd miejsca na talent nie jest treścią talentu. Stanów postaci i globalnych kart nie implementowano w tym etapie. [[Model kart postaci]].

## Prywatne przechowywanie grafik

Wdrożono lokalnie 29.11.2026. Pliki są poza publicznym katalogiem WordPressa, bez wpisów załączników w Mediach WP Admin. W DEV: /var/lib/klanarchia-editor/assets, trwały wolumen wtf-www-dev_klanarchia-editor-assets. Konfiguracja: stała PHP lub zmienna KLANARCHIA_EDITOR_ASSET_DIR; katalog publiczny i jego podkatalogi są odrzucane.

Metadane są w ke_sheet_assets: UUID, fizyczna nazwa, nazwa źródłowa, MIME, wymiary, rozmiar, SHA-256, autor i data. Plik jest zachowany bez konwersji, skalowania i utraty jakości. Formatami importu nadal są PNG/JPG/WebP; TIFF/PDF/SVG wymagają osobnej implementacji.

POST sheet-backgrounds zapisuje plik bez używania biblioteki Mediów. GET sheet-assets/{uuid} zwraca obraz dopiero po sprawdzeniu sesji, nonce REST i dostępu do edytora. Nagłówki private/no-store. Przeglądarka pobiera obraz z nagłówkiem nonce i wyświetla lokalny URL Blob, zwalniany po zamknięciu/zmianie podglądu. Nie wysyłamy ścieżki fizycznej do klienta.

Nie ma dodatkowej blokady usuwania używanego pliku ani publicznego URL do oryginału. Biblioteka ma kosz przy każdej miniaturze i potwierdzenie usunięcia. Usunięcie jest logiczne: grafika znika z listy, ale plik i UUID pozostają dostępne dla zapisanych szablonów, historii i bieżących kopii edytora. Audyt wszystkich wersji szablonów przed zmianą: zero zapisanych wersji i zero odwołań do Mediów; nie było zasobów do przeniesienia. Odczyt starszych struktur dokumentu zachowany, ale dawne numeryczne ID mediów wymagają mapowania legacy_attachment_id, jeżeli takie dane będą kiedyś importowane. Brak publicznego fallbacku do Mediów.

## Zapis i zgodność

Istniejące templates/template_versions, typ sheet_template. Dokument 4: name, page=A4, layers (pojemniki) oraz components (z layerId, geometrią i właściwościami zależnymi od rodzaju). Grafiki wskazują imageId będące UUID prywatnego zasobu; metadane i adres autoryzowanego endpointu rozwiązuje serwer. Maksymalnie 30 warstw i 500 komponentów. Metadane grafik: osobna tabela sheet_assets i opcja ke_sheet_assets_schema_version=2, inicjalizowane jawnie przez wp ke sheet-assets-init.

Starsze dokumenty 1/2/3 są odczytywane bez zmiany historii: grafiki stają się komponentami we własnych warstwach, zachowują geometrię, krycie i odziedziczone stany. Nowy zapis tworzy dokument 4. Prywatne pliki pozostają także po usunięciu komponentu; to osobne zasoby.

GET sheet-templates, GET/PUT sheet-templates/{uuid}, POST sheet-backgrounds, GET sheet-assets (search/page, po 50 pozycji) i GET sheet-assets/{uuid}. Administrator zapisuje i importuje; konto z dostępem do edytora może czytać. Walidacja pól i powiązań, unikalne ID mechaniczne, transakcje i revision/409. Konflikt zachowuje szkic.

Kod: src/SheetTemplateCreator.tsx, src/sheet-template-model.ts, src/sheet-template.css oraz includes/sheet-templates.php we wtyczce. Interfejs po polsku. Frakcję/archetyp wybierzemy w przyszłym kreatorze karty, nie w szablonie.

## Sprawdzenie

TypeScript/Vite, PHP i tests/sheet-templates-wp.php: mieszane komponenty, ID i źródła, przenoszenie, kolejność, stany, walidacja, uprawnienia, konflikty, odczyt dokumentów 1/2 bez przepisania historii. Chrome na rzeczywistym WP: wymagana nazwa i ołówek, menu dodawania, grafiki/pola na tej samej warstwie, Żar i przeciąganie/cofanie, aspekty/języki z bazy, przenoszenie do innej warstwy, dziedziczenie blokady/widoczności, zapis/reload, trwałe ID i mobile 390 px. Brak błędów JS; zrzuty desktop/mobile obejrzane.

Dodatkowo tests/sheet-assets-wp.php oraz Chrome sprawdziły prywatny katalog, brak wpisów Mediów, oryginalne bajty i rozdzielczość 3000 × 4200, autoryzowane pobieranie, odmowę anonimowym i kontom bez uprawnień, odrzucenie bezpośredniego URL bez nonce, brak publicznego cache, podgląd Blob, zapis i ponowne otwarcie. Brak błędów JS, zrzut obejrzany. Dane QA i sesja usunięte.

Tylko lokalnie. Następne prace: [[TODO]].


Plansza ma przełączaną nakładkę marginesów i prowadnic. Layout otwiera prawy panel (310 px): osobno cztery niezależne marginesy: lewy, prawy, górny i dolny (domyślnie po 10 mm), osobno zwarte listy prowadnic poziomych i pionowych. Grupy mają + Dodaj; wiersze zawierają pozycję w mm, kłódkę, Schowaj/Pokaż i Usuń. Prowadnice można przeciągać bezpośrednio na planszy; kłódka blokuje przesuwanie i edycję pozycji. Panel pozwala też ukryć lub usunąć wszystkie prowadnice, zachowując marginesy. Startowe osie środka są edytowalne. Ustawienia dotyczą bieżącej sesji widoku, bez zapisu w dokumencie i bez wpływu na wydruk. Lewa kolumna ma 330 px, a prawa 350 px na desktopie.


Akcje komponentu są ikonami w lewym drzewku: góra, dół, kosz, oko i kłódka. Dodatkowy kosz w prawym panelu przy nagłówku Komponent. Oba miejsca wymagają potwierdzenia usunięcia z nazwą komponentu; cofanie zachowane.


Żar jest jedną grupą trzech niezależnie rozmieszczanych checkboxów. Wybór bezpośrednio na planszy lub przyciskami Żar 1/2/3. Pozycja i wymiary dotyczą wybranego checkboxa; przeciąganie i strzałki przesuwają tylko ten checkbox. Wewnętrzne UUID identyfikują elementy szablonu; identyfikatory i powiązania Roll20 powstaną dopiero w edytorze karty. Dokument przechowuje heatPositions (pozycje względem kotwicy grupy i indywidualne wymiary). Starszy zapis bez heatPositions jest odczytywany z zachowaniem dotychczasowego układu i ID, bez przepisywania historii.


Przełącznik łańcucha wymiarów działa we wszystkich skalowalnych komponentach; dla Żaru osobno dla każdego checkboxa. Połączenie zachowuje bieżące proporcje, rozłączenie umożliwia niezależną zmianę szerokości i wysokości. Miejsce na talent zachowuje stały rozmiar.


Shift/Ctrl/Cmd + klik dodaje lub usuwa obiekt z zaznaczenia. Przeciąganie dowolnego zaznaczonego obiektu i strzałki przesuwają cały wybór; klik na pustej planszy czyści wybór. Przyciski Zgrupuj/Rozgrupuj na pasku prawego panelu tworzą i rozwiązują globalną grupę układu, niezależnie od rodzaju zaznaczonych elementów. Kliknięcie elementu na planszy wybiera wyłącznie ten element. Całą grupę zaznaczamy w lewym drzewku. Obsługuje pojedyncze checkboxy Żaru oraz inne komponenty razem. Blokada dowolnego członka uniemożliwia przesuwanie grupy. Grupa zapisuje się z szablonem, bez zmiany ID mechanicznych. Wyrównywanie jest dostępne na pasku prawego panelu.


Kreator szablonu nie pokazuje boksu Roll20 i nie zapisuje semanticKey. Samodzielny Checkbox wycofany z menu; odczyt dotychczasowych dokumentów pozostaje zgodny, bez kasowania zapisanych elementów i historii. Żar nadal ma trzy osobno rozmieszczane checkboxy.


Grupy są widoczne w lewym drzewku jako rozwijane gałęzie z liczbą elementów. Kliknięcie nagłówka wybiera całą grupę. W przypadku grupy obejmującej kilka warstw jej członkowie są pokazani pod odpowiednimi warstwami z tym samym oznaczeniem grupy. Pola Żaru mają podpozycje 1/2/3.


Checkboxy przed nazwami w drzewku sterują zaznaczeniem: grupa — wszyscy członkowie, komponent — cały komponent (Żar: wszystkie 3 pola), podpozycja Żaru — pojedyncze pole. Nie trzeba Shifta, by dodawać kolejne zaznaczenia; częściowy wybór pokazuje kreskę w checkboxie rodzica.


Dodanie Miejsca na talent wymaga potwierdzenia w oknie: liczba talentów, wiersze i kolumny. Dodawana jest dokładnie wskazana liczba miejsc, wypełnianych od lewej do prawej, następnie w kolejnym wierszu. Wymagana pojemność układu >= liczba talentów. Rozmiar każdego miejsca pozostaje 185,67 × 101,76 pt, odstęp 2 pt. Wszystkie nowe miejsca są zaznaczone; operację można cofnąć jednym krokiem.


Domyślny układ talentów: 9 miejsc, 3 wiersze × 3 kolumny. Opcja Pojedynczy talent pomija liczbę oraz wiersze/kolumny; wpisanie liczby 1 w trybie układu również ukrywa wiersze/kolumny. Więcej niż jedno miejsce automatycznie tworzy wspólną grupę układu, widoczną w drzewku. Pojedynczy talent bez grupy. Układ 3 × 3 mieści się w szerokości A4 z zachowaniem rozmiaru miejsc.


Kosz przy nagłówku grupy lub na wspólnym pasku usuwa grupę wraz z jej komponentami po potwierdzeniu. Usunięcie jest jednym krokiem Cofnij/Ponów. Blokada członka/warstwy blokuje usuwanie grupy. Żar jest polem z trzema checkboxami; jeśli grupa obejmuje tylko część Żaru, potwierdzenie wyraźnie informuje o usunięciu całego pola Żar. Prywatne grafiki nie są kasowane z biblioteki.


Pole aspektów dodajemy bezpośrednio z menu komponentów, bez frakcji i bazy. To neutralne miejsce na późniejszą treść karty: nazwy z checkboxami płyną jak akapit. Przykładowe nazwy pochodzą z ilustracji użytkownika i służą wyłącznie podglądowi, nie są zapisywane. Nowy szablon ma aspectItems=[], geometrię i aspectStyle. Prawy panel: rozmiar tekstu, interlinia, checkbox i odstęp. Linux Libertine 9 pt, interlinia 10,8 pt, biały checkbox 6 pt na podświetleniu, szerokość 160 pt, wysokość 110 pt, odstęp aspektów 4 pt. Starsze zapisane listy pozostają czytelne. Frakcja/treść/powiązania będą ustalane dopiero w edytorze karty.


Grafiki wstawiane z biblioteki mają rozmiar fizyczny przy 300 DPI, zgodnie z eksportem PNG z InDesigna. Nie odczytujemy DPI z metadanych — obowiązuje umówione 300. Nowy obraz jest wyśrodkowany, bez rozciągania do szerokości strony. Przyciski Rozmiar oryginalny (300 DPI) oraz Dopasuj do strony są odrębnymi operacjami; pierwszy zachowuje położenie. Podmiana i istniejące zapisane grafiki zachowują ustawioną geometrię. Oryginalne piksele nie są przeliczane ani zmieniane.


Domyślny rozmiar pojedynczego checkboxa aspektu: 8 × 8 pt. Zmieniono również aspekty w bieżących lokalnych zapisach, zachowując pozycje i historię.


Stałe ikony w prawym panelu: do góry, do dołu, środek w pionie i poziomie oraz równe odstępy w obu osiach. Wyrównanie względem zaznaczenia dla min. 2 elementów; odstępy dla min. 3, z uwzględnieniem rozmiarów i zachowaniem skrajnych krawędzi. Bez ustawiania odstępu liczbowo, wyboru strony i przycisku Wyrównaj. Pasek Layout/Zgrupuj/Rozgrupuj znajduje się nad inspektorem; Rozgrupuj pokazuje się tylko dla całej zaznaczonej grupy. Ikony zawsze widoczne, nieaktywne wyszarzone.


Powrót do listy przez ponowne kliknięcie Szablony kart postaci w głównym menu. Bez dodatkowego przycisku przy nazwie szablonu. Niezapisane zmiany wymagają potwierdzenia porzucenia.


Nowy obszar aspektów nie konwertuje automatycznie starszych grup osobnych checkboxów. Aby wypróbować skład akapitowy, dodaj nowe Aspekty z menu. Edycja nazw przez użytkownika karty pozostaje przyszłym etapem; nowe neutralne pola nie zapisują tekstu podglądu ani powiązania z rekordem.


Podświetlenie obejmuje checkbox i nazwę aspektu. Paski tła są oddzielone białą interlinią; przerwy między aspektami również bez tła. Plik fontu: dołączony Linux Libertine Regular (5.1.3), tekst składany z jego metryk i rysowany jako krzywe SVG, bez zamienników systemowych.


DELETE sheet-assets/{uuid} (administrator/manage_options) oznacza archived_at i usuwa grafikę z listy biblioteki. Nie blokujemy usuwania używanego zasobu; plik pozostaje prywatny i dostępny dla wcześniejszych odwołań. Kosz nie zaznacza grafiki, a usunięcie wybranej pozycji czyści wybór. Bez funkcji trwałego czyszczenia plików na tym etapie.

## Warianty i talenty bez odstępów

Warianty są wspólną listą w szablonie: ID i nazwa. Ikona zębatki Konfiguruj za Zapisz rozwija menu z dokładnie dwiema pozycjami: Layout i Warianty. Wybrana pozycja otwiera odpowiednie okno. W Wariantach dostępne dodawanie, zmiana nazw i usuwanie. Każdy komponent dowolnego typu ma we właściwościach Wariant elementu: wspólny albo dokładnie jeden wariant. W kreatorze układu widoczne są wszystkie elementy do rozmieszczania; warunkowe wyświetlanie obowiązuje dla karty.

Rodzaj/frakcja/archetyp nadal należą do karty; warianty są neutralne. W Wizytówce karty w Projektowaniu wybiera się Wariant karty. Bez wybranego wariantu widoczne są tylko wspólne komponenty. Klient nie wybiera wariantu i widzi tylko zestaw zapisany przez autora. Ten sam zestaw jest używany w konfiguracji klienta, podglądzie, druku i PDF. Uzupełnianie talentów frakcji uwzględnia sloty wspólne i wybranego wariantu.

Usunięcie wariantu wymaga potwierdzenia; przypisane komponenty stają się wspólne. Karty, których wariant usunięto, przy odczycie wracają do zestawu wspólnego. Warianty i przypisania są częścią istniejącego JSON szablonu, wybór jest w JSON karty; bez nowych tabel i bez migracji starych dokumentów.

Nowe układy talentów mają odstęp 0 pt: krok poziomy 185,67 pt, pionowy 101,76 pt. Istniejące układy można poprawić: zaznaczyć talenty/grupę i kliknąć Odstęp 0 w prawym pasku. Operacja zachowuje liczbę elementów i wierszy, układa je od lewej/góry bez przerw, podlega Cofnij i wymaga zwykłego zapisu.

Uproszczenie kreatora szablonu: usunięto przycisk Odstęp 0, Wczytaj ponownie oraz tekstowe statusy zapisanej wersji i niezapisanych zmian. Pozostaje Zapisz, czerwony gdy są zmiany, oraz Cofnij/Ponów. Nowe talenty nadal dodawane bez odstępów.

Wariant elementu jest zawsze ostatnim ustawieniem komponentu, w osobnej ramce z niebieskoszarym tłem.

Layout i Warianty przeniesione z prawego panelu do jednego natywnego okna Konfiguracja szablonu, otwieranego zębatką po prawej od Zapisz. Okno zamykane krzyżykiem lub Escape; prawy panel pokazuje właściwości komponentów i grupowania/wyrównania. Przeciąganie prowadnic nie otwiera konfiguracji.

Zębatka najpierw rozwija menu Layout / Warianty. W oknie wybranej konfiguracji nie ma zakładek przełączania między nimi. Menu zamykane także kliknięciem poza nim i Escape, obsługiwane strzałkami klawiatury.

Zoom jest w górnym pasku z nazwą szablonu i Cofnij/Ponów/Zapisz. Ikony wyrównywania przeniesiono pod podgląd; prawy panel zachowuje właściwości i grupowanie.

Kliknięcie nazwy grupy w drzewie pokazuje po prawej informacje o grupie: nazwę, liczbę i listę elementów. Nie pokazuje właściwości pierwszego ani poprzednio wybranego komponentu. Checkbox grupy nadal zaznacza jej elementy; rozgrupowanie usuwa widok nieistniejącej grupy.

Zoom jest wyśrodkowany nad kolumną podglądu (siatka nagłówka zgodna z kolumnami edytora). Wysokość obszaru podglądu dopasowana do miejsca do dolnej krawędzi okna, z paskiem wyrównywania bezpośrednio pod planszą i wewnątrz widocznego obszaru. Przewijana jest plansza, bez wypychania wyrównywania poniżej ekranu.

Niebieski Pokaż wariant przy Cofnij rozwija listę wariantów. Wybór pokazuje na planszy komponenty przypisane do tego wariantu oraz wszystkie wspólne; Wszystkie elementy przywraca pełny widok. To lokalny filtr kreatora, bez zmiany flag widoczności, zapisu i wyboru wariantu karty. Drzewo nadal zawiera wszystkie elementy; narzędzia zaznaczenia/wyrównania uwzględniają to, co jest na planszy. Po otwarciu innego szablonu filtr wraca do pełnego widoku.

Prawa kolumna kreatora ma na desktopie 400 px, zgodnie z kolumną akcji nagłówka. Akcje bez zawijania; Cofnij/Ponów jako ikony z podpowiedziami.

Po wyborze wariantu przycisk podglądu pokazuje jego nazwę. Filtr obejmuje wybrany wariant i elementy wspólne (wszystkie warianty), zgodnie z podglądem gotowej karty.

Żar i samodzielne checkboxy są placeholderami nad grafiką: bez własnej ramki i białego tła. Kreator pokazuje jedynie techniczne pole położenia (delikatne tło i krzyżyk); gotowa karta, druk i PDF pokazują tylko stan zaznaczenia. Ramkę dostarcza grafika karty. Wyjątek: aspekty, które rysują własny checkbox z ramką.

Granice placeholderów checkboxów w kreatorze wyróżnia niebieska przerywana ramka, delikatne niebieskie wypełnienie i krzyżyk. To wyłącznie oznaczenie pozycjonowania; gotowa karta i eksport nadal bez dodatkowej ramki.

Po kliknięciu nazwy grupy w drzewku prawy panel udostępnia pole „Nazwa grupy” (do 120 znaków). Zmiana aktualizuje nazwę w drzewku i zapisuje się razem z szablonem; obsługuje również grupy zawierające pojedyncze checkboxy Żaru.

Drzewko po otwarciu szablonu ma zwinięte warstwy, grupy i zestawy checkboxów. Rozwinięcie jest stanem roboczym interfejsu, niezależnym od widoczności warstw na karcie.

Komponent „Użycia aspektów frakcji” zawiera trzy niezależne checkboxy, jak Żar: osobne pozycje, wymiary i ID pól, wspólne grupowanie/wyrównywanie/warianty. W kreatorze widoczne jako żółte placeholdery, w gotowej karcie bez własnych ramek (ramki są na grafice). W edytorze karty i u klienta można zaznaczać Użycie 1–3; istniejący eksport PDF odczytuje ich pola jak pozostałe checkboxy. Nie jest to lista aspektów, tylko osobny zestaw ich użyć.

Ostatni wariant podglądu zapamiętywany jest w przeglądarce osobno dla każdego szablonu. Wraca po ponownym otwarciu i odświeżeniu, bez zapisu szablonu. „Wszystkie elementy” resetuje wybór; usunięty wariant nie jest przywracany.

Komponent „Pole języków” korzysta z takiego samego automatycznego składu jak Pole aspektów: szerokość domyślna 160 pt, Linux Libertine 9 pt, wspólne ustawienia typografii. W szablonie ustawiamy obszar; przykładowe etykiety nie zapisują się jako języki karty.

Pole języków może oblewać grafikę nagłówka. Ustaw cały obszar tekstu (także obok etykiety), zaznacz „Omijaj nagłówek”, a pomarańczowy prostokąt przesuń na etykietę. Narożnik zmienia jego wielkość; X/Y oraz wymiary można też wpisać w panelu. Współrzędne są lokalne względem pola języków, zapisane w textExclusion. Obrys pokazuje się tylko dla zaznaczonego pola w kreatorze. Tekst omija obszar i wraca do pełnej szerokości poniżej niego; przy braku miejsca obok schodzi niżej. Prostokąt nie trafia na kartę, wydruk ani PDF. Cofnij/Ponów obejmuje cały gest przesuwania/skalowania.

Komponent „Zasoby” jest polem na pojedynczą cyfrę 0–9 (lub pustą wartość). Używa dokładnie tuszowych cyfr kosztu talentów z hand-drawn-digits, jako krzywych SVG. Domyślny obszar 22,1 × 22,1 pt; geometria, proporcje, grupy i warianty jak pozostałe komponenty. W kreatorze przykładowe 0 z żółtym placeholderem; gotowa karta bez dodatkowej ramki.

Nowe komponenty do karty archetypu: **Imię lub przydomek** i **Klan** (pola tekstowe), **Doświadczenie** i **Groźba** (po pięć checkboxów), **Żetony przewagi** (cyfra 0–3, domyślnie 0). Skaza pominięta zgodnie z korektą użytkownika. Nowe pola wybiera się z Dodaj komponent i układa ręcznie na grafice. Nie dodano ich automatycznie do istniejącego szablonu ani nie utworzono kart. Zestawy pięciu checkboxów mają niezależne pozycje/wymiary/ID i korzystają ze wspólnych mechanizmów grup, przesuwania i wyrównywania jak Żar. Żetony używają tuszowych cyfr kosztu talentów; puste pole podczas wpisywania wraca do 0 po opuszczeniu kontrolki.

Pola tekstowe (także Imię lub przydomek i Klan) mają tekst przykładowy, wielkość czcionki 4–72 pt oraz wyrównanie do lewej lub prawej. Domyślnie 12 pt, do lewej. Przykład służy tylko podglądowi szablonu; nie wypełnia karty. Rozmiar i wyrównanie obowiązują również przy uzupełnianiu karty, na wydruku i w PDF. Tekst korzysta z dołączonej czcionki Linux Libertine.

Dodano Skazę i Relacje z klanami: duże pola wielowierszowe, domyślnie 240 × 110 pt. Aspekty warte odnotowania to osobne pole 160 × 110 pt, domyślnie Linux Libertine 9 pt. Wpisy ręczne po przecinku, bez bazy i checkboxów, podświetlane wspólnym stylem aspektów. Wszystkie trzy mają tekst przykładowy, rozmiar fontu i wyrównanie. Wartości wprowadza się textarea w edytorze karty i u klienta; tekst automatycznie się zawija.

Dodaj komponent → Cechy wstawia grupę dziewięciu osobnych pól liczbowych, po jednym dla każdej cechy archetypu. Można je dowolnie rozmieścić, zmienić wielkość i rozgrupować. Każde ma stały klucz cechy (wybierany w panelu), własne ID i cyfry kosztu talentów. Podgląd szablonu pokazuje 1; prawdziwa wartość należy do karty. Nie dodano pól automatycznie do istniejących szablonów.

Niepełny układ talentów: liczba miejsc jest niezależna od pojemności siatki. Dla archetypu ustaw 3 kolumny, 4 wiersze i 11 miejsc — ostatnie prawe dolne miejsce pozostaje wolne, nie powstaje dwunasty komponent. Okno dodawania pokazuje podgląd numerowanych miejsc i pustych komórek (do 60 komórek podglądu). Po dodaniu pozostają niezależne komponenty w grupie, możliwe do przesunięcia osobno. Nie wprowadzono globalnego limitu 11 dla innych układów.

Dodaj komponent → Tekst stały: treść wpisujemy wyłącznie w szablonie (do 4000 znaków, wielowierszowo). Domyślnie Immortal 12 pt, rozmiar i wyrównanie jak inne teksty; komponent ma grupy, warstwy i warianty. Nie ma fieldId i nie pojawia się w panelach edycji karty ani klienta. Na gotowej karcie renderuje treść szablonu, bez inputa.

Pola tekstowe mają wybór Linux Libertine / Immortal (wyjątek: formatowane Aspekty warte odnotowania nadal używają stylu aspektów). Plik Immortal dołączony z instalacji użytkownika do src/assets/talent-template/immortal.ttf; przeglądarka nie wymaga fontu systemowego. SVG z krzywymi zapewnia te same glify na karcie, wydruku i w PDF. Input używa odpowiadającego @font-face. Istniejące teksty bez fontFamily zachowują Linux Libertine.

Teksty mają wyrównanie do lewej, środka lub prawej oraz Kolor tekstu wybierany wyłącznie z zapisanej palety projektu. Szablon przechowuje textStyle.colourId, nie dowolny HEX. Backend wymaga istniejącego aktywnego koloru; brak ustawienia zachowuje dotychczasową czerń. Wybór działa dla pól tekstowych i Tekstu stałego; ręczne aspekty zachowują podświetlenie, ale mogą mieć wybrany kolor liter. Wspólne krzywe i metryki stosują kolor/środkowanie na karcie, wydruku i PDF.

Klonuj w nagłówku konfiguracji komponentu (obok kosza) tworzy niezależną kopię dokładnie w tej samej pozycji i na tej samej warstwie. Zachowuje treść, styl, wariant, obraz i wymiary; nadaje nowe ID komponentu/pól i nazwę z dopiskiem (kopia). Kopia znajduje się nad oryginałem i od razu jest zaznaczona. Nie dołącza do grupy wizualnej źródła; zestaw checkboxów zachowuje własną strukturę z nowym ID grupy logicznej. Obraz korzysta z tego samego pliku biblioteki. Operacja obsługuje Cofnij/Ponów, respektuje blokady i limit 500 komponentów.

Szablon Archetypy ma dziewięć nagłówków Tekst stały, nazwanych jak archetypy i przypisanych pojedynczo do odpowiadających wariantów. Wszystkie w tej samej pozycji i wielkości (x 41,87; y 49,17; 160 × 20 pt), Immortal 20 pt, środek, zapisany biały kolor. Treści wielkimi literami. Oryginalny nagłówek Egzorcysty zachowuje ID.

Szablon Archetypy zawiera dziewięć białych ikon jako osobne grafiki, każda przypisana do swojego wariantu. W drzewku tworzą grupę Ikony archetypów. Wstawione roboczo tuż nad nazwami (x nazwy +4 pt, y nazwy −30 pt, 28 × 28 pt), do ręcznego ułożenia przez użytkownika. Nazw, ich fontów, pozycji i pozostałych elementów nie zmieniano.
