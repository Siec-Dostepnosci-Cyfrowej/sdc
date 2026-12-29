---
id: przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania
title: Przekładanie wymagań dostępności na projekt i wykonanie rozwiązania
description: Przewodnik określania oczekiwanych właściwości dostępnościowych, przygotowywania informacji do wykonania prac oraz zachowywania związku między wymaganiami, decyzjami, wykonaniem i dowodami.
sidebar_label: Projekt i wykonanie
sidebar_position: 6
tags: [cykl życia rozwiązania cyfrowego, dostępność cyfrowa, projektowanie, tworzenie, rozwijanie, zarządzanie jakością]
opracowanie: Stefan Wajda
data_zgloszenia: 22 grudnia 2026 r.
ostatnia_aktualizacja: 22 grudnia 2026 r.
wersja_robocza: true
---

## 1. Cel i przeznaczenie materiału

Materiał stanowi załącznik Z4 do zalecenia 19 Sieci Dostępności Cyfrowej „Projektowanie i tworzenie dostępnych rozwiązań cyfrowych”.

Jego celem jest pomoc organizacji w przekładaniu mających zastosowanie wymagań dostępności oraz przyjętych decyzji na konkretne właściwości i zachowania rozwiązania, a następnie w prawidłowym wykonywaniu tych rozwiązań.

Samo wskazanie wymagania dostępności, na przykład przez odwołanie do określonego standardu, nie określa jeszcze wszystkich informacji potrzebnych do prawidłowego zaprojektowania i wykonania konkretnej funkcji, treści lub elementu. Podobnie prawidłowe opisanie projektu nie potwierdza jeszcze prawidłowości wykonania.

### 1.1. Kiedy korzystać z materiału

Przewodnik jest przydatny, gdy organizacja:

- projektuje rozwiązanie, funkcję, przebieg zadania użytkownika, dokument lub inną treść;
- potrzebuje przełożyć rozpoznane wymagania i przyjęte decyzje na informacje, z których mogą skorzystać osoby wykonujące prace;
- chce określić oczekiwane właściwości oraz podstawy sprawdzenia rezultatu;
- tworzy rozwiązanie własnymi siłami lub wykorzystuje gotowe produkty, komponenty, wzorce i szablony;
- konfiguruje, integruje, przenosi, generuje lub przekształca elementy i treści;
- rozpoznaje rozbieżności między wymaganiami, projektem i rzeczywistym wykonaniem;
- chce zachować przydatną wiedzę o związku między wymaganiami, wykonaniem i wynikami sprawdzeń.

Materiał jest przeznaczony także dla osób samodzielnie przygotowujących treści i proste rozwiązania przy użyciu dostępnych narzędzi. Nie zakłada, że organizacja dysponuje osobnymi zespołami projektantów, programistów i testerów.

### 1.2. Oczekiwany rezultat

Po skorzystaniu z przewodnika organizacja potrafi:

- określić oczekiwane właściwości i zachowania konkretnego rozwiązania z uwzględnieniem celu użytkownika;
- opisać dostępność całego zadania, w tym działania elementów, stanów, komunikatów i przejść;
- zapewnić przydatne informacje do wykonania prac oraz do wyjaśniania niejasności;
- kształtować i zachowywać wymagane właściwości w rzeczywistych rezultatach prac wykonawczych;
- rozpoznawać rozbieżności i uzyskiwać właściwe rozstrzygnięcia;
- zachowywać powiązania między wymaganiami, decyzjami, wykonaniem i dowodami.

Materiał nie ustanawia nowych wymagań dostępności, kompletnej metodyki projektowania, obligatoryjnej specyfikacji technicznej, biblioteki komponentów ani katalogu technik i testów. Pokazuje sposoby posługiwania się wymaganiami w konkretnych pracach. Szczegółowe rozwiązanie techniczne zależy od zastosowanej technologii, środowiska i właściwości tworzonego rozwiązania.

---

## 2. Od wymagania do właściwości wykonanego rozwiązania

### 2.1. Rozróżnienie informacji w toku prac

W procesie tworzenia rozwiązania powstają różne, wzajemnie zależne informacje.

| Rodzaj informacji | Na jakie pytanie odpowiada? | Przykład dotyczący formularza |
| --- | --- | --- |
| Wymaganie dostępności | Jakie wymaganie ma zastosowanie do rozwiązania? | Informacje przekazywane w formie wizualnej, w tym relacja etykiety z polem, mają być dostępne również w sposób programowy lub tekstowy, odpowiednio do wymagania. |
| Potrzeba użytkownika | Co użytkownik chce osiągnąć i jakiej trudności trzeba uniknąć? | Użytkownik czytnika ekranu chce samodzielnie rozpoznać, jakie dane wprowadzić do pola. |
| Decyzja | Jakie rozwiązanie przyjęto i dlaczego? | Formularz będzie korzystał z widocznych etykiet powiązanych z polami, a nie z samych tekstów przykładowych wewnątrz pól. |
| Oczekiwana właściwość | Jak ma działać lub być zbudowany konkretny rezultat? | Przy polu przeznaczonym na adres e-mail widnieje etykieta „Adres e-mail”, która jest programowo związana z tym polem. |
| Sposób wykonania | Jak uzyskać oczekiwaną właściwość w zastosowanej technologii? | W rozwiązaniu HTML wykorzystać właściwy element etykiety powiązany z polem formularza. W innym środowisku zastosować odpowiednie równoważne mechanizmy. |
| Kryterium akceptacji właściwości | Co trzeba potwierdzić, aby uznać, że oczekiwana właściwość została osiągnięta? | Pole ma widoczną, zrozumiałą etykietę oraz odpowiednią obliczoną nazwę dostępną, a etykieta pozostaje przydatna podczas wpisywania danych. |
| Dowód | Co rzeczywiście ustalono o konkretnym rezultacie? | Wynik sprawdzenia określonej wersji formularza potwierdza powiązanie etykiety z polem i udostępnienie nazwy w sprawdzonych warunkach. |
| Rozstrzygnięcie | Co wynika z dowodu dla dalszych prac? | Potwierdzono wskazaną właściwość pola w sprawdzonym zakresie albo skierowano rozbieżność do korekty. |

Przytoczone wymaganie i sposób wykonania są przykładowym wyborem odnoszącym się do określonej właściwości formularza. Nie stanowią kompletnego zestawu wymagań dla formularza.

Wymaganie określa oczekiwanie wobec rozwiązania, decyzja wskazuje przyjęty sposób jego realizacji, projekt i opis wykonawczy konkretyzują to oczekiwanie, a wynik sprawdzenia dostarcza wiedzy o uzyskanym rezultacie. Informacje te są powiązane, ale nie są wzajemnie zamienne.

### 2.2. Podstawowy sposób działania

Organizacja:

1. Wykorzystuje rozpoznane wymagania, wiedzę o użytkownikach i przyjęte decyzje funkcjonalne, projektowe i techniczne.
2. Określa oczekiwane właściwości i zachowania rozwiązania w przewidywanych warunkach korzystania.
3. Zapewnia osobom wykonującym zadania informacje potrzebne do prawidłowej realizacji tych właściwości.
4. Wykonuje prace stosownie do przyjętych rozwiązań i rozpoznaje rozbieżności oraz niewykonalne założenia.
5. Udostępnia rezultat w postaci umożliwiającej sprawdzenie oczekiwanych właściwości.
6. Wykorzystuje wyniki sprawdzeń do korekt lub dalszych rozstrzygnięć, zachowując przydatne powiązania informacji.

Czynności nie stanowią sekwencji odrębnych etapów. Mogą być realizowane w jednym zadaniu, mogą się przeplatać i powtarzać przy kolejnych zmianach. Na przykład sprawdzenie prototypu może prowadzić do zmiany przyjętego rozwiązania jeszcze podczas projektowania.

### 2.3. Uproszczony i rozwinięty sposób opisywania rozwiązania

W prostym zadaniu wystarczyć mogą odpowiedzi na kilka pytań, zapisane w materiale roboczym:

- Co użytkownik ma móc zrobić lub zrozumieć?
- Jakie wymagania i ustalenia mają znaczenie dla tej pracy?
- Jakie właściwości mają zostać osiągnięte w rezultacie?
- Jak je uzyskać przy użyciu dostępnego narzędzia lub zasobu?
- Co i na jakiej wersji trzeba sprawdzić, aby uzyskać podstawę dla decyzji?

Przykład: w prostym ogłoszeniu cyfrowym organizacja określa, które informacje są tytułem, nagłówkami sekcji, listą i adresem do kontaktu; wykonuje dokument z odpowiednią strukturą i sprawdza te właściwości w wersji, którą będzie udostępniać. Jeżeli używa sprawdzonego szablonu, nie odtwarza całej jego specyfikacji. Wykorzystuje przydatne informacje o warunkach użycia i sprawdza konkretne zastosowanie.

Przy funkcji złożonej lub pracach angażujących wielu uczestników potrzebne mogą być bardziej szczegółowe:

- opisy zadań i przebiegów korzystania;
- modele stanów i przejść;
- wymagane zachowania elementów i struktur złożonych;
- instrukcje, adnotacje projektowe i specyfikacje komponentów;
- warunki konfiguracji, integracji lub przekształcenia;
- kryteria akceptacji oraz wskazania do potrzeby uzyskania dowodów.

Dobór szczegółowości wynika ze znaczenia decyzji, konieczności prawidłowego wykonania prac, ryzyka dla użytkowników, niepewności co do rezultatu oraz liczby i rodzaju zależności.

Uproszczenie sposobu dokumentowania nie oznacza rezygnacji z osiągania właściwości dostępnościowych.

---

## 3. Określanie oczekiwanych właściwości projektu

### 3.1. Punkty wyjścia

Organizacja wykorzystuje w projekcie:

- mające zastosowanie wymagania dostępności ustalone dla rozpatrywanego rozwiązania;
- przydatną wiedzę o różnorodnych użytkownikach, ich zadaniach i warunkach korzystania, w tym wyniki badań projektowych;
- przyjęte rozwiązania funkcjonalne, projektowe i technologiczne oraz ich ograniczenia;
- informacje o istniejących właściwościach, zależnościach i przydatnych zasobach wielokrotnego wykorzystania.

Gdy którejś z informacji brakuje, organizacja określa, do jakiej decyzji lub czynności wykonawczej jest potrzebna. Uzupełnia ją lub uzyskuje odpowiednie rozstrzygnięcie, zamiast pozostawiać osobom wykonującym prace domyślanie się oczekiwanych właściwości.

### 3.2. Od ogólnego sformułowania do sprawdzalnej właściwości

Informacja projektowa jest użyteczna, gdy pozwala ustalić, czego oczekuje się od konkretnej funkcji, elementu lub treści. Określenia typu „dostępny”, „przyjazny osobom z niepełnosprawnościami” czy „zgodny z WCAG” mogą wyrażać cel lub zobowiązanie, lecz same nie rozstrzygają o szczegółach wykonania.

| Ogólne sformułowanie | Przykładowe doprecyzowanie właściwości projektu |
| --- | --- |
| „Zapewnić dostępne menu”. | Wszystkie opcje nawigacji są dostępne przy obsłudze klawiaturą; można ustalić aktualne położenie, otwierać i zamykać rozwijane części zgodnie z opisem ich zachowania oraz przechodzić do wybranej treści. |
| „Wprowadzić poprawne nagłówki”. | Rozdziały i podrozdziały mają określoną hierarchię; w opisie projektu wskazano rolę każdej pozycji, a wykonanie zachowuje tę strukturę semantyczną, niezależnie od wyglądu nagłówka. |
| „Formularz ma informować o błędach”. | Po nieudanej próbie wysłania użytkownik otrzymuje tekstową informację, które pola zawierają błędy i jak je poprawić; informacja przy polu jest dostępna podczas jego obsługi, a wcześniej poprawnie wpisane dane pozostają dostępne. |
| „Zapewnić poprawną obsługę klawiaturą”. | Określono elementy interaktywne i przewidywaną kolejność przechodzenia między nimi. Użytkownik może przejść do następnego kroku, poprawić dane i powrócić bez utknięcia w określonym elemencie. |
| „Zapewnić dostępny wydruk PDF”. | Jeżeli zamierzonym rezultatem jest udostępniany dokument cyfrowy, zachowuje on określoną strukturę nagłówków, list i innych istotnych elementów, logiczny porządek odczytu oraz właściwości tekstu i odsyłaczy potrzebne do korzystania z dokumentu. |

Doprecyzowanie właściwości nie musi wskazywać jednego sposobu implementacji. Jeżeli istnieją różne równoważne sposoby wykonania, projekt może określić oczekiwany rezultat i warunki jego zastosowania, pozostawiając kompetentnemu wykonawcy odpowiedni wybór techniki.

### 3.3. Zakres informacji projektowych

Przy określaniu potrzebnych informacji można wykorzystać następujące obszary. Nie stanowią one listy wszystkich wymagań dostępności ani obligatoryjnego układu opisu.

| Obszar | Pytania pomocne do określenia właściwości projektu |
| --- | --- |
| Funkcje i cele użytkownika | Jakie zadania ma umożliwiać funkcja? Czy mogą być realizowane różnymi sposobami korzystania? |
| Struktura informacji | Jakie elementy pełnią określone funkcje semantyczne? Jak są powiązane? W jakiej kolejności informacje mają być dostępne? |
| Nawigacja | Jak użytkownik rozpoznaje swoje położenie, dostępne ścieżki, cel odsyłacza oraz możliwość przejścia lub powrotu? |
| Postrzeganie informacji | Jak przekazywana jest informacja istotna dla decyzji lub wykonania zadania, niezależnie od pojedynczego sposobu jej prezentacji? |
| Interakcje | Jakimi sposobami można obsłużyć element? Jakie są jego znaczenie, nazwa, stan, wartość i oczekiwane zachowanie? |
| Stany i zmiany | Jak użytkownik dowiaduje się o zmianie stanu, gotowości do wykonania następnego zadania, trwającym procesie lub jego wyniku? |
| Błędy i odzyskiwanie możliwości działania | Jak użytkownik rozpoznaje problem, znajduje miejsce wymagające poprawy, koryguje dane i wraca do zadania? |
| Zależności i współdziałanie | Jak element działa w zestawieniu z innymi funkcjami, narzędziem zewnętrznym, konfiguracją lub technologią wspomagającą? |
| Warunki korzystania | Jakie środowiska, sposoby obsługi, formy prezentacji oraz ograniczenia istotne dla rozwiązania uwzględniono? |

Organizacja wykorzystuje pytania odpowiednio do zakresu projektowanego rozwiązania. Szczegółowe wymagania techniczne i właściwe techniki realizacji ustala na podstawie przydatnych źródeł, nie wyłącznie powyższych pytań.

---

## 4. Projektowanie dostępności całych zadań

### 4.1. Znaczenie współdziałania elementów

Dostępność pojedynczego elementu jest potrzebna, ale nie wystarcza do zapewnienia użytkownikowi możliwości osiągnięcia zamierzonego celu. Użytkownik może potrzebować przejść przez kilka ekranów, rozwinąć część interfejsu, uzupełnić dane, dodać załącznik, poprawić błąd, przejrzeć zgłoszenie i uzyskać potwierdzenie.

Projektowanie obejmuje więc zarówno właściwości elementów, jak i ich współdziałanie:

- kolejność wykonywania części zadania i możliwość przechodzenia między nimi;
- warunki uruchamiania działania, stanów przejściowych i zakończenia;
- widoczne i dostępne informacje o aktualnym stanie;
- zachowanie i kierowanie fokusem klawiatury, gdy zmienia się sposób lub miejsce obsługi;
- komunikowanie błędów i przywracanie możliwości dalszego działania;
- zachowanie potrzebnych danych i kontekstu przy przejściu między krokami;
- zależności od innych funkcji, ekranów, komponentów i rozwiązań zewnętrznych.

Nie oznacza to, że każdy projekt wymaga rozbudowanego modelu przebiegów. Złożoność opisu odpowiada charakterowi zadania. Jeżeli jednak istotna właściwość dostępności zależy od zachowania kilku elementów, wyizolowany opis jednego z nich może być niewystarczający.

### 4.2. Opis funkcji i przebiegu zadania

Przy prostym opisie funkcji można zastosować następujący układ.

| Informacja | Pytanie do uzupełnienia |
| --- | --- |
| Funkcja i cel | Co użytkownik ma móc osiągnąć dzięki tej funkcji? |
| Początek zadania | Jak użytkownik odnajduje funkcję, rozumie jej przeznaczenie i warunki użycia? |
| Istotne działania | Co wykonuje użytkownik, w jakiej kolejności i przy użyciu jakich sposobów obsługi? |
| Stan rozwiązania | Co zmienia się po wykonaniu działania i jak użytkownik otrzymuje potrzebną informację? |
| Warianty i błędy | Jakie są możliwe odchylenia od typowego przebiegu i jak użytkownik może kontynuować? |
| Zakończenie | Jak użytkownik rozpoznaje, że zadanie zostało zakończone lub że nie zostało wykonane? |
| Zależności | Jakie funkcje, komponenty i uwarunkowania zewnętrzne wpływają na realizację celu? |
| Właściwości istotne dla dostępności | Co musi być zapewnione w każdym ważnym stanie lub przejściu? |

Przykładową formą zapisu jest tabela stanów i przejść. Można ją także zapisać jako zadania, scenariusze użycia, opisy przy makietach lub adnotacje w istniejących narzędziach projektowych.

| Stan | Zdarzenie lub działanie | Oczekiwane zachowanie | Istotna właściwość dostępnościowa |
| --- | --- | --- | --- |
| formularz gotowy do wypełnienia | Użytkownik rozpoczyna wypełnianie. | Może rozpoznać pola, instrukcje i wymagane dane. | Zrozumiałe oznaczenia, logiczna kolejność i możliwość obsługi potrzebnymi sposobami. |
| wykryto błąd | Podjęto próbę przejścia dalej lub wysłania danych. | Użytkownik otrzymuje informację o problemie oraz może go poprawić. | Tekstowa informacja dostępna również poza odbiorem wizualnym; dostęp do miejsca korekty. |
| trwa wysyłanie | Użytkownik zatwierdził dane. | System informuje o trwającym działaniu i nie pozwala na przypadkowe wielokrotne zgłoszenie. | Informacja o stanie jest przydatna dla użytkownika, także przy użyciu technologii wspomagającej. |
| zakończono działanie | Otrzymano odpowiedź potwierdzającą powodzenie. | Użytkownik otrzymuje potwierdzenie, może odczytać potrzebne informacje i przejść dalej lub zakończyć zadanie. | Rozpoznawalny wynik zadania, dostępna treść i logiczny sposób dalszej obsługi. |

Przygotowany opis rozróżnia stany, które rzeczywiście mogą wystąpić, i oczekiwane reakcje. Osoby wykonujące prace nie muszą odgadywać, jak funkcja ma się zachować np. po nieudanej próbie wysłania danych.

---

## 5. Zapewnianie informacji do wykonania prac

### 5.1. Formy informacji projektowej

Wymagania, decyzje i oczekiwane właściwości mogą być określone w różnych mediach i narzędziach. Znaczenie ma przydatność informacji oraz jej dostępność w momencie wykonywania pracy, a nie nazwa lub forma dokumentu.

| Forma | Przykładowe wykorzystanie |
| --- | --- |
| Opis funkcji lub przebiegu zadania | Określenie zachowania rozwiązania, kroków zadania, stanów i sposobów obsługi. |
| Adnotacja przy makiecie lub prototypie | Wskazanie informacji niewynikających wyłącznie z wyglądu, np. roli elementu, nazwy, funkcji, kolejności, zmiany stanu i obsługi błędów. |
| Specyfikacja komponentu lub szablonu | Opis właściwości, warunków użycia, dostosowania i powiązania z innymi elementami. |
| Instrukcja wykonania lub konfiguracji | Określenie potrzebnych ustawień, kolejności działań i właściwości, które mają zostać zachowane. |
| Opis zadania wykonawczego | Powiązanie oczekiwanego rezultatu z wymaganiami, projektem, kryteriami akceptacji i potrzebą sprawdzenia. |

Organizacja wykorzystuje informacje posiadane w istniejących źródłach, zamiast przepisywać standardy, specyfikacje, wymagania i instrukcje do każdego zadania. Odsyłacz do źródła jest przydatny, jeśli uczestnik potrafi ustalić, która informacja dotyczy jego zadania oraz jak ją wykorzystać.

### 5.2. Przykładowe adnotacje projektowe

Adnotacja uzupełnia informacje, których nie można jednoznacznie odczytać z samej makiety, wizualizacji lub przykładowego dokumentu.

| Element lub sytuacja | Przykładowa adnotacja |
| --- | --- |
| Nagłówek sekcji | Tytuł odrębnej sekcji, poziom zgodny z hierarchią projektu. Nie dobierać roli nagłówka według rozmiaru czcionki. |
| Przycisk reprezentowany ikoną | Funkcja: „Usuń załącznik [nazwa pliku]”; nazwa identyfikuje działanie i plik, do którego się odnosi. |
| Pole formularza | Etykieta widoczna stale, powiązana z polem; dodatkowa instrukcja o formacie dostępna podczas obsługi pola. |
| Rozwijana grupa danych | Sterowanie pozwala rozwinąć i zwinąć grupę; aktualny stan rozpoznawalny również w technologiach wspomagających. |
| Wyróżniona pozycja w nawigacji | Aktualne położenie jest możliwe do rozpoznania bez samego koloru wyróżnienia; odpowiednia informacja jest dostępna w reprezentacji programowej lub inny adekwatny sposób. |
| Komunikat błędu | Tekst określa pole lub zagadnienie wymagające poprawy, informację o błędzie oraz możliwy sposób jego usunięcia. Komunikat jest powiązany z właściwym elementem. |
| Obraz informacyjny w dokumencie | Tekstowa alternatywa przekazuje informację istotną dla zrozumienia treści dokumentu, a nie tylko nazwę pliku lub opis wyglądu obrazu. |

Adnotacja nie jest automatycznie instrukcją implementacji. Jeżeli oczekiwane zachowanie lub sposób realizacji nie wynika dostatecznie jasno z projektu, uczestnicy uzupełniają informację stosownie do potrzeb. Szczegółowe właściwości elementów wielokrotnego użycia mogą znajdować się w ich specyfikacjach; projekt wskazuje konkretne użycie i istotne odstępstwa.

### 5.3. Wzór zadania wykonawczego

| Informacja | Przykładowe pytanie | Ustalenie lub odsyłacz |
| --- | --- | --- |
| Przedmiot pracy | Której funkcji, elementu, treści, konfiguracji lub przekształcenia dotyczy zadanie? | |
| Podstawa | Jakie wymagania, potrzeby i decyzje są istotne? Gdzie są opisane? | |
| Oczekiwany rezultat | Jakie właściwości i zachowania mają zostać zapewnione? | |
| Warunki realizacji | Jakie zasoby, technologie, zależności i warunki stosowania uwzględnić? | |
| Kryteria akceptacji | Jak rozpoznać prawidłowe wykonanie właściwości, których dotyczy zadanie? | |
| Potrzebne sprawdzenie | Jaki rezultat lub dowód jest potrzebny do rozstrzygnięcia? | |
| Wątpliwości i rozbieżności | Gdzie zapisywać niejasności, ograniczenia i propozycje zmian oraz kto może je rozstrzygnąć? | |
| Rezultat wykonania | Jak zidentyfikować wykonany element, wersję, warunki i powiązane informacje potrzebne do dalszych prac? | |

Nie każdy opis wymaga uzupełnienia wszystkich informacji w jednym miejscu. Część może być zawarta w wymaganiach, specyfikacji reużywalnego komponentu, opisie decyzji i istniejących zadaniach. Znaczenie ma to, czy potrzebne informacje są znane, przydatne i dostępne w momencie wykonywania prac.

### 5.4. Prace jednej osoby i prace z udziałem wielu uczestników

W prostym zadaniu ta sama osoba może rozpoznać wymagania, określić oczekiwane właściwości, wykonać rozwiązanie i uzyskać potrzebne wyniki sprawdzeń. Przygotowuje informacje potrzebne w pracy i utrwala istotne ustalenia tak, aby można było wykorzystać je później. Nie ma obowiązku formalnego przekazywania projektu sobie lub tworzenia oddzielnej specyfikacji, jeśli wystarcza uzasadniony sposób działania z użyciem istniejących materiałów.

Jeżeli w pracach uczestniczy kilka osób albo wykonawca otrzymuje zadanie do realizacji, organizacja zapewnia, że:

- informacje są dostatecznie konkretne i dostępne w potrzebnym czasie;
- uczestnicy znają podstawowe ustalenia i warunki realizacji;
- wątpliwości są wyjaśniane przed wykonaniem prac zależnych od odpowiedzi;
- istotne zmiany nie są wprowadzane bez uzyskania odpowiedniego rozstrzygnięcia;
- rzeczywisty rezultat i jego wersja są rozpoznawalne dla kolejnej osoby dokonującej sprawdzenia.

Informacja jest przydatna, jeśli umożliwia poprawne wykonanie. Sam fakt przekazania dokumentu projektowego lub opatrzenia zadania adnotacją o dostępności nie potwierdza, że jego treść została zrozumiana, zastosowana i doprowadziła do oczekiwanego rezultatu.

---

## 6. Prawidłowe wykonywanie przyjętych rozwiązań

### 6.1. Od opisu do rzeczywistego rezultatu

Przez prawidłowe wykonanie rozumie się osiąganie określonych właściwości i zachowań w rzeczywistym rozwiązaniu, odpowiednio do przyjętych wymagań i decyzji. Osiągnięcie oczekiwanych właściwości nie wynika samoistnie z przygotowania projektu, posiadania odpowiednich narzędzi ani stosowania instrukcji.

W toku wykonywania prac organizacja:

- dobiera i stosuje techniki realizacji właściwe dla zastosowanej technologii i rodzaju zadania;
- wykorzystuje przydatne komponenty, wzorce, szablony i instrukcje zgodnie z warunkami ich stosowania;
- zachowuje istotne właściwości przewidziane w projekcie oraz rozpoznaje wpływ własnych decyzji wykonawczych;
- sprawdza odpowiednio do potrzeb powstające właściwości i rozpoznaje rozbieżności;
- uzyskuje rozstrzygnięcie spraw wykraczających poza uzgodniony sposób realizacji.

Korzystanie z istniejących materiałów technicznych może pomóc dobrać sposób wykonania. Przykładowe techniki WCAG, samouczki, instrukcje właściwe dla stosowanego narzędzia, wzorce projektowe i karty testów nie zastępują rozpoznania przydatności techniki do konkretnego rozwiązania lub dowodu jej skutecznego zastosowania.

Przydatność techniki jest rozpatrywana nie tylko w odniesieniu do pojedynczego elementu, ale również do jego użycia i współdziałania w projektowanej funkcji.

### 6.2. Rozpoznawanie i rozstrzyganie rozbieżności

Osoba wykonująca prace może rozpoznać, że:

- projekt nie określa właściwości koniecznej do prawidłowego wykonania;
- opis projektu jest niejednoznaczny lub niespójny z wymaganiem albo przyjętą decyzją;
- wskazana technika nie zapewnia oczekiwanych właściwości w używanym środowisku;
- wspólny komponent lub narzędzie ma ograniczenie wpływające na dostępność;
- połączenie elementów powoduje nieprzewidziane zachowanie;
- wykonany rezultat różni się od przyjętego rozwiązania.

Organizacja rozpoznaje rodzaj i przyczynę rozbieżności oraz określa, którego rezultatu lub założenia ona dotyczy.

Jeśli możliwe jest prawidłowe wykonanie przyjętego rozwiązania, rozbieżność jest korygowana, a rezultat sprawdzany. Jeżeli potrzebna jest zmiana rozwiązania projektowego, technologii albo innej istotnej decyzji, osoby wykonujące prace uzyskują potrzebne rozstrzygnięcie przed wprowadzeniem zmiany. Wykorzystują w tym celu informacje o możliwych rozwiązaniach, konsekwencjach dla użytkowników i wykonalności.

W razie braku dostatecznej wiedzy określają, czego nie wiadomo, w jakim zakresie i jak informacja może zostać uzyskana. Nie zastępują rozpoznania założeniem, że wykonany rezultat zapewni oczekiwane właściwości.

Informacja o przyczynie i rozstrzygnięciu jest zachowywana w projekcie, zadaniu wykonawczym lub innym przydatnym materiale. Wersja przyjętego rozwiązania i oczekiwane właściwości zostają odpowiednio zaktualizowane, gdy rozstrzygnięto o ich zmianie.

### 6.3. Zachowywanie i kształtowanie dostępności podczas konfiguracji, integracji i przekształcenia

Dostępność jest kształtowana również wtedy, gdy organizacja nie tworzy rozwiązania od podstaw. Może korzystać z gotowego produktu, konfigurować platformę, publikować treści w systemie zarządzania treścią, integrować elementy, generować dokumenty lub przekształcać istniejące materiały.

Organizacja rozpoznaje wtedy właściwości komponentu, produktu lub materiału wejściowego, warunki jego prawidłowego zastosowania i możliwy wpływ wykonywanej operacji na dostępność rezultatu.

| Operacja wykonawcza | Co jest istotne dla kształtowania i zachowywania dostępności? | Co trzeba rozpoznać w rezultacie? |
| --- | --- | --- |
| Konfigurowanie gotowej platformy | Dobór ustawień, dostępnych wariantów szablonów, sposobu generowania i wyświetlania danych oraz zachowania funkcji. | Czy wynikowa konfiguracja zapewnia oczekiwane właściwości i umożliwia wykonanie zadania, także w złożonej strukturze? |
| Przygotowywanie treści w narzędziu autorskim | Prawidłowe stosowanie struktury, oznaczeń, opisów, list, tabel i innych możliwości narzędzia. | Czy wykonana treść ma oczekiwane właściwości, także po jej udostępnieniu lub opublikowaniu? |
| Wykorzystanie i dostosowanie wspólnego komponentu | Zachowanie właściwości zasobu, warunków jego użycia i poprawnego współdziałania z otoczeniem. | Czy komponent w konkretnym zastosowaniu zachowuje właściwości oraz nie powoduje problemów na styku z innymi elementami? |
| Integrowanie zewnętrznych usług | Określenie zachowania przejść, przepływu informacji, obsługi sukcesu, błędu i powrotu do zadania. | Czy użytkownik może skutecznie wykonać cały przebieg, a nie tylko obsługiwać poszczególne zintegrowane elementy? |
| Konwersja lub migracja treści | Zachowanie i kształtowanie struktury semantycznej, tekstu, kolejności odczytu, relacji i innych potrzebnych właściwości. | Czy właściwości zostały zachowane lub odpowiednio odtworzone w formacie i wersji przeznaczonej do udostępnienia? |
| Generowanie treści lub dokumentu z szablonu | Przydatność szablonu, struktury i sposobu podstawiania danych, w tym przypadków nietypowych i braku informacji. | Czy rzeczywiście wygenerowany rezultat ma oczekiwane właściwości, również w przypadkach wymagających odmiennej prezentacji? |

W zadaniach tego rodzaju przydatny może być **opis warunków konfiguracji lub przekształcenia**, obejmujący:

1. Identyfikację produktu, materiału źródłowego lub zasobu i zamierzony rezultat.
2. Istotne właściwości, które mają zostać zachowane lub ukształtowane.
3. Znane ograniczenia i warunki stosowania rozwiązania albo wykonania operacji.
4. Przyjęty sposób konfiguracji, integracji lub przekształcenia.
5. Oczekiwane właściwości rzeczywistego wyniku.
6. Potrzebę sprawdzenia rezultatu, z uwzględnieniem wpływu operacji na powiązane elementy.
7. Powiązanie informacji o wykonaniu z projektem, wersją rezultatu i rozstrzygnięciem.

Nie zakłada się, że użycie określonej platformy, szablonu, procedury eksportu lub funkcji automatycznej zapewnia dostępność każdego uzyskanego rezultatu. Rozstrzygające znaczenie ma osiągnięcie oczekiwanych właściwości w konkretnym zastosowaniu.

---

## 7. Zachowywanie powiązań wymaganie–projekt–wykonanie–dowód

Dokumentacja dostępności powstaje od etapu projektowania. W toku prac pojawiają się informacje, które pozwalają odtworzyć, dlaczego rozwiązanie przyjęto, jakie właściwości ma zapewniać, jak zostało wykonane i co wiadomo o rzeczywistym rezultacie.

| Co zostaje powiązane? | Przykładowy sposób identyfikacji |
| --- | --- |
| Wymaganie i istotna dla niego potrzeba | Odniesienie do właściwego źródła, ID wymagania, opis potrzeby i warunków korzystania. |
| Decyzja | Powiązane zadanie, uzgodnienie, karta decyzji lub odsyłacz do przyjętego rozwiązania. |
| Projekt | Opis funkcji, wersja projektu, adnotacja, specyfikacja właściwości lub powiązany materiał. |
| Wykonanie | Wersja elementu, dokumentu, konfiguracji lub funkcji; odsyłacz do rezultatu, zadania lub repozytorium. |
| Dowód | Wynik sprawdzenia identyfikujący przedmiot, zakres, wersję, warunki i ograniczenia istotne dla wniosku. |
| Rozstrzygnięcie | Informacja o decyzji dotyczącej rezultatu, potrzebie korekty, zmianie projektu lub uzupełnieniu wiedzy. |

Organizacja może stosować istniejące odsyłacze, identyfikatory zadań, informacje o wersjach albo inne przydatne sposoby wiązania ustaleń. Nie jest potrzebny odrębny rejestr każdego wymagania ani sztywny schemat identyfikatorów.

W przykładach użyto prostych oznaczeń pomocniczych: WYM – wymaganie, D – decyzja, P – właściwość projektowa, ZAD – zadanie wykonawcze, WYK – rezultat, S – sprawdzenie, R – rozstrzygnięcie. Mają one tylko pokazać powiązania między informacjami. Organizacja nie musi stosować tych oznaczeń.

Kryterium akceptacji określa właściwość, która ma być osiągnięta i potwierdzona. Nie jest jeszcze dowodem weryfikacji. Wynik odpowiada aktualnemu, rzeczywiście sprawdzanemu przedmiotowi i warunkom. Jeżeli projekt lub wykonanie uległy zmianie, przydatność wcześniejszego dowodu jest ponownie rozpatrywana. Szczegółowe zasady sprawdzania, oceny dowodów i rozstrzygania rezultatów rozwija Z6, a analizę wpływu zmian – Z7.

---

## 8. Przykłady przekładania wymagań na projekt i wykonanie

Przykłady są modelowymi sytuacjami, nie opisem istniejących konkretnie wdrożonych usług ani sprawozdaniem z wykonanych testów. Pokazują wybrane wymagania, decyzje, właściwości, przykładowe sposoby wykonania i ilustracyjne zapisy dowodów. Nie stanowią kompletnych specyfikacji dostępności danego rozwiązania.

Odwołania do kryteriów sukcesu WCAG ilustrują związki z określonymi wymaganiami w przykładach. Organizacja odrębnie ustala mający zastosowanie zestaw wymagań oraz właściwe źródła dla konkretnego rodzaju rozwiązania. W przypadku dokumentów i oprogramowania nietożsamych z web wykorzystuje odpowiednio właściwe wymagania i przydatne wskazówki adaptacyjne.

Przykładowe fragmenty kodu pokazują wybrane właściwości techniczne, nie kompletne funkcje ani sprawdzone pod kątem zgodności aplikacje. Wskazane zachowania wymagające implementacji i sprawdzenia pozostają elementem zadania wykonawczego.

### 8.1. Przykład A. Formularz z informacją o błędach

#### Sytuacja i decyzja

Biblioteka przygotowuje prosty formularz zapisów na wydarzenie. Użytkownik podaje dane kontaktowe i wysyła zgłoszenie. Decyzja projektowa obejmuje użycie widocznych etykiet, czytelnych instrukcji i tekstowych informacji o błędach powiązanych z właściwymi polami.

Wymagana jest możliwość obsługi formularza również klawiaturą oraz rozpoznawania nazw, stanów, instrukcji i błędów przy korzystaniu z technologii wspomagających.

Przykładowe powiązane wymagania WCAG: 1.3.1 (informacje i relacje), 1.3.5 (określenie pożądanego celu danych wejściowych, gdy ma zastosowanie), 1.4.1 (użycie koloru), 2.1.1 (klawiatura), 2.4.3 (kolejność fokusu), 2.5.3 (etykieta w nazwie), 3.3.1 (identyfikacja błędu), 3.3.2 (etykiety lub instrukcje), 3.3.3 (sugestie korekty błędów, gdy mają zastosowanie), 4.1.2 (nazwa, rola, wartość) oraz 4.1.3 (komunikaty o stanie, jeżeli komunikaty spełniają warunki stosowania tego kryterium). Zestawienie nie stanowi kompletnego wykazu wymagań dotyczących formularza.

#### Opis projektu i adnotacje

| ID | Element lub sytuacja | Informacja projektowa | Przykładowe kryterium akceptacji |
| --- | --- | --- | --- |
| A-P01 | Pole adresu e-mail | Widoczna etykieta „Adres e-mail (wymagane)” powiązana z polem. Instrukcja dodatkowa wskazuje cel podania adresu. | Nazwa pola odpowiada widocznej etykiecie. Instrukcja jest dostępna podczas rozpoznawania i obsługi pola. |
| A-P02 | Informacja o błędzie | Gdy aplikacja rozpozna błąd, wskazuje pole i podaje tekstową informację, jak go poprawić, jeśli sposób poprawy jest znany. Informacja przy polu jest z nim powiązana. | Błąd można rozpoznać bez odróżniania kolorów, a tekst błędu jest przydatny podczas poprawiania pola. |
| A-P03 | Nieudana próba wysłania | Przyjęto podsumowanie błędów z odsyłaczami do pól. Po powstaniu podsumowania aplikacja kieruje fokus do jego nagłówka. Poprawnie wprowadzone dane zostają zachowane. | Przy obsłudze klawiaturą i przy korzystaniu z uzgodnionego środowiska technologii wspomagających użytkownik może uzyskać informację o błędach i dotrzeć do miejsca korekty. |
| A-P04 | Poprawienie błędu i wysłanie | Po wprowadzeniu prawidłowych danych informacja o błędzie i stan nieprawidłowości zostają odpowiednio zaktualizowane, a po udanym wysłaniu użytkownik otrzymuje potwierdzenie. | Stan pola i komunikaty odpowiadają rzeczywistemu stanowi zadania; użytkownik może kontynuować i rozpoznać zakończenie. |

Adnotacja przy konkretnym polu odwołuje się do A-P01 i A-P02. Opis funkcji zawiera A-P03 i A-P04, ponieważ dotyczą zachowania całego formularza.

#### Informacja potrzebna do wykonania

**Zadanie A-Z01.** Wykonać pole adresu e-mail i zachowanie formularza po błędzie zgodnie z właściwościami A-P01–A-P04. Wykorzystać przydatne mechanizmy HTML dla pól i przycisków. Zapewnić widoczność etykiety, tekst błędu, powiązanie informacji z odpowiednim polem, fokus w przyjętym miejscu po nieudanej próbie wysłania oraz możliwość poprawienia i ponownego wysłania.

Jeżeli stosowany komponent formularza nie umożliwia określonego zachowania, wykonawca zgłasza rozbieżność i jej przyczynę oraz proponuje sposób realizacji. Nie zastępuje widocznej etykiety samym tekstem pojawiającym się przed wpisywaniem danych.

#### Przykład wykonania

Poniższy fragment HTML przedstawia wybrane elementy stanu początkowego pola.

```html
<label for="email">Adres e-mail (wymagane)</label>
<p id="email-info">Na ten adres wyślemy potwierdzenie zapisu.</p>
<input id="email" name="email" type="email"
       required autocomplete="email"
       aria-describedby="email-info">
```

Powiązanie etykiety z polem wynika z odpowiedniej wartości `for` i identyfikatora pola. Instrukcja jest odrębnym tekstem, a odwołanie `aria-describedby` wiąże ją z polem.

Przykładowy fragment stanu po błędzie wykrytym przez aplikację:

```html
<h2 id="bledy-tytul" tabindex="-1">Popraw dane</h2>
<ul>
  <li>
    <a href="#email">
      Adres e-mail: Podaj adres w formacie nazwa@domena.pl.
    </a>
  </li>
</ul>

<label for="email">Adres e-mail (wymagane)</label>
<p id="email-info">Na ten adres wyślemy potwierdzenie zapisu.</p>
<input id="email" name="email" type="email"
       value="przyklad" required autocomplete="email"
       aria-invalid="true"
       aria-describedby="email-info email-blad">
<p id="email-blad">Podaj adres w formacie nazwa@domena.pl.</p>
```

Przyjęte rozwiązanie wymaga dodatkowo zaimplementowania zachowania aplikacji: stosownej walidacji, wyświetlenia aktualnych komunikatów, przemieszczenia fokusu zgodnie z A-P03, zapewnienia skutecznego przejścia od komunikatu do pola i aktualizacji stanu po poprawieniu danych. Fragment nie przedstawia pełnego formularza, walidacji, kodu sterującego fokusem, stylów ani sposobu przesłania danych.

Sprawdzenia wykonania obejmują odpowiednio m.in. widoczność informacji i fokusu, zgodność zachowania komponentów z projektem, interakcje zastosowanych mechanizmów walidacji (np. mechanizmu przeglądarki i aplikacji) oraz działanie formularza jako całości. Nie zakłada się, że sam powyższy kod dowodzi dostępności całej funkcji.

#### Powiązanie projektu, wykonania i dowodu

| Informacja | Modelowy zapis w materiałach zadania |
| --- | --- |
| Wymaganie i decyzja | A-WYM01: etykiety, informacje o błędach i możliwość obsługi zgodnie z rozpoznanymi wymaganiami. A-D01: przyjęto tekstowe etykiety i komunikaty oraz podsumowanie umożliwiające dotarcie do miejsca korekty. |
| Projekt i zadanie | A-P01–A-P04 opisane w projekcie i wskazane w A-Z01. |
| Rezultat wykonania | A-WYK01, wersja prototypu 0.1: pola z etykietami i podsumowanie błędów; podsumowanie zawiera tekst, lecz po nieudanym wysłaniu fokus pozostaje na przycisku wysłania poza widocznym obszarem podsumowania. |
| Ilustracyjny zapis ustalenia | A-S01: przy obsłudze klawiaturą i próbie wysłania błędnych danych etykietę rozpoznano, ale nie odnotowano zapowiedzianego w projekcie przekierowania fokusu po błędzie. Stwierdzono rozbieżność A-P03: fokus pozostał na przycisku w badanym przebiegu. Brak podstaw do ogólnego wniosku o dostępności formularza. Konkretne warunki i wynik A-S01 opisuje Z6, 9.1. |
| Rozstrzygnięcie | A-R01: przywrócić uzgodnione zachowanie i sprawdzić możliwość dotarcia do pola, jego poprawienia oraz kontynuowania zadania. |
| Modelowy wynik korekty | A-WYK02, wersja 0.2: wdrożono ustalone zachowanie fokusu. A-S02: ponowne sprawdzenie w warunkach modelowych opisanych w Z6, 9.1 potwierdza poprawiony przebieg objęty A-P03 w sprawdzonym zakresie. Pozostałe właściwości formularza wymagają własnych podstaw rozpoznania. |

Przyczyną rozbieżności może być nieprawidłowo zrealizowany komponent lub niewystarczająca informacja do wykonania. Organizacja rozpoznaje, co faktycznie wywołało problem, zamiast uznawać każdy błąd za niedostatek projektu.

### 8.2. Przykład B. Złożony przebieg zadania z integracją modułu załączników

Kontynuacja ustaleń [Z2, 9.1](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md#91-przykład-a-rozwijanie-wieloetapowej-usługi-cyfrowej--wykorzystanie-i-uzupełnienie-wcześniejszej-wiedzy) oraz decyzji [Z3, 9.2](./rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych.md#92-przykład-b-wybór-przebiegu-zadania-i-modułu-załączników). Wyniki, warunki sprawdzeń i granice decyzji przedstawia [Z6, 9.2](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#92-przykład-b-zintegrowany-moduł-załączników--nieadekwatny-zakres-dowodu).

#### Sytuacja i decyzja

Urząd rozwija usługę cyfrową umożliwiającą złożenie zgłoszenia wymagającego kilku kroków:

1. Wybór rodzaju zgłoszenia.
2. Wprowadzenie danych i dodanie potrzebnego załącznika.
3. Przejrzenie i potwierdzenie danych.
4. Wysłanie i otrzymanie potwierdzenia.

Moduł dodawania załączników jest częścią gotowej platformy. Przyjęte rozwiązanie przewiduje standardowy sposób wyboru pliku dostępny dla użytkowników korzystających z klawiatury, zrozumiałe informacje o ograniczeniach, rozpoznawalny wynik przesłania pliku oraz możliwość poprawienia danych bez utraty pozostałej części zadania.

Istotne zagadnienia dostępności obejmują m.in. obsługę klawiaturą, kolejność i widoczność fokusu, identyfikację elementów, informacje o błędach, komunikowanie zmiany stanu oraz znaczący porządek informacji. Przykładowe powiązania z WCAG: 1.3.2, 2.1.1, 2.4.3, 2.4.7, 3.3.1, 3.3.2, 4.1.2, 4.1.3, stosownie do właściwego zachowania i zakresu wymagań.

#### Model przebiegu wraz ze stanami

| Stan lub przejście | Oczekiwane zachowanie rozwiązania | Informacja projektowa lub warunek |
| --- | --- | --- |
| Wejście do funkcji | Użytkownik rozpoznaje cel, warunki i aktualny krok zadania. | Widoczny tytuł kroku i informacja o przebiegu, dostępne także w strukturze odczytywanej przez technologie wspomagające. |
| Przejście do następnego kroku | Po zatwierdzeniu prawidłowych danych użytkownik dociera do kolejnej części zadania. | W aplikacji dynamicznie zmieniającej widok zaplanowano ustawienie fokusu w logicznym miejscu nowego kroku, np. na nagłówku wyposażonym w możliwość programowego przeniesienia fokusu. Stan kroku i tytuł są aktualizowane. |
| Dodawanie pliku | Użytkownik zna ograniczenia formatu i rozmiaru, może wybrać plik klawiaturą i otrzymuje informację o wyniku. | Nie można realizować dodania pliku wyłącznie przez przeciąganie. Kontrolka wyboru pliku, instrukcja, stan i informacja zwrotna są dostępne. |
| Przesłanie pliku trwa | Użytkownik otrzymuje informację o istotnym stanie procesu bez konieczności odszukiwania go wzrokiem. | W przewidzianym miejscu komunikowania stanu aktualizacja jest dostępna programowo (np. przez odpowiednio zastosowany region statusu); nie przerywa bez potrzeby innych działań. |
| Przesłanie pliku nie powiodło się | Użytkownik rozpoznaje przyczynę lub skutek błędu oraz może podjąć kolejną próbę. | Tekst określa problem; przycisk lub inny dostępny mechanizm ponowienia jest dostępny w logicznym miejscu; pozostałe poprawne dane są zachowywane w uzgodnionym bezpiecznym zakresie. |
| Przegląd zgłoszenia | Użytkownik odczytuje wprowadzone informacje, weryfikuje je i może przejść do odpowiedniej edycji. | Informacje podsumowania mają rozpoznawalną strukturę, a odsyłacze lub przyciski edycji identyfikują zakres danych, np. „Zmień dane kontaktowe”. |
| Powrót z edycji | Po zapisaniu poprawionych danych można wrócić do przeglądu bez utraty innych poprawnych informacji. | Uzgodniono logiczne miejsce fokusu po powrocie i aktualizację podsumowania. |
| Wysłanie | Informacja o sukcesie lub niepowodzeniu odpowiada rzeczywistemu wynikowi; użytkownik może zakończyć zadanie lub podjąć odpowiednie działanie. | Przy zmianie widoku rezultat jest rozpoznawalny w tytule i strukturze. Komunikaty o stanie, które nie wymagają zmiany fokusu, są dostępne programowo. |

Dodatkowe wymagania dotyczące ochrony danych, bezpieczeństwa lub dopuszczalnego zakresu zachowywania informacji są rozpoznawane i rozstrzygane w odpowiednich pracach. Nie przyjmuje się bezwarunkowego przechowywania wszystkich danych niezależnie od tych uwarunkowań.

#### Zależności i zadania wykonawcze

| Zadanie | Oczekiwany rezultat | Powiązanie |
| --- | --- | --- |
| B-Z01. Wykonać mechanizm kroków. | Rozpoznawalny aktualny krok i logiczne przejścia między krokami, w tym powrót z edycji; fokus nie pozostaje na ukrytym elemencie. | Projekt przebiegu zadania, właściwości przejść; U-02/P-02. |
| B-Z02. Skonfigurować i zintegrować moduł załączników. | Dostępna kontrolka wyboru pliku; rozpoznawalne instrukcje, stany i błędy; możliwość ponowienia. | Warunki platformy, specyfikacja modułu, opis stanów; U-01/P-01 i U-03/P-03. |
| B-Z03. Wykonać podsumowanie i wysłanie. | Zrozumiałe podsumowanie, możliwość poprawy określonych danych oraz informacja o wyniku zgłoszenia. | Projekt przebiegu i powiązanie z pozostałymi krokami; U-04/P-04. |
| B-Z04. Sprawdzić integrację. | Rzeczywisty przebieg zadania w różnych ważnych stanach, również po błędzie załącznika i powrocie z edycji. | Wykonanie B-Z01–B-Z03; nie tylko dowody dotyczące pojedynczych komponentów. |
| B-OT01. Uzupełnić rozpoznanie U-05. | Rozpoznana możliwość kontynuacji po przerwaniu połączenia oraz w istotnych środowiskach mobilnych; w razie potrzeby korekta. | Otwarte ustalenie Z2, 9.1 i warunek B-D01; odrębne sprawdzenie przed rozstrzygnięciem o całej usłudze. |

#### Przykłady wykonania istotnych właściwości

Jeśli gotowa platforma oferuje równoważne mechanizmy, organizacja konfiguruje je i sprawdza ich zachowanie w konkretnym zastosowaniu. Jeżeli rozwiązanie jest programowane lub uzupełniane, przykładowe sposoby realizacji mogą obejmować:

- wykorzystanie standardowej kontrolki wyboru pliku z widoczną, powiązaną etykietą i przydatną instrukcją, zamiast wyłącznie wizualnego obszaru przeciągania pliku;
- utrzymywanie odpowiedniego miejsca komunikowania statusu w strukturze rozwiązania i programowe aktualizowanie jego treści po zmianie stanu przesyłania;
- przy zmianie kroku aktualizowanie treści, bieżącej informacji o kroku oraz kierowanie fokusu do uzgodnionego logicznego miejsca po udostępnieniu nowego widoku;
- zaplanowanie przechowywania danych poprawnie wprowadzonych w granicach uzgodnionych wymagań i właściwego odtworzenia kontekstu po powrocie z edycji.

Przykładowy mechanizm informowania o stanie nie jest kompletnym modułem przesłania pliku. Fragment pokazuje miejsce udostępniania istotnych aktualizacji bez przenoszenia do niego fokusu:

```html
<label for="zalacznik">Załącznik</label>
<p id="zalacznik-info">Dołącz plik PDF do 10 MB.</p>
<input id="zalacznik" name="zalacznik" type="file"
       accept=".pdf" aria-describedby="zalacznik-info">
<p id="zalacznik-status" role="status"></p>
```

Kod obsługi przesłania uzupełnia treść istniejącego regionu statusu odpowiednią informacją, np. „Przesyłanie pliku” lub „Plik został dodany”. Obsługa błędu, programowe powiązanie informacji o błędzie, walidacja formatu i rozmiaru, możliwość ponowienia i pozostałe wymagane zachowania są odrębnymi częściami implementacji. Atrybut `accept` jest wskazówką dotyczącą doboru plików, nie zastępuje walidacji ani dostępnej obsługi błędów.

#### Modelowy zapis rozbieżności i dowodu

| Informacja | Modelowe powiązanie |
| --- | --- |
| Wymagania i decyzja | B-WYM01: dostępność całego przebiegu zadania i komunikowania wyniku operacji. B-D01: zastosowanie modułu załączników pod warunkiem możliwości obsługi i poprawy błędu w przewidywanym środowisku. |
| Projekt i wykonanie | Tabela stanów i B-Z01–B-Z04. B-WYK01: zintegrowana wersja testowa usługi 0.7; B-OT01 pozostaje otwarte. |
| Ilustracyjne ustalenie | B-S01: pojedyncze pole wyboru pliku jest obsługiwane klawiaturą, ale błąd przesłania w module zewnętrznym nie jest dostępny w projektowanym przebiegu zadania; stwierdzono rozbieżność w przejściu od błędu do ponowienia (P-03, B-Z02/B-Z04). Ustalenie nie dotyczy niewykonanego jeszcze sprawdzenia B-OT01. |
| Rozstrzygnięcie | B-R01: nie akceptować danego przebiegu na podstawie sprawdzenia samej kontrolki. Rozpoznać możliwość poprawnej konfiguracji modułu, korekty jego integracji lub innego rozwiązania, odpowiednio do zakresu wpływu organizacji. |
| Korekta i sprawdzenie | B-WYK02 (0.8): dostosowano integrację zgodnie z B-R01. B-S02: w modelowym zapisie ponownego sprawdzenia użytkownik może rozpoznać błąd, wybrać plik ponownie i przejść do następnego kroku przy obsłudze klawiaturą, a poprawne dane w sprawdzonym zakresie zostają zachowane; dostępna informacja o błędzie została potwierdzona w sprawdzonym środowisku technologii wspomagającej. Szczegółowe modelowe warunki, dane i wniosek B-S02 opisuje Z6, 9.2; B-OT01 nie zostaje zamknięte. |

W tym przykładzie zgodność pojedynczego komponentu nie rozstrzyga o dostępności całej funkcji. Potwierdzenie dotyczy przebiegu zadania, stanu, wersji i warunków rzeczywiście objętych sprawdzeniem.

### 8.3. Przykład C. Przygotowanie dokumentu i przekształcenie do formatu PDF

Kontynuacja [Z2, 9.2](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md#92-przykład-b-mała-organizacja--projektowanie-informacji-o-zapisach) i [Z3, 9.1](./rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych.md#91-przykład-a-wybór-formy-udostępnienia-informacji-o-zapisach). Zapis sprawdzeń rzeczywistego pliku i decyzje – [Z6, 9.4](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#94-przykład-d-dokument-źródłowy-i-rezultat-konwersji).

#### Sytuacja i decyzja

Biblioteka przygotowuje dodatkowy dokument do pobrania z ogłoszeniem o zajęciach (ciąg C: C-U01 i C-U02 z Z2, 9.2; C-D00 i C-D01 z Z3, 9.1). Materiał zawiera tytuł, kilka sekcji z warunkami uczestnictwa, terminami i sposobem zgłoszenia, listę informacji potrzebnych przy zgłoszeniu oraz odsyłacz do formularza.

Organizacja przyjęła decyzję C-D01 o przygotowaniu dokumentu w edytorze tekstu i udostępnieniu jego wersji PDF obok podstawowej treści HTML. Przewidywane korzystanie obejmuje odczyt dokumentu w formie cyfrowej. Istotna jest możliwość rozpoznania i nawigowania po strukturze tekstu, odczytania listy i użycia odsyłacza. Nie chodzi wyłącznie o zachowanie wyglądu wydruku.

Zagadnienia te odnoszą się do odpowiednich wymagań dotyczących informacji i relacji, znaczącej sekwencji treści, nawigacji i rozpoznawania przeznaczenia odsyłaczy. Przy ustalaniu wymagań właściwych dla dokumentów nietożsamych z web mogą być przydatne wskazówki WCAG2ICT, w powiązaniu z mającymi zastosowanie wymaganiami dostępności.

#### Projekt struktury dokumentu

| ID | Element dokumentu | Oczekiwana właściwość | Sposób wykonania w dokumencie źródłowym |
| --- | --- | --- | --- |
| C-P01 | Tytuł i sekcje ogłoszenia | Struktura nagłówków pozwala odróżnić tytuł i sekcje odpowiadające potrzebnej informacji. | Zastosować właściwe semantyczne style nagłówków, zachowując hierarchię. Rozmiar, pogrubienie i odstępy traktować jako cechy wyglądu, nie zastępstwo struktury. |
| C-P02 | Lista informacji do zgłoszenia | Wybrane informacje tworzą rozpoznawalną listę. | Użyć mechanizmu listy w narzędziu autorskim, nie zestawu akapitów z ręcznie wpisanymi znakami wypunktowania. |
| C-P03 | Odsyłacz do formularza | Użytkownik rozpoznaje przeznaczenie odsyłacza i może z niego skorzystać. | Utworzyć odsyłacz z opisem „Formularz zgłoszenia na zajęcia dodatkowe”, zamiast ogólnego „kliknij tutaj”. |
| C-P04 | Układ informacji | Kolejność odczytu odpowiada znaczeniu informacji i pozwala poznać warunki, termin oraz sposób zgłoszenia. | Uporządkować rzeczywiste elementy dokumentu zgodnie z zamierzoną kolejnością, a wygląd dostosować bez naruszania struktury. |
| C-P05 | Wersja udostępniana | Właściwości C-P01–C-P04 pozostają przydatne po przekształceniu dokumentu do PDF. | Zastosować sprawdzony sposób eksportu z zachowaniem struktury i zweryfikować rzeczywisty wynik. |

#### Przygotowanie treści

Poniższy zapis pokazuje przykładową strukturę dokumentu źródłowego. W używanym narzędziu wykonawca rzeczywiście nadaje wskazane znaczenie elementom, nie tylko wpisuje wymienione tu opisy.

```text
[Nagłówek 1] Zajęcia dodatkowe – zapisy
[Akapit] Informacja o zajęciach.

[Nagłówek 2] Warunki uczestnictwa
[Akapit] Opis warunków.

[Nagłówek 2] Terminy
[Akapit] Termin przyjmowania zgłoszeń.

[Nagłówek 2] Zgłoszenie
[Akapit] W zgłoszeniu podaje się:
[Lista]
  [Element listy] Imię i nazwisko uczestnika.
  [Element listy] Wybrane zajęcia.
  [Element listy] Dane kontaktowe.
[Odsyłacz] Formularz zgłoszenia na zajęcia dodatkowe.
```

W praktyce opis nie wymaga tworzenia osobnego schematu dla każdego prostego dokumentu. Jeżeli szkoła dysponuje sprawdzonym szablonem, wykonawca może wykorzystać jego przydatną strukturę i dostosować treść, zachowując oczekiwane właściwości.

#### Wykonanie i warunki przekształcenia

| Zagadnienie | Ustalenie do wykonania |
| --- | --- |
| Materiał wejściowy | Aktualna wersja dokumentu źródłowego z rzeczywiście określoną strukturą nagłówków, listy i odsyłacza. |
| Oczekiwany rezultat | Udostępniany PDF zachowuje użyteczną strukturę dokumentu, logiczną kolejność i funkcjonalność odsyłacza. |
| Sposób przekształcenia | Zastosować dostępny w używanym środowisku sposób generowania oznakowanego strukturalnie PDF i sprawdzić jego przydatność dla danego dokumentu. |
| Rozpoznane ryzyko | Niektóre sposoby konwersji mogą nie zachować struktury dokumentu źródłowego. Sam wygląd wygenerowanego PDF nie ujawnia wszystkich strat właściwości. |
| Potrzebne sprawdzenie | Sprawdzić strukturę i porządek odczytu oraz działanie odsyłacza w konkretnym wygenerowanym pliku. |

Przy wyborze sposobu eksportu organizacja wykorzystuje informacje i instrukcje odpowiednie dla aktualnie używanych narzędzi. Nie przyjmuje, że dowolny sposób utworzenia pliku PDF zachowa właściwości dokumentu źródłowego.

Przykładowe, uproszczone drzewo struktury oczekiwanego rezultatu (pominięto elementy techniczne i pośrednie zależne od konkretnej reprezentacji PDF):

```text
H1  Zajęcia dodatkowe – zapisy
P   Informacja o zajęciach.
H2  Warunki uczestnictwa
P   Opis warunków.
H2  Terminy
P   Termin przyjmowania zgłoszeń.
H2  Zgłoszenie
P   W zgłoszeniu podaje się:
L   Lista
    LI  Imię i nazwisko uczestnika.
    LI  Wybrane zajęcia.
    LI  Dane kontaktowe.
Link  Formularz zgłoszenia na zajęcia dodatkowe.
```

Przykład ilustruje oczekiwane role i kolejność, nie pełne poprawne drzewo znaczników każdego zgodnego dokumentu PDF. W rzeczywistym pliku struktura może obejmować dodatkowe elementy.

#### Modelowy zapis rozbieżności

| Informacja | Modelowy zapis |
| --- | --- |
| Wymaganie i decyzja | C-WYM01: struktura i znaczący porządek odczytu oraz dostęp do informacji nie mogą zginąć podczas przekształcenia. C-D01: przyjęto dokument źródłowy i jego wersję PDF; do udostępnienia potrzebny jest rezultat zachowujący właściwości C-P01–C-P05. |
| Wykonanie | C-WYK01: dokument źródłowy, wersja 1.0, posiada określoną strukturę. Z tej wersji utworzono PDF 1.0. |
| Ilustracyjne ustalenie | C-S01: przy sprawdzeniu wygenerowanego pliku stwierdzono w przykładzie, że tytuły sekcji wyglądają poprawnie, lecz są w strukturze akapitami. Stwierdzono rozbieżność C-P01 oraz w jej zakresie C-P05 (zachowanie struktury po eksporcie). C-P03 pozostaje nierozpoznane. Wynik dotyczący poprawnego dokumentu źródłowego nie zastępuje wyniku dotyczącego pliku udostępnianego. |
| Rozstrzygnięcie | C-R01: rozpoznać przyczynę utraty struktury, skorygować sposób przekształcenia lub wynik i ponownie sprawdzić dokument przeznaczony do udostępnienia. |
| Modelowy wynik korekty | C-WYK02 (PDF 1.1 z tego samego dokumentu źródłowego 1.0): wygenerowano nową wersję po zmianie ustawień eksportu. C-S02: ponowne badanie w modelowym przypadku potwierdza zachowanie sprawdzanych nagłówków, listy i logicznej kolejności; potwierdza C-P01, C-P02 i C-P04, nie C-P03 ani pełnego C-P05. C-OT01 – sprawdzenie przeznaczenia i działania odsyłacza w PDF 1.1 – pozostaje otwarte. Warunki i rozstrzygnięcie podano w Z6, 9.4. |

Jeżeli narzędzie nie daje możliwości osiągnięcia oczekiwanych właściwości, organizacja uzyskuje odpowiednie rozstrzygnięcie dotyczące sposobu wykonania, pozyskania wsparcia lub formy rozwiązania. Samo występowanie ograniczenia narzędzia nie potwierdza dostępności rezultatu.

### 8.4. Przykład D. Konfigurowanie gotowej platformy publikowania treści

#### Sytuacja i decyzja

Biblioteka korzysta z gotowego systemu zarządzania treścią. Ma udostępnić zestawienie wydarzeń, z którego użytkownicy wybierają wydarzenie i przechodzą do jego opisu.

Organizacja przyjęła kilka istotnych założeń:

- tytuł strony identyfikuje przeznaczenie zestawienia;
- poszczególne wydarzenia można rozpoznać i odróżnić dzięki strukturze informacji;
- odsyłacz do opisu zawiera nazwę konkretnego wydarzenia;
- daty i informacje o dostępności miejsc są dostępne w postaci tekstowej;
- użytkownik może obsługiwać zestawienie przy użyciu klawiatury, a zmiana prezentacji w węższym widoku nie powoduje utraty istotnych informacji.

Przedmiotem zadania nie jest napisanie platformy od podstaw, lecz konfiguracja i prawidłowe wykorzystanie udostępnionych możliwości.

Przykładowe powiązane zagadnienia WCAG dla zestawienia webowego: 1.3.1, 1.4.1, 1.4.10, 2.1.1, 2.4.4 i 2.4.6, stosownie do rozpatrywanych właściwości. Nie jest to pełna lista wymagań dla witryny.

#### Właściwości i przykładowe warunki konfiguracji

| ID | Oczekiwana właściwość | Informacja potrzebna osobie konfigurującej |
| --- | --- | --- |
| D-P01 | Tytuł strony i nagłówki poszczególnych wydarzeń mają odpowiednie role w hierarchii. | Wybrać taki wzorzec widoku lub konfigurację generatora kart, która realizuje projektowaną strukturę. Nie zastępować nagłówka zwykłym tekstem o dużym rozmiarze. |
| D-P02 | Każdy odsyłacz identyfikuje wydarzenie, do którego prowadzi. | Jako treść odsyłacza wykorzystać nazwę wydarzenia w uzgodnionym wzorcu zestawienia, zamiast polegać wyłącznie na powtarzalnym napisie „więcej”. |
| D-P03 | Datę i informację o dostępności miejsc można odczytać niezależnie od kolorów i ikon. | Powiązać datę z wydarzeniem i wyświetlać stan w formie tekstowej, np. „Brak wolnych miejsc”. |
| D-P04 | Odsyłacze i funkcje widoku można obsługiwać klawiaturą w logicznym porządku, a zawartość pozostaje przydatna po zmianie szerokości widoku. | Wykorzystać właściwy szablon platformy i sprawdzić jego rzeczywiste działanie w przyjętych warunkach; unikać konfiguracji powodującej utratę informacji lub możliwości obsługi. |

Informacja o przyjętych warunkach trafia do zadania konfiguracji i powinna być uwzględniana przy aktualizacjach lub zmianie wzorca.

#### Przykład oczekiwanego wyniku technicznego

Osoba konfigurująca nie musi edytować kodu HTML. Może korzystać z odpowiedniego wzorca, pól danych i konfiguracji generowanego widoku. Ważne są właściwości wygenerowanej treści.

Fragment przykładowej reprezentacji webowej jednego elementu zestawienia:

```html
<main>
  <h1>Wydarzenia w bibliotece</h1>
  <article>
    <h2><a href="/wydarzenia/warsztaty">Warsztaty introligatorskie</a></h2>
    <p>Termin: 14 stycznia</p>
    <p>Brak wolnych miejsc</p>
  </article>
</main>
```

W pełnym rezultacie wzorzec jest wykorzystywany dla kolejnych wydarzeń. Fragment nie przesądza o dostępności strony, widoczności fokusu, kolorystyce, działaniu w różnych szerokościach widoku ani kompatybilności z całym środowiskiem platformy. Pokazuje wybrane oczekiwane role elementów, znaczący odsyłacz i tekstową informację o stanie.

#### Modelowy zapis rozbieżności i korekty

| Informacja | Modelowy zapis |
| --- | --- |
| Wymagania i decyzja | D-WYM01: struktura i sposób odczytania informacji w zestawieniu oraz możliwość przejścia do konkretnego wydarzenia. D-D01: wykorzystać gotowy widok kart pod warunkiem uzyskania właściwości D-P01–D-P04. |
| Wykonanie | D-WYK01: widok testowy z wybranym wzorcem kart, wydanie konfiguracji 01. |
| Ilustracyjne ustalenie | D-S01: w wygenerowanym widoku nazwy wydarzeń są wyróżnione wizualnie, ale nie tworzą nagłówków przewidzianych w projekcie. Stan wolnych miejsc jest przekazywany jedynie ikoną bez odpowiednika tekstowego. Stwierdzono rozbieżności D-P01 i D-P03. Nie rozpoznano na tej podstawie pozostałych właściwości. |
| Rozstrzygnięcie | D-R01: dobrać lub dostosować wzorzec i prezentację danych. Jeżeli platforma nie umożliwia poprawy, uzyskać rozstrzygnięcie dotyczące innego widoku lub potrzebnego wsparcia. |
| Modelowy rezultat korekty | D-WYK02: wybrano odpowiednią wersję wzorca i dodano widoczną tekstową informację o stanie. D-S02: ponownie sprawdzono wygenerowaną strukturę i przekaz informacji o stanie; przy akceptacji całego widoku nadal wykorzystuje się dowody dotyczące pozostałych właściwości. |

Jeżeli widok zostanie wykorzystany także w innych częściach witryny, organizacja rozpoznaje warunki jego prawidłowego stosowania oraz skutki późniejszych zmian. Z5 rozwija zagadnienia zasobów wielokrotnego wykorzystania, a Z7 – wpływu ich zmian.

---

## 9. Typowe niedostatki praktyk i sposoby reagowania

| Niedostatek | Konsekwencja | Sposób reagowania |
| --- | --- | --- |
| W opisie zadania przywołano jedynie standard lub ogólną deklarację dostępności. | Osoby wykonujące prace muszą domyślać się zakresu i oczekiwanych właściwości. | Doprecyzować wymagania odnoszące się do funkcji, określić oczekiwane zachowania i warunki realizacji; wykorzystać adekwatne źródła. |
| Projekt wizualny nie zawiera informacji o semantyce, interakcjach i zmianach stanu. | Wykonanie może odzwierciedlać wygląd, ale nie zapewniać potrzebnych właściwości. | Uzupełnić projekt opisem funkcji lub adnotacjami, rozstrzygnąć niejasności i wskazać kryteria akceptacji. |
| Oceniono wyizolowany element, z pominięciem zależności w zadaniu. | Element może mieć prawidłowe właściwości, a użytkownik nadal nie może ukończyć zadania. | Określić ważne stany i przejścia, sprawdzić wykonaną funkcję w przewidywanych warunkach korzystania. |
| Przyjęty projekt albo specyfikacja jest poprawna, ale wykonana właściwość się z nimi nie zgadza. | Uzyskany rezultat nie ma oczekiwanych właściwości mimo prawidłowego opisu. | Rozpoznać rozbieżność, skorygować wykonanie albo uzyskać rozstrzygnięcie istotnej zmiany przyjętego rozwiązania. |
| Zasób lub produkt uznano za przydatny bez rozpoznania właściwości wynikających z jego zastosowania. | Bariery mogą powstawać podczas konfiguracji, łączenia, dostosowywania lub przekształcenia. | Rozpoznać warunki użycia, sprawdzić rzeczywisty rezultat i w razie potrzeby zmienić sposób wykonania. |
| Projekt, wykonanie lub konfigurację zmieniono, lecz nie zaktualizowano informacji istotnych do sprawdzenia. | Dowód może dotyczyć innej wersji niż rozstrzygany rezultat. | Zachować i aktualizować powiązania między właściwością, decyzją, wykonaniem i dowodem; ocenić przydatność wyników uzyskanych wcześniej. |
| Wykonawca wykorzystuje dostępne techniki, ale nie wiadomo, czy dotyczą właściwego wymagania i konkretnego użytkowania rozwiązania. | Sama technika staje się celem, a nie środkiem zapewniania oczekiwanych właściwości. | Odnieść sposób wykonania do istotnego wymagania, projektu i potrzeby użytkownika oraz sprawdzić osiągnięty rezultat. |

Powtarzanie się rozbieżności może wskazywać nie tylko na potrzebę skorygowania projektu lub wykonania, lecz także na nieskuteczność praktyk organizacyjnych, np. przekazywania informacji, doboru zasobów lub uzyskiwania rozstrzygnięć. Pomoc w rozpoznawaniu i usuwaniu tych przyczyn zapewnia Z1.

---

## 10. Powiązania z innymi materiałami i istniejącymi źródłami technicznymi

### 10.1. Współdziałanie załączników

Z4 nie jest samodzielnym opisem wszystkich praktyk. Korzysta z informacji powstałych w innych działaniach i tworzy informacje potrzebne do kolejnych rozstrzygnięć.

| Materiał | Co wykorzystuje Z4? | Co powstaje w zakresie Z4? |
| --- | --- | --- |
| [Z1. Organizowanie prac nad dostępnymi rozwiązaniami cyfrowymi](./organizowanie-prac-nad-dostepnymi-rozwiazaniami-cyfrowymi.md) | Uzgodnione warunki wykonania prac, dostęp do informacji, kompetencji i wsparcia, sposób współpracy i dokumentowania. | Informacje o potrzebach wykonawczych, rozbieżnościach i przydatności zapewnionych warunków. |
| [Z2. Rozpoznawanie potrzeb użytkowników i wykorzystywanie wyników badań w projektowaniu](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md) | Wiedzę o potrzebach, zadaniach, sposobach korzystania i istotnych ustaleniach badań. | Określone właściwości i zachowania projektowanego rozwiązania, odpowiadające potrzebom użytkowników. |
| [Z3. Rozpatrywanie i podejmowanie decyzji funkcjonalnych, projektowych i technicznych](./rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych.md) | Mające zastosowanie wymagania, przyjęte rozwiązania, podstawy decyzji, rozpoznaną wykonalność i ograniczenia. | Doprecyzowanie przyjętych rozwiązań oraz informacje o wykonaniu i potrzebach rozstrzygnięcia rozbieżności. |
| [Z5. Projektowanie, dobór i stosowanie komponentów, wzorców i szablonów](./projektowanie-dobor-i-stosowanie-komponentow-wzorcow-i-szablonow.md) | Przydatne zasoby, właściwości, warunki użycia i ograniczenia. | Informacje o prawidłowości zastosowania zasobu w określonym projekcie i wytworzonym rozwiązaniu. |
| [Z6. Sprawdzanie i akceptowanie rezultatów prac](./sprawdzanie-i-akceptowanie-rezultatow-prac.md) | Wyniki sprawdzeń i rozstrzygnięcia potrzebne do korekt projektu lub wykonania. | Określone właściwości projektu, kryteria akceptacji, identyfikowalny rezultat oraz informacje o zastosowanym sposobie wykonania. |
| [Z7. Analizowanie i sprawdzanie wpływu zmian na dostępność](./analizowanie-i-sprawdzanie-wplywu-zmian-na-dostepnosc.md) | Rozpoznanie przewidywanych i rzeczywistych następstw zmian oraz potwierdzenia skuteczności korekt. | Dane o właściwościach, decyzjach, wykonaniu, wersjach i zależnościach potrzebne do rozpoznania wpływu zmiany. |

### 10.2. Źródła techniczne i przykładowe punkty odniesienia

Wymagania i metody ich realizacji ustala się odpowiednio do rodzaju rozwiązania, mających zastosowanie wymagań oraz przyjętej technologii. Poniższe materiały dostarczają punktów odniesienia i przykładów technicznych przydatnych do rozwijania opisów i wykonania. Nie tworzą kompletu instrukcji technicznych ani obowiązkowej listy technik dla wszystkich rozwiązań.

- W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — źródło kryteriów sukcesu w kontekście treści webowych. W przykładach zastosowano wybrane odniesienia do kryteriów, nie zmianę podstawy prawnej ani ustalenie pełnego zakresu wymagań danego podmiotu.
- W3C, [Guidance on Applying WCAG 2 to Non-Web Information and Communications Technologies (WCAG2ICT)](https://www.w3.org/TR/wcag2ict/) — wskazówki informacyjne dotyczące odnoszenia WCAG do dokumentów i oprogramowania nietożsamych z web.
- W3C WAI, [Web Accessibility Tutorials: Forms – Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/) — przykłady zapewniania etykiet kontrolek.
- W3C WAI, [Web Accessibility Tutorials: Forms – User Notification](https://www.w3.org/WAI/tutorials/forms/notifications/) — wskazówki dotyczące informacji zwrotnych i komunikatów o błędach.
- W3C WAI, [Web Accessibility Tutorials: Multi-page Forms](https://www.w3.org/WAI/tutorials/forms/multi-page/) — przykłady projektowania formularzy wieloetapowych.
- W3C, [Technika PDF9 – oznaczanie nagłówków w strukturze PDF](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF9) — przykład techniki dotyczącej nagłówków w oznakowanych dokumentach PDF.
- W3C, [Technika PDF3 – kolejność odczytu i tabulacji w PDF](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF3) — przykład techniki odnoszącej się do kolejności korzystania z informacji i elementów.

Organizacja wykorzystuje odpowiednio przydatne źródła wymagań dotyczących produktów i usług ICT, dokumentację używanego narzędzia lub technologii oraz istniejące standardy tworzenia i publikacji treści. Do sprawdzania konkretnych oczekiwanych właściwości korzysta z odpowiednich metod, m.in. z przydatnych kart Biblioteki testów Sieci Dostępności Cyfrowej. Dobór sposobu sprawdzenia zależy od przedmiotu decyzji i warunków użytkowania, a nie od samego wskazania konkretnej techniki.

---

**Nota redakcyjna**: Załącznik Z4 – projekt po uzgodnionych korektach, opracowany ze wsparciem sztucznej inteligencji, przeznaczony do uzgodnienia i kontroli publikacyjnej. Przykłady techniczne i fragmenty kodu mają charakter ilustracyjny. Nie zostały wykonane jako badania rzeczywistych rozwiązań i nie są gotowymi, zweryfikowanymi implementacjami zgodnymi z wymaganiami.*
