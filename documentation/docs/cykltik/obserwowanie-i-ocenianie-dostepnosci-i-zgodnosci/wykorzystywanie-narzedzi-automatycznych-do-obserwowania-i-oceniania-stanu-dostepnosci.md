---
id: wykorzystywanie-narzedzi-automatycznych-do-obserwowania-i-oceniania-stanu-dostepnosci
title: Wykorzystywanie narzędzi automatycznych do obserwowania i oceniania stanu dostępności
description: Zasady wykorzystywania narzędzi automatycznych do pozyskiwania informacji o stanie dostępności, wspierania ocen oraz obserwowania zmian stanu rozwiązań cyfrowych.
sidebar_label: Narzędzia automatyczne
sidebar_position: 9
tags: [obserwacja, ocena dostępności, ocena zgodności, narzędzia automatyczne, automatyczna analiza]
opracowanie: Stefan Wajda
data_zgloszenia: 13 lipca 2026 r.
ostatnia_aktualizacja: 31 grudnia 2026 r.
wersja_robocza: true
---

:::info O załączniku
Załącznik Z7 do Opracowania zalecenia 21: [Obserwowanie i ocenianie stanu dostępności i zgodności rozwiązań cyfrowych](obserwowanie-i-ocenianie-stanu-dostepnosci-i-zgodnosci-rozwiazan-cyfrowych.md).
:::

## 1. Cel dokumentu

Dokument pomaga osobom prowadzącym lub zlecającym analizy automatyczne oraz korzystającym z ich wyników ustalić, **co narzędzie rzeczywiście sprawdziło, jakie wnioski można uzasadnić i co wymaga dalszej oceny**.

Organizacja dobiera sposób analizy do pytania o stan rozwiązania (§§ 3–5). Gdy dysponuje już raportem, może rozpocząć od trzech pytań.

1. Czy narzędzie dotarło do właściwego obiektu i stanu oraz wykonało odpowiednią regułę (§ 6)?
2. Co dokładnie potwierdza wynik i w jakich warunkach można go wykorzystać (§§ 7–8)?
3. Jeżeli wynik różni się od wcześniejszego, czy zmieniło się rozwiązanie, sposób sprawdzania czy zakres analizy (§§ 9–10)?

W prostej sprawie wystarczy odpowiedź dotycząca jednego elementu. Przy powtarzanych analizach organizacja zachowuje także informacje potrzebne do porównania wyników.

---

## 2. Rola narzędzi automatycznych

Narzędzia automatyczne pomagają rozpoznawać właściwości rozwiązania, wyszukiwać powtarzające się problemy i obserwować zmiany. Wyniki mogą wskazać, gdzie potrzebna jest dokładniejsza ocena, oraz dostarczyć dowodów przy sprawdzaniu efektów działania.

Znaczenie wyniku zależy od zastosowanej reguły, warunków jej wykonania i pytania, na które organizacja szuka odpowiedzi. Ten sam wynik może wystarczyć do ustalenia konkretnej właściwości elementu i pozostawiać otwartą kwestię wykonania zadania przez użytkownika.

---

## 3. Zasady wykorzystywania narzędzi automatycznych

### 3.1. Automatyzowanie odpowiednich czynności

Narzędzia automatyczne wykorzystuje się przede wszystkim do czynności, które mogą wykonywać w sposób wiarygodny i efektywny.

Przed uruchomieniem analizy osoba oceniająca formułuje pytanie o konkretną cechę i sprawdza, czy narzędzie potrafi ją rozpoznać. Na przykład narzędzie może odszukać obrazy bez atrybutu tekstu alternatywnego. Ocena, czy opis wykresu przekazuje informacje potrzebne do podjęcia decyzji, wymaga poznania treści i jej przeznaczenia.

Automatyzacja powtarzalnych sprawdzeń pozwala przeznaczyć więcej czasu na rozpoznanie przypadków wymagających interpretacji, wykonanie zadań i wyjaśnianie trudności zgłaszanych przez użytkowników.

### 3.2. Uzupełnianie innych metod

Automatyczne analizy obejmują tylko te cechy rozwiązania, które mogą zostać rozpoznane za pomocą zastosowanych reguł.

Brak problemów wykrytych automatycznie nie oznacza, że rozwiązanie jest dostępne ani zgodne z wymaganiami.

Skrypt może wykonać zaprogramowaną sekwencję czynności i sprawdzić oczekiwane zmiany. Przy interpretacji wyniku znaczenie ma sposób wykonania każdej czynności. Bezpośrednie wywołanie funkcji otwierającej okno pozwala zbadać zawartość okna. Pozostawia otwarte pytanie, czy osoba korzystająca z klawiatury może sama je otworzyć.

Oceny znaczenia treści, zrozumiałości komunikatów i możliwości samodzielnego ukończenia zadania wymagają metod odpowiednich do tych pytań. Organizacja uzupełnia wyniki analiz sprawdzeniami funkcjonalnymi, oceną ekspercką lub doświadczeniami użytkowników.

### 3.3. Wykorzystywanie wyników zgodnie z ich znaczeniem

Osoba oceniająca ustala, jaką właściwość rozpoznaje reguła, do jakich obiektów się odnosi i kiedy jej wynik jest rozstrzygający. Jeżeli podstawa konkretnego ustalenia jest wystarczająca, można wykorzystać wynik bez ręcznego powtarzania tej samej czynności. Zakres dodatkowej weryfikacji zależy od ograniczeń reguły, warunków analizy i konsekwencji błędnego wniosku.

Przy interpretacji wyniku osoba oceniająca rozróżnia trzy pytania.

| Pytanie | Potrzebna podstawa |
|---|---|
| Jaką właściwość elementu potwierdzono? | Wynik reguły i zapis badanego stanu pozwalają ustalić np., że przycisk ma dostępną nazwę. |
| Czy spełniono wymaganie? | Osoba oceniająca ustala, które warunki wymagania rozstrzyga reguła. Jeżeli wymaganie dotyczy także trafności nazwy, sprawdza jej zgodność z funkcją przycisku. |
| Czy użytkownik może ukończyć zadanie? | Potrzebne są wyniki obejmujące sposób obsługi i przebieg zadania, np. odnalezienie przycisku, uruchomienie go klawiaturą i uzyskanie oczekiwanego rezultatu. |

Jeżeli organizacja wykonuje badanie według metodyki przewidującej dodatkową weryfikację, uwzględnia ją w przebiegu badania. W pozostałych przypadkach dobiera dodatkowe sprawdzenia do pytań, które pozostają otwarte.

Jeśli narzędzie wykorzystuje sztuczną inteligencję np. do interpretowania treści, klasyfikowania problemów lub proponowania poprawek, organizacja uwzględnia zasady nadzoru i weryfikacji wyników określone w zaleceniu 25. W raporcie rozróżnia wynik sprawdzenia reguły, interpretację wygenerowaną przez narzędzie i ustalenie osoby oceniającej.

---

## 4. Sposoby wykorzystywania automatycznych analiz

### 4.1. Automatyczne sprawdzanie

Automatyczne sprawdzanie dotyczy wybranego obiektu lub niewielkiej części rozwiązania. Może pomóc w sprawdzeniu zmienionego dokumentu, rozpoznaniu zgłoszonej trudności albo ocenie konkretnego stanu formularza.

### 4.2. Automatyczne skanowanie

Skanowanie obejmuje większy zbiór obiektów. Pozwala wyszukać powtarzające się wskazania i wybrać przypadki do dalszej oceny. Przykładowo po zmianie szablonu organizacja może ustalić, na których stronach nadal występuje wcześniejsza wada. Granice wniosku zależą od tego, do jakich stron i stanów dotarł skaner (§ 6).

### 4.3. Powtarzane analizy automatyczne

Organizacja może powtarzać sprawdzanie pojedynczego obiektu lub skanowanie wielu obiektów po zmianie rozwiązania, przed publikacją albo w ustalonych terminach. Ustala, kto przejrzy wyniki i po czym rozpozna, że oczekiwana analiza nie dostarczyła aktualnych danych.

**Jak rozpoznać przerwę w obserwowaniu?** Osoba odpowiedzialna za przegląd wyników porównuje termin oczekiwanej analizy z datą ostatniego zakończonego sprawdzenia. Ustala, czy analiza się rozpoczęła, czy objęła zaplanowane obiekty i reguły oraz czy raport dotarł do odbiorcy. Data odświeżenia widoku raportu może się różnić od daty wykonania analizy.

Jeżeli brakuje aktualnego wyniku, osoba ta wskazuje, od kiedy i dla jakiego zakresu brakuje danych. Uzgadnia z osobą obsługującą narzędzie lub wykonawcą, kto i kiedy przywróci analizę lub przekazywanie wyników. Jeżeli wcześniej trzeba podjąć decyzję, ustala, które informacje można uzyskać z innych źródeł lub przez doraźne sprawdzenie.

Po wznowieniu pracy sprawdza na oczekiwanym obiekcie, czy narzędzie wykonało właściwe reguły i czy można odczytać nowy wynik. Udana analiza bieżącej wersji nie odtwarza automatycznie stanu rozwiązania w czasie przerwy. Zasady porównywania wyników opisano w § 10.3.

---

## 5. Sposoby wykonywania powtarzanych analiz

### 5.1. Analizowanie obiektów odnajdywanych przez narzędzie

Narzędzie może samodzielnie odnajdywać i analizować obiekty rozwiązania, na przykład przez przeglądanie stron lub innych dostępnych zasobów.

Takie rozwiązanie może umożliwiać:

- analizowanie dużej liczby obiektów;
- wykonywanie analiz według ustalonego harmonogramu;
- powtarzanie analiz w podobnych warunkach;
- porównywanie kolejnych wyników;
- wykrywanie problemów występujących w wielu obiektach.

Zakres analizy zależy od zdolności narzędzia do odnajdywania obiektów i osiągania odpowiednich stanów rozwiązania.

Poza analizą mogą pozostać między innymi:

- obiekty wymagające uwierzytelnienia;
- niektóre dynamiczne stany interfejsu;
- kolejne etapy procesów użytkownika;
- treści dostępne dopiero po wykonaniu określonych interakcji.

### 5.2. Analizowanie podczas rzeczywistego korzystania

Niektóre narzędzia mogą wykonywać automatyczne analizy podczas rzeczywistych odwiedzin i interakcji użytkowników z rozwiązaniem.

Analizy mogą wówczas obejmować:

- rzeczywiście odwiedzane obiekty;
- stany rozwiązania osiągane podczas korzystania;
- dynamicznie prezentowane treści;
- różne urządzenia, systemy, przeglądarki i inne środowiska użytkowania.

Ten sposób może dostarczać szczególnie przydatnych informacji o częściach rozwiązania rzeczywiście wykorzystywanych przez użytkowników.

Zakres analizy zależy jednak od rzeczywistego korzystania z rozwiązania. Obiekty rzadko wykorzystywane lub niewykorzystywane mogą pozostać poza obserwacją.

Osoby, które nie zdołały się zalogować, nie dotrą do formularza. Brak wskazań dotyczących formularza podczas ich wizyt nie dostarcza informacji o jego dostępności. Przy rzadkich zadaniach o poważnych konsekwencjach organizacja planuje potrzebne sprawdzenie także bez zgłoszeń.

Przed zastosowaniem analizy podczas wizyt organizacja ustala, jakie dane narzędzie odczytuje, zapisuje i przekazuje oraz kto uzyska do nich dostęp. Ogranicza zbieranie danych do informacji potrzebnych do oceny. Jeżeli wystarczy odtworzenie przebiegu na danych testowych, może w ten sposób uniknąć utrwalania treści rzeczywistych spraw użytkowników.

### 5.3. Analizowanie wywołanych stanów interfejsu

Osoba oceniająca może samodzielnie lub za pomocą skryptu doprowadzić rozwiązanie do określonego stanu i dopiero wtedy uruchomić analizę. Przed wykorzystaniem wyniku sprawdza, czy oczekiwany stan rzeczywiście wystąpił i czy analizę wykonano po pojawieniu się potrzebnych treści.

**Przykład.** Po otwarciu formularza narzędzie nie wykryło problemów z komunikatami o błędach. Na tym etapie komunikaty nie były jeszcze wyświetlane. Osoba oceniająca pomija pole obowiązkowe, próbuje wysłać formularz i sprawdza, czy pojawił się komunikat. Uruchamia analizę ponownie i ustala, czy reguła objęła pole w stanie błędu. Osobno sprawdza, czy użytkownik może odnaleźć komunikat, poprawić dane i kontynuować zadanie.

### 5.4. Łączenie sposobów pozyskiwania informacji

Skanowanie pomaga rozpoznać powtarzalność zjawiska. Analiza wybranego stanu pozwala sprawdzić przypadki pomijane przez skaner. Informacje z rzeczywistego korzystania pomagają odnaleźć inne ważne warianty. Organizacja łączy wyniki w zakresie potrzebnym do odpowiedzi na pytanie. Nie musi stosować wszystkich tych sposobów.

---

## 6. Ustalanie zakresu automatycznej analizy

Przed analizą organizacja ustala, jakiej informacji potrzebuje, w której wersji rozwiązania i jak zamierza wykorzystać wynik. Po analizie porównuje zakres planowany z wykonanym. W tym celu korzysta z raportu, wykazu przebadanych obiektów, zapisów wykonania i informacji o pominięciach.

| Wymiar | Co sprawdzić w wynikach analizy |
|---|---|
| Wymagania | Które reguły były włączone, które rzeczywiście wykonano i jaką część wymagania pozwalają ocenić? |
| Funkcjonalny | Do jakich etapów zadania dotarło narzędzie? Czy objęło przejścia, powrót po błędzie i potwierdzenie zakończenia? |
| Strukturalny | Jakie obiekty, warianty i stany przeanalizowano? Które pominięto, przekierowano lub wielokrotnie policzono? |
| Użytkowy | Czy analizowane przypadki obejmują sytuacje osób napotykających bariery, również przed rozpoczęciem zadania? Jakie ważne, choć rzadkie sytuacje pozostały poza obserwacją? |
| Środowiska użytkowania | W jakiej konfiguracji wykonano analizę? Czy rzeczywiście użyto danego sposobu obsługi lub technologii wspomagającej? |

Jeżeli treść zależy od uprawnień, osoba oceniająca odnotowuje rolę użytkownika i stan sesji, np. „wnioskodawca po zalogowaniu” lub „sesja wygasła”. Ten sam adres może prowadzić do innych funkcji dla wnioskodawcy i pracownika rozpatrującego wniosek. Do rozróżnienia tych przypadków wystarczy opis roli bez identyfikowania konkretnej osoby.

**Przykład.** Raport wykazuje odwiedzenie 30 adresów wymagających logowania. Po wygaśnięciu sesji pod każdym adresem narzędzie otrzymało ten sam ekran logowania. Wyniki dotyczą tego ekranu. Nie potwierdzają sprawdzenia żadnej z 30 chronionych stron.

Gdy raport nie pozwala ustalić, co rzeczywiście sprawdzono, osoba korzystająca z wyników prosi wykonawcę o wyjaśnienie lub wykonuje próbę na wybranym obiekcie. Do czasu wyjaśnienia wskazuje, dla jakiego zakresu brakuje podstaw do wnioskowania.

Zasady określania zakresu konkretnej oceny opisuje załącznik [Profile i zakres ocen stanu dostępności i zgodności](profile-i-zakres-ocen-stanu-dostepnosci-i-zgodnosci.md).

---

## 7. Interpretowanie wyników

### 7.1. Znaczenie wyniku

Nazwy kategorii różnią się między narzędziami. Osoba oceniająca sprawdza opis reguły i materiał, którego dotyczy wskazanie. Poniższe sytuacje pomagają dobrać dalszą czynność.

| Sytuacja | Uzasadniony wniosek i dalsza czynność |
|---|---|
| Reguła stwierdziła brak atrybutu alt w konkretnym elemencie img. Raport zawiera kod tego elementu w badanym stanie. | Można potwierdzić brak atrybutu w tym stanie. Ocenę znaczenia obrazu i spełnienia właściwego wymagania oprzeć na informacjach potrzebnych dla danego przypadku. |
| Narzędzie oznaczyło tekst alternatywny jako potencjalnie niewłaściwy. | Porównać opis z funkcją obrazu i treścią otoczenia. Do czasu sprawdzenia zachować wskazanie jako sygnał. |
| Reguła potwierdziła obecność atrybutu alt. | Ustalono obecność atrybutu. Jego wartość może być pusta lub nieodpowiednia do funkcji obrazu. |
| Reguła nie znalazła obiektów, do których się odnosi. | Ustalić, czy takich obiektów rzeczywiście nie ma w ocenianym zakresie, czy narzędzie nie osiągnęło potrzebnego stanu. |
| Reguła objęła właściwy element i zakończyła sprawdzenie bez wykrycia naruszenia. | Można podać, że w badanym stanie reguła nie wykryła naruszenia sprawdzanego warunku. |
| Regułę wyłączono lub jej wykonanie przerwano. | Brakuje wyniku dla niesprawdzonego zakresu. Ustalić, czy trzeba powtórzyć sprawdzenie lub użyć innej metody. |
| Raport pokazuje tylko wskazania oznaczone jako najpoważniejsze. | Sprawdzić dane przed filtrowaniem. Ukryte wskazania mogą nadal występować. |
| Nie ma raportu z oczekiwanej analizy albo widać jedynie starszy raport. | Wyjaśnić przerwę zgodnie z § 4.3. Do tego czasu wskazać datę i ograniczenia dostępnych ustaleń. |
| Wskazanie jest sprzeczne z obserwacją użytkownika lub wynikiem innej próby. | Porównać stan, wersję, warunki i zakres obu sprawdzeń. Jeśli wynik narzędzia okazał się błędny, zachować powód odrzucenia dla danego przypadku. |

Brak wskazań można interpretować dopiero po ustaleniu, czy reguła miała zastosowanie, została wykonana na właściwym obiekcie i mogła wykryć poszukiwany problem. Jeżeli reguła sprawdza tylko jeden warunek, wynik odnosi się do tego warunku.

### 7.2. Grupowanie i analizowanie wyników

Każdego komunikatu wygenerowanego przez narzędzie nie traktuje się automatycznie jako odrębnego problemu, obserwacji lub niezgodności.

Wyniki analizuje się odpowiednio pod kątem:

- duplikatów;
- powtarzalnych wystąpień;
- wspólnych przyczyn;
- problemów wynikających z jednego komponentu lub szablonu;
- problemów wynikających ze sposobu tworzenia treści;
- zmian wcześniej rozpoznanego stanu.

Wiele wystąpień może wskazywać jeden wspólny problem wymagający zmiany komponentu, szablonu, sposobu tworzenia treści albo innego rozwiązania wspólnego.

**Przykład.** Na 40 stronach narzędzie wskazało brak dostępnej nazwy przycisku. W 36 przypadkach potwierdzono użycie tej samej wersji nagłówka i tę samą przyczynę. Pozostałe cztery przyciski należą do lokalnych formularzy. Organizacja zachowuje informację o 36 wystąpieniach wspólnego problemu oraz osobno sprawdza cztery pozostałe wskazania. Jednakowy komunikat reguły nie rozstrzyga o wspólnej przyczynie.

Przy grupowaniu warto zachować możliwość powrotu do poszczególnych obiektów i wyjątków. Zasady łączenia dowodów i wyznaczania granic wniosku przedstawia załącznik [Przetwarzanie wyników obserwowania i oceniania stanu dostępności i zgodności](przetwarzanie-wynikow-obserwowania-i-oceniania-stanu-dostepnosci-i-zgodnosci.md).

---

## 8. Wykorzystywanie wyników podczas oceniania

Organizacja może wykorzystywać wyniki automatyczne w ocenach planowych i doraźnych. Sposób ich wykorzystania dobiera do celu oceny.

W profilu wstępnym mogą wspierać pierwsze uporządkowane rozpoznanie stanu oraz wykrywanie podstawowych problemów możliwych do rozpoznania automatycznego.

W profilu rozszerzonym mogą wspierać zwiększanie zakresu rozpoznania, analizowanie większych zbiorów obiektów, rozpoznawanie problemów powtarzalnych oraz aktualizowanie wcześniejszej wiedzy.

W profilu pogłębionym mogą być stosowane specjalistyczne narzędzia i sposoby automatyzacji odpowiednie do zagadnienia wymagającego pogłębionego rozpoznania.

W ocenie doraźnej organizacja dobiera reguły do zgłoszonej trudności lub zmiany. Może skorzystać z analizy automatycznej także w ocenie planowej bez przypisanego profilu. Zakresu pozostałych sprawdzeń nie ogranicza do zagadnień, dla których narzędzie wygenerowało komunikaty.

Do dalszej oceny osoba analizująca raport przekazuje istotne wskazania wraz z ich podstawą, zakresem i informacją o potrzebnym potwierdzeniu. Jeżeli rozpozna zagrożenie wymagające pilnej reakcji, przekazuje je osobie mogącej podjąć działanie jeszcze przed zakończeniem analizy całego raportu. Sposób pilnego reagowania opisuje załącznik [Procedura obserwowania i oceniania stanu dostępności i zgodności](procedura-obserwowania-i-oceniania-stanu-dostepnosci-i-zgodnosci.md) (§ 4.2).

---

## 9. Sprawdzanie rezultatów działań

Po zmianie rozwiązania osoba oceniająca wraca do warunków, w których wykryto problem. Ustala kolejno:

1. Czy sprawdzono właściwą wersję po wdrożeniu zmiany, ten sam element lub jego odpowiednik i stan, w którym występował problem?
2. Czy zastosowana reguła nadal pozwala wykryć tę cechę i czy została wykonana?
3. Czy wynik wystarcza do potwierdzenia oczekiwanej zmiany? Co trzeba jeszcze sprawdzić, żeby ocenić rezultat dla użytkownika?

Jeżeli celem było usunięcie jednoznacznie wykrywalnej wady, wiarygodny wynik ponownej analizy może wystarczyć do potwierdzenia zmiany tej właściwości. Jeżeli oczekiwany rezultat obejmuje wykonanie zadania, organizacja uwzględnia dowody dotyczące przebiegu tego zadania.

**Przykład.** Po zmianie przycisku zatwierdzania pliku reguła potwierdziła obecność dostępnej nazwy. Osoba oceniająca sprawdza, czy nazwa trafnie opisuje działanie przycisku i czy użytkownik może go uruchomić klawiaturą. Jeżeli przycisk nadal nie reaguje, potwierdzona zmiana nazwy nie uzasadnia wniosku o przywróceniu samodzielnego zatwierdzania pliku.

Ponowna analiza dostarcza dowodu osobie weryfikującej naprawę. O zakończeniu prac rozstrzyga się po sprawdzeniu przyjętego celu zgodnie z zaleceniem 23 dotyczącym rozwiązywania problemów dostępności cyfrowej. Ocenę skutku dla użytkownika wspiera [Synteza stanu dostępności i zgodności oraz rozpoznawanie potrzeb działania](synteza-stanu-dostepnosci-i-zgodnosci-oraz-rozpoznawanie-potrzeb-dzialania.md).

---

## 10. Dokumentowanie, wymiana i wykorzystywanie wyników

### 10.1. Zachowywanie wyników

Narzędzia automatyczne mogą przechowywać wyniki kolejnych analiz, umożliwiać ich porównywanie, grupowanie i filtrowanie oraz przedstawiać informacje o zmianach w czasie.

Nie oznacza to, że system wykorzystywany do automatycznych analiz musi być miejscem utrzymywania całej wiedzy organizacji o stanie rozwiązania.

Organizacja ustala, które informacje pozostają w narzędziu, które są wykorzystywane do aktualizowania dokumentowanej wiedzy o stanie, a które wymagają przekazania do innych osób lub systemów.

### 10.2. Raportowanie, eksportowanie i integrowanie danych

Narzędzia mogą udostępniać wyniki w różny sposób:

- **raportowanie** umożliwia przedstawianie wyników w postaci przeznaczonej przede wszystkim do wykorzystania przez człowieka;
- **eksportowanie danych** umożliwia dalsze przetwarzanie wyników w ustrukturyzowanej postaci;
- **integracja systemów** umożliwia automatyczne przekazywanie lub synchronizowanie informacji między narzędziami i systemami.

Przy przekazywaniu wyniku organizacja zachowuje w zakresie potrzebnym do jego wykorzystania:

- datę, identyfikator analizy, wersję rozwiązania i badaną konfigurację;
- sposób wyboru obiektów, osiągnięte stany, istotną dla wyniku rolę użytkownika i stan sesji, pominięcia i przyczyny przerw;
- nazwę i wersję narzędzia, zastosowane reguły, ich wersje lub dostępny opis zmian oraz istotne ustawienia, wyłączenia i filtry;
- identyfikator obiektu, miejsce wystąpienia, treść wskazania i podstawę umożliwiającą jego sprawdzenie;
- informację o potwierdzeniu, odrzuceniu lub potrzebie weryfikacji wskazania oraz powiązanie z wcześniejszym wynikiem.

W prostej sprawie wystarczy odsyłacz do zachowanego wyniku i krótka adnotacja w zadaniu. Przy automatycznym przekazywaniu komunikatów do systemu obsługi zgłoszeń organizacja sprawdza na przykładzie, czy zachowano kontekst i czy kolejne wystąpienia powiązano z właściwą sprawą. Samo zniknięcie komunikatu z kolejnego raportu nie uzasadnia automatycznego zamknięcia sprawy.

Sposób zachowania podstaw ustaleń opisuje załącznik [Dokumentowanie wiedzy o stanie dostępności i zgodności](dokumentowanie-wiedzy-o-stanie-dostepnosci-i-zgodnosci.md).

### 10.3. Porównywanie analiz i interpretowanie trendów

Przed interpretacją różnicy osoba oceniająca sprawdza, co narzędzie liczy, np. komunikaty, pojedyncze wystąpienia, różne reguły lub obiekty z co najmniej jednym wskazaniem. Ustala, czy sposób grupowania, filtrowania i obliczania wyniku pozostał taki sam.

Następnie wyodrębnia zakres wspólny dla obu analiz. Sprawdza obiekty, ich stany, środowiska, wersje reguł i sposób ich wykonania. Ta sama nazwa reguły po aktualizacji narzędzia może oznaczać zmieniony sposób sprawdzania. Jeżeli nie da się ustalić porównywalnego zakresu, organizacja opisuje wyniki osobno. Może też powtórzyć analizę w porównywalnych warunkach, jeżeli ma dostęp do potrzebnych wersji.

**Przykład spadku liczby wskazań.** W pierwszej analizie narzędzie zgłosiło 80 wystąpień na 100 stronach. W drugiej zgłosiło 42 wystąpienia na 70 stronach. Po zmianie logowania skaner utracił dostęp do 30 stron. Jedną z reguł wyłączono. W obu raportach każde wystąpienie przypisano do jednej reguły i strony.

| Rozłączne grupy wyników | Pierwsza analiza | Druga analiza |
|---|---|---|
| Wszystkie wskazania na 30 stronach, do których skaner później nie dotarł | 18 | Brak wyników |
| Wskazania wyłączonej reguły na 70 wspólnych stronach | 12 | Reguły nie wykonano |
| Wskazania pozostałych, niezmienionych reguł na tych samych 70 stronach w porównywalnych stanach | 50 | 42 |

Spośród 38 wskazań różnicy w sumach raportów 30 pochodzi z zakresu, którego druga analiza nie objęła. **W porównywalnym zakresie liczba wskazań zmalała z 50 do 42.** Nie wiadomo jeszcze, ile problemów usunięto. Przykładowo mogło zniknąć dziesięć wcześniejszych wskazań, a pojawić się dwa nowe.

Osoba oceniająca porównuje wystąpienia w tych samych miejscach, sprawdza, czy zmienił się kod lub treść, i weryfikuje przyczyny zniknięcia wskazań. Osobno ustala, jak odzyskać możliwość analizy 30 stron i czy potrzebną wiedzę o właściwości objętej wyłączoną regułą można uzyskać inną metodą.

**Te same strony, inne elementy.** Gdyby z jednej ze wspólnych stron usunięto sekcję z ośmioma przyciskami, których dotyczyły wskazania, mogłoby to wyjaśnić cały spadek z 50 do 42. Trzeba wówczas ustalić, czy użytkownik nadal ma dostęp do potrzebnej funkcji. Jeżeli po zmianie szablonu przycisk otrzymał inny identyfikator, warto porównać jego funkcję, położenie i kontekst. To samo wystąpienie może być w raporcie oznaczone jednocześnie jako usunięte pod starym identyfikatorem i nowe pod zmienionym.

Utrata zasięgu skanu oznacza brak nowego wyniku dla pominiętych obiektów. Organizacja sprawdza, czy wcześniejsze ustalenia i inne źródła nadal wystarczają do decyzji. Jeżeli nie wystarczają, wskazuje, jakiej informacji brakuje i do kiedy trzeba ją uzyskać.

Wyniki punktowe i procentowe można wykorzystywać do śledzenia zmian w zakresie, w którym znane są zasady ich obliczania. Nie wyrażają same przez się stopnia dostępności ani zgodności rozwiązania. Informację o utracie lub rozszerzeniu zasięgu analiz organizacja uwzględnia zgodnie z załącznikiem [Analizowanie i rozwijanie zakresu rozpoznania stanu dostępności i zgodności](analiza-zakresu-rozpoznania-stanu-dostepnosci-i-zgodnosci.md).

---

## 11. Dobór narzędzi i sposobu ich wykorzystania

Narzędzie dobiera się odpowiednio do informacji, które organizacja potrzebuje uzyskiwać, oraz sposobu ich późniejszego wykorzystania.

O przydatności narzędzia decydują między innymi

- rodzaje i technologie obsługiwanych rozwiązań;
- zakres wykonywanych analiz;
- sposób pozyskiwania informacji;
- rodzaje reguł i wiarygodność generowanych wyników;
- możliwy zakres strukturalny i funkcjonalny analizy;
- możliwość wykonywania analiz w odpowiednich środowiskach;
- możliwość powtarzania analiz;
- możliwość porównywania wyników;
- sposób prezentowania i grupowania wyników;
- możliwość eksportowania danych;
- mechanizmy integracji z innymi narzędziami i systemami;
- zakres informacji zachowywanych wraz z wynikami;
- dostępność narzędzia dla osób, które mają się nim posługiwać.

Znaczenie poszczególnych cech zależy od zamierzonego sposobu wykorzystania narzędzia. Narzędzie przeznaczone do doraźnego sprawdzania pojedynczych obiektów nie musi zapewniać tych samych funkcji co rozwiązanie wykorzystywane do regularnego analizowania dużego zbioru zasobów.

### 11.1. Sprawdzenie przydatności narzędzia i reguły

Osoba oceniająca może porównać raporty z analizy formularza przed wywołaniem błędu i po jego wywołaniu. Sprawdza, czy potrafi rozpoznać oba stany, odtworzyć wynik i wyjaśnić ewentualne pominięcie.

**Próba przydatności reguły.** Jeżeli organizacja zamierza wykrywać brak atrybutu `alt`, wybiera regułę sprawdzającą właśnie obecność tego atrybutu. Przygotowuje dwa warianty tego samego obrazu informacyjnego w tej samej treści. W pierwszym pomija atrybut, w drugim podaje go z opisem obrazu. Pozostałe warunki zachowuje bez zmian.

Osoba oceniająca sprawdza, czy reguła objęła oba warianty, wykryła brak w pierwszym i nie zgłosiła tego samego braku w drugim. Jeśli raport przedstawia tylko naruszenia, sprawdza w danych wykonania, czy drugi wariant rzeczywiście objęto analizą. Gdy nie może tego ustalić, zaznacza ograniczenie próby. Wynik dotyczy badanej reguły i tych warunków. Nie przesądza o trafności opisu obrazu ani wiarygodności innych reguł. Po istotnej zmianie reguły lub narzędzia warto powtórzyć odpowiednią próbę.

### 11.2. Gdy wykonawca przekazał tylko wynik zbiorczy

Przed wykorzystaniem wyniku do decyzji zamawiający może poprosić wykonawcę o trzy informacje.

1. Jakie obiekty i stany faktycznie sprawdzono, które pominięto i dlaczego?
2. Jakie reguły i filtry zastosowano? Jeśli wykonawca porównuje analizy, co zmieniło się od poprzedniego sprawdzenia?
3. Czy na jednym przykładzie można prześledzić drogę od badanego obiektu i stanu przez wynik reguły do wniosku wykonawcy?

Jeżeli wykonawca podał tylko zmianę wyniku punktowego, a podstaw porównania nie można odtworzyć, organizacja może odnotować zmianę wskaźnika. Do oceny, czy usunięto konkretną barierę, pozyskuje wynik dotyczący tej bariery.

Organizowanie warunków prowadzenia badań, zapewnienie kompetencji i dobór potrzebnego wsparcia omawia zalecenie 26 dotyczące zdolności organizacji do badania dostępności cyfrowej.

---

## 12. Ograniczenia i najczęstsze błędy

Przed wykorzystaniem raportu warto sprawdzić, czy wniosek nie wykracza poza to, co potwierdzają wyniki.

| Pochopny wniosek | Pytanie sprawdzające |
|---|---|
| „Skaner odwiedził wszystkie adresy, więc znamy stan całej usługi”. | Czy dotarł do właściwych treści, stanów po interakcji i kolejnych etapów zadania? |
| „Nie wykryto błędów, więc wymaganie jest spełnione”. | Czy wykonane reguły rozstrzygają o wszystkich warunkach tego wymagania w ocenianym zakresie? |
| „Każdy komunikat wymaga osobnej naprawy”. | Które komunikaty dotyczą wspólnej przyczyny, a które odrębnych przypadków? |
| „Użytkownicy nie napotykają trudności, bo z ich wizyt nie ma ostrzeżeń”. | Czy osoby napotykające barierę mogły dotrzeć do miejsca objętego analizą? Czy reguły wykrywają tę trudność? |
| „Wynik punktowy wzrósł, więc użytkownikom łatwiej wykonać zadanie”. | Co zmieniło się w obliczeniach, zakresie badania i samym przebiegu zadania? |
| „Wskazanie zniknęło, więc sprawę można zamknąć”. | Czy ponowiono właściwe sprawdzenie i potwierdzono oczekiwany rezultat działania? |

Po analizie odbiorca wyników wie, co można wykorzystać bez dalszych sprawdzeń, co wymaga potwierdzenia i jakie istotne obszary pozostają poza zasięgiem narzędzia.

---
