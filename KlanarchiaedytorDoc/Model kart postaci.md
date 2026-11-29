# Model kart postaci

## Karty postaci — model z 29.11.2026

1. Kreator szablonu: neutralny układ warstw zawierających komponenty: grafiki i placeholdery. Frakcję lub archetyp określamy dopiero w kreatorze karty.
2. Kreator karty: osoba z odpowiednimi uprawnieniami wybiera szablon, uzupełnia dane, zaznaczenia i talenty oraz opis i ikonkę globalnej karty wzorcowej. Dostęp również w sekcji uprawnionych użytkowników.
3. Edytor klienta: katalog ikonek kart, wydruk lub uzupełnianie własnej kopii. Zmiany checkboxów i talentów nie nadpisują globalnego wzorca, szablonu ani wspólnych baz.

Działa lokalna podstawa kreatora: lista, tworzenie, import tła, powiększanie, zapis i odczyt. Rozmieszczanie podstawowych komponentów i powiązania z bazami działają; pierwszy etap kreatora kart wzorcowych działa lokalnie; pierwsza część klienta działa lokalnie dla zalogowanych — [[Moje postacie]]. Oba poprzednie kreatory oraz ich dane zostały usunięte po kopii. Zachowujemy talenty, szablony talentów, aspekty, języki i frakcje, ich ID, historię i powiązania.

Plan materiałów obejmuje 4 układy frakcji i 1 wspólny układ archetypów. Sam szablon jest neutralny: ma nazwę i warstwy-pojemniki na komponenty, w tym grafiki oraz placeholdery. Nie wybieramy w nim frakcji ani archetypu — to dane kreatora karty. Położenia i powiązania konkretnych pól należą do szablonu; ich znaczenie mechaniczne jest niezależne od grafiki.

## Kreator szablonu — przykład

Autor dodaje neutralne Pole aspektów, określa jego geometrię i typografię. Przykładowe nazwy w szablonie służą wyłącznie podglądowi. W edytorze karty wybór frakcji pobiera właściwe aspekty z bazy; każdy wpis ma osobny stan i powiązanie z rekordem. Tekst z checkboxami układa się automatycznie.

Położenie i powiązanie pola są oddzielone od jego wartości. Każdy checkbox ma własne ID. Pola mogą należeć do grupy logicznej, np. trzech checkboxów Żaru; grupa nie zastępuje stanów poszczególnych pól.

## Kreator karty i własna kopia

Karta wzorcowa jest osobnym zapisem opartym na wybranym szablonie. Autor uzupełnia dane, początkowe zaznaczenia i talenty oraz opis i ikonkę karty. Klient wybiera ją z katalogu i pracuje na własnej kopii. Prawa do trwałego zapisu kopii zależą od konta zgodnie z [[Zakres prac]].

## Talenty jako wyjątek od grafiki tła

Treści talentów nie są częścią grafiki tła. W kreatorze szablonu autor rozmieszcza placeholdery na talenty, a dopiero w kreatorze karty wstawia w nie właściwe talenty. Miejsce na talent ma własne stałe ID; przypisanie talentu należy do karty, a nie do tła.

Klient może w swojej kopii wstawić talent, zamienić go na inny lub zmodyfikować. Talenty mają również własne pola interaktywne, które trzeba obsługiwać jako część karty. Zmiany w kopii nie nadpisują rekordu talentu w bibliotece ani globalnej karty wzorcowej.

W późniejszym etapie dodamy edytor talentów dla klienta. Jego własne talenty będzie można wstawiać na kartę. Nie oznacza to udostępnienia tej funkcji w pierwszym etapie.

## Grafika i materiały

Grafiki przygotowujemy poza aplikacją; szablon pozwala nakładać dwie, trzy lub więcej grafik na osobnych warstwach. Obszar Darów Ciemności ma mieścić cztery pełnowymiarowe talenty; można wkleić talent lub opisać go na linijkach, bez klasycznych ramek talentów. Nie wymyślamy nowych pól ani zasad gry.

## Mechanika pól i docelowy Roll20

Docelowo przygotujemy także karty zgodne z Roll20. Interaktywne pola stanowią mechaniczne odpowiedniki elementów karty, niezależnie od grafiki tła i sposobu wyświetlania.

Każdy placeholder musi mieć stałe ID i określone znaczenie mechaniczne, typ wartości oraz, gdy dotyczy, powiązanie z rekordem bazy lub grupą logiczną. Przykładowo checkbox aspektu wskazuje konkretny aspekt, a osobne checkboxy Żaru zachowują własne stany i przynależność do grupy Żaru. Geometria służy rozmieszczeniu na grafice; sama pozycja nie definiuje mechaniki pola.

Te same znaczenia i wartości mają dać się odwzorować w karcie aplikacji i późniejszej karcie Roll20. Dotyczy to także talentów i ich pól interaktywnych. Nie oznacza to jeszcze automatycznych rzutów ani innych nieuzgodnionych reguł. Format eksportu, nazwy atrybutów i szczegóły mapowania Roll20 ustalimy przed implementacją.

## Do ustalenia

Pozostałe typy placeholderów i ich zapis, model globalnych kart i własnych kopii, dokładny podział uprawnień oraz wpływ zmian szablonu i treści na istniejące karty. Import tła i zapis podstawy szablonu już działają; szczegóły opisuje [[Kreator szablonu karty postaci]]. Nadal wymagane: wydruk, zwykły i interaktywny PDF oraz docelowy Roll20; szczegóły eksportu do uzgodnienia. Zapis globalnych kart wzorcowych działa lokalnie; kopie klienta działają lokalnie jako osobne migawki na koncie.

[[Kreator szablonu karty postaci]] · [[TODO]]

Katalog klienta pokazuje tylko globalne karty z zapisanym public=true (Wizytówka → Udostępnij użytkownikom). Domyślnie false. Wycofanie udostępnienia zachowuje istniejące kopie.

Bieżący zakres klienta po korekcie: predefiniowana karta otwiera się bezpośrednio do przeglądania, wypełniania i wydruku. Trwały zapis własnej kopii jest odłożony; kod i dane pozostają. Docelowy zapis tylko po zalogowaniu i wybraniu Zapisz, bez wymuszania tworzenia postaci przed otwarciem. [[Moje postacie]].
