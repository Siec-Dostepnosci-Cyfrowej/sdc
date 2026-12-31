---
id: zachowanie-dostepnosci-podczas-migracji
title: Zachowanie dostępności cyfrowej podczas migracji
description: Wskazówki dotyczące zachowywania właściwości dostępnościowych i wiedzy o zasobach, przygotowywania migracji oraz sprawdzania rezultatów w środowisku docelowym.
sidebar_label: Dostępność podczas migracji
sidebar_position: 4
tags: [cykl życia rozwiązań cyfrowych, migracja, archiwizacja, wycofywanie zasobów, zasoby cyfrowe]
opracowanie: Bartłomiej Wilk
data_zgloszenia: 29 kwietnia 2026 r.
ostatnia_aktualizacja: 26 grudnia 2026 r.
wersja_robocza: true
---

:::info O załączniku 

**Jak przenosić zasoby bez utraty dostępności cyfrowej**\
Załącznik Z2 do Opracowania zalecenia 24: Dostępność cyfrowa podczas migracji, archiwizacji i wycofywania zasobów

:::

## 1. Przeznaczenie

Materiał rozwija [zalecenie 24](./archiwizacja-migracja-i-wycofywanie-zasobow-cyfrowych.md), zwłaszcza rekomendacje 3.2–3.4 i 3.8. Służy przygotowywaniu i prowadzeniu prac migracyjnych oraz sprawdzaniu skutków tych prac dla dostępności cyfrowej (DC).

Dotyczy migracji treści, danych i dokumentów, zmiany formatu, wymiany narzędzi autorskich, CMS, odtwarzaczy, repozytoriów i systemów oraz zmian dostawców. Może być stosowany przy pojedynczej konwersji, zmianie w istniejącym rozwiązaniu i przy przedsięwzięciu migracyjnym.

Ustalenia organizacyjne przedstawia załącznik [Sposób postępowania](./postepowanie-podczas-migracji-archiwizacji-i-wycofywania.md). Zagadnienia kontynuowania usług i dostępu w okresie przejściowym rozwija załącznik [Dalszy dostęp podczas archiwizacji i wycofywania](./dalszy-dostep-podczas-archiwizacji-i-wycofywania.md).

---

## 2. Trzy przedmioty kontroli

Migracja jest udana z perspektywy DC, gdy zachowano lub odtworzono potrzebne właściwości i funkcje, zapewniono mające zastosowanie wymagania oraz sprawdzono rezultat w nowym środowisku.

Organizacja rozróżnia trzy zagadnienia:

1. **Zachowanie właściwości.** Czy przeniesiono lub odtworzono informacje i mechanizmy, dzięki którym zasób był dostępny? Nie chodzi o zachowanie identycznej struktury technicznej, ale jej znaczenia i działania.
2. **Zgodność z wymaganiami.** Czy rezultat spełnia mające zastosowanie wymagania DC, w tym wymagania dotyczące nowego środowiska lub kompletnego procesu? Osiągnięcie stanu nie gorszego od początkowego nie wystarcza, gdy wcześniej istniały bariery.
3. **Możliwość korzystania.** Czy użytkownik może dotrzeć do informacji, odczytać ją, zrozumieć i wykonać potrzebne zadanie? Dostępność pojedynczego elementu nie przesądza o dostępności całej ścieżki korzystania.

Przykład: pole z opisem alternatywnym zostało poprawnie przeniesione z bazy danych, jednak nowy szablon nie udostępnia jego wartości technologiom asystującym. Transfer danych był poprawny, ale właściwości w środowisku docelowym nie zachowano.

---

## 3. Określanie zakresu migracji istotnego dla DC

### 3.1. Rozpoznawanie źródła, transformacji i środowiska docelowego

Przed zmianą organizacja ustala, które zasoby, typy treści, funkcje, środowiska korzystania, zależności i konfiguracje obejmuje migracja. Rozpoznaje zmianę formatu lub modelu danych, mechanizmy eksportu i importu, automatyczne przekształcenia, ograniczenia nowych narzędzi oraz sposób prezentowania i obsługi przeniesionych informacji.

Informacje o wcześniej rozpoznanym stanie DC pozwalają wybrać właściwości zagrożone podczas zmiany i ustalić punkt odniesienia do kontroli regresji. Organizacja nie zakłada, że wcześniej wszystkie zasoby były zgodne, jeżeli brak odpowiednich dowodów. Uzupełnia wiedzę o stanie źródłowym stosownie do ryzyka, zwłaszcza tam, gdzie po migracji dostęp do źródła może być niemożliwy. Nie oznacza to automatycznie pełnego audytu przed i po migracji.

Przy zmianie o większej skali przydatne jest zestawienie właściwości i informacji wymagających transferu, ich reprezentacji w źródle i docelowym środowisku oraz sposobu sprawdzenia. Przykład znajduje się w sekcji 4.3.

### 3.2. Dobór sposobu przenoszenia

Organizacja rozpatruje, czy:

- właściwość zostanie zachowana bez zmian, np. przy kopiowaniu dostępnego pliku bez konwersji;
- informacja zostanie przeniesiona do innej reprezentacji o równoważnym znaczeniu;
- potrzebne jest odtworzenie właściwości, np. korekta tagowania po konwersji;
- mechanizm lub funkcja wymaga odrębnego rozwiązania w nowym środowisku;
- właściwości lub funkcji nie można przenieść dostępnymi środkami – wtedy potrzebna jest odpowiednia decyzja i działanie, a nie uznanie jej za zachowaną.

Problemy ujawnione przed migracją nie są pomijane. Organizacja uwzględnia je w wymaganiach rezultatu i postępowaniu naprawczym. Nie ma potrzeby naprawiania w każdym przypadku starego środowiska, jeśli skuteczne rozwiązanie problemu jest realizowane w docelowym i zostanie sprawdzone, z uwzględnieniem wymagań obowiązujących w okresie korzystania z dotychczasowego środowiska.

---

## 4. Właściwości i informacje wymagające uwagi

### 4.1. Treści cyfrowe i dokumenty

| Typ właściwości | Ryzyko podczas migracji | Przykładowe sprawdzenie rezultatu |
| --- | --- | --- |
| Struktura semantyczna: nagłówki, listy, regiony, relacje | Formatowanie wizualne zastępuje semantykę; struktura jest spłaszczana | Rozpoznanie struktury w nowym środowisku i nawigacja po niej za pomocą odpowiednich narzędzi. |
| Kolejność odczytu i język treści | Zmieniona kolejność elementów, utrata informacji o języku | Odczyt treści w logicznej kolejności; rozpoznanie języka dokumentu i fragmentów. |
| Tabele danych | Utrata nagłówków i powiązań komórek; zamiana na obraz | Rozpoznanie nagłówków i relacji; uzyskanie potrzebnych danych przy odczycie tabeli. |
| Obrazy i treści nietekstowe | Pominięcie opisów, opisów rozszerzonych, oznaczeń dekoracyjności | Rozpoznanie odpowiednika albo właściwego pominięcia grafiki dekoracyjnej w nowym środowisku. |
| Odnośniki i relacje między zasobami | Nieskuteczne linki, nieczytelne nazwy, utrata odniesień i załączników | Dotarcie do potrzebnego zasobu z odnośnika o zrozumiałym celu. |
| Dokumenty elektroniczne | Utrata tagów, struktury, kolejności odczytu i funkcji formularzy; zamiana dokumentu na skan | Odczyt i nawigacja zgodne z potrzebami, kontrola oznaczeń struktury i obsługi istotnych funkcji. |
| Multimedia | Brak przeniesionych napisów, ścieżek audiodeskrypcji, transkrypcji, powiązania z nagraniem | Odtworzenie odpowiedników we właściwej wersji językowej i synchronizacji; dostępne sterowanie w docelowym odtwarzaczu. |
| Metadane służące korzystaniu | Utrata powiązania wersji, tytułu, kontekstu lub innych informacji potrzebnych użytkownikowi | Dotarcie do właściwej wersji, zrozumienie charakteru treści, identyfikacja dokumentu. |

Zależnie od treści stosuje się także inne właściwe wymagania. Wymagań nie ogranicza się do powyższej tabeli. Przy zmianie sposobu prezentowania sprawdza się np. kontrast, możliwość zmiany rozmiaru tekstu, przeformatowanie i sposób obsługi – stosownie do charakteru zmiany.

### 4.2. Interfejsy, formularze i zadania użytkowników

W przypadku migracji systemów zachowanie danych nie oznacza zachowania dostępności interfejsu. Organizacja sprawdza, czy nowy lub przekształcony system umożliwia dostępne wykonywanie potrzebnych zadań, w tym odpowiednio:

- odnalezienie usługi, logowanie i uwierzytelnienie;
- nawigację, poruszanie się klawiaturą i rozpoznawanie miejsca fokusu;
- odczyt etykiet, nazw, ról, wartości i stanów elementów sterujących;
- uzupełnianie formularzy, uzyskanie zrozumiałych wskazówek, rozpoznawanie błędów i ich korygowanie;
- odczyt powiadomień i statusów, w tym dostęp do potwierdzeń, wyników operacji i historii sprawy;
- korzystanie z odpowiednich ustawień dostępności lub równoważnych mechanizmów, jeżeli są potrzebne i mają zastosowanie;
- pracę redakcyjną, jeśli system jest narzędziem wykorzystywanym do tworzenia i utrzymywania dostępnych treści.

Istotne procesy sprawdza się od początku do uzyskania oczekiwanego rezultatu. Przykładowo dostępny ekran startowy elektronicznego formularza nie potwierdza możliwości przesłania i odebrania potwierdzenia wniosku.

W przypadku aplikacji i rozwiązań wewnętrznych stosuje się odpowiednie wymagania odnoszące się do danego rodzaju produktów i ich zastosowania. Nie przypisuje się automatycznie jednego reżimu prawnego każdemu narzędziu informatycznemu.

### 4.3. Przykładowe zestawienie transferu właściwości

Tabela jest ilustracją dla migracji serwisu WWW. Wzór może zostać włączony do specyfikacji transformacji, dokumentacji migracji lub zadania wykonawcy. Nie jest obowiązkową ewidencją dla każdego zasobu.

| Właściwość i źródło | Sposób zachowania w docelowym CMS | Sprawdzenie |
| --- | --- | --- |
| Opisy alternatywne przypisane do użycia obrazu w artykule | Przeniesienie informacji o konkretnym wystąpieniu, a nie tylko nazwy pliku lub opisu w bibliotece mediów | Porównanie różnych użyć tej samej grafiki; sprawdzenie wartości dostępnej programowo na wyświetlonej stronie. |
| Nagłówki zapisane w treści | Zachowanie poziomów i relacji w połączeniu z szablonem docelowym | Kontrola struktury typowych i złożonych artykułów w opublikowanej wersji. |
| Napisy i transkrypcje przypisane do nagrań | Przeniesienie plików i powiązań, udostępnienie ich przez nowy odtwarzacz | Włączenie napisów, sprawdzenie synchronizacji i dostępu do transkrypcji. |
| Dokumenty do pobrania bez konwersji | Przeniesienie oryginalnego pliku oraz czytelnych powiązań z artykułem | Potwierdzenie wersji pliku, dotarcia do niego, a gdy potrzebne – sprawdzenie jego właściwości w docelowym środowisku. |

Zestawienie identyfikuje, co podlega kontroli. Jeżeli np. w źródle nie istnieje potrzebny opis, przeniesienie pustej wartości nie zapewnia zgodności. Problem zostaje rozpoznany i objęty działaniem.

### 4.4. Narzędzia autorskie i automatyczne transformacje

Wytyczna B.1.2 [ATAG 2.0](https://www.w3.org/TR/ATAG20/#principle_b1) dotyczy zachowywania informacji związanych z dostępnością przez narzędzia autorskie. Stanowi użyteczne odniesienie dla doboru i sprawdzania narzędzi wykonujących transformacje treści.

Kryterium B.1.2.1 odnosi się do określonych przekształceń struktury i kodowania, gdy w technologii wyjściowej istnieją odpowiednie mechanizmy. Dopuszcza określone sposoby wsparcia, w tym zachowanie informacji, ostrzeżenia o możliwej utracie lub odpowiednie sprawdzanie i inicjowanie sprawdzeń. Kolejne kryteria dotyczą m.in. zachowania informacji podczas kopiowania w tym samym narzędziu, optymalizacji i zachowywania tekstowych odpowiedników.

Nie są to uniwersalne gwarancje zgodności wyniku każdego przekształcenia. Wymagania ATAG dotyczą narzędzi autorskich w określonym zakresie. Organizacja dobiera wymagania i sprawdza realny rezultat używanego mechanizmu; samo ostrzeżenie o utracie danych nie odtwarza dostępności.

---

## 5. Sprawdzanie migracji

### 5.1. Przygotowanie prób

Wczesna kontrola jest szczególnie przydatna przy automatycznych lub seryjnych przekształceniach. Organizacja dobiera przypadki odpowiadające typom treści, sposobom prezentowania i funkcjom, które mogą być dotknięte zmianą. Zwraca uwagę także na niestandardowe i trudne przypadki, np. rozbudowane tabele, dokumenty wielokolumnowe, wykresy, osadzone multimedia lub lokalnie zmienione szablony.

Próba nie jest wyłącznie losowym wyborem określonej liczby plików. Jej dobór umożliwia rozpoznanie zagrożonych mechanizmów i zróżnicowania zasobów. Jeżeli wykryto błąd wspólny dla określonego typu przekształcenia, organizacja ustala potencjalny zasięg, koryguje jego przyczynę, powtarza próbę i odpowiednio obejmuje korektą pozostałe wystąpienia.

### 5.2. Kontrole przed, podczas i po migracji

| Moment | Praktyka |
| --- | --- |
| Przed zmianą | Rozpoznanie właściwości, wcześniejszych wyników i problemów; ustalenie kryteriów; próbne transformacje i kontrole, jeżeli uzasadnione. |
| Podczas realizacji | Sprawdzenie wyników etapów, rozpoznawanie pominiętych typów danych i odstępstw od ustaleń; naprawy mechanizmu oraz ponowne próby. |
| Przed istotną trudno odwracalną decyzją | Potwierdzenie gotowości rozwiązania docelowego lub sposobu dalszego korzystania, o ile jest to możliwe; decyzja o postępowaniu w razie negatywnego wyniku. |
| Po migracji | Sprawdzenie właściwości i odpowiednich wymagań w rzeczywistych warunkach korzystania, w tym potrzebnych pełnych procesów; rozwiązanie problemów. |

Jeżeli środowisko próbne i produkcyjne różnią się konfiguracją, szablonami, uwierzytelnieniem lub sposobem publikowania, organizacja sprawdza skutki tych różnic w zakresie istotnym dla DC.

Sprawdzenia mogą łączyć automatyczne narzędzia, kontrolę właściwości danych, badania manualne, wykonanie zadań z pomocą odpowiednich technologii asystujących i – stosownie do charakteru zmiany – udział użytkowników. Raport automatyczny lub walidacja formatu stanowią część dowodów; nie wykazują samodzielnie dostępności funkcjonalnej i pełnej zgodności.

### 5.3. Kryteria akceptacji wyniku

Przykładowe kryteria, które organizacja dopasowuje do zakresu prac:

- zachowane lub odpowiednio odtworzone zostały wskazane właściwości i informacje dostępnościowe;
- właściwości działają w docelowym środowisku, nie tylko są zapisane w danych;
- w wymaganym i ocenianym zakresie sprawdzono zgodność i skutki zmiany, w tym nowe bariery;
- sprawdzono możliwość wykonania potrzebnych zadań i uzyskania oczekiwanych rezultatów;
- określono zakres wyników, niepewność i postępowanie wobec rozpoznanych problemów;
- przekazano aktualne informacje potrzebne do dalszych ocen, napraw i utrzymania zasobów.

Organizacja odróżnia wynik badania próbki od wniosku dotyczącego całego zbioru. Na przykład sprawdzenie poprawności importu wszystkich opisów można wspierać porównaniem danych, ale adekwatność opisów oraz ich rzeczywiste udostępnianie wymagają odpowiednich sprawdzeń. Nie wykazuje się pełnej zgodności wszystkich artykułów wyłącznie na podstawie udanej próby.

W razie wyniku negatywnego organizacja koryguje sposób migracji, odtwarza właściwości lub podejmuje inne adekwatne działania. Sprawdza skuteczność korekty i stosuje zasady zalecenia 23 wobec rozpoznanych problemów. Decyzja o akceptacji prac nie znosi obowiązków prawnych.

---

## 6. Zachowywanie i przekazywanie wiedzy o dostępności

Wymiana technologii, dostawcy lub osób odpowiedzialnych może prowadzić do utraty wyników wcześniejszych ocen i wiedzy o problemach. Organizacja rozpoznaje informacje, które będą potrzebne po zmianie, i zapewnia ich przekazanie w użytecznej postaci.

W zależności od sytuacji są to: wyniki ocen z informacją o ich zakresie, dacie i wersji rozwiązania, wymagania dotyczące DC, informacje o nierozwiązanych problemach, zastosowanych rozwiązaniach i istotnych mechanizmach, ustalenia dotyczące wyłączeń lub wyjątków, dane potrzebne do obsługi spraw użytkowników oraz powiązania z właściwymi zasobami lub funkcjami.

Nie każdy historyczny dokument jest potrzebny. Organizacja zachowuje wiedzę w zakresie uzasadnionym dalszym zapewnianiem DC, uwzględniając właściwe ograniczenia ochrony informacji. Nie przenosi bezkrytycznie wcześniejszej oceny zgodności na nowe rozwiązanie. Wyniki badań nadal użyteczne odróżnia od tych, które wymagają aktualizacji. Jeśli nie można odzyskać potrzebnej informacji, rozpoznaje skutki braku i uzupełnia wiedzę adekwatnie do ryzyka.

---

## 7. Przygotowywanie rozwiązań i zamawianie prac migracyjnych

Już przy projektowaniu, wyborze narzędzi, zakupie i odbiorze organizacja może rozpoznać, czy informacje dostępnościowe są przenośne, czy docelowym użytkownikom pozostają potrzebne funkcje oraz czy po zakończeniu współpracy można uzyskać potrzebną wiedzę.

Wymagania dobiera się do przedmiotu zakupu, przewidywanej zmiany i odpowiedzialności stron. Poniższe przykłady to fragmenty, które można dostosować do opisu przedmiotu zamówienia lub uzgodnień dotyczących prac. Nie są gotową kompletną umową i nie obejmują retencji, praw do danych, bezpieczeństwa ani warunków serwisowych w ogólności.

### 7.1. Przykładowe wymagania i sposób ich sprawdzenia

| Przykładowe wymaganie | Przykład dowodu lub sprawdzenia |
| --- | --- |
| Rozwiązanie umożliwia eksport wskazanych treści i powiązanych informacji dostępnościowych w uzgodnionym formacie; wykonawca opisuje ograniczenia i możliwe sposoby ich przezwyciężenia. | Demonstracja eksportu na zestawie materiałów z nagłówkami, opisami alternatywnymi i multimediami; analiza zawartości oraz możliwości odtworzenia. |
| Wykonawca mapuje wskazane informacje i właściwości na reprezentację w docelowym środowisku oraz zachowuje lub odtwarza ich funkcjonalne znaczenie. | Zestawienie mapowania, wynik próbnego importu i sprawdzenia opublikowanych treści. |
| Wykonawca przeprowadza uzgodnione sprawdzenia właściwości i funkcji przed przekazaniem rezultatu oraz przedstawia zakres, wyniki, ograniczenia i rozpoznane problemy. | Wyniki ocen powiązane z typami zasobów, funkcjami i wersją wyniku, umożliwiające sprawdzenie przez zamawiającego. |
| Wykonawca usuwa zidentyfikowane problemy w zakresie uzgodnionych prac, a zmieniony rezultat jest ponownie sprawdzany. | Poprawka mechanizmu, wynik ponownej próby, informacja o zasięgu wdrożenia i kontrola skutku. |
| Przy przekazywaniu zasobów lub zakończeniu współpracy wykonawca przekazuje uzgodnione wyniki wcześniejszych ocen i informacje o problemach w postaci użytecznej dla dalszych prac. | Odbiór informacji; sprawdzenie możliwości odtworzenia historii i zlokalizowania wskazanego problemu. |

W zakresie własnych prac organizacja może stosować analogiczne ustalenia w zadaniu projektowym. Nie ma potrzeby przyjmowania identycznych wymagań wobec wszystkich produktów i dostawców. Przygotowanie może być potwierdzone próbą, nawet jeżeli nie występuje aktualnie duża migracja.

---

## 8. Przypadki zastosowania

### 8.1. Migracja artykułów i dokumentów do nowego CMS

**Sytuacja:** podmiot przenosi kilka tysięcy artykułów i załączniki. W próbie odkrywa, że opisy alternatywne związane z użyciem obrazu przypisano niewłaściwemu polu biblioteki mediów, a część nagłówków straciła semantykę.

**Działanie:** organizacja określa zakres potencjalnie dotkniętych artykułów, uzgadnia korektę mapowania i szablonów, sprawdza przypadki typowe i złożone, wykonuje migrację po udanej próbie. Po publikacji sprawdza także nawigację, dostęp do dokumentów i istotne funkcje. Rozpoznane wcześniejsze i nowe problemy kieruje do rozwiązania. Aktualizuje wiedzę i deklarację dostępności.

**Kryterium rezultatu:** potwierdzenie zachowania właściwości w sprawdzonym zakresie, odpowiedni wynik ocen docelowych, określone dalsze postępowanie. Sama zgodność liczby przeniesionych artykułów nie wystarcza.

### 8.2. Konwersja dokumentów do formatu archiwizacyjnego

**Sytuacja:** uczelnia zachowuje dokumenty w formacie PDF/A. Konwersja usuwa strukturę, mimo że wygląd dokumentów pozostał niezmieniony. Część dokumentów nadal służy studentom.

**Działanie:** organizacja porównuje dostępność reprezentatywnych rodzajów dokumentów przed i po konwersji. Poprawia ustawienia lub sposób transformacji i ponawia sprawdzenia; w razie potrzeby określa właściwą dostępną postać udostępnianej treści, z zachowaniem oryginału, jeśli jest wymagany (załącznik [Dalszy dostęp podczas archiwizacji i wycofywania zasobów](./dalszy-dostep-podczas-archiwizacji-i-wycofywania.md)).

**Kryterium rezultatu:** dostępna struktura, kolejność i potrzebna treść oraz możliwość korzystania z dokumentu w ustalonym środowisku. Walidacja PDF/A dotyczy trwałości formatu, a nie wszystkich wymagań DC.

### 8.3. Zmiana dostawcy bez pełnego eksportu

**Sytuacja:** dotychczasowy dostawca zapewnia eksport plików, lecz nie powiązań z odpowiednikami tekstowymi i metadanymi. Część informacji o problemach DC pozostaje w dokumentacji wykonawcy.

**Działanie:** organizacja identyfikuje brakujące informacje i ich znaczenie, wykorzystuje dostępne źródła do odzyskania lub odtworzenia, określa sposób uzyskania zgodności i sprawdza rezultat. Ustala zasięg niewykazanych właściwości oraz odpowiedzialność za pozostałe zadania. Do kolejnych zamówień włącza adekwatne wymagania przenośności i przekazywania wiedzy.

**Kryterium rezultatu:** potwierdzony stan właściwości i funkcji w zakresie sprawdzeń, a także możliwość korzystania z potrzebnej wiedzy po zmianie dostawcy. Sam eksport, nawet wszystkich plików, nie dowodzi osiągnięcia tego rezultatu.

---

## 9. Materiały odniesienia

- [WCAG 2.1 – wymagania zgodności](https://www.w3.org/TR/WCAG21/#conformance).
- [ETSI EN 301 549 V3.2.1:2021 (PDF)](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf), odpowiednie rozdziały dla web, dokumentów i oprogramowania.
- [WCAG2ICT – W3C](https://www.w3.org/TR/wcag2ict-22/), materiał informacyjny.
- [ATAG 2.0 – wytyczna B.1.2](https://www.w3.org/TR/ATAG20/#principle_b1).
- [WAI Planning and Managing Web Accessibility – wdrażanie](https://www.w3.org/WAI/planning-and-managing/implement/).
- [Modułowa lista kontrolna](./modulowa-lista-kontrolna-migracji-archiwizacji-i-wycofywania.md), moduł migracyjny i kontrola rezultatów.
- [Macierz dojrzałości praktyk](./macierz-dojrzalosci-praktyk-archiwizacji-migracji-i-wycofywania-zasobow.md), zwłaszcza M05–M07, M11–M14.

---

**Nota redakcyjna**

Opracowanie zredagowane na podstawie projektów Bartłomieja Wilka i materiałów towarzyszących. W rekonstrukcji koncepcji i redakcji korzystano ze wsparcia sztucznej inteligencji.