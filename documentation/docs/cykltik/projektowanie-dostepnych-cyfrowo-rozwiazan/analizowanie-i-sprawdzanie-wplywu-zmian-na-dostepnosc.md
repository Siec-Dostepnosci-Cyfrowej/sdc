---
id: analizowanie-i-sprawdzanie-wplywu-zmian-na-dostepnosc
title: Analizowanie i sprawdzanie wpływu zmian na dostępność
description: Przewodnik rozpoznawania przewidywanego i rzeczywistego wpływu zmian na dostępność cyfrową, potwierdzania skuteczności korekt oraz wykorzystywania zmian do poprawy dostępności rozwiązań.
sidebar_label: Wpływ zmian na dostępność
sidebar_position: 9
tags: [cykl życia rozwiązania cyfrowego, dostępność cyfrowa, projektowanie, tworzenie, rozwijanie, zarządzanie jakością]
opracowanie: Stefan Wajda
data_zgloszenia: 22 grudnia 2026 r.
ostatnia_aktualizacja: 22 grudnia 2026 r.
wersja_robocza: true
---

## 1. Cel i przeznaczenie materiału

Materiał stanowi załącznik Z7 do zalecenia 19 Sieci Dostępności Cyfrowej „Projektowanie i tworzenie dostępnych rozwiązań cyfrowych”.

Jego celem jest pomoc organizacji w zachowywaniu i poprawianiu dostępności rozwiązań cyfrowych podczas ich zmieniania dzięki rozpoznawaniu przewidywanych skutków zmian, sprawdzaniu skutków rzeczywiście wprowadzonych zmian oraz potwierdzaniu skuteczności korekt.

Zmiana, nawet niewielka i niezwiązana bezpośrednio z dostępnością, może wpływać na właściwości umożliwiające użytkownikom korzystanie z rozwiązania. Poprawienie jednej właściwości może wpływać na inne. Zmiana wspólnego zasobu może oddziaływać na wiele usług i treści, choć została wykonana w jednym miejscu. Z kolei prace prowadzone z innego powodu mogą stwarzać dogodne warunki do usunięcia istniejących barier lub ich przyczyn.

Organizacja potrzebuje wiedzy pozwalającej rozpoznać te skutki, zanim podejmie decyzje o sposobie wykonania zmiany, oraz ocenić je po jej wprowadzeniu. Wiedza ta pozwala dobierać sprawdzenia adekwatne do zakresu i ryzyka zmiany, zamiast powtarzać wszystkie wcześniejsze sprawdzenia lub ograniczać się do sprawdzania wyłącznie miejsca, w którym wykonano zmianę.

### 1.1. Kiedy korzystać z materiału

Przewodnik jest przydatny, gdy organizacja:

- przygotowuje lub wprowadza zmianę treści, dokumentu, interfejsu, funkcji lub przebiegu zadania;
- aktualizuje oprogramowanie, platformę, bibliotekę, wspólny komponent, wzorzec lub szablon;
- zmienia konfigurację, mechanizm integracji, sposób publikacji lub wytwarzania treści;
- przenosi, przekształca lub migruje treści bądź rozwiązanie do innego środowiska;
- rozpoznaje zmianę warunków działania rozwiązania, także zmianę w usłudze lub technologii pozostającej poza jej bezpośrednim wpływem;
- planuje lub wykonuje korektę problemu dostępności i potrzebuje potwierdzenia jej skuteczności;
- wykorzystuje prace związane ze zmianą do rozpoznania i poprawy istniejących właściwości dostępnościowych;
- aktualizuje wiedzę o rozwiązaniu na podstawie ustaleń uzyskanych w toku zmiany.

Materiał dotyczy zmian podczas powstawania rozwiązania i już po jego udostępnieniu, prac własnych i powierzanych, zmian planowanych, pilnych i wynikających z działań innych podmiotów.

### 1.2. Oczekiwany rezultat

Po skorzystaniu z przewodnika organizacja potrafi:

- rozpoznać właściwości rozwiązania i zależności istotne dla danej zmiany;
- ustalić przewidywany wpływ zmiany na dostępność oraz zakres potrzebnych działań i sprawdzeń;
- rozpoznać rzeczywiste skutki wprowadzonej zmiany w jej miejscu i w częściach powiązanych;
- potwierdzić skuteczność korekty określonej bariery lub jej przyczyny i sprawdzić inne właściwości, na które korekta mogła wpłynąć;
- rozpoznawać i wykorzystywać możliwości poprawy dostępności pojawiające się przy okazji innych prac;
- podejmować adekwatne do uzyskanych ustaleń decyzje i udostępniać aktualną wiedzę do dalszych działań w cyklu życia rozwiązania.

Oczekiwanym rezultatem nie jest samo wykonanie zestawu testów po zmianie, ale rozpoznanie jej konsekwencji dla dostępności i wykorzystanie tej wiedzy do podejmowania decyzji.

### 1.3. Granice materiału

Z7 koncentruje się na kształtowaniu właściwości rozwiązania podczas projektowania i wykonywania zmian, w tym korekt. Nie ustanawia kompletnej procedury zarządzania zmianami informatycznymi, systemu zarządzania problemami dostępności, metody ogólnego oceniania stanu zgodności ani zasad utrzymywania dostępności przez cały cykl życia rozwiązania.

Materiał wykorzystuje funkcje praktyk opisanych w Z1–Z6. Z3 wspiera dokonywanie wyborów i rozstrzyganie ograniczeń, Z4 – przekładanie wymagań na projekt i wykonanie, Z5 – zapewnianie właściwości i przydatności wspólnych zasobów, a Z6 – uzyskiwanie wiarygodnych dowodów i rozstrzyganie o rezultatach prac. Z7 rozwija sposób określania i rozpoznawania wpływu zmiany oraz jej skutków.

Proporcjonalność odnosi się do sposobu i zakresu analizy, sprawdzeń, dokumentowania oraz organizowania pracy. Nie oznacza ograniczania mających zastosowanie wymagań ani pomijania rozpoznanej bariery dlatego, że zmiana jest mała lub organizacja dysponuje niewielkimi zasobami.

---

## 2. Zmiana i jej wpływ na dostępność

### 2.1. Przedmiot zmiany i przedmiot jej wpływu

Zmianą w rozumieniu materiału jest różnica między dotychczasowym a zamierzonym lub rzeczywistym stanem rozwiązania, zasobu wykorzystywanego przy jego tworzeniu bądź warunków jego działania, mogąca wpływać na dostępność.

Przedmiot zmiany to to, co ulega zmianie. Przedmiot wpływu zmiany to właściwości, elementy, treści, funkcje, zadania i warunki korzystania, na które zmiana może oddziaływać. Tych przedmiotów nie utożsamia się ze sobą.

| Przykładowy przedmiot zmiany | Przykładowy przedmiot wpływu zmiany |
| --- | --- |
| Treść linku w komunikacie | Rozpoznawalność celu linku w kontekście i podczas odczytu listy linków; możliwość dotarcia do właściwej informacji. |
| Zestaw kolorów w motywie platformy | Kontrast tekstów, elementów interaktywnych i wskaźników w różnych częściach rozwiązania i stanach interfejsu. |
| Sposób zgłaszania błędu przez moduł zewnętrzny | Dostępność informacji o wyniku operacji, rozpoznawanie stanu przez użytkownika i możliwość poprawienia danych w całym zadaniu. |
| Wersja wspólnego komponentu pola | Właściwości etykiet, instrukcji, komunikatów i obsługi we wszystkich istotnych zastosowaniach, także zależnych od lokalnej konfiguracji. |
| Szablon dokumentu albo sposób eksportu | Struktura, znaczący porządek treści, nawigacja, informacje alternatywne i inne właściwości dokumentów powstających z jego użyciem. |
| Zmiana środowiska działania lub integracji | Właściwości zależne od współdziałania platformy, usług, urządzeń, programów użytkownika i technologii wspomagających. |

Przydatność rozpoznania zależy bardziej od właściwego ustalenia zakresu wpływu niż od samego szczegółowego opisu czynności wykonanych w ramach zmiany. Zmiana jednej właściwości we wspólnym zasobie może mieć szersze konsekwencje niż zmiana wielu niezależnych treści.

### 2.2. Rodzaje możliwych skutków

Zmiana może:

- zachować wcześniej osiągnięte właściwości dostępnościowe;
- poprawić istniejące właściwości lub usunąć rozpoznaną barierę;
- pogorszyć wcześniej osiągniętą właściwość;
- wprowadzić nową funkcję, treść, stan albo sposób korzystania, dla którego pojawiają się nowe potrzeby i wymagania;
- ujawnić wcześniej istniejący problem, którego dotąd nie rozpoznano;
- zmienić warunki, w których wcześniejsze dowody zachowują przydatność;
- mieć nieustalony wpływ w zakresie, w którym brakuje potrzebnej wiedzy.

Pogorszenie właściwości dostępnościowej wskutek zmiany określa się jako regresję dostępności. Nie każdy problem rozpoznany po zmianie jest regresją. Aby przypisać zmianie pogorszenie właściwości, potrzebna jest odpowiednia wiedza o stanie wcześniejszym, stanie aktualnym oraz związku między nimi. Problem ujawniony podczas sprawdzeń po zmianie wymaga odpowiedniego działania także wtedy, gdy jego moment powstania nie został rozpoznany.

Zmiana może mieć jednocześnie korzystne i niepożądane skutki w różnych obszarach. Poprawa czytelności jednego komunikatu nie rozstrzyga o skutkach dla kolejności obsługi albo udostępniania informacji programowo. Zwiększenie liczby dostępnych funkcji nie oznacza, że zachowano właściwości wcześniej istniejących funkcji.

### 2.3. Właściwości istniejące i właściwości oczekiwane

Organizacja rozróżnia co najmniej trzy punkty odniesienia:

| Punkt odniesienia | Znaczenie |
| --- | --- |
| Właściwości przed zmianą | Wiedza o tym, co rzeczywiście osiągnięto, jakie bariery rozpoznano i czego dotąd nie rozpoznano w określonym stanie rozwiązania. |
| Właściwości oczekiwane po zmianie | Wymagania, potrzeby użytkowników i przyjęte ustalenia dotyczące zmienianego rozwiązania, w tym właściwości, które organizacja chce zachować, poprawić lub zapewnić po raz pierwszy. |
| Właściwości rzeczywiście osiągnięte po zmianie | Wiedza uzyskana po wykonaniu zmiany, w zakresie pozwalającym rozstrzygnąć o jej rezultacie i wpływie. |

Zachowanie stanu dotychczasowego nie jest wystarczającym celem, jeśli stan ten obejmuje bariery lub gdy zmiana powoduje pojawienie się nowych wymagań. Jednocześnie brak pełnej wiedzy o stanie wcześniejszym nie wyklucza możliwości rozpoznania właściwości aktualnych.

Przykładowo organizacja może stwierdzić, że dokument po migracji ma prawidłową strukturę w sprawdzonym zakresie, nawet jeśli nie posiada wyników badań wcześniejszej wersji. Nie ma jednak podstaw do twierdzenia, że migracja zachowała lub poprawiła tę właściwość w porównaniu ze stanem wcześniejszym, jeżeli tego stanu nie rozpoznano.

### 2.4. Trzy wzajemnie zależne funkcje

Zgodnie z podstawą koncepcyjną i obszarem M17 macierzy dojrzałości organizacja realizuje trzy składowe jednej funkcji systemowej.

| Składowa | Pytanie zasadnicze | Oczekiwany wynik |
| --- | --- | --- |
| M17.1. Rozpoznanie przewidywanego wpływu przed zmianą | Co może się zmienić w dostępności wskutek przyjętego sposobu zmiany? | Rozpoznane właściwości i zależności, przewidywane konsekwencje, ryzyko, ograniczenia wiedzy i zakres potrzebnych sprawdzeń. |
| M17.2. Sprawdzenie rzeczywistego wpływu po zmianie | Co rzeczywiście osiągnięto i na jakie właściwości wpłynęła wykonana zmiana? | Adekwatne dowody dotyczące zmienionej wersji lub warunków, w tym wpływu na powiązane elementy i zadania. |
| M17.3. Potwierdzenie skuteczności korekty | Czy rozpoznany problem został rzeczywiście rozwiązany lub ograniczony i czy korekta nie spowodowała innych barier? | Dowody odnoszące się do problemu, oczekiwanego efektu korekty oraz istotnych możliwych skutków ubocznych. |

Trzecia składowa jest szczególnym zastosowaniem dwóch pierwszych. Wprowadzenie korekty również jest zmianą, której przewidywany i rzeczywisty wpływ organizacja rozpoznaje. Potwierdzenie skuteczności wymaga dodatkowego odniesienia do rozpoznanego problemu i oczekiwanego rezultatu jego rozwiązania.

Wszystkie składowe mogą być realizowane w jednym przebiegu prac, przy wykorzystaniu tych samych adekwatnych dowodów, bez powtarzania sprawdzeń lub odrębnego dokumentowania każdego celu.

### 2.5. Podstawowy sposób działania

Organizacja:

1. Identyfikuje planowaną lub rozpoznaną zmianę oraz decyzję, której ma służyć analiza jej wpływu.
2. Rozpoznaje istotne właściwości dotychczasowego rozwiązania, adekwatność wcześniejszej wiedzy oraz zależności.
3. Ustala przewidywany wpływ zmiany, możliwości poprawy dostępności, ryzyko i zakres potrzebnych sprawdzeń.
4. Projektuje i wykonuje zmianę zgodnie z oczekiwanymi właściwościami, rozstrzygając istotne trudności na bieżąco.
5. Ustala, co rzeczywiście uległo zmianie, i sprawdza skutki w odpowiednim zakresie.
6. W przypadku korekty potwierdza jej efekt wobec rozpoznanej bariery i sprawdza możliwy wpływ na inne właściwości.
7. Wykorzystuje ustalenia do decyzji, dalszych działań oraz aktualizacji i udostępnienia potrzebnej wiedzy.

W niewielkich, powtarzalnych pracach czynności mogą się odbywać w krótkim przebiegu wykonywanym przez jedną osobę. W złożonym przedsięwzięciu mogą obejmować kilka powiązanych iteracji analiz, projektowania, sprawdzeń i decyzji. Nie są obowiązkową sekwencją etapów zarządzania projektem.

---

## 3. Rozpoznawanie przewidywanego wpływu zmian (M17.1)

### 3.1. Rozpoczynanie analizy w czasie przydatnym do decyzji

Organizacja rozpoznaje wpływ planowanej zmiany zanim zostaną podjęte decyzje, które mogą utrwalić jej niepożądane skutki. W odniesieniu do zmian rozwojowych może to oznaczać rozpatrzenie wpływu już przy ustalaniu zakresu prac, wyborze wariantu lub projektowaniu. W odniesieniu do rutynowej zmiany treści – krótką analizę wykonywaną w toku przygotowania tej treści.

Punktem wyjścia może być opis zadania, zgłoszenie problemu, informacja o nowej wersji technologii, wniosek o zmianę projektu, wykaz planowanych prac lub inne zdarzenie wskazujące, że właściwości rozwiązania mogą ulec zmianie.

Organizacja ustala:

- co ma się zmienić, w jakim celu i w jaki sposób;
- które wersje, środowiska, zasoby i zastosowania obejmuje zamierzenie;
- jakiego rozstrzygnięcia potrzebują uczestnicy prac i kiedy;
- co wiadomo o dotychczasowych właściwościach i barierach;
- które właściwości i warunki mają być zachowane, poprawione lub zapewnione w nowy sposób;
- jakie zależności i niewiadome mogą mieć znaczenie dla skutków;
- jaką wiedzę trzeba uzyskać przed wykonaniem zmiany, a jaką będzie można uzyskać dopiero po jej wykonaniu.

Ustalenie przewidywanego wpływu nie wymaga rozpoznania wszystkich właściwości całego rozwiązania od początku. Organizacja wykorzystuje aktualną dokumentację, wyniki sprawdzeń, zgłoszenia i doświadczenia użytkowników, wiedzę o podobnych rozwiązaniach oraz informacje o zasobach i ich zmianach. Uzupełnia ją odpowiednio do potrzeb danej decyzji.

### 3.2. Ustalenie przydatnego punktu odniesienia

Rozpoznanie właściwości przed zmianą służy zarówno ochronie wcześniej osiągniętej dostępności, jak i uzyskaniu podstawy późniejszego porównania.

| Dostępna wiedza o stanie przed zmianą | Sposób wykorzystania |
| --- | --- |
| Aktualne, wiarygodne dowody dotyczące właściwości istotnych dla zmiany | Ustalenie punktu odniesienia bez powtarzania adekwatnych sprawdzeń. |
| Dowody częściowe | Wskazanie rozpoznanych właściwości i luk; uzupełnienie wiedzy, gdy jest potrzebna do zaplanowania zmiany lub jej późniejszej oceny. |
| Wyniki dotyczące innej wersji lub innych warunków | Ocena przydatności według zasad Z6, z wykorzystaniem wiedzy o zmianach. |
| Informacje o istniejących problemach | Rozpoznanie zakresu barier i możliwości usunięcia ich przyczyn przy okazji prac. |
| Brak wiarygodnego rozpoznania | Ukierunkowane sprawdzenie stanu przed zmianą, jeżeli jest możliwe i przydatne; zachowanie wiedzy o ograniczeniach porównania. |

Nie trzeba odtwarzać całej wcześniejszej wersji wyłącznie po to, aby rozstrzygnąć, czy zmienione rozwiązanie spełnia określone wymaganie. Jeśli jednak przedmiotem decyzji jest zachowanie właściwości, skuteczność korekty albo przypisanie problemu określonej zmianie, wiedza o właściwym stanie wcześniejszym może być istotna.

Przed istotną zmianą organizacja może utrwalić potrzebny punkt odniesienia, np. identyfikację wersji, wynik ukierunkowanego sprawdzenia, przykład reprezentatywnego dokumentu, zapisy zachowania komponentu albo odpowiednie dane pozwalające odtworzyć przebieg zadania. Nie oznacza to obowiązku archiwizowania wszystkich wersji każdego obiektu w jednakowy sposób.

### 3.3. Rozpoznawanie zależności

Oceniając wpływ zmiany, organizacja wychodzi poza miejsce wykonania zmiany i rozpatruje mechanizmy, za których pośrednictwem jej skutki mogą się ujawnić.

| Kierunek rozpoznania | Przykładowe pytania |
| --- | --- |
| Właściwości zmienianego elementu | Czy zmienią się treść, struktura, semantyka, prezentacja, nazwy, interakcje, stany lub informacje zwrotne? |
| Elementy, od których zależy zmieniany element | Czy zmieniany element nadal będzie prawidłowo korzystał z potrzebnego zasobu, danych, mechanizmu lub usługi? |
| Elementy i funkcje zależne od zmienianego elementu | Gdzie wykorzystywany jest ten element, jego wynik, stan, informacja lub mechanizm? |
| Złożone przebiegi zadań | Czy zmiana wpłynie na rozpoczęcie, wykonanie, nawigowanie, obsługę błędu, kontynuowanie lub zakończenie zadania? |
| Zasoby powielane, współdzielone i przekształcane | Czy skutki obejmą inne miejsca użycia, odmiany, dokumenty generowane, treści publikowane albo rozwiązania zależne od wspólnego zasobu? |
| Warunki korzystania | Czy zmieniają się istotne ustawienia, konfiguracje, formaty, sposoby obsługi lub współdziałanie z technologiami wspomagającymi? |
| Przyszłe prace i utrzymanie | Czy zmiana powoduje utratę przydatności wcześniejszych instrukcji, kryteriów, dowodów, sposobów użycia lub praktyk? |

W małej organizacji rozpoznanie zależności może polegać na ustaleniu, czy zmiana dotyczy jednej treści, szablonu używanego do wielu dokumentów, czy ustawienia całej witryny. Przy rozbudowanych rozwiązaniach pomocne mogą być informacje o architekturze, konfiguracji, zależnościach wersji, wykazach zastosowań, opisach przebiegów zadań, szablonach i mechanizmach generowania treści.

Rozpoznawanie zależności ma charakter celowy: prowadzi do ustalenia granic potrzebnego działania i sprawdzenia. Nie wymaga opracowania kompletnego modelu wszystkich powiązań rozwiązania na potrzeby każdej zmiany.

### 3.4. Przykładowe drogi oddziaływania zmian

| Rodzaj zmiany | Przewidywane oddziaływanie | Przykładowy zakres dalszego rozpoznania |
| --- | --- | --- |
| Zmiana tekstu instrukcji | Może zmienić znaczenie działania, zrozumiałość komunikatu i zgodność informacji w powiązanych miejscach. | Instrukcja w kontekście zadania, powiązane etykiety, komunikaty i odsyłacze, jeśli zmiana ich dotyczy. |
| Zmiana grafik i układu treści | Może zmienić dostęp do informacji, kolejność i warunki prezentacji. | Informacje przekazywane alternatywnie, struktura, porządek, prezentacja w istotnych warunkach korzystania. |
| Zmiana zachowania elementu sterującego | Może wpłynąć na sposób obsługi, fokus, stan interfejsu oraz dalszy przebieg. | Zmieniony element, istotne stany, powiązane akcje i zadania. |
| Zmiana biblioteki lub mechanizmu generowania | Może wpłynąć na właściwości wielu obiektów niezależnie od tego, czy zmieniano ich indywidualne opisy. | Reguły generowania, warianty, reprezentatywne rezultaty i ważne przebiegi zależne. |
| Zmiana sposobu logowania, autoryzacji lub potwierdzania operacji | Może zmienić warunki osiągnięcia celu poza główną częścią usługi. | Cały przebieg dostępu do funkcji, różne stany i sytuacje niepowodzenia. |
| Migracja treści | Może utracić właściwości związane ze strukturą, relacjami, alternatywami lub kontekstem odnośników. | Typy treści, reguły migracji, reprezentatywne rezultaty i powiązania. |
| Zmiana sposobu prowadzenia prac | Skrócenie czasu, utrata wsparcia lub zmiana wykonawcy mogą uniemożliwić prawidłowe wykonanie i sprawdzenie przyjętych właściwości. | Wpływ na zaplanowane rozwiązania, kryteria, sprawdzenia i warunki realizacji; odpowiednie rozstrzygnięcie zgodnie z Z1, Z3 i Z6. |

Ostatni przypadek odróżnia zmianę warunków prowadzenia prac od zmiany samego rozwiązania. Jeżeli zmienia się przyjęty sposób wykonania lub możliwość uzyskania oczekiwanej właściwości, organizacja rozpoznaje przewidywany wpływ takiego rozstrzygnięcia i aktualizuje potrzebne sprawdzenia. Sama zmiana harmonogramu nie jest jeszcze dowodem zmiany dostępności rezultatu.

### 3.5. Ocena znaczenia przewidywanego wpływu i ryzyka

Organizacja rozpoznaje prawdopodobne konsekwencje zmiany oraz znaczenie niepewności co do jej skutków. Ustalenie przewidywanego wpływu nie jest wynikiem sprawdzenia wykonanej zmiany. Zapis może obejmować przewidywane zachowanie właściwości, poprawę, pogorszenie, powstanie nowych potrzeb lub istotną niewiadomą.

Przydatność rozpoznania zwiększa wskazanie podstawy przewidywania, np. znajomości mechanizmu działania, wcześniejszych wyników, informacji o wspólnym zasobie, opisu różnic wersji, próby technicznej, projektu lub doświadczeń z podobnych zmian.

Na dobór zakresu działań wpływają między innymi:

- możliwość utraty przez użytkowników dostępu do informacji, funkcji lub ważnej usługi;
- znaczenie zmienianego etapu dla realizacji całego zadania, także w sytuacjach błędów;
- zasięg oddziaływania na treści, funkcje, użytkowników i rozwiązania zależne;
- charakter i złożoność powiązań oraz możliwość rozpoznania ich skutków;
- jakość wiedzy o aktualnych właściwościach i rzeczywistym zakresie zmiany;
- doświadczenie z podobnymi zmianami, w tym wcześniejsze regresje i nawroty problemów;
- konsekwencje udostępnienia rezultatu niespełniającego oczekiwanych właściwości;
- trudność naprawienia skutków oraz dostępność warunków do sprawdzania i korekty.

Organizacja może stosować proste rozróżnienie przypadków, nie musi wprowadzać formalnej skali punktowej.

| Przykładowy charakter przewidywanego wpływu | Przykładowy sposób postępowania |
| --- | --- |
| Wpływ ograniczony i dobrze rozpoznany | Sprawdzić zmienioną właściwość oraz niezbędny kontekst jej użycia; zachować przydatne wcześniejsze wyniki. |
| Wpływ na kilka powiązanych właściwości lub elementów | Ustalić istotne zależności i przeprowadzić sprawdzenia ukierunkowane na zmienione i powiązane właściwości. |
| Wpływ rozległy, powielany lub trudny do rozpoznania | Rozszerzyć rozpoznanie zakresu zastosowań, wykorzystać adekwatne próby i sprawdzenia reprezentatywnych realizacji oraz, odpowiednio do potrzeb, dodatkowe wsparcie. |
| Istotna niepewność dotycząca krytycznej funkcji lub ważnej właściwości | Uzyskać wiedzę potrzebną do wyboru sposobu wykonania, zapewnienia warunków i rozstrzygnięcia możliwości wprowadzenia zmiany. |

Przydatność takiego rozróżnienia zależy od rzeczywistych właściwości i zależności. Nie jest ono przypisaniem na stałe kategorii ryzyka do rodzaju pracy. Zmiana jednego napisu może dotyczyć rozstrzygającej instrukcji w usłudze publicznej, a aktualizacja obszernego zestawu plików może mieć ograniczony wpływ na rozpatrywaną właściwość, jeżeli zastosowano wiarygodnie rozpoznany i kontrolowany mechanizm.

Brak wystarczających danych o zmianie nie uzasadnia automatycznego zakwalifikowania jej jako bezpiecznej. Organizacja rozpoznaje znaczenie niewiedzy, potrzebę sprawdzenia i możliwości uzyskania wsparcia.

### 3.6. Od przewidywania do planu sprawdzeń

Ustalony przewidywany wpływ stanowi podstawę do określenia sprawdzeń potrzebnych podczas projektowania, wykonywania i po wprowadzeniu zmiany.

Organizacja określa odpowiednio:

- właściwości, których osiągnięcie lub zachowanie trzeba potwierdzić;
- elementy, funkcje, treści, stany, przebiegi i zastosowania objęte potrzebnym rozpoznaniem;
- spodziewane konsekwencje zmiany oraz zagadnienia pozostające niepewne;
- wcześniejsze dowody, które można wykorzystać, i warunki ich przydatności;
- potrzebne metody, warunki sprawdzania, kompetencje oraz moment uzyskania wyników;
- kryteria akceptacji zmienianych i powiązanych rezultatów;
- potrzeby ponownego rozpatrzenia rozwiązania, jeśli pewnych właściwości nie będzie można zapewnić lub rozpoznać w przewidzianych warunkach.

Przykładowe zależności między rozpoznaniem ryzyka a potrzebą sprawdzenia:

| Rozpoznanie | Potrzeba wiedzy |
| --- | --- |
| Zmiana mechanizmu błędów może wpłynąć na możliwość kontynuowania zadania. | Sprawdzić nie tylko pojawienie się komunikatu, ale także dostęp do jego treści, dotarcie do miejsca korekty, poprawę i ponowne wykonanie zadania. |
| Zmiana szablonu wpływa na sposób generowania nagłówków. | Rozpoznać nową właściwość szablonu i sprawdzić strukturę reprezentatywnych rezultatów w postaci udostępnianej. |
| Zmianę wykonano w stylach wspólnego motywu. | Sprawdzić objęte zmianą właściwości prezentacji w istotnych zastosowaniach, stanach i ustawieniach; ustalić granice reprezentatywności. |
| Wykorzystano mechanizm z wcześniejszej wersji bez zmiany jego istotnych zależności. | Ocenić podstawę zachowania wcześniejszych dowodów i sprawdzić przede wszystkim właściwości zależne od konkretnego zmienionego użycia. |
| Nieznany jest wpływ zmiany zewnętrznego interfejsu na przekazywanie informacji. | Uzyskać informacje o różnicach lub przygotować próbę techniczną i sprawdzenie zintegrowanego działania. |

Plan sprawdzeń nie jest jedynie listą testów. Wynika z pytań, których rozstrzygnięcie ma umożliwić właściwe zaprojektowanie, wykonanie lub akceptację zmiany (Z6). W powtarzalnych pracach organizacja może korzystać ze sprawdzonych zestawów sprawdzeń dla typowych zmian, aktualizując ich zakres odpowiednio do konkretnego przypadku.

### 3.7. Wpływ analizy na projekt i wykonanie zmiany

Przewidywanie wpływu nie służy wyłącznie określaniu późniejszych sprawdzeń. Przewidywane niepożądane skutki stanowią podstawę do zmiany pierwotnego zamierzenia, uwzględnienia dodatkowych właściwości, ustalenia warunków wykonania, wyboru alternatywnego wariantu lub zaplanowania korekty powiązanych rezultatów.

Jeżeli zmiana wymaga ponownego rozpatrzenia istotnych ustaleń funkcjonalnych, projektowych lub technicznych, organizacja podejmuje decyzje w sposób opisany w Z3. Przekłada ustalenia na opis i wykonanie zgodnie z Z4 oraz uzgadnia odpowiednie kryteria akceptacji (Z6).

Jeżeli plan zmiany ulega modyfikacji podczas realizacji prac, organizacja ocenia aktualność wcześniejszej analizy i planu sprawdzeń. Rozpoznanie wpływu pierwotnego wariantu nie może automatycznie stanowić podstawy rozstrzygnięcia o wariancie zmodyfikowanym.

W razie zmiany poza bezpośrednim wpływem organizacji, np. planowanej aktualizacji platformy utrzymywanej przez inny podmiot, organizacja wykorzystuje informacje o jej zakresie, dostęp do wersji testowej oraz możliwości uzgodnienia czasu, sposobu i warunków wdrożenia. Rozpoznaje, jakiego wpływu nie może ustalić samodzielnie i jakiego wsparcia lub odrębnych decyzji potrzebuje.

Jeżeli nie ma możliwości przeprowadzenia analizy przed nieplanowaną lub pilną zmianą, organizacja rozpoznaje wpływ tak wcześnie, jak jest to wykonalne, zachowuje informację o ograniczeniach i niezwłocznie ustala potrzeby sprawdzeń, korekt lub dalszych rozstrzygnięć. Nie oznacza to przyjęcia, że pilna lub zewnętrzna zmiana nie wpływa na dostępność. Nie zastępuje też analizy przed zmianą w przypadkach, w których można ją przeprowadzić.

---

## 4. Sprawdzanie rzeczywistego wpływu zmian (M17.2)

### 4.1. Identyfikowanie rzeczywiście wprowadzonej zmiany

Przed wykorzystaniem wyników sprawdzeń do rozstrzygnięcia organizacja ustala rzeczywisty zakres wykonania. Przewidywany zakres może różnić się od osiągniętego, np. wskutek dodatkowej zmiany zależności, innej konfiguracji, przekształcenia treści, zastąpienia zasobu lub modyfikacji przyjętego sposobu wykonania.

Organizacja identyfikuje rezultat i jego wersję, warunki stosowania oraz istotne różnice względem planowanej zmiany. Gdy stwierdzi rozbieżności, rozpatruje ich konsekwencje i aktualizuje zakres sprawdzeń.

Wynik dotyczący poprawionej wersji zasobu, środowiska demonstracyjnego lub wersji przygotowanej do wdrożenia nie potwierdza jeszcze, że ta sama wersja lub konfiguracja działa w konkretnym rozwiązaniu. Organizacja rozpoznaje różnice istotne dla właściwości, o których ma rozstrzygnąć, oraz sprawdza aktualny rezultat w odpowiednich warunkach.

### 4.2. Ustalanie zakresu sprawdzeń po zmianie

Sprawdzanie wpływu zmiany może obejmować:

1. **Właściwości bezpośrednio zmienione** – osiągnięcie zamierzonego efektu oraz spełnienie związanych z nim wymagań.
2. **Właściwości powiązane** – zachowanie lub kształtowanie właściwości, na które zmiana może oddziaływać pośrednio.
3. **Zadania użytkowników** – wpływ na osiąganie celów i korzystanie z rozwiązania, także w istotnych stanach innych niż przebieg prawidłowy.
4. **Inne zastosowania** – właściwości powtarzanych lub współdzielonych elementów i rezultatów objętych wspólnym mechanizmem zmiany.
5. **Warunki użycia** – znaczące zmiany konfiguracji, formatu, integracji lub środowiska korzystania.
6. **Zagadnienia nierozpoznane i nowe** – właściwości, dla których wcześniejsze dowody nie zachowały przydatności, lub skutki ujawnione podczas sprawdzania.

Nie każdy z tych zakresów jest istotny w każdym przypadku. Organizacja ustala potrzebę sprawdzenia na podstawie rozpoznanego wpływu, ryzyka i rzeczywistego zakresu wykonania. Nie zakłada z góry potrzeby ponownego badania całego rozwiązania ani zachowania właściwości poza bezpośrednim miejscem zmiany.

Jeżeli w toku sprawdzenia ujawnią się nieprzewidziane zależności, rozbieżności lub inne możliwe skutki, organizacja rozszerza zakres rozpoznania odpowiednio do ich znaczenia. Plan sprawdzeń nie stanowi ograniczenia zakresu wiedzy potrzebnej do decyzji.

### 4.3. Dobór warunków i metod

Organizacja dobiera metody stosownie do rozpoznawanych właściwości, zgodnie z zasadami Z6. Wykorzystuje przydatne wyniki przeglądu projektu, sprawdzeń technicznych i funkcjonalnych, narzędzi automatycznych, badań z użytkownikami oraz wcześniejszych sprawdzeń.

W ocenie wpływu zmiany szczególne znaczenie mogą mieć:

- możliwość rozpoznania tej samej właściwości przed zmianą i po niej;
- możliwość wystąpienia i rozpoznania odpowiednich stanów, danych oraz sytuacji błędu;
- zgodność środowiska sprawdzania z warunkami objętymi rozstrzygnięciem;
- możliwość sprawdzenia elementu odrębnie oraz w działającym rozwiązaniu;
- różnice między sposobami użycia wspólnego zasobu, typami dokumentów, środowiskami i lokalnymi odmianami;
- potrzeba zrozumienia skutków zmiany dla sposobu realizacji zadania przez użytkownika.

Zmiana samego wyglądu może wymagać sprawdzeń dotyczących zarówno prezentacji, jak i sposobu rozpoznawania informacji. Zmiana semantyki, konfiguracji lub mechanizmu komunikowania stanu może wystąpić bez widocznej zmiany wyglądu. Sposób wykonania pracy nie jest zatem wystarczającą podstawą ograniczenia metod sprawdzenia do jednej postaci obserwacji.

Sprawdzenie odrębnego komponentu pomaga rozpoznać wpływ na jego własne właściwości i przyczynę problemu. Sprawdzenie złożonego rozwiązania pozwala rozpoznać skutki dotyczące współdziałania. Badanie z użytkownikami pozwala w odpowiednich przypadkach rozpoznać wpływ zmiany na przebieg i skuteczność realizacji zadań, w tym skutki nieprzewidziane w projekcie. Organizacja rozpoznaje potrzebę takich badań także podczas projektowania zmiany (Z2).

### 4.4. Sprawdzanie reprezentatywnych zastosowań

Wprowadzanie zmian w rozwiązaniach opartych na wspólnych komponentach, wzorcach, szablonach i mechanizmach generowania może uzasadniać wykorzystanie odpowiednio dobranych przykładów. Organizacja rozpoznaje, które właściwości wynikają z tego samego mechanizmu, a które zależą od indywidualnej treści, konfiguracji, integracji, odmiany lub środowiska użycia.

Przy dobieraniu przykładów rozpatruje między innymi:

- rzeczywistą wersję wspólnego zasobu i sposób jej zastosowania;
- różne istotne odmiany, stany i konfiguracje;
- rodzaje treści i funkcji, w których występuje dana właściwość;
- wcześniejsze problemy i przypadki o istotnych konsekwencjach dla użytkowników;
- możliwość występowania lokalnych dostosowań i odmiennych zależności;
- powiązane przebiegi zadań i warunki korzystania.

Wynik dotyczący reprezentatywnego obiektu może dostarczać wiedzy o wspólnej właściwości szerszego zbioru, jeśli istnieją odpowiednie podstawy do takiego wniosku. Nie oznacza on automatycznej akceptacji wszystkich obiektów tego zbioru ani ich pozostałych właściwości. Kryterium doboru przykładów, zakres wspólnego mechanizmu, istotne różnice i granice uogólnienia pozostają rozpoznawalne.

Przy ujawnieniu problemu, który podważa założoną wspólność właściwości, organizacja weryfikuje podstawę uogólniania, rozpoznaje zależności i stosownie rozszerza zakres sprawdzeń.

### 4.5. Wykorzystywanie wcześniejszych dowodów i zestawów sprawdzeń

Ogólne zasady oceny przydatności i ponownego wykorzystywania dowodów określa [Z6, 5.3](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#53-ocena-przydatności-i-ponowne-wykorzystywanie-wcześniejszych-dowodów). W odniesieniu do zmiany organizacja rozstrzyga, czy zachowuje wcześniejsze ustalenie, uzupełnia je, wykorzystuje jedynie jako historyczny punkt porównania, czy potrzebuje najpierw ustalić jego przydatność. Podstawą pozostaje rozpoznanie rzeczywistego wpływu zmiany na przedmiot dowodu.

Brak zmiany w konkretnym pliku nie zawsze oznacza zachowanie wszystkich jego właściwości użytkowych. Mogło zmienić się środowisko jego udostępnienia. Z kolei sama zmiana numeru wersji całej platformy nie przesądza o utracie przydatności wszystkich wcześniejszych wyników. Decyduje wpływ zmiany na właściwość, której dotyczył wynik.

W pracach powtarzalnych organizacja może wykorzystywać zestawy sprawdzeń regresyjnych, czyli sprawdzeń służących wykrywaniu utraty wcześniej osiągniętych właściwości. Mogą być wykonywane przez człowieka, automatycznie albo z wykorzystaniem obu sposobów. Ich przydatność zależy od związku z rzeczywistymi właściwościami, które trzeba chronić, oraz od adekwatności do wprowadzanej zmiany.

Zestawy te organizacja rozwija na podstawie rozpoznanych zależności, dotychczasowych problemów i doświadczeń. Wykonanie całego wcześniej ustalonego zestawu nie zastępuje rozpoznania specyficznych skutków aktualnej zmiany. Pozytywny wynik narzędzia automatycznego nie potwierdza właściwości pozostających poza zakresem działania tego narzędzia.

### 4.6. Porównywanie przewidywanych i rzeczywistych skutków

Organizacja rozróżnia ustalenie o aktualnej właściwości i ustalenie o zmianie tej właściwości. Wykorzystuje odpowiednio porównywalne wyniki dotyczące stanu przed zmianą i po zmianie, z uwzględnieniem różnic w zakresie, metodzie i warunkach sprawdzeń.

| Wynik porównania lub sprawdzenia | Przykładowy wniosek i dalsze działanie |
| --- | --- |
| Oczekiwana właściwość była rozpoznana przed zmianą i potwierdzono ją po zmianie. | Zachowanie właściwości w sprawdzonym zakresie; aktualizacja wiedzy o jej podstawie. |
| Rozpoznana wcześniejsza bariera nie występuje po zmianie i osiągnięto potrzebny efekt. | Podstawa potwierdzenia określonej poprawy; gdy była to korekta – rozpatrzenie także jej innych skutków. |
| Właściwość wcześniej potwierdzona nie występuje po zmianie. | Rozpoznana utrata właściwości w porównywalnym zakresie; ustalić związek ze zmianą i potrzebę korekty. |
| Barierę rozpoznano po zmianie, lecz brak porównywalnej wiedzy o stanie wcześniejszym. | Ustalenie o aktualnym problemie; nie przesądzać, że powstał wskutek zmiany. |
| Oczekiwana właściwość dotyczy nowej funkcji lub nowego wymagania. | Rozpatrzenie aktualnego rezultatu względem mających zastosowanie wymagań i przyjętych kryteriów; nie oceniać go wyłącznie przez porównanie ze stanem wcześniejszym. |
| Dowody są niespójne lub niepełne. | Ustalenie o ograniczeniu wiedzy, wyjaśnienie rozbieżności i uzupełnienie rozpoznania. |

Stwierdzenie różnicy między wcześniejszym a aktualnym wynikiem nie zawsze wystarcza do ustalenia przyczyny. Mogły zmienić się istotne warunki sprawdzenia, dane, środowisko lub kilka powiązanych elementów. Jeżeli rozstrzygnięcie o przyczynie ma znaczenie dla dalszego działania, organizacja prowadzi potrzebne rozpoznanie, stosując odpowiednie praktyki z Z6.

Przy porównywaniu wyników zachowuje się granice wnioskowania. Zdanie „po zmianie zachowano właściwość X w sprawdzonych warunkach” nie jest równoważne zdaniu „zmiana nie wpłynęła na dostępność rozwiązania”. Szerszy wniosek wymaga szerszych i adekwatnych podstaw.

---

## 5. Potwierdzanie skuteczności korekt (M17.3)

### 5.1. Korekta jako zmiana ukierunkowana na oczekiwany efekt

Korekta jest zmianą dokonywaną w celu usunięcia rozpoznanej rozbieżności lub bariery. Jej przedmiot może obejmować rezultat wykonania, projekt, sposób konfiguracji, wspólny zasób, integrację lub inny mechanizm będący przyczyną problemu.

Rozpoznawanie przyczyn i wybieranie właściwego poziomu korekty rozwija Z6. W Z7 istotne jest powiązanie tego rozpoznania z przewidywanymi i rzeczywistymi skutkami korekty.

Organizacja rozróżnia:

- stwierdzenie problemu, jego znaczenia i warunków występowania;
- rozpoznanie jego przyczyny w zakresie potrzebnym do podjęcia działań;
- decyzję o oczekiwanym efekcie i sposobie skorygowania problemu;
- informację o rzeczywiście wykonanej korekcie;
- dowody osiągnięcia oczekiwanego efektu oraz wyniki sprawdzenia innych istotnych właściwości;
- rozstrzygnięcie o rezultacie i dalszych działaniach.

Zmiana kodu, wprowadzenie innego ustawienia, zastąpienie elementu, ukończenie zadania przez wykonawcę lub pozytywna deklaracja nie świadczą samodzielnie o skuteczności korekty. Potrzebne jest ustalenie odnoszące się do właściwości rzeczywiście osiągniętej.

### 5.2. Określanie podstawy potwierdzenia

Podstawą planowania sprawdzenia skuteczności jest informacja o tym, czego użytkownik nie mógł wykonać, rozpoznać lub uzyskać, albo jaka oczekiwana właściwość nie została zapewniona.

Organizacja określa odpowiednio:

- przedmiot i zakres rozpoznanego problemu, jego warunki i wersję rozwiązania;
- oczekiwany rezultat korekty określony jako właściwość, dostępność informacji lub możliwość korzystania z funkcji, nie tylko jako czynność techniczną;
- spodziewany zakres oddziaływania zastosowanej korekty;
- sposób sprawdzenia skutków odnoszący się do warunków występowania problemu i celu użytkownika;
- właściwości powiązane, które mogły ulec zmianie wskutek korekty;
- podstawę rozstrzygnięcia, czy problem został usunięty lub ograniczony w określonym zakresie.

Przykładowo kryterium korekty polegającej na zmianie sposobu przekazywania fokusu nie ogranicza się do stwierdzenia, że fokus został przeniesiony. Odnosi się także do tego, czy użytkownik może dotrzeć do informacji o błędzie i miejsca korekty, poprawić dane i kontynuować zadanie. Zakres potwierdzenia odpowiada przyjętym właściwościom i warunkom zadania.

Jeżeli pierwotnego problemu nie można odtworzyć przed wykonaniem korekty, organizacja zachowuje dostępne ustalenia, rozpoznaje przydatne warunki sprawdzenia i wynikające z nich ograniczenia. Może potwierdzić aktualną właściwość w określonych warunkach, ale nie przypisuje bez odpowiedniej podstawy usunięcia problemu, którego warunki występowania pozostają nierozpoznane.

### 5.3. Potwierdzanie efektu i rozpoznawanie skutków ubocznych

Organizacja rozpatruje dwa powiązane przedmioty sprawdzenia.

| Przedmiot | Pytanie |
| --- | --- |
| Efekt odnoszący się do pierwotnego problemu | Czy uzyskano oczekiwaną właściwość i czy rozpoznana bariera została usunięta lub ograniczona w warunkach istotnych dla jej występowania? |
| Wpływ korekty na inne właściwości | Czy korekta zmieniła inne istotne właściwości, funkcje, stany, przebiegi lub warunki korzystania? |

Zakres sprawdzenia wpływu korekty wynika ze sposobu jej wykonania i zależności, a nie z liczby pierwotnie zgłoszonych problemów. Przykładowe zagadnienia:

| Wykonana korekta | Potwierdzenie efektu | Przykładowe inne właściwości, których może dotyczyć korekta |
| --- | --- | --- |
| Zmiana tekstu etykiety | Użytkownik może rozpoznać przeznaczenie elementu. | Spójność widocznej i programowo określonej nazwy, powiązane instrukcje, jednoznaczność rozpoznawania przy sterowaniu głosem. |
| Poprawa kontrastu przez zmianę wspólnych kolorów | Dane informacje lub elementy uzyskują oczekiwane właściwości kontrastu. | Inne zastosowania kolorów, stany interakcji, rozróżnialność i znaczenie informacji, motywy. |
| Zmiana mechanizmu obsługi błędów | Użytkownik może odnaleźć i zrozumieć informację, wykonać korektę danych i kontynuować. | Kolejność fokusu, komunikaty w innych stanach, powiązania etykiet i instrukcji, zachowanie danych. |
| Poprawa mechanizmu przekształcenia dokumentu | Plik wynikowy zachowuje oczekiwaną strukturę lub inną właściwość, która wcześniej zanikała. | Znaczący porządek, relacje, nawigacja, informacje alternatywne i inne właściwości zależne od zmienionego mechanizmu. |
| Korekta wspólnego komponentu | W odpowiednich stanach komponent zapewnia oczekiwane zachowanie. | Odmiany zasobu, zależne elementy, warunki konfiguracji i działania w rzeczywistych zastosowaniach. |

Jedno odpowiednio dobrane sprawdzenie może dostarczyć wiedzy o obu przedmiotach. W złożonych przypadkach potrzebne mogą być różne obserwacje, warunki lub metody. Nie ustanawia się powszechnego obowiązku powtarzania kompletu wszystkich badań po każdej korekcie.

Wynik sprawdzenia wprowadzonej korekty może ujawnić, że przyjęta zmiana usunęła obserwowany objaw, lecz problem nadal występuje w innym istotnym stanie lub pozostaje jego wspólna przyczyna. W takim przypadku organizacja rozstrzyga zakres osiągniętego efektu i dalszych działań zamiast uznawać wszystkie powiązane problemy za rozwiązane.

### 5.4. Korekta u źródła i potwierdzanie poprawy w zastosowaniach

W rozwiązaniach korzystających ze wspólnych zasobów organizacja rozróżnia:

1. Potwierdzenie skuteczności korekty w zasobie lub wspólnym mechanizmie.
2. Udostępnienie poprawionej wersji i informacji o warunkach jej użycia.
3. Rzeczywiste wprowadzenie poprawionej wersji w określonych realizacjach.
4. Potwierdzenie efektu w rzeczywistych zastosowaniach, odpowiednio do ryzyka, zakresu i podstawy uogólniania wyników.

Z5 wspiera zapewnienie przydatności zasobów i wiedzy o ich zastosowaniach, a Z6 – rozpoznawanie poziomu korekty. Z7 pomaga ustalić, gdzie poprawa wspólnej właściwości może przynieść efekt, które zastosowania wymagają zmiany oraz co trzeba potwierdzić.

Jeżeli część rozwiązań korzysta ze wspólnej zależności, a część z lokalnych kopii, udostępnienie nowej wersji nie usuwa automatycznie barier w każdej z nich. Podobnie poprawa szablonu nie zmienia automatycznie wcześniej utworzonych, niezależnych dokumentów. Organizacja rozpoznaje rzeczywisty zasięg korekty i pozostające potrzeby działania.

Doraźne usunięcie bariery w konkretnej realizacji może być przydatne, zanim możliwe stanie się skorygowanie wspólnej przyczyny. Potwierdzenie doraźnego rezultatu nie jest potwierdzeniem rozwiązania problemu na poziomie wspólnym.

### 5.5. Rozstrzygnięcia po sprawdzeniu korekty

| Ustalenie | Przykładowe rozstrzygnięcie |
| --- | --- |
| Oczekiwany efekt korekty i istotne powiązane właściwości zostały potwierdzone. | Przyjęcie rezultatu korekty w rozpoznanym zakresie. |
| Uzyskano poprawę, ale bariera nadal występuje w części istotnych warunków lub pozostała jej przyczyna. | Utrwalenie rozpoznanej części poprawy, określenie pozostającego problemu i potrzeby dalszej korekty. |
| Nie uzyskano oczekiwanego efektu. | Ponowne rozpoznanie przyczyny lub sposobu rozwiązania problemu, kolejne działanie i sprawdzenie. |
| Korekta spowodowała nowy problem lub pogorszenie innej właściwości. | Rozpoznanie wpływu i wybór kolejnego sposobu korekty, uwzględniając wzajemne zależności. |
| Wiedza nie pozwala potwierdzić efektu w potrzebnym zakresie. | Uzupełnienie rozpoznania; nie zamykać sprawy na podstawie samego wykonania zmiany. |
| Potrzebne działanie wykracza poza możliwości uczestników prac. | Uzyskanie odrębnego rozstrzygnięcia, potrzebnych warunków, wsparcia lub decyzji dotyczącej innego rozwiązania. |

Ustalenie, że korekta ograniczyła barierę, jest informacją o rzeczywistej poprawie. Nie oznacza samoistnie, że pozostała rozbieżność jest dopuszczalna lub że całe rozwiązanie można zaakceptować. Decyzję o rezultacie organizacja podejmuje w odpowiednim zakresie zgodnie z Z6.

---

## 6. Wykorzystywanie zmian jako okazji do poprawy dostępności

### 6.1. Rozpoznawanie możliwości poprawy

Prace wykonywane z innych powodów mogą stwarzać możliwość usunięcia barier, których skorygowanie w odrębnym przedsięwzięciu wymagałoby większego nakładu, albo umożliwiać dotarcie do przyczyny problemu niedostępnej podczas zwykłego użytkowania rozwiązania.

Organizacja wykorzystuje wiedzę o stanie dostępności, zgłoszenia i doświadczenia użytkowników, wyniki wcześniejszych sprawdzeń i ustalenia dotyczące przyczyn problemów do rozpoznania takich możliwości podczas planowania, projektowania i wykonywania zmian.

| Okazja | Przykładowa możliwość poprawy |
| --- | --- |
| Aktualizowanie treści lub formularza | Poprawa zrozumiałości informacji, struktury, opisów, instrukcji lub przebiegu działania. |
| Modernizacja interfejsu | Usunięcie barier we wspólnych rozwiązaniach nawigacji, prezentacji i interakcji. |
| Aktualizacja lub wymiana komponentu | Wykorzystanie właściwości nowej wersji lub usunięcie wspólnej przyczyny powtarzających się problemów. |
| Migracja treści | Poprawa struktury, przyjęcie odpowiedniego formatu, zachowanie i uzupełnienie istotnych informacji alternatywnych. |
| Zmiana platformy lub narzędzia autorskiego | Poprawa warunków tworzenia dostępnych rezultatów, ograniczenie powielania barier i wykorzystanie lepiej przygotowanych szablonów. |
| Zmiana sposobu integracji usług | Ukształtowanie dostępnych przebiegów zadań, w tym obsługi błędów i potwierdzania rezultatów. |
| Rozwiązanie jednostkowego problemu | Rozpoznanie i poprawa wspólnego mechanizmu, który spowodował podobne problemy w innych zastosowaniach. |

Wiedza uzyskana poza procesem tworzenia jest przy tym istotnym źródłem informacji: np. pozwala uwzględnić zgłoszenia użytkowników jeszcze podczas ustalania zakresu aktualizacji, zamiast czekać na odrębny projekt naprawczy.

### 6.2. Uzgadnianie zakresu poprawy

Organizacja rozpatruje, które problemy są związane ze zmienianym obszarem, czy planowane prace umożliwiają ich skuteczne rozwiązanie, jaki jest wpływ na użytkowników oraz jakie warunki są potrzebne do osiągnięcia efektu.

W miarę potrzeb:

- włącza poprawę do projektu i zadań wykonywanych w ramach zmiany;
- rozpatruje wariant pozwalający zachować lub poprawić dostępność;
- ustala odpowiednie kryteria akceptacji i potrzebne sprawdzenia;
- kieruje inne rozpoznane potrzeby do właściwych rozstrzygnięć lub działań.

Nie każda rozpoznana możliwość poprawy musi być realizowana jako część tej samej pracy. Organizacja zachowuje jednak wiedzę o rozpoznanym problemie, jego konsekwencjach i podjętym rozstrzygnięciu, tak aby potrzeba nie zanikła wskutek zmiany zakresu prac.

Wykorzystywanie zmiany jako okazji do poprawy nie oznacza obowiązku pełnego przebadania całego rozwiązania przy każdej zmianie ani dowolnego odraczania działań wymaganych w odniesieniu do istniejących barier. Zakres działań wynika z mających zastosowanie wymagań, rozpoznanego wpływu, możliwości oddziaływania i właściwych rozstrzygnięć.

### 6.3. Rozpoznawanie rezultatów zamierzonej poprawy

Planowana poprawa staje się częścią oczekiwanych właściwości zmienianego rozwiązania. Organizacja określa, po czym można rozpoznać osiągnięcie poprawy i uzyskuje odpowiednie dowody.

Przydatne są informacje:

- jaka bariera lub niedostatek występowały wcześniej;
- które właściwości zostały ukształtowane lub zmienione i w jakim zakresie;
- czy poprawa odpowiada rozpoznanym potrzebom użytkowników;
- czy efekt dotyczy jednego rezultatu, wspólnego zasobu, wielu zastosowań lub całego przebiegu;
- jakie potrzeby pozostają do rozstrzygnięcia.

Stwierdzenie, że zmiana była okazją do poprawy, dotyczy możliwości działania. Wniosek, że osiągnięto poprawę, wymaga potwierdzenia rezultatów. Organizacja wykorzystuje wyniki także w doskonaleniu wspólnych zasobów i praktyk wykonywania kolejnych zmian.

---

## 7. Decyzje o rezultatach i aktualizacja wiedzy

### 7.1. Od rozpoznania wpływu do decyzji

Ustalenia dotyczące wpływu zmiany są podstawą decyzji o rezultacie, nie tylko informacją o wykonaniu zaplanowanych sprawdzeń. Przedmiot decyzji, wymagania, kryteria, dowody i rozstrzygnięcie organizacja rozpatruje zgodnie z Z6.

W toku zmiany rozstrzyga odpowiednio:

- czy planowany sposób zmiany umożliwia zachowanie lub ukształtowanie oczekiwanych właściwości;
- jakie wyniki trzeba uzyskać przed przyjęciem danego rezultatu;
- czy rzeczywiście wprowadzony rezultat można zaakceptować w określonym zakresie;
- czy potrzebna jest korekta, uzupełnienie wiedzy lub ponowne rozpatrzenie wariantu;
- czy inne zastosowania, rozwiązania zależne lub warunki użycia wymagają działań;
- czy i w jakim zakresie potwierdzono efekty planowanej poprawy.

Rozstrzygnięcie może obejmować dalsze prace niezależne od nieuzyskanej jeszcze wiedzy, uzyskanie wsparcia, zmianę konfiguracji, zastosowanie innego rozwiązania lub ponowne wykonanie zmiany. Jeżeli rozważany jest powrót do poprzedniego stanu, organizacja uwzględnia także jego właściwości, istniejące bariery, aktualne zależności i warunki. Przywrócenie poprzedniej wersji jest również zmianą, której wpływ może wymagać sprawdzenia.

Decyzja o zaakceptowaniu określonego rezultatu nie jest tożsama z formalnym odbiorem, decyzją o udostępnieniu rozwiązania, przyjęciem planu działań naprawczych ani odrębnym rozstrzygnięciem dotyczącym możliwości zastosowania odstępstwa.

### 7.2. Aktualizowanie wiedzy w toku zmiany

Dokumentacja dostępności jest rozwijana od etapu projektowania. W przypadku zmiany organizacja wykorzystuje istniejącą dokumentację, utrwala potrzebne informacje w miarę ich uzyskiwania i zapewnia aktualność wiedzy przekazywanej do dalszych prac.

| Informacja | Co może wymagać aktualizacji w związku ze zmianą? |
| --- | --- |
| Wymagania i potrzeby użytkowników | Nowe lub zmienione funkcje, sposoby korzystania i wymagania, zmiany rozpoznanego kontekstu. |
| Ustalenia projektowe i techniczne | Przyjęty wariant, podstawy decyzji, oczekiwane właściwości, sposób realizacji i warunki wykonania. |
| Wersje i zależności | Rzeczywista wersja rozwiązania, komponentu, konfiguracji lub treści; miejsca użycia i rozwiązania zależne. |
| Warunki stosowania zasobów | Nowe sposoby użycia, ograniczenia, instrukcje, formy dostosowania i zakres przydatności. |
| Wyniki sprawdzeń i decyzje | Nowe dowody, ocena przydatności wcześniejszych wyników, zakres akceptacji i pozostające niewiadome. |
| Problemy i korekty | Stan rozpoznanego problemu i jego przyczyny, zakres wykonanej korekty, dowody efektu oraz pozostałe zastosowania oczekujące na działania. |
| Informacje do dalszych działań | Właściwości wymagające zachowania, znane zależności, potrzeby sprawdzeń po kolejnych zmianach oraz informacja o zadaniach pozostających do rozstrzygnięcia. |

Organizacja zachowuje możliwość powiązania tych informacji z konkretnymi wymaganiami, decyzjami, wykonaniem i dowodami. Nie wymaga to tworzenia jednolitego, odrębnego dokumentu w każdym zadaniu. Informacje mogą pozostawać w istniejących materiałach, jeśli są dostępne, przydatne i powiązane w potrzebnym zakresie.

### 7.3. Zachowywanie wyników historycznych i aktualnego obrazu

Wynik dotyczący wcześniejszego stanu pozostaje wiedzą o tym stanie. Nie znika dlatego, że wprowadzono zmianę. Organizacja odróżnia historyczny wynik od podstawy rozstrzygnięcia o stanie aktualnym.

Po zmianie w odniesieniu do posiadanych wyników rozpoznaje:

- które nadal są przydatne w określonym aktualnym zakresie i na jakiej podstawie;
- które dostarczają przydatnej wiedzy tylko w połączeniu z wynikami uzupełniającymi;
- które odnoszą się do stanu wcześniejszego, ale nie rozstrzygają o stanie aktualnym;
- które zagadnienia pozostają nierozpoznane i wymagają działań.

Ważne jest zachowanie zarówno dowodów potwierdzających wcześniej istniejące lub osiągnięte właściwości, jak i ustaleń o barierach oraz dowodów dotyczących ich rozwiązania. Zmiana opisu stanu problemu nie zastępuje odpowiedniej podstawy stwierdzenia skutecznej korekty.

Wiedza uzyskiwana przy zmianach może być wykorzystywana do aktualizowania ogólnego rozpoznania stanu dostępności i zgodności. Nie ma potrzeby ponownego wykonywania sprawdzenia tylko dlatego, że wynik uzyskano w ramach zadania rozwojowego lub korekcyjnego. Jego przydatność i granice rozpoznania ocenia się względem nowej potrzeby wiedzy.

### 7.4. Udostępnianie wiedzy zainteresowanym osobom i podmiotom

Organizacja zapewnia przekazanie istotnych ustaleń osobom, których dalsze prace lub decyzje od nich zależą. W zależności od zmiany mogą być nimi osoby:

- odpowiedzialne za projekt i wykonanie zmienianego rozwiązania;
- korzystające ze wspólnego zasobu lub utrzymujące jego lokalne odmiany;
- odpowiedzialne za przygotowywanie treści, konfigurację, integrację albo utrzymanie rozwiązania;
- prowadzące kolejne badania, oceny stanu i zadania korekcyjne;
- odpowiedzialne za akceptację rezultatów i rozstrzyganie dalszych działań.

Przekazanie informacji o nowej wersji bez danych o jej istotnych właściwościach, ograniczeniach, zależnościach i potrzebnych działaniach może nie zapewniać warunków do poprawnego wykorzystania zmiany.

Z7 odnosi się do wiedzy powstającej podczas projektowania i wykonywania zmiany. Zapewnianie ciągłości wymagań, wiedzy, decyzji i zobowiązań w całym okresie istnienia rozwiązania pozostaje szerszą funkcją zalecenia 20.

---

## 8. Narzędzia wspierające praktyki

### 8.1. Karta analizy i sprawdzania wpływu zmiany

Karta obejmuje trzy składowe M17. Może być prowadzona w jednym zapisie uzupełnianym w miarę postępu prac lub w postaci powiązanych informacji w istniejących materiałach. Nie jest kompletną kartą zarządzania zmianą. Zawiera informacje istotne dla rozpoznawania i rozstrzygania jej wpływu na dostępność.

#### A. Identyfikacja zmiany i rozpoznawanie przewidywanego wpływu (M17.1)

| Informacja | Zapis organizacji |
| --- | --- |
| Rozwiązanie, zasób, treść lub warunki działania i ich dotychczasowy stan | |
| Zamierzona zmiana, cel, zakres, wariant lub planowana wersja | |
| Przedmiot potrzebnej decyzji i moment jej podjęcia | |
| Rozpoznane właściwości, bariery i potrzeby użytkowników istotne dla zmiany; podstawy wiedzy i jej granice | |
| Właściwości oczekiwane po zmianie (do zachowania, poprawienia lub zapewnienia) | |
| Istotne zależności, zastosowania, zadania i warunki korzystania | |
| Przewidywany wpływ, jego podstawa i niepewność | |
| Znaczenie ryzyka dla użytkowników | |
| Możliwości poprawy dostępności i przyjęty zakres działań | |
| Potrzebne sprawdzenia, ich cel, zakres, warunki, termin i wykonawcy (lub odsyłacz do Z6) | |
| Odpowiedzialność i potrzebne rozstrzygnięcia lub wsparcie | |

#### B. Sprawdzanie rzeczywistego wpływu (M17.2)

| Informacja | Zapis organizacji |
| --- | --- |
| Rzeczywiście wprowadzona zmiana, wersja, zakres i warunki działania | |
| Istotne różnice względem planu i aktualizacja przewidywanego zakresu wpływu | |
| Wykorzystane wcześniejsze dowody i ocena ich przydatności | |
| Wyniki sprawdzeń właściwości zmienionych, powiązanych oraz innych istotnych zastosowań | |
| Porównanie z wcześniejszym stanem i oczekiwanymi właściwościami | |
| Rzeczywisty wpływ: właściwości zachowane, poprawione, nowe lub pogorszone; problemy ujawnione po zmianie | |
| Granice ustaleń, nieprzewidziane skutki, potrzeby uzupełnienia wiedzy | |
| Rozstrzygnięcie o rezultacie i dalsze działania (lub odsyłacz do Z6) | |

#### C. Potwierdzanie skuteczności korekty (M17.3 – w przypadku zmiany ukierunkowanej na korektę)

| Informacja | Zapis organizacji |
| --- | --- |
| Problem, przyczyna, warunki występowania i zakres korekty (lub odsyłacz do Z6) | |
| Oczekiwany efekt korekty oraz możliwy wpływ na inne właściwości | |
| Wersja po korekcie i rzeczywisty zakres wykonania, w tym zastosowania | |
| Wyniki sprawdzeń odnoszących się do pierwotnego problemu | |
| Wyniki sprawdzeń powiązanych właściwości | |
| Zakres potwierdzonego efektu, pozostałe bariery i ograniczenia wiedzy | |
| Rozstrzygnięcie o skuteczności korekty i dalszych działaniach | |

#### D. Aktualizacja i udostępnienie wiedzy

| Informacja | Zapis organizacji |
| --- | --- |
| Powiązane aktualizowane wymagania, decyzje, informacje o wykonaniu, wersjach i warunkach użycia | |
| Aktualne dowody i wcześniejsze wyniki, których przydatność uległa zmianie | |
| Pozostałe problemy, potrzeby sprawdzeń lub odrębnych rozstrzygnięć | |
| Osoby i podmioty potrzebujące informacji; miejsce jej udostępnienia | |
| Odpowiedzialność i moment wykonania pozostających działań | |

Karta nie wymaga powtarzania danych znajdujących się w projekcie, opisie zadania, karcie potrzeby sprawdzenia, wyniku badania albo innym przydatnym materiale. Wystarczające może być jednoznaczne powiązanie z odpowiednimi informacjami.

Część dotycząca potwierdzania skuteczności korekty nie musi być wypełniana, gdy zmiana nie jest korektą. Jeżeli zmiana obejmuje zarówno działania rozwojowe, jak i korekty, organizacja zachowuje możliwość rozpoznania efektów obu rodzajów działań. Wykorzystuje te same dowody, gdy odpowiadają wszystkim potrzebnym przedmiotom rozstrzygnięcia.

### 8.2. Zestawienie przewidywanego i rzeczywistego wpływu

W przypadku zmian obejmujących wiele właściwości lub zastosowań przydatne może być zestawienie służące powiązaniu analizy z wynikami sprawdzeń.

| Właściwość, funkcja lub zastosowanie | Stan przed zmianą i podstawa wiedzy | Oczekiwany stan i przewidywany wpływ | Zakres potrzebnych sprawdzeń | Wynik po zmianie i rzeczywisty wpływ | Decyzja / dalsze działanie |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

W zestawieniu można ująć jedną właściwość albo grupę właściwości, dla której uzyskano odpowiednią wspólną podstawę rozstrzygnięcia. Zestawienie może być częścią karty zmiany, rozszerzeniem zestawienia kryteriów akceptacji Z6 lub elementem istniejącego zapisu zadań.

### 8.3. Uproszczony wariant dla niewielkich i powtarzalnych zmian

Dla niewielkich i dobrze rozpoznanych zmian wystarczające może być rozpatrzenie następujących pytań:

1. Co zmieniamy i które istotne właściwości mogą się przez to zmienić?
2. Czy zmiana wpływa na inne treści, elementy, zadania, zasoby lub warunki korzystania?
3. Co wiemy o właściwościach dotychczasowych i jakie problemy możemy przy okazji rozwiązać?
4. Co trzeba sprawdzić, aby przyjąć rezultat zmiany?
5. Co rzeczywiście potwierdziły sprawdzenia? W przypadku korekty – czy osiągnięto potrzebny efekt i czy nie rozpoznano niepożądanych skutków?
6. Co wynika z ustaleń dla dalszych prac i jak zachowamy potrzebną wiedzę?

Organizacja może stosować te pytania jako część przebiegu typowego zadania, bez tworzenia odrębnej dokumentacji dla każdej czynności.

Przykład krótkiego zapisu przy zmianie komunikatu z odnośnikiem:

| Przed zmianą | Po zmianie | Rozstrzygnięcie |
| --- | --- | --- |
| Zmienia się opis odnośnika prowadzącego do formularza. Istotna jest rozpoznawalność celu, w tym poza otaczającym zdaniem, oraz zgodność adresu z celem. Zmiana jest lokalna; sprawdzono, że odnośnik nie jest elementem wspólnego szablonu. | W wersji treści przygotowanej do publikacji sprawdzono widoczny tekst, dostępną nazwę i prowadzenie do właściwego formularza. Potwierdzono poprawę rozpoznawalności celu w sprawdzonym zakresie. | Przyjęto zmienioną treść w zakresie sprawdzonych właściwości. Wcześniejszy stan i wynik zachowano w zapisie zadania. Nie rozstrzygano o dostępności formularza. |

W przypadku regularnego wykonywania podobnych zmian organizacja może korzystać z uzgodnionych kryteriów i list sprawdzeń odpowiadających typowym skutkom. Jeżeli charakter konkretnej zmiany wykracza poza ten typowy zakres, odpowiednio go rozszerza.

### 8.4. Organizowanie praktyk i rozwijanie zdolności

Organizacja rozpoznaje rodzaje wykonywanych zmian, osoby podejmujące dotyczące ich decyzje, potrzebne źródła wiedzy, możliwości własnego sprawdzania i warunki uzyskania wsparcia.

W małej jednostce może to oznaczać uzgodnienie zasad sprawdzania zmian dokumentów i treści oraz sposobu uzyskiwania pomocy przy zmianach platformy. W większej organizacji – powiązanie analizy zmian z opisami zadań, wspólnymi zestawami sprawdzeń, dokumentacją komponentów i procesami wdrażania.

W pracach powierzanych organizacja uzgadnia dostęp do informacji o planowanych i rzeczywistych zmianach, wersjach, zależnościach oraz wynikach sprawdzeń w czasie potrzebnym do oddziaływania na projekt, wykonanie i akceptację. Uwzględnia potrzebę sprawdzania skuteczności korekt i wpływu na powiązane właściwości. Ocenia przydatność dowodów wykonawcy i uzyskuje potrzebne uzupełnienia zgodnie z Z6.

Brak możliwości samodzielnego przeprowadzenia określonej analizy lub sprawdzenia może wskazywać na potrzebę skorzystania ze wspólnych kompetencji, pomocy administratora platformy, niezależnej osoby badającej albo innego podmiotu. Organizacja nie zastępuje potrzebnego rozpoznania samym zapewnieniem o wykonaniu zmiany.

---

## 9. Przykłady zastosowania

Przykłady mają charakter ilustracyjny. Pokazują sposób rozpoznawania i rozstrzygania wpływu zmian, a nie rzeczywiście wykonane badania ani pełne zestawy wymagań dla danego rodzaju rozwiązania.

### 9.1. Przykład A. Zmiana treści w małej organizacji

Osoba odpowiedzialna za witrynę biblioteki aktualizuje informację o zapisach na zajęcia. Zmiana dotyczy dat, odnośnika do formularza i grafiki z programem zajęć.

W toku przygotowania nowej treści rozpoznaje, że daty są również podane na grafice, a link opisano wcześniej jako „Tutaj”. Przy okazji aktualizacji można usunąć niedostatek polegający na niejednoznacznym opisie odnośnika i zapewnić dostęp do informacji z grafiki w treści tekstowej.

| Zagadnienie | Ilustracyjne rozpoznanie |
| --- | --- |
| Przed zmianą | Istotne są dostęp do aktualnych informacji o terminach, rozpoznawalność celu odnośnika i zgodność tekstu z informacją na grafice. Zmiana nie obejmuje formularza ani wspólnego mechanizmu nawigacji. |
| Oczekiwany efekt | Aktualne informacje w dostępnej postaci; rozpoznawalny cel linku prowadzącego do właściwego formularza; brak sprzeczności między formami przekazu. |
| Sprawdzenie po zmianie | Przegląd treści i jej struktury, sprawdzenie dostępnej informacji o programie zajęć i celu odnośnika w rzeczywistej wersji przygotowanej do udostępnienia. |
| Modelowe ustalenie i rozstrzygnięcie | Potwierdzono rozpoznawalność linku, zgodność informacji o datach i dostęp do informacji z grafiki w tekście. Przyjęto rezultat w tym zakresie. |

Wynik nie potwierdza dostępności formularza docelowego ani wszystkich innych właściwości strony. Nie ma jednak podstaw do planowania pełnego ponownego badania witryny wyłącznie dlatego, że zmieniono tę treść. Jeśli podczas prac ujawni się wpływ na formularz lub inny powiązany przebieg, potrzeba sprawdzenia będzie rozpatrywana odpowiednio do tego wpływu.

Do opisu wykonanej aktualizacji osoba odpowiedzialna dołącza krótki zapis zakresu sprawdzenia. Jeżeli podobne problemy z opisem linków powtarzają się, organizacja wykorzystuje doświadczenie do poprawy wytycznych tworzenia treści.

### 9.2. Przykład B. Aktualizacja platformy publikowania

Przykład nawiązuje do przypadku D w Z4. Organizacja korzysta z gotowej platformy publikowania treści, zarządzanej przez podmiot zewnętrzny. Planowana aktualizacja zmienia wspólną nawigację oraz mechanizm prezentowania treści. Dokumentacja producenta nie rozstrzyga wszystkich właściwości istotnych w lokalnej konfiguracji.

| Zagadnienie | Przykładowe ustalenie i działanie |
| --- | --- |
| Stan przed aktualizacją | Organizacja dysponuje wynikami sprawdzeń obsługi nawigacji i struktury wybranych typów stron oraz wiedzą o istniejących problemach. |
| Przewidywany wpływ | Zmiana wspólnego mechanizmu może wpływać na kolejność i sposób obsługi nawigacji oraz na strukturę różnych typów stron. Wpływ na lokalne konfiguracje jest niepewny. |
| Plan rozpoznania | Sprawdzić dostępne informacje o zmianach, uzyskać dostęp do odpowiedniej wersji testowej, rozpoznać istotne konfiguracje oraz przygotować sprawdzenia nawigacji i reprezentatywnych typów treści. |
| Modelowy wynik po aktualizacji | Obsługa nawigacji działa w sprawdzonym zakresie, ale na jednym typie stron zmienił się sposób programowego określania nagłówków. |
| Rozstrzygnięcie | Rozpoznać zakres zależności od szablonu i przyczynę zmiany struktury. Nie rozszerzać pozytywnego wyniku dotyczącego nawigacji na wszystkie typy stron. Skierować problem do korekty lub uzyskać inne odpowiednie rozstrzygnięcie. |

Jeżeli platformę aktualizuje podmiot zewnętrzny, organizacja rozpoznaje swoje możliwości zmiany konfiguracji, uzyskania poprawy lub wykorzystania innego rozwiązania. Może potrzebować wspólnego wsparcia administratora, kompetentnej osoby badającej albo uzgodnienia z dostawcą.

Jeśli zmiany nie można sprawdzić wcześniej, organizacja planuje ukierunkowane sprawdzenia po jej faktycznym wprowadzeniu. Zachowuje wiedzę o ograniczeniach przedwdrożeniowego rozpoznania i konsekwencjach dla późniejszych decyzji.

### 9.3. Przykład C. Zmiana wspólnego komponentu pola formularza

Przykład rozwija wspólny przypadek K z [Z5, 9.4](./projektowanie-dobor-i-stosowanie-komponentow-wzorcow-i-szablonow.md#94-przykład-d-zmiana-wspólnego-komponentu-i-wpływ-na-kilka-usług) i [Z6, 9.5](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#95-przykład-e-problem-wspólnego-komponentu-w-kilku-usługach). Komponent K-KOMP 1.4 jest używany w usłudze zapisów K-U1 2.0 i usłudze wieloetapowego składania zgłoszeń K-U2 3.0. Pierwsza usługa wykorzystuje wspólną zależność, druga – lokalnie utrzymywaną odmianę. Rozpoznano problem polegający na utracie programowego powiązania pola z potrzebną informacją o błędzie w określonym stanie aktualizacji.

Organizacja kieruje wspólny komponent do korekty. W poniższym zestawieniu identyfikatory Z7-C-ZM01, Z7-C-S01 i Z7-C-R01 są przykładowymi oznaczeniami informacji o tej zmianie, jej sprawdzeniach i rozstrzygnięciu; nie zastępują zapisów z poprzednich załączników.

| Składowa | Ilustracyjny zapis |
| --- | --- |
| M17.1 – Z7-C-ZM01 | Korekta mechanizmu aktualizacji relacji. Przewidywany efekt: zachowanie potrzebnego powiązania w stanie błędu. Możliwy wpływ na inne stany, powiązania instrukcji i mechanizmów komunikowania stanu. Rozpoznano dwa różne sposoby korzystania z komponentu. |
| Plan sprawdzeń | Sprawdzić oczekiwane zachowanie skorygowanego komponentu w istotnych stanach i odmianach, inne właściwości zależne od zmienionego mechanizmu oraz działanie w rzeczywiście zmienionych usługach. |
| M17.2 – Z7-C-S01 | W K-KOMP 1.5 zachowano w sprawdzonym zakresie relacje pola i informacji o błędzie. K-U1 2.1 wykorzystuje K-KOMP 1.5; K-U2 3.0 nadal korzysta z lokalnej odmiany 1.4 i wymaga odrębnej zmiany. |
| M17.3 | Sprawdzenie w K-U1 2.1 potwierdza w przykładzie efekt korekty w badanym stanie oraz zachowanie sprawdzanych relacji z instrukcją. W K-U2 3.0 nie wprowadzono korekty; brak podstaw do potwierdzenia jej efektu. Dla przyszłej wersji K-U2 nie istnieje jeszcze dowód, ponieważ nie została wykonana. |
| Z7-C-R01 | Przyjąć efekt w potwierdzonym zakresie wspólnego zasobu i zaktualizowanego zastosowania. Rozpatrzyć sposób poprawy lokalnej odmiany i uzyskać wynik sprawdzenia rzeczywiście zmienionego rozwiązania. |
| Aktualizacja wiedzy | Utrwalić właściwości poprawionej wersji, wyniki, zakres zastosowań i zadania pozostające do wykonania; przekazać informacje zespołom i osobom wykorzystującym zasób. |

Jeśli w toku sprawdzania drugiej usługi ujawni się dodatkowe nieprawidłowe powiązanie z mechanizmem walidacji formularza, organizacja rozpoznaje także tę przyczynę i nie przypisuje automatycznie całego problemu wspólnemu komponentowi.

### 9.4. Przykład D. Migracja dokumentów lub zmiana sposobu ich przekształcenia

Przykład nawiązuje do przypadku C z Z4 i D z Z6 oraz do zalecenia 24 dotyczącego dostępności podczas migracji, archiwizacji i wycofywania zasobów cyfrowych. Koncentruje się na analizowaniu i sprawdzaniu wpływu zmiany na dostępność, nie zastępując zasad przygotowywania i przeprowadzania migracji. Organizacja przenosi zbiór dokumentów przygotowanych w różnych okresach do nowej platformy, a część materiałów przekształca do nowej postaci. Wcześniejsze wyniki dotyczą wybranych dokumentów; występują różne szablony i sposoby przygotowania treści.

| Przedmiot rozpoznania | Przykładowa praktyka |
| --- | --- |
| Rodzaje zmiany | Rozróżnić przenoszenie niezmienionych plików, modyfikowanie informacji o nich oraz generowanie nowych postaci dokumentów. |
| Wcześniejsze właściwości | Wykorzystać przydatne wyniki dotyczące dokumentów i rozpoznać istniejące bariery oraz istotne braki wiedzy. |
| Przewidywany wpływ | Zmiana formatu lub sposobu generowania może wpływać na strukturę i inne właściwości pliku. Zmiana miejsca publikacji może wpływać na możliwość odnalezienia dokumentu, jego kontekst i cel odnośnika. |
| Plan | Rozpoznać mechanizmy migracji i odmiany dokumentów; sprawdzić reprezentatywne rezultaty dla zmienionych mechanizmów, istotne przypadki i właściwości indywidualne odpowiednio do potrzeb. |
| Możliwość poprawy | Wykorzystać przygotowanie nowych wersji do poprawienia istniejących braków struktury lub przyjęcia lepszego sposobu udostępniania treści, w uzgodnionym zakresie. |
| Wynik | W modelowym przypadku rozpoznano, że dokument źródłowy zachował właściwą strukturę, lecz zastosowany mechanizm eksportu nie zachowuje nagłówków w pliku wynikowym. |

Organizacja koryguje mechanizm generowania lub sposób przygotowania rezultatu, sprawdza poprawę i możliwy wpływ na logiczną kolejność, nawigację oraz inne istotne właściwości zależne od przekształcenia. Rozpoznaje dokumenty wygenerowane przed korektą, których nowy mechanizm automatycznie nie poprawi.

Dla plików rzeczywiście przeniesionych bez zmian wcześniejsze adekwatne wyniki dotyczące właściwości samego pliku mogą pozostać przydatne. Nie wystarczą do rozstrzygania o nowych warunkach jego udostępniania. Wniosek o skuteczności migracji odnosi się do rozpoznanych mechanizmów, typów rezultatów i konkretnych warunków.

### 9.5. Przykład E. Korekta obsługi błędu w formularzu

Przykład rozwija przypadek A z Z4 i Z6. W wersji prototypu A-WYK01 (0.1) wynik A-S01 ujawnił rozbieżność: po nieudanej próbie wysłania formularza nie wykonano przewidzianego w projekcie zachowania fokusu. W decyzji A-R01 określono potrzebę przywrócenia uzgodnionego sposobu działania, dotarcia do pola, jego poprawienia i kontynuowania zadania.

Poniżej wypełniono kartę z sekcji 8.1. Wszystkie daty, środowiska, wersje i wyniki są fikcyjne; pokazują sposób zapisu, nie stanowią realnych dowodów. Właściwości i zadanie A-WYM01, A-P01–A-P04 i A-Z01 opisuje [Z4, 8.1](./przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania.md#81-przykład-a-formularz-z-informacją-o-błędach), a A-S01 i A-S02 – [Z6, 9.1](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#91-przykład-a-formularz-z-informacją-o-błędach--sprawdzenie-projektu-i-wykonania).

#### A. Identyfikacja zmiany i rozpoznawanie przewidywanego wpływu (M17.1)

| Informacja | Modelowy zapis |
| --- | --- |
| Punkt odniesienia | Formularz zapisów biblioteki, A-WYK01 (0.1); A-S01 z 3 grudnia 2026 r. potwierdził rozbieżność A-P03: fokus pozostał na przycisku poza obszarem podsumowania po nieudanym wysłaniu. |
| Zmiana, cel, wariant | A-ZM01: przywrócenie uzgodnionego przenoszenia fokusu na nagłówek podsumowania; wersja planowana 0.2. Nie zmieniać zakresu danych. |
| Przedmiot i moment decyzji | A-R01: zlecić korektę; po wykonaniu sprawdzić efekt i wpływ na inne właściwości przed akceptacją rezultatu. |
| Właściwości i potrzeby | A-P03: dotarcie do informacji i pola, poprawa bez utraty prawidłowych danych. A-P01/A-P02: nazwa, instrukcja i tekst błędu; A-P04: aktualizacja stanu i informacja o powodzeniu. |
| Zależności i przewidywane skutki | Obsługa walidacji, aktualizowanie widoku błędów, odsyłacze do pól, zachowanie danych. Możliwe pogorszenie po kolejnej nieudanej próbie lub po udanym wysłaniu; inne środowiska pozostają nierozpoznane. |
| Znaczenie ryzyka | Brak dotarcia do błędu może uniemożliwić wykonanie zadania. Utrata danych powoduje powtarzanie pracy. |
| Plan sprawdzeń i odpowiedzialność | Osoba techniczna powtarza A-S01 w wersji 0.2, sprawdza następnie poprawę, ponowną walidację, komunikat sukcesu i zachowanie danych. Właściciel rezultatu rozstrzyga w zakresie dowodów, a w razie potrzeby pozyskuje wsparcie do sprawdzeń innych środowisk. |

#### B. Sprawdzanie rzeczywistego wpływu (M17.2)

| Informacja | Modelowy zapis |
| --- | --- |
| Wprowadzona zmiana | A-WYK02 (0.2): wprowadzono przenoszenie fokusu po nieudanym wysłaniu. Nie zmieniono założeń dotyczących danych. |
| Wcześniejsze dowody i aktualność | A-S01 zachowuje znaczenie dla 0.1 i pierwotnego problemu. Nie jest podstawą oceny zachowania 0.2. |
| Wynik A-S02 | 5 grudnia 2026 r., Windows 11 24H2, Firefox 140 ESR, NVDA 2025.3, 1280 × 800 CSS px, ten sam scenariusz i dane co A-S01; fokus dociera do podsumowania, odsyłacz prowadzi do pola, poprawa i ponowienie możliwe, poprawne imię zachowane. |
| Wynik A-S03 – dodatkowy stan | W tym samym środowisku 5 grudnia sprawdzono również drugi nieudany cykl walidacji. W modelowym przypadku po drugim błędzie fokus ponownie dociera do podsumowania, lecz znika dodatkowa informacja instruktażowa przy polu. Stwierdzono rozbieżność A-P01 w tym stanie. Nie badano innych konfiguracji czytnika ani środowisk mobilnych. |
| Rzeczywisty wpływ | Pierwotne zachowanie poprawione w stanie A-S02; dodatkowa rozbieżność A-P01 ujawniona przez A-S03. Brak porównywalnego ustalenia sprzed zmiany dla drugiego cyklu walidacji; nie rozstrzygnięto jeszcze jej przyczyny ani tego, czy powstała wskutek zmiany. Nie ma podstawy do potwierdzenia wszystkich stanów ani całego formularza. |

#### C. Potwierdzanie skuteczności korekty (M17.3)

| Informacja | Modelowy zapis |
| --- | --- |
| Pierwotny problem i kryterium efektu | A-P03/A-S01: odzyskać możliwość dotarcia i korekty bez utraty prawidłowych danych. |
| Podstawa potwierdzenia | A-S02 potwierdza efekt po pierwszej nieudanej próbie w sprawdzonych warunkach. A-S03 wskazuje odrębny problem wymagający korekty przy kolejnym błędzie. |
| Rozstrzygnięcie | A-R02: przyjąć poprawione zachowanie A-P03 w zakresie A-S02; A-R03: właściciel rezultatu kieruje A-P01 do dalszego rozpoznania i korekty. Nie akceptuje jeszcze całego formularza. |
| Dalsze sprawdzenia | Po rozpoznaniu przyczyny przygotować wersję 0.3; powtórzyć A-S02 i A-S03, sprawdzić aktualizację błędu, zachowanie danych, komunikat powodzenia oraz pozostałe potrzebne środowiska. Wyników 0.3 jeszcze nie ma. |

#### D. Aktualizacja i udostępnienie wiedzy

| Informacja | Modelowy zapis |
| --- | --- |
| Powiązane dokumenty | Zadanie A-Z01, opis A-P01–A-P04, rejestr wersji i zapis zmiany A-ZM01. Zaktualizować w istniejącym zadaniu, nie powielać w osobnych kartach. |
| Aktualna wiedza i wyniki historyczne | A-S01 dotyczy 0.1; A-S02 i A-S03 dotyczą 0.2. A-R02 i A-R03 wskazują różny zakres rozstrzygnięć. |
| Otwarte działania i odpowiedzialność | Osoba techniczna rozpoznaje przyczynę zaniku instrukcji i przygotowuje korektę; kompetentna osoba sprawdza nową wersję; właściciel rezultatu rozstrzyga na podstawie dowodów przed akceptacją całego formularza. |
| Udostępnienie | Informacja w istniejącym zadaniu dostępnym dla autora, wykonawcy i osoby rozstrzygającej. Jeżeli przyczynę powiązano ze wspólnym komponentem, informacja trafia także do osoby odpowiedzialnej za zasób (Z5). |

Przykład pokazuje, że stwierdzenie poprawy pierwotnej właściwości nie oznacza jeszcze potwierdzenia skuteczności korekty w całym potrzebnym zakresie. Otwarta sprawa ma właściciela, przedmiot i warunek dalszego rozstrzygnięcia.

---

## 10. Rozpoznawanie skuteczności praktyk

### 10.1. Pytania pomocnicze

Skuteczność praktyk rozpoznaje się po możliwości zachowywania i poprawiania właściwości dostępnościowych podczas zmian oraz reagowania na rzeczywiste niepożądane skutki.

Organizacja może rozpatrywać:

- Czy istotne zmiany są analizowane w czasie przydatnym do decyzji o ich sposobie wykonania?
- Czy rozpoznanie obejmuje właściwości i zależności, a nie tylko bezpośrednio zmieniane miejsca?
- Czy wyniki wcześniejszych sprawdzeń są wykorzystywane na adekwatnych podstawach?
- Czy sprawdzenia po zmianach odpowiadają rzeczywistemu zakresowi wykonania, ryzyku i potrzebie rozstrzygnięcia?
- Czy organizacja potrafi rozpoznać, które skutki były przewidywane, a które ujawniły się dopiero po zmianie?
- Czy korekty są przyjmowane na podstawie potwierdzonych efektów i rozpoznania istotnych skutków ubocznych?
- Czy wiedza o poprawie wspólnego zasobu pozwala rozpoznać efekty w konkretnych zastosowaniach?
- Czy zmiany są wykorzystywane do osiągania i potwierdzania poprawy dostępności?
- Czy uzyskane podczas zmian ustalenia pozostają aktualne i dostępne dla osób prowadzących dalsze prace?
- Czy doświadczenia z niewykrytego wpływu zmian, nieskutecznych korekt i nawrotów problemów są wykorzystywane do doskonalenia praktyk?

Przykładowe dowody skuteczności praktyk obejmują powiązane zapisy analizy zmiany, wyników sprawdzeń przed zmianą i po niej, spodziewanych i rzeczywistych skutków, decyzji, potwierdzonych efektów korekt i zmian praktyk. Przy rozpoznawaniu dojrzałości organizacja uwzględnia wszystkie trzy składowe M17 odpowiednio do zakresu ich zastosowania.

Przydatna może być analiza zmian, których skutki ujawniono dopiero podczas późniejszego użytkowania, oraz przypadków wycofywania nieadekwatnych rozstrzygnięć lub ponownego wykonywania korekt. Wnioski uwzględniają zakres i jakość rozpoznawania problemów. Sam wzrost liczby problemów ujawnionych po zmianach nie przesądza o pogorszeniu praktyk ani o wzroście liczby regresji; może wynikać z rozszerzenia sprawdzeń.

### 10.2. Typowe niedostatki praktyk

| Niedostatek | Konsekwencja | Sposób reagowania |
| --- | --- | --- |
| Analizowanie wpływu rozpoczyna się dopiero po zmianie, choć było możliwe wcześniej. | Trudniej uniknąć utrwalenia barier i odpowiednio przygotować sprawdzenia. | Powiązać rozpoznanie przewidywanego wpływu z decyzjami i planowaniem zmiany. |
| Sprawdza się tylko zmieniony element. | Pomija się skutki dotyczące zależnych funkcji i zastosowań. | Rozpoznawać mechanizmy oddziaływania oraz istotne przebiegi i warianty. |
| Zakres sprawdzeń wynika jedynie z rodzaju zmiany albo stałej listy testów. | Sprawdzenia nie obejmują specyficznych skutków lub są zbędnie powtarzane. | Dobierać zakres do rzeczywistego wpływu, ryzyka i potrzeb decyzji. |
| Zakłada się aktualność wszystkich wyników z wcześniejszej wersji. | Akceptacja opiera się na nierozpoznanych właściwościach aktualnego rezultatu. | Oceniać przydatność dowodów względem zmiany i uzupełniać wiedzę. |
| Każdy problem ujawniony po zmianie uznaje się za regresję. | Nieprawidłowo przypisuje się przyczynę i wybiera sposób korekty. | Rozróżniać problem aktualny, utratę właściwości i jego rozpoznaną przyczynę. |
| Wykonanie korekty utożsamia się z osiągnięciem jej efektu. | Rozpoznana bariera może pozostać. | Sprawdzać efekt wobec pierwotnego problemu oraz właściwości powiązane. |
| Zaktualizowanie zasobu uznaje się za poprawienie wszystkich jego zastosowań. | Bariery mogą pozostawać w starszych wersjach, kopiach i lokalnych odmianach. | Rozpoznawać zasięg rzeczywistej zmiany i potwierdzać efekt w adekwatnym zakresie zastosowań. |
| Wcześniejsze wyniki są zastępowane nowymi bez zachowania powiązań. | Trudno rozpoznać wpływ kolejnej zmiany i podstawy rozstrzygnięć. | Zachowywać wiedzę historyczną i wskazywać aktualną przydatność dowodów. |
| Przy zmianach pomija się znane problemy możliwe do rozwiązania w ramach tych prac. | Tracone są okazje do usunięcia barier i ich przyczyn. | Wykorzystywać wiedzę o stanie do planowania poprawy i odpowiednio rozstrzygać jej zakres. |

---

## 11. Powiązania i przydatne źródła

### 11.1. Współdziałanie załączników

| Materiał | Co wykorzystuje Z7? | Jakiej wiedzy dostarcza Z7? |
| --- | --- | --- |
| [Podstawy koncepcyjne](./podstawy-koncepcyjne-projektowania-i-tworzenia-dostepnych-rozwiazan-cyfrowych.md) | Funkcję analizowania i sprawdzania wpływu zmian w systemowym zapewnianiu dostępności. | Przykłady wykonywania tej funkcji w praktyce. |
| [Macierz dojrzałości praktyk](./macierz-dojrzalosci-praktyk-projektowania-i-tworzenia-dostepnych-rozwiazan-cyfrowych.md) | Obszary rozpoznawania i rozwijania zdolności, w tym trzy składowe M17. | Dowody działania oraz informacje o skuteczności i niedostatkach praktyk. |
| [Z1. Organizowanie prac nad dostępnymi rozwiązaniami cyfrowymi](./organizowanie-prac-nad-dostepnymi-rozwiazaniami-cyfrowymi.md) | Warunki działania, planowanie, odpowiedzialność, współpracę i dokumentowanie. | Potrzeby organizacyjne ujawnione przy zmianach i doświadczenia przydatne w doskonaleniu praktyk. |
| [Z2. Rozpoznawanie potrzeb użytkowników i wykorzystywanie wyników badań w projektowaniu](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md) | Wiedzę o potrzebach, zadaniach, kontekście i skutkach istniejących barier. | Informacje o wpływie zmiany na korzystanie i potrzebach uzupełniających badań. |
| [Z3. Rozpatrywanie i podejmowanie decyzji funkcjonalnych, projektowych i technicznych](./rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych.md) | Wymagania i podstawy wyboru rozwiązań oraz rozpoznane ograniczenia. | Informacje o wpływie planowanej zmiany oraz potrzebach ponownego rozpatrzenia przyjętych rozwiązań. |
| [Z4. Przekładanie wymagań dostępności na projekt i wykonanie rozwiązania](./przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania.md) | Informacje o właściwościach oczekiwanych i rzeczywiście wykonanych. | Ustalenia dotyczące właściwości do zachowania i ukształtowania oraz skutków wykonanej zmiany. |
| [Z5. Projektowanie, dobór i stosowanie komponentów, wzorców i szablonów](./projektowanie-dobor-i-stosowanie-komponentow-wzorcow-i-szablonow.md) | Właściwości, wersje, zakres przydatności i zależności wspólnych zasobów. | Wiedzę o skutkach zmian zasobów i ich zastosowań oraz potrzebach korekty i aktualizacji. |
| [Z6. Sprawdzanie i akceptowanie rezultatów prac](./sprawdzanie-i-akceptowanie-rezultatow-prac.md) | Metodę rozpoznawania potrzeb sprawdzeń, ocenę dowodów, rozpoznanie przyczyn i zasady rozstrzygania o rezultatach. | Przewidywany zakres wpływu, pytania i zakres sprawdzeń po zmianie, wnioski o jej rzeczywistych skutkach i efektach korekt. |

Granice między materiałami dotyczą funkcji praktyk. Organizacja może wykorzystywać jedną analizę, jedno sprawdzenie lub ten sam zapis w odniesieniu do różnych potrzeb. Nie powtarza przydatnych czynności wyłącznie z powodu rozdzielenia ich funkcji w materiałach pomocniczych.

### 11.2. Powiązania z innymi zaleceniami

- Zalecenie dotyczące **zapewniania dostępności cyfrowej rozwiązań cyfrowych w cyklu życia** wspiera zachowanie ciągłości wymagań, wiedzy, decyzji i zobowiązań. Z7 dostarcza do tej funkcji wiedzy powstającej przy projektowaniu i wykonywaniu zmian.
- Zalecenia dotyczące **obserwowania i oceniania stanu dostępności i zgodności** wspierają rozpoznawanie i aktualizowanie wiedzy o stanie rozwiązania. Z7 wykorzystuje tę wiedzę i dostarcza nowych wyników, także dotyczących pogorszenia lub poprawy określonych właściwości.
- Zalecenia dotyczące **zapewniania zdolności do badania dostępności cyfrowej** wspierają możliwości uzyskiwania wiarygodnych ustaleń w potrzebnym czasie. Z7 określa potrzeby wiedzy dotyczące wpływu zmian, nie zastępuje metodyki badawczej ani rozwoju zdolności.
- Zalecenia dotyczące **rozwiązywania problemów dostępności cyfrowej** wspierają zarządzanie problemami niezależnie od źródła ich rozpoznania. Z7 dotyczy analizy i sprawdzania wpływu prac korekcyjnych, w tym potwierdzania ich rzeczywistych efektów.
- Zalecenia dotyczące **organizacji tworzenia i publikowania treści cyfrowych oraz standardów tworzenia i publikacji** wspierają wykonywanie zmian treści w sposób zapewniający dostępność.
- Zalecenia dotyczące **zaopatrzenia i odbioru rozwiązań** wspierają zapewnienie odpowiednich wymagań, warunków współpracy i dowodów w pracach powierzanych. Z7 dostarcza podstaw określania, jakich informacji i sprawdzeń potrzeba w związku ze zmianą.

### 11.3. Przydatne źródła metodyczne

Organizacja wykorzystuje odpowiednie dla przedmiotu zmiany źródła wymagań, metody i testy, w tym Bibliotekę testów oraz opracowania metodyczne Sieci Dostępności Cyfrowej. Przydatne punkty odniesienia stanowią także:

- W3C WAI, [Planning and Managing Web Accessibility](https://www.w3.org/WAI/planning-and-managing/) – praktyki włączania dostępności do planowania, realizacji i dalszego rozwijania prac.
- W3C WAI, [Sustain](https://www.w3.org/WAI/planning-and-managing/sustain/) – wskazówki dotyczące obserwowania zmian w witrynach, rozpoznawania problemów i wykorzystywania okazji do poprawy dostępności.
- W3C WAI, [WCAG Evaluation Methodology (WCAG-EM) – Overview](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/) – pomoc w rozpoznawaniu zakresu i granic ocen zgodności cyfrowych produktów.

Przywołane źródła wspierają dobór i wykorzystywanie metod oraz organizację praktyk. Nie ustanawiają obowiązku przeprowadzania pełnej oceny zgodności po każdej zmianie. Wskazówki dotyczące witryn wykorzystuje się do innych rodzajów rozwiązań po rozpoznaniu ich przydatności.

---

**Nota redakcyjna**: Załącznik Z7 opracowany ze wsparciem sztucznej inteligencji przeznaczony do uzgodnienia z autorami i kontroli publikacyjnej. Przykłady zmian, sprawdzeń, dowodów i rozstrzygnięć mają charakter ilustracyjny.
