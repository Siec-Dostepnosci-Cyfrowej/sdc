---
id: ustalanie-warunkow-i-ocena-ryzyka-wykorzystania-ai
title: Ustalanie warunków i ocena ryzyka wykorzystania AI
description: Wskazówki dotyczące ustalania zakresu wykorzystania AI w pracach oceniających i naprawczych oraz doboru środków kontroli do ryzyka.
sidebar_label: Warunki i ryzyko wykorzystania AI
sidebar_position: 3
tags: [dostępność cyfrowa, sztuczna inteligencja, AI, dokumentowanie, wyniki AI, weryfikacja, odpowiedzialność]
opracowanie: Maciej Budzisz, Stefan Wajda
data_zgloszenia: 27 grudnia 2026 r.
ostatnia_aktualizacja: 27 grudnia 2026 r.
wersja_robocza: true
---

**Jak ustalać warunki wykorzystania AI w zadaniach dotyczących dostępności**

## 1. Przeznaczenie materiału

Materiał wspiera osoby planujące, organizujące, wykonujące i zlecające prace związane z ocenianiem dostępności cyfrowej oraz rozwiązywaniem problemów dostępności. Pomaga odpowiedzieć na trzy pytania:

- Czy wykorzystanie sztucznej inteligencji (AI) jest przydatne w danym zadaniu?
- Jakie czynności można powierzyć systemowi AI i na jakich warunkach?
- Jak zorganizować kontrolę, aby uzyskać wiarygodne rezultaty?

Jednostką analizy jest **konkretne zastosowanie AI w zadaniu lub powtarzalnym rodzaju prac**, a nie system AI rozpatrywany w oderwaniu od sposobu jego wykorzystania. To samo narzędzie może być używane do czynności pomocniczych, ale również do samodzielnego modyfikowania rozwiązania cyfrowego. Każde z tych zastosowań może wymagać innego sposobu kontroli.

Rozpoznanie ryzyka w rozumieniu tego materiału dotyczy jakości prac i skutków błędów dla użytkowników. Przed podjęciem decyzji o wykorzystaniu AI organizacja ustala dopuszczalność danego zastosowania, swoją rolę oraz mające zastosowanie obowiązki prawne. Rozpoznanie ryzyka nie zastępuje ocen i klasyfikacji wymaganych przez przepisy prawa, w szczególności przez akt w sprawie sztucznej inteligencji i RODO, ani stosowanych w organizacji zasad zarządzania ryzykiem i bezpieczeństwem informacji.

---

## 2. Rozpoznanie celowości wykorzystania AI

Punktem wyjścia jest określenie oczekiwanego rezultatu zadania, niezależnie od technologii wykorzystywanej do jego wykonania. Organizacja rozpoznaje, jak AI może przyczynić się do jego osiągnięcia i jakie możliwości sprawdzenia rezultatu posiada.

| Pytanie pomocnicze | Przykład ustalenia |
| --- | --- |
| Co organizacja chce osiągnąć? | Rozpoznać problemy obsługi formularza, a nie wygenerować raport o formularzu. |
| W czym AI może pomóc? | Wskazać potencjalne problemy na podstawie kodu i przygotować propozycje testów. |
| Co już wiadomo o przydatności tego sposobu pracy? | Próba na znanych przykładach wykazała, że AI wskazuje brak etykiet, ale pomija część problemów występujących podczas interakcji. |
| Jak można rozpoznać błąd lub pominięcie? | Sprawdzić elementy w rzeczywistym interfejsie i wykonać niezależnie dobrane testy funkcjonalne. |
| Czy wszystkie nieodzowne prace pozostają wykonalne? | Osoba badająca potrafi przeprowadzić testy bez AI lub ma dostęp do potrzebnego wsparcia. |
| Czy zastosowanie przynosi korzyść po uwzględnieniu kontroli? | Skraca analizę kodu, ale nie ogranicza nieodzownego zakresu badań. |

O przydatności rozstrzyga jakość, zakres i koszt wykonania całego zadania, a nie wyłącznie szybkość generowania odpowiedzi. Przydatnym rezultatem może być także rozszerzenie możliwości pracownika, np. przygotowanie materiału do konsultacji technicznej, nawet gdy nie występuje oszczędność czasu.

---

## 3. Klasyfikacja zastosowań

### 3.1. Rodzaj powierzanych zadań

| Rodzaj zadania | Przykładowe zastosowania AI | Typowy przedmiot kontroli |
| --- | --- | --- |
| Przygotowanie prac | Propozycja zakresu badań, pomoc w odczytywaniu wymagań, przygotowanie scenariuszy testów | Właściwe wymagania, kompletność zakresu, poprawność metod |
| Wykonywanie badań | Analiza kodu, obrazu lub dokumentu, uruchamianie testów, wskazywanie potencjalnych problemów | Adekwatność metody, rzeczywiste wykonanie badań, dowody, pominięcia |
| Przetwarzanie wyników | Grupowanie ustaleń, przypisanie do wymagań, proponowanie priorytetów, przygotowanie syntezy | Zachowanie znaczenia, kompletności i powiązań z dowodami |
| Przygotowanie napraw | Propozycja zmian treści, struktury, kodu lub komponentu | Adekwatność do rozpoznanego problemu, wymagania, skutki uboczne |
| Wykonywanie napraw | Zmiana tekstów, kodu, struktury dokumentów, operacje na wielu zasobach | Uprawnienia i przebieg operacji, rzeczywiste zmiany, skuteczność i regresje |
| Sprawdzanie napraw | Przygotowanie testów, wykonanie testów, analiza wyników porównawczych | Poprawność i niezależność podstaw weryfikacji, faktyczne działanie rozwiązania |

W jednym zadaniu AI może uczestniczyć w kilku rodzajach czynności. Istotne jest rozpoznanie ich powiązań. Przykładowo AI, która przygotowała naprawę i test tej naprawy, może powielić w teście błędne założenie przyjęte podczas opracowywania poprawki.

### 3.2. Zakres samodzielności systemu

Zakres samodzielności jest odrębnym wymiarem klasyfikacji. Nie wynika bezpośrednio z rodzaju zadania.

| Zakres samodzielności | Charakter działania | Przykład |
| --- | --- | --- |
| Pomoc w pracy osoby | AI udziela odpowiedzi, wskazuje możliwości lub wytwarza materiał roboczy. Osoba decyduje o wykorzystaniu wyniku i wykonuje operacje. | Propozycja opisu alternatywnego przekazana redaktorowi. |
| Wykonanie określonej operacji | AI wykonuje czynność w granicach polecenia i udzielonych uprawnień, a osoba może sprawdzić rezultat przed jego dalszym wykorzystaniem. | Przygotowanie zmian w kopii dokumentu lub odrębnej gałęzi kodu. |
| Samodzielna realizacja zadania | AI wybiera i wykonuje kolejne operacje, korzysta z narzędzi, może działać na zbiorze zasobów. | Agent analizuje komponenty, modyfikuje je i uruchamia testy w środowisku roboczym. |

Nie każda operacja wykonywana automatycznie jest zastosowaniem AI. Oceniając sposób pracy z narzędziem łączącym AI i automatyzację regułową, organizacja rozpoznaje, od których funkcji zależą poszczególne wyniki.

---

## 4. Rozpoznanie ryzyka i dobór kontroli

### 4.1. Czynniki ryzyka

Organizacja rozpatruje zarówno możliwość wystąpienia błędu, w tym pominięcia potrzebnego działania, jak i jego konsekwencje. Pomocnicze pytania przedstawiono w tabeli.

| Czynnik | Pytanie |
| --- | --- |
| Znaczenie zadania | Czy błędny rezultat może uniemożliwić użytkownikowi wykonanie istotnej czynności lub prowadzić do nieprawidłowej informacji o dostępności? |
| Wpływ AI na rezultat | Czy wynik jest jedynie inspiracją, czy stanowi podstawę ustalenia, decyzji, zmiany lub odbioru? |
| Skala | Ilu zasobów, użytkowników, funkcji lub procesów dotyczyć może błąd? Czy błąd może zostać powielony? |
| Samodzielność i uprawnienia | Czy przed wykonaniem operacji osoba może ją ocenić i powstrzymać? Czy system może publikować, nadpisywać lub uruchamiać kolejne operacje? |
| Wykrywalność | Czy organizacja dysponuje źródłami, metodami, narzędziami, kompetencjami i czasem pozwalającymi wykryć istotny błąd lub pominięcie? |
| Korygowalność i odwracalność | Czy po wykryciu błędu możliwe będzie szybkie skorygowanie ustalenia lub przywrócenie właściwego stanu? |
| Warunki przetwarzania informacji | Czy wykorzystanie danych, zasobów i uprawnień jest dopuszczalne w danym środowisku, zgodnie z zasadami organizacji? |

Ocena ma charakter praktyczny. Nie wymaga obliczania punktów. Wystąpienie jednego czynnika o dużych możliwych konsekwencjach może uzasadnić zastosowanie rozbudowanych środków kontroli niezależnie od pozostałych czynników.

### 4.2. Przykładowe sposoby organizowania kontroli

| Okoliczności zastosowania | Kontrola warunków i przebiegu | Sprawdzanie wyników | Weryfikowanie rezultatów działań |
| --- | --- | --- | --- |
| Pomocnicza czynność o ograniczonym wpływie, np. porządkowanie roboczych notatek | Ustalenie dopuszczalnych danych i zachowanie dostępu do źródła | Osoba porównuje istotne informacje z notatkami źródłowymi | Jeżeli czynność nie prowadzi do zmiany rozwiązania, odrębna weryfikacja naprawy nie ma zastosowania |
| AI wpływa na ustalenia lub pojedyncze zmiany, np. proponuje klasyfikację niezgodności | Ustalenie zakresu zadania, metody i osoby sprawdzającej | Sprawdzenie podstaw wymagań, dowodów, trafności ustalenia; uzupełnienie badań | Sprawdzenie działania zmienionego rozwiązania i przewidywalnych regresji |
| Możliwe są masowe, trudne do odwrócenia zmiany lub rozległe skutki błędnej oceny | Ograniczone uprawnienia, środowisko robocze, próbne wykonanie, punkty zatrzymania, możliwość wycofania | Kontrola krytycznych założeń, metod i wyników, wykrywanie wzorców błędów, reakcja na odstępstwa | Weryfikacja przed udostępnieniem stosownie do znaczenia zmiany, badania regresji, rozpoznanie zakresu potwierdzonych rezultatów |

Tabela przedstawia przykłady, a nie kategorie formalnego ryzyka. Wszystkie trzy elementy kontroli mogą być częścią jednego zadania lub istniejącego sposobu pracy. Osoba może wykonywać i kontrolować prace, jeżeli ma odpowiednie kompetencje oraz wiarygodne podstawy sprawdzenia.

**Skuteczność kontroli jest ważniejsza niż jej rozbudowanie.** Mniejszy zakres kontroli nie oznacza obniżenia wymagań dostępności ani uznania niepotwierdzonego ustalenia za prawidłowe.

---

## 5. Sprawdzenie przydatności przed szerszym zastosowaniem

Przed powtarzalnym wykorzystywaniem określonej funkcji lub metody organizacja może wykonać próbę:

1. Określa zadanie, warunki jego wykonywania oraz oczekiwane wyniki.
2. Dobiera przykłady, dla których właściwe rezultaty są znane albo można je wiarygodnie ustalić.
3. Porównuje wyniki AI z tymi rezultatami, uwzględniając trafne wskazania, błędne wskazania oraz pominięcia.
4. Rozpoznaje ograniczenia, warunki poprawnego zastosowania i nakłady na sprawdzenie rezultatów.
5. Ustala zakres dopuszczalnego zastosowania, potrzebne zabezpieczenia i sposób postępowania w razie odstępstw.

Przykłady obejmują odpowiednie do zadania przypadki typowe i trudniejsze, w tym takie, w których problem nie występuje. Próba obejmująca wyłącznie znane niezgodności nie pozwala rozpoznać skłonności AI do wskazywania problemów, których w rzeczywistości nie ma.

Sprawdzanie przydatności sposobu pracy nie zastępuje sprawdzania konkretnych wyników. O sprawdzaniu metod testowych szerzej w [załączniku Z2](sprawdzanie-wynikow-AI-i-podstaw-ocen-dostepnosci.md).


---

## 6. Podejmowanie i aktualizowanie ustaleń

Na podstawie rozpoznania organizacja może:

- wykorzystać AI w ustalonym zakresie i przyjąć odpowiednie środki kontroli;
- ograniczyć zastosowanie, np. do sugestii roboczych, zmniejszyć skalę operacji lub wyłączyć możliwość samodzielnej publikacji;
- zapewnić dodatkowe metody, kompetencje lub wsparcie potrzebne do wiarygodnego sprawdzenia rezultatów;
- wybrać inny sposób realizacji zadania albo zrezygnować z zastosowania AI.

Jeżeli organizacja nie może zapewnić wiarygodnych podstaw sprawdzenia istotnych wyników lub skuteczności napraw, nie opiera na nich ostatecznych ustaleń i decyzji. Może nadal wykorzystać taki wynik jako wskazówkę do dalszych prac.

Ustalenia są aktualizowane, gdy zakres zadań, uprawnienia, konfiguracja lub właściwości systemu ulegają zmianie mogącej wpłynąć na prawidłowość rezultatów albo gdy ujawniają się istotne błędy. Organizacja nie musi od nowa rozpatrywać każdego powtórzenia zadania wykonywanego w rozpoznanych warunkach.

---

## 7. Karta ustaleń – wzór do wykorzystania

Kartę można zastosować w całości lub wykorzystać jej pytania w ustaleniach zadania, instrukcji redakcyjnej, dokumentacji projektu albo wymaganiach wobec wykonawcy. Nie jest wymaganym odrębnym rejestrem.

| Obszar ustaleń | Informacja |
| --- | --- |
| Zadanie i oczekiwany rezultat | … |
| Przedmiot i zakres prac | … |
| Funkcje AI, powierzane czynności i zakres samodzielności | … |
| Przydatność, warunki działania i znane ograniczenia | … |
| Dopuszczalne dane, zasoby i uprawnienia | … |
| Możliwe błędy, pominięcia i konsekwencje | … |
| Kontrola warunków i przebiegu, działania wymagające uprzedniej akceptacji, możliwość zatrzymania lub wycofania zmian | … |
| Sprawdzanie istotnych wyników AI | … |
| Weryfikowanie rezultatów działań, jeżeli występują naprawy | … |
| Osoba odpowiedzialna, dostępne kompetencje i wsparcie | … |
| Warunki wykorzystania, zatwierdzenia wyników lub akceptacji zmian | … |
| Co zrobić w razie błędu, braku potwierdzenia lub niedostępności AI? | … |
| Gdzie będą zachowane potrzebne informacje i dowody? | … |
| Kiedy ponownie rozpatrzyć ustalenia? | … |


### 7.1. Przykład zastosowania karty

Jednostka publikuje wykazy wydarzeń. Redaktor chce korzystać z AI do przygotowywania tekstowych odpowiedników infografik. Poniższe ustalenia są przykładowe.

- **Rezultat:** czytelnik otrzymuje informacje przekazywane w infografice, także gdy jej nie widzi.
- **Zakres AI:** propozycja treści na podstawie obrazu i tekstu źródłowego; bez dostępu do publikowania. Redaktor dobiera miejsce i formę tekstowego odpowiednika.
- **Ryzyko:** pominięcie daty, miejsca, warunków uczestnictwa lub nieprawidłowe odczytanie danych; powielanie tego błędu na kolejnych stronach.
- **Warunki:** dopuszczone do przetwarzania materiały; wcześniejsza próba na kilku infografikach o znanej zawartości.
- **Kontrola:** redaktor porównuje treść z materiałem źródłowym i ocenia jej przydatność w kontekście strony. Przy złożonym obrazie konsultuje treść z osobą odpowiedzialną za informację.
- **Weryfikacja:** po publikacji redaktor sprawdza, czy wszystkie istotne informacje są rzeczywiście dostępne w postaci tekstowej, a sposób zastosowania odpowiednika jest poprawny.
- **Postępowanie z błędem:** poprawienie treści na podstawie źródła; w razie powtarzalnych pominięć ograniczenie lub zaprzestanie zastosowania AI.
- **Dokumentacja:** ustalenia w instrukcji publikowania; informacja o wykrytym problemie i dokonanej zmianie w istniejącej dokumentacji pracy.

---

**Nota redakcyjna:** Materiał przygotowano ze wsparciem sztucznej inteligencji na podstawie projektu zalecenia 25 w wersji 0.4 oraz skonsolidowanych podstaw koncepcyjnych. Przykłady mają charakter ilustracyjny. Projekt do uzgodnienia.
