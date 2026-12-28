---
id: projektowanie-dobor-i-stosowanie-komponentow-wzorcow-i-szablonow
title: Projektowanie, dobór i stosowanie komponentów, wzorców i szablonów
description: Przewodnik tworzenia, doboru, sprawdzania, stosowania i aktualizowania zasobów wielokrotnego wykorzystania w celu kształtowania dostępnych, spójnych i przewidywalnych rozwiązań cyfrowych.
sidebar_label: Komponenty, wzorce i szablony
sidebar_position: 6
tags: [cykl życia rozwiązania cyfrowego, dostępność cyfrowa, projektowanie, tworzenie, rozwijanie, zarządzanie jakością]
opracowanie: Stefan Wajda
data_zgloszenia: 22 grudnia 2026 r.
ostatnia_aktualizacja: 22 grudnia 2026 r.
wersja_robocza: true
---

## 1. Cel i przeznaczenie materiału

Materiał stanowi załącznik Z5 do zalecenia 19 Sieci Dostępności Cyfrowej „Projektowanie i tworzenie dostępnych rozwiązań cyfrowych”.

Jego celem jest pomoc organizacji w projektowaniu, pozyskiwaniu, dobieraniu, stosowaniu i rozwijaniu przydatnych zasobów wielokrotnego wykorzystania, które sprzyjają zapewnianiu dostępności cyfrowej, spójności i przewidywalności tworzonych rozwiązań, a także w zapobieganiu powielaniu barier przez takie zasoby lub nieprawidłowe sposoby ich użycia.

Wielokrotne wykorzystanie dobrze przygotowanego zasobu pozwala unikać powtarzania decyzji i prac, korzystać z uzyskanej wcześniej wiedzy oraz utrwalać sprawdzone sposoby zapewniania dostępności. Wielokrotne wykorzystanie zasobu zawierającego barierę może natomiast utrwalać problem w wielu treściach, funkcjach, usługach lub jednostkach organizacyjnych.

### 1.1. Kiedy korzystać z materiału

Przewodnik jest przydatny, gdy organizacja:

- przygotowuje lub dobiera szablon dokumentu, treści, strony, formularza lub innego rozwiązania;
- rozpoznaje potrzebę stosowania wspólnego komponentu, wzorca projektowego lub sposobu realizacji zadania użytkownika;
- rozpatruje możliwość wykorzystania zasobu dostępnego w organizacji, jednostce współpracującej, systemie projektowym, gotowej platformie lub zewnętrznej bibliotece;
- potrzebuje zapewnić określone właściwości, opisać warunki użycia albo sprawdzić przydatność zasobu przed jego przyjęciem;
- dostosowuje istniejący zasób, łączy go z innymi elementami lub wykorzystuje przy tworzeniu i przekształcaniu treści;
- rozpoznaje, że wspólny zasób lub sposób jego stosowania jest źródłem powtarzających się problemów;
- aktualizuje zasób lub potrzebuje uzyskać jego poprawę i udostępnić aktualną wiedzę osobom korzystającym z niego.

Materiał dotyczy zarówno niewielkiej organizacji korzystającej z kilku wspólnych szablonów, jak i organizacji wykorzystującej rozbudowany system projektowy lub współdzielącej komponenty i wzorce pomiędzy wieloma jednostkami czy usługami.

### 1.2. Oczekiwany rezultat

Po skorzystaniu z przewodnika organizacja potrafi:

- rozpoznać, kiedy skorzystać z istniejącego zasobu, a kiedy opracować lub dostosować rozwiązanie;
- określić oczekiwane właściwości zasobu i sprawdzić je przed przyjęciem go do użycia;
- rozpoznać zakres zastosowań, warunki poprawnego użycia, ograniczenia i podstawy wiedzy o zasobie;
- zapewnić osobom stosującym zasób potrzebne informacje;
- prawidłowo stosować, dostosowywać i łączyć zasoby oraz sprawdzać właściwości rzeczywiście powstałych rezultatów;
- aktualizować zasoby i wiedzę o nich, reagować na ujawniane problemy oraz wykorzystywać doświadczenia z ich stosowania;
- zapobiegać powielaniu barier i upowszechniać sprawdzone rozwiązania.

Materiał nie jest katalogiem komponentów ani biblioteką technik dostępności. Nie ustanawia obligatoryjnego systemu projektowego lub systemu zarządzania zasobami, nie zastępuje wymagań technicznych ani metodyki oceny zgodności. Koncentruje się na właściwościach zasobów wpływających na projekt i wykonanie oraz na sposobach zapewniania ich przydatności w konkretnym użyciu.

---

## 2. Zasoby wielokrotnego wykorzystania w zapewnianiu dostępności

### 2.1. Rodzaje zasobów i ich znaczenie

W materiale określenie „zasób” oznacza element lub ustalenie projektowe przeznaczone do ponownego wykorzystania przy tworzeniu rozwiązań cyfrowych. Zasób może być gotowym elementem używanym w rozwiązaniu albo podstawą, na której opracowuje się konkretne rozwiązania.

| Rodzaj zasobu | Przykładowe przeznaczenie | Znaczenie dla dostępności |
| --- | --- | --- |
| Komponent | Wielokrotnie wykorzystywany element treści lub interfejsu, np. pole formularza, przycisk, komunikat, menu lub element prezentowania danych. | Utrwala określone właściwości struktury, semantyki, prezentacji, interakcji i obsługi. |
| Wzorzec | Opis lub przykładowa realizacja powtarzalnego problemu projektowego, np. informowania o błędach, przebiegu zapisów albo nawigowania po treści. | Utrwala rozwiązania funkcjonalne i projektowe, także dotyczące współdziałania kilku elementów i sposobów korzystania. |
| Szablon | Punkt wyjścia do tworzenia dokumentu, strony, prezentacji, formularza lub innego rodzaju treści i rozwiązania. | Określa część struktury, wyglądu i właściwości oraz sposób uzupełniania treści przez osobę wykonującą pracę. |
| Wspólne ustalenia projektowe | Zasady prezentacji, zestawy kolorów i typografii, sposób nazywania elementów, reguły organizowania informacji lub zachowania interfejsu. | Wspierają spójność i przewidywalność korzystania oraz ograniczają ryzyko nieprawidłowych decyzji w kolejnych pracach. |
| Biblioteka lub system projektowy | Zestaw powiązanych zasobów wraz z dokumentacją, instrukcjami i sposobem ich rozwijania. | Umożliwia wspólne korzystanie z przyjętych rozwiązań i wiedzy, a jednocześnie zwiększa zasięg skutków ich jakości oraz zmian. |

Rozróżnienie jest funkcjonalne. Ten sam zasób w różnych organizacjach może być nazywany komponentem, wzorcem lub szablonem. Istotne jest to, jak wpływa na projekt, jakie właściwości zapewnia, jakie decyzje pozostawia osobie stosującej i jakie warunki są potrzebne do prawidłowego wykorzystania.

Zasoby własne, wspólne i zewnętrzne mogą służyć tej samej funkcji. Organizacja nie musi tworzyć własnej biblioteki ani systemu projektowego, jeżeli może uzyskać odpowiednie zasoby i wiedzę z innego źródła.

Narzędzia służące wykonywaniu prac, instrukcje i narzędzia badawcze są także zasobami organizacji. Z5 dotyczy przede wszystkim tych zasobów, które bezpośrednio kształtują właściwości tworzonego rozwiązania. Ogólne zapewnianie środowiska pracy, kompetencji i wsparcia rozwija Z1.

### 2.2. Mechanizm działania i granice ponownego wykorzystania

Wielokrotne wykorzystanie zasobów pozwala:

- korzystać ze sprawdzonych właściwości oraz wiedzy o sposobach ich zapewniania;
- ograniczać rozbieżności w rozwiązaniach podobnych funkcji i zadań;
- zapewniać przewidywalność interakcji, struktury informacji i prezentacji;
- ograniczać powielanie prac projektowych, wykonawczych oraz badawczych;
- rozwiązywać powtarzające się problemy u źródła, zamiast wykonywać liczne odrębne korekty;
- ułatwiać wykonywanie prac osobom o różnym zakresie kompetencji.

Mechanizm ten działa, gdy zasób jest odpowiedni do potrzeb i wymagań, ma rozpoznane właściwości, jest prawidłowo stosowany oraz zachowuje przydatność w toku zmian. W przeciwnym razie wspólne rozwiązanie może zwiększać skalę i trwałość problemu.

Organizacja rozróżnia trzy przedmioty rozpoznania:

| Przedmiot | Pytanie przykładowe |
| --- | --- |
| Właściwości zasobu | Czy komponent pola formularza zapewnia przewidziane mechanizmy udostępniania etykiety, instrukcji i informacji o błędzie? |
| Warunki prawidłowego zastosowania | Czy osoba tworząca formularz ma wprowadzić odpowiednią treść etykiety, zapewnić unikatowe identyfikatory, ustalić mechanizm walidacji i sposób obsługi błędów? |
| Właściwości rzeczywistego rezultatu | Czy w konkretnym formularzu użytkownik rozpoznaje pole, wymagane dane i ewentualny błąd oraz może skutecznie kontynuować zadanie? |

Ustalenie o zasobie nie rozstrzyga automatycznie o właściwościach rezultatu. Nie oznacza to jednak konieczności ponownego przeprowadzania wszystkich badań samego zasobu przy każdym użyciu. Organizacja wykorzystuje adekwatne wyniki wcześniejszych sprawdzeń i uzupełnia je w zakresie potrzebnym do rozpoznania rzeczywistego zastosowania oraz właściwości powstałego rozwiązania.

### 2.3. Podstawowy sposób działania

Organizacja:

1. Rozpoznaje powtarzalne potrzeby oraz istniejące zasoby.
2. Określa wymagania, oczekiwane właściwości i przewidywane zastosowania.
3. Dobiera, projektuje lub dostosowuje zasób, uzyskuje przydatną wiedzę o jego właściwościach i sprawdza jego przydatność przed przyjęciem do użycia.
4. Określa i udostępnia warunki prawidłowego zastosowania, dostosowania i łączenia.
5. Stosuje zasób i sprawdza dostępność w konkretnym użyciu, uwzględniając powiązane elementy i zadania.
6. Zachowuje i aktualizuje wiedzę o zasobie, jego wersji, zastosowaniach, ograniczeniach i zmianach.
7. Wykorzystuje doświadczenia w doskonaleniu zasobu i sposobów jego stosowania, zapobiegając powielaniu problemów.

Działania nie stanowią obowiązkowych, jednokrotnie wykonywanych etapów. W toku tworzenia zasobu można rozpoznać potrzebę zmiany jego zakresu. Wynik sprawdzenia konkretnego zastosowania może prowadzić do zmiany warunków użycia lub poprawy samego zasobu. Rozpoznanie nowego kontekstu może wymagać ponownej oceny przydatności.

### 2.4. Uproszczony sposób działania

W niewielkiej organizacji lub prostych pracach wystarczyć mogą odpowiedzi na kilka pytań, utrwalone np. w krótkim opisie szablonu lub wspólnym materiale roboczym:

1. Jakie powtarzalne zadanie lub potrzeba uzasadniają użycie zasobu?
2. Czy istnieje przydatny, sprawdzony zasób, czy trzeba go dostosować lub przygotować?
3. Co wiemy o jego właściwościach i ograniczeniach oraz jak to ustalono?
4. Jak zasób stosować, czym go uzupełniać i czego nie zmieniać bez dodatkowego rozpoznania?
5. Co sprawdzić w rzeczywistym rezultacie?
6. Gdzie znaleźć właściwy zasób i aktualne wskazówki? Co zrobić w razie problemu lub zmiany?

Proporcjonalność dotyczy sposobu organizowania, dokumentowania i sprawdzania. Współdzielony komponent wykorzystywany w wielu ważnych usługach może wymagać bardziej rozbudowanych praktyk niż szablon kilku ogłoszeń, także gdy jest zarządzany przez niewielki zespół.

---

## 3. Rozpoznawanie potrzeby i dobór sposobu pozyskania zasobu

### 3.1. Rozpoznawanie powtarzalnych potrzeb

Organizacja identyfikuje takie rodzaje prac, funkcji lub treści, w których wspólny zasób może ułatwiać osiąganie oczekiwanych właściwości, np.:

- przygotowywanie podobnych dokumentów, ogłoszeń, formularzy i prezentacji;
- stosowanie podobnych elementów nawigacyjnych, elementów interaktywnych, komunikatów i informacji zwrotnej;
- projektowanie przebiegów zadań opartych na podobnych potrzebach użytkowników;
- generowanie treści lub dokumentów z powtarzalnych danych;
- wykonywanie prac przez wiele osób, jednostek lub dostawców, gdy różne sposoby realizacji tego samego zagadnienia powodują niespójność albo powtarzanie problemów.

Nie chodzi o standaryzowanie wszystkich projektów ani wymuszanie jednolitej formy na rozwiązaniach o różnych celach. Organizacja rozpoznaje, które potrzeby są wspólne, a które wymagają odrębnego podejścia. Ujawniona różnica w zadaniu użytkownika może uzasadniać wariant zasobu albo wykorzystanie innego rozwiązania.

Przydatna wiedza o zasobie powstaje również w pracach dotyczących istniejących rozwiązań. Rozpoznana wcześniej bariera, wynik sprawdzenia, doświadczenie użytkownika lub skuteczna korekta mogą wskazywać potrzebę opracowania, poprawienia lub upowszechnienia wspólnego zasobu.

### 3.2. Rozpatrywanie możliwości

| Możliwość | Kiedy jest przydatna? | Co trzeba rozpoznać? |
| --- | --- | --- |
| Wykorzystanie istniejącego zasobu własnego | Rozwiązuje podobny problem i jest dostępny w organizacji. | Aktualność, właściwości, warunki użycia, zakres zastosowań i możliwość zachowania wiedzy. |
| Wykorzystanie zasobu wspólnego | Inna jednostka, podmiot lub wspólnota praktyków utrzymuje przydatne rozwiązanie. | Przydatność do własnych potrzeb, zakres dozwolonego dostosowania, odpowiedzialność za zasób, sposób pozyskiwania aktualizacji i wsparcia. |
| Wykorzystanie zasobu zewnętrznego | Istniejąca biblioteka, gotowy produkt, system projektowy lub materiał techniczny odpowiada potrzebie. | Rzeczywiste właściwości i zakres dowodów, zależności technologiczne, warunki użycia, ograniczenia, aktualność, możliwość dostosowania i uzyskania poprawy. |
| Dostosowanie istniejącego zasobu | Zasób wykazuje przydatne właściwości, lecz wymaga dopasowania do określonego kontekstu. | Czy zmiana jest możliwa i nie naruszy istotnych właściwości; zakres nowych sprawdzeń, możliwość utrzymywania dostosowania po aktualizacjach. |
| Opracowanie zasobu własnego lub wspólnego | Nie znaleziono odpowiedniego zasobu lub powtarzalna potrzeba uzasadnia opracowanie rozwiązania. | Oczekiwane właściwości, kompetencje, potrzebne badania i sprawdzenia, odpowiedzialność za aktualność i udostępnianie. |
| Rozwiązanie jednorazowe | Potrzeba jest nietypowa, a tworzenie odrębnego zasobu wielokrotnego wykorzystania nie przynosi rozpoznanej korzyści. | Wymagania i dostępność konkretnego rozwiązania; możliwość uzyskania przydatnej wiedzy do późniejszego ponownego wykorzystania. |

Wybór nie opiera się wyłącznie na koszcie początkowym ani źródle pochodzenia zasobu. Korzystanie z istniejącego zasobu może ograniczać nakłady, lecz wymaga rozpoznania jego przydatności i zależności. Opracowanie własnego rozwiązania może zapewniać większy wpływ na jego właściwości, ale wymaga kompetencji i możliwości utrzymywania go w przyszłości.

Szczegółowe rozpatrywanie decyzji funkcjonalnych, projektowych i technicznych wspiera Z3. Z5 konkretyzuje przedmiot takiego wyboru w odniesieniu do zasobu przeznaczonego do wielokrotnego wykorzystania.

### 3.3. Pytania pomocne w wyborze zasobu

- Jaki problem użytkownika lub twórcy rozwiązania rozwiązuje zasób? Czy odpowiada rzeczywistym potrzebom?
- Czy pokrywa się zakres funkcji i warunki przewidywanego użycia z przeznaczeniem zasobu?
- Czy można osiągnąć mające zastosowanie wymagania dostępności bez uzależniania się od nierozpoznanych właściwości, ograniczeń lub warunków?
- Jaką wiedzę o właściwościach, przydatności i warunkach użycia już posiadamy?
- Jakie części zasobu trzeba będzie dostosowywać lub uzupełniać w kolejnych pracach?
- Czy osoby projektujące i wykonujące prace mają potrzebne informacje, narzędzia i kompetencje?
- Czy zasób można uzyskać i stosować w potrzebnym czasie, w odpowiedniej wersji i konfiguracji?
- Czy istnieje możliwość uzyskania aktualizacji, korekty, niezbędnego wsparcia lub zastąpienia zasobu?
- Jakie byłyby skutki powielenia bariery albo niekontrolowanej zmiany w przewidywanych zastosowaniach?

Jeżeli brakuje wiedzy potrzebnej do wyboru, organizacja uzyskuje ją w odpowiednim czasie, wykonując potrzebne sprawdzenie lub rozpoznając warunki realizacji. Nie przyjmuje do stosowania zasobu wyłącznie na podstawie atrakcyjności wyglądu, popularności, deklaracji dostawcy albo wcześniejszego korzystania z niego w innej sytuacji.

---

## 4. Projektowanie zasobów wielokrotnego wykorzystania

### 4.1. Cel, zakres i przewidywane zastosowania

Projektowanie komponentu, wzorca lub szablonu rozpoczyna się od rozpoznania powtarzalnego problemu, nie od samego opracowania elementu graficznego czy technicznego.

Organizacja ustala stosownie do potrzeb:

- cele i zadania użytkowników, którym ma służyć zasób;
- przewidywane rodzaje rozwiązań, funkcji lub treści oraz warunki korzystania;
- wymagania dostępności i oczekiwane właściwości w tym zakresie;
- właściwości, które mają być zapewnione przez sam zasób;
- właściwości zależne od jego konfiguracji, wprowadzanych treści, współdziałania z innymi elementami albo decyzji projektowych;
- dopuszczalne warianty, parametry i sposób dostosowywania;
- warunki, w których zasób nie jest przydatny lub nie został dostatecznie rozpoznany;
- potrzebne badania i sprawdzenia.

Rozpoznawanie potrzeb użytkowników i wykorzystywanie badań do projektowania wspiera Z2. Projektowanie zasobu może korzystać z badań kilku rozwiązań, doświadczeń osób wykonujących prace i wyników sprawdzeń konkretnych zastosowań. Organizacja ocenia przydatność tych ustaleń dla przewidywanego zakresu użycia. Jeżeli zasób ma być używany w wielu kontekstach, nie ogranicza jego rozpoznania do jednego, przypadkowego zastosowania.

### 4.2. Właściwości określane podczas projektowania

| Obszar | Przykładowe zagadnienia |
| --- | --- |
| Funkcja i przeznaczenie | Znaczenie elementu, zadanie użytkownika, sytuacje odpowiednie i nieodpowiednie do użycia zasobu. |
| Treść i struktura | Rozpoznawalność znaczenia informacji, semantyka, relacje, hierarchia, sposób opisywania elementów i uzupełniania treści. |
| Prezentacja | Czytelność, kontrast, spójność oznaczeń, zachowanie przy zmianach rozmiaru tekstu i warunków prezentacji, unikanie przekazywania istotnych informacji wyłącznie jedną cechą wizualną. |
| Interakcja | Sposoby obsługi w przewidywanych kontekstach, zachowanie przy różnych metodach wprowadzania danych, nawigacja, fokus i przejścia. |
| Stany i informacje zwrotne | Właściwości w stanie początkowym, podczas działania, w stanie błędu, po zmianie wartości, podczas oczekiwania albo po zakończeniu zadania. |
| Współpraca z technologiami wspomagającymi | Możliwość rozpoznawania nazw, ról, właściwości, stanów, relacji i zmian odpowiednio do technologii oraz funkcji zasobu. |
| Kompozycja | Zachowanie w strukturze złożonej, przy wielokrotnym użyciu na tej samej stronie, w różnych etapach zadania lub w różnych układach treści. |
| Ograniczenia i zmienność | Parametry konfiguracyjne, zależności technologiczne, dopuszczalne modyfikacje, warunki brzegowe i znane ograniczenia. |
| Sprawdzanie | Kryteria i warunki potwierdzania właściwości samego zasobu oraz zagadnienia wymagające sprawdzenia w konkretnym zastosowaniu. |

Właściwości dobiera się odpowiednio do rodzaju zasobu. Przykładowo wzorzec przebiegu zadania wymaga opisu wejścia, etapów, reakcji na błędy i zakończenia, natomiast szablon dokumentu – struktury, mechanizmów uzupełniania treści, zasad prezentacji oraz warunków zachowania właściwości w przewidywanym formacie wynikowym.

Odwołania do wymagań i technik ustala się odpowiednio do technologii, zgodnie z Z3. Sposoby przekładania ich na oczekiwane właściwości, adnotacje projektowe i informacje wykonawcze rozwija Z4.

### 4.3. Projektowanie z myślą o prawidłowym stosowaniu

Zasób sprzyja prawidłowemu wykonaniu, gdy jego konstrukcja i dokumentacja ułatwiają osobie stosującej zasób uzyskanie oczekiwanych właściwości.

Organizacja rozpatruje możliwości:

- zapewniania właściwości bez konieczności wykonywania przez użytkownika zasobu zbędnych czynności, np. automatycznego tworzenia poprawnych powiązań etykiety z polem;
- stosowania przydatnych ustawień domyślnych i unikania nieuzasadnionych konfiguracji mogących powodować bariery;
- rozróżniania ustawień, które są potrzebne w określonym przypadku, i właściwości wynikających z projektu zasobu;
- udostępniania zrozumiałych wskazówek i przykładów uzupełnienia treści, parametrów lub zachowania;
- rozpoznawania i sygnalizowania nieprawidłowego zastosowania, jeżeli pozwala na to sposób wykonania zasobu lub narzędzie;
- umożliwiania dostosowania zasobu do różnorodnych potrzeb, z zachowaniem istotnych właściwości;
- wykorzystania mechanizmów właściwych technologii i przewidywalnych sposobów korzystania zamiast niepotrzebnego tworzenia złożonych zastępników.

Przykładowo komponent pola formularza może wymagać wprowadzenia etykiety i automatycznie tworzyć odpowiednie powiązanie. Szablon dokumentu może dostarczać właściwych stylów i instrukcji stosowania ich do rzeczywistej struktury treści. Wzorzec komunikatu może określać przeznaczenie, sposób formułowania treści i jego użycie w określonych stanach zadania.

Zapewnienie mechanizmu nie zastępuje wiedzy i decyzji potrzebnej w konkretnym kontekście. Szablon nie ustala rzeczywistego sensu nagłówka, a komponent nie jest sam w stanie zagwarantować, że przekazana mu etykieta będzie zrozumiała i właściwa dla zadania.

### 4.4. Prace projektowe i sprawdzenia przed przyjęciem zasobu

Organizacja stosownie do znaczenia i zakresu użycia:

1. Opracowuje opis oczekiwanych właściwości oraz sposobów i warunków zastosowania.
2. Przygotowuje projekt, prototyp lub pierwszą wersję zasobu, w tym reprezentatywne przykłady użycia.
3. Sprawdza właściwości zasobu i jego zachowanie w przewidzianych wariantach, stanach i przykładowych złożeniach.
4. Rozpoznaje trudności osób korzystających z rezultatów oraz osób stosujących zasób, odpowiednio do potrzeb projektowania.
5. Koryguje rozpoznane nieprawidłowości zasobu lub jego dokumentacji i potwierdza skuteczność korekt.
6. Udostępnia przyjętą wersję z przydatnym opisem warunków użycia, podstawą rozpoznania i informacją o ograniczeniach.

Przygotowanie reprezentatywnych przykładów nie oznacza konieczności odtwarzania wszystkich przyszłych zastosowań. Organizacja dobiera przykłady tak, aby można było uzyskać wiedzę o właściwościach zasobu, zależnościach i możliwych ryzykach. Jeżeli określonych właściwości nie można sprawdzić w izolacji, rozpoznaje to i wskazuje potrzebę sprawdzenia w odpowiednich zastosowaniach.

Udostępnienie zasobu do prób projektowych nie jest równoznaczne z przyjęciem go do zwykłego stosowania w rozwiązaniach udostępnianych użytkownikom. Organizacja odróżnia zasób eksperymentalny lub rozwijany od wersji, której przydatność do określonych zastosowań została odpowiednio rozpoznana.

---

## 5. Sprawdzanie jakości i przydatności zasobu przed przyjęciem

### 5.1. Rozpoznawanie właściwości i przydatności

Te same funkcje sprawdzania dotyczą zasobów własnych, wspólnych i zewnętrznych. Organizacja może wykorzystywać przydatne dowody uzyskane przez twórcę zasobu, dostawcę lub inny podmiot; nie oznacza to potrzeby samodzielnego powtarzania każdego sprawdzenia.

Rozpoznaje między innymi:

| Obszar | Pytania do rozpoznania |
| --- | --- |
| Identyfikacja | Jaki zasób, wersję, odmianę, konfigurację i źródło rozpatrujemy? |
| Przeznaczenie | Jakie potrzeby, zadania i warunki korzystania zasób wspiera? Czy odpowiada przewidywanym zastosowaniom? |
| Oczekiwane właściwości | Jakie wymagania i właściwości związane z dostępnością są istotne w rozpatrywanym zakresie? |
| Stany i warianty | Jakie odmiany, ustawienia, stany, interakcje i warunki użycia są dostępne? Które zostały rozpoznane lub sprawdzone? |
| Zależności | Jakie narzędzia, technologie, biblioteki, wersje, środowiska lub inne elementy są potrzebne? |
| Właściwości zależne od zastosowania | Co zależy od przekazanej treści, konfiguracji, integracji lub zachowania osoby stosującej zasób? |
| Podstawa wiedzy | Jakie wyniki sprawdzeń, ustalenia badań, dokumentację lub inne dowody można wykorzystać? Czy odnoszą się do przedmiotu wyboru? |
| Ograniczenia i niepewność | Jakie bariery, braki dowodowe, nieobsługiwane zastosowania i ograniczenia rozpoznano? |
| Możliwość dostosowania i utrzymywania | Czy można zapewnić brakującą właściwość, skorzystać ze wsparcia lub uzyskać zmianę? Jak utrzymać przydatność zasobu? |

Rozpoznawanie zasobu różni się od sprawdzania pojedynczego rezultatu prac. Obejmuje także przydatność do wielokrotnego użycia, warunki stosowania przez różne osoby oraz możliwe skutki powielania bariery.

### 5.2. Ocena przydatności dowodów

Ogólne zasady oceny dowodów i granic wnioskowania opisuje [Z6, 5.3](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#53-ocena-przydatności-i-ponowne-wykorzystywanie-wcześniejszych-dowodów). Poniższe zestawienie dotyczy specyfiki zasobów wielokrotnego wykorzystania, nie ustanawia odrębnej metody oceny.

| Rodzaj informacji lub dowodu | Możliwe wykorzystanie | Granice wniosku |
| --- | --- | --- |
| Dokumentacja i instrukcje stosowania | Rozpoznanie przeznaczenia, właściwości, parametrów, mechanizmów i ograniczeń zasobu. | Opis możliwości nie potwierdza prawidłowego działania wszystkich wariantów. |
| Deklaracja lub raport o zgodności | Rozpoznanie zakresu deklarowanych i ewentualnie sprawdzonych właściwości oraz zgłoszonych ograniczeń. | Wymaga ustalenia przedmiotu, zakresu, wersji, podstawy i aktualności. Nie rozstrzyga o dowolnych przyszłych zastosowaniach. |
| Wyniki sprawdzeń samego zasobu | Potwierdzenie określonych właściwości w wersji, wariancie i warunkach, które objęto badaniem. | Nie dotyczą automatycznie innych wersji, konfiguracji, środowisk, treści lub interakcji w całym zadaniu. |
| Przykładowe realizacje i wcześniejsze doświadczenia | Rozpoznanie możliwości użycia i uprzednio występujących problemów. | Trzeba ocenić podobieństwo zastosowań, warunków i właściwości. |
| Próba techniczna lub reprezentatywne zastosowanie | Uzupełnienie wiedzy o określonym mechanizmie, dostosowaniu lub współdziałaniu z innymi elementami. | Nie zastępuje późniejszego sprawdzenia rzeczywistego rezultatu. |
| Ustalenia badań z użytkownikami | Rozpoznanie przydatności wzorca i doświadczeń w określonych zadaniach i warunkach korzystania. | Zakres wniosku zależy od pytań badawczych, uczestników, kontekstów i właściwości przedmiotu badania. |

Podejmując decyzję na podstawie wcześniejszych dowodów, organizacja identyfikuje wersję zasobu, zakres rozpoznania, istotne warunki i ograniczenia. Nie sprowadza oceny przydatności do daty raportu, nazwy producenta, wskaźnika testów automatycznych lub ogólnego oznaczenia „dostępny”.

Przydatna praktyka udostępniania wyników sprawdzeń komponentu wraz z zagadnieniami pozostawionymi osobom wdrażającym rozwiązanie występuje m.in. w U.S. Web Design System. Przykłady z tego systemu mogą pomóc w konstruowaniu podobnych sposobów dokumentowania, bez przenoszenia jego podstawy prawnej ani przyjmowania, że zaprezentowane wyniki dotyczą każdej realizacji. GOV.UK Design System również podkreśla potrzebę dodatkowych prac i sprawdzeń dostępności usług korzystających z jego zasobów.

### 5.3. Co sprawdzać przed przyjęciem zasobu

Zakres sprawdzenia wynika z przewidywanych zastosowań i znaczenia właściwości. Może obejmować:

- właściwości samego zasobu dostępne do oceny w izolacji;
- istotne konfiguracje, warianty, stany, treści i sposoby obsługi;
- zachowanie w reprezentatywnych strukturach złożonych i zadaniach;
- wpływ przewidywanego dostosowania na dostępność;
- właściwości powstające w wyniku konwersji, generowania lub innego przekształcenia z użyciem zasobu;
- przydatność instrukcji stosowania oraz możliwość prawidłowego wykonania prac;
- istotne warunki interoperacyjności i przewidywane środowiska korzystania.

Jeżeli do sprawdzenia zasobu wykorzystano demonstrację, przykład kodu lub makietę, zakres wniosku odpowiada właściwościom tego przedmiotu. Wzorzec opisujący prawidłowe zachowanie interakcji nie potwierdza dostępności gotowego komponentu, dopóki nie zweryfikowano jego implementacji.

Przykładowo W3C ARIA Authoring Practices Guide przedstawia wzorce interfejsu i przykłady realizacji. Jest materiałem informacyjnym, a kod przykładów ilustruje mechanizmy wykorzystania ARIA. Przeniesienie przydatnego wzorca do gotowego rozwiązania wymaga rozpoznania jego właściwości i sprawdzenia współpracy z technologiami wspomagającymi w istotnych środowiskach. Nie przyjmuje się automatycznie, że kod przykładowy jest gotowym komponentem produkcyjnym.

Metody weryfikacji, badania z użytkownikami, dobór środowisk oraz adekwatność dowodów rozwijają Z2 i Z6. Rozpoznawanie wykonalności i decyzje o technologii wspiera Z3.

### 5.4. Rozstrzygnięcie o przydatności

Organizacja stosownie do rozpoznania może:

- przyjąć zasób do określonych zastosowań w rozpoznanej wersji i warunkach;
- przyjąć go w ograniczonym zakresie zastosowań, dla którego uzyskano odpowiednią podstawę;
- skierować go do dostosowania lub korekty oraz sprawdzenia rezultatu;
- pozostawić jako materiał do dalszego projektowania lub rozpoznania, bez uznawania za przyjęty zasób produkcyjny;
- odrzucić zasób, jeżeli nie odpowiada potrzebom, ma bariery uniemożliwiające zamierzone użycie lub nie można zapewnić istotnych warunków jego stosowania;
- poszukać innego zasobu, opracować własny albo uzyskać odpowiednie wsparcie.

Przyjęcie zasobu w określonym zakresie ma sens, gdy ten zakres można jasno określić, a właściwości i warunki potrzebne w dopuszczonych zastosowaniach są odpowiednio rozpoznane. Nie oznacza zgody na niespełnienie wymagania w realizowanym rozwiązaniu.

Przykład: biblioteka komponentów może mieć przydatny, sprawdzony zwykły przycisk, natomiast rozbudowany wariant łączący przycisk z menu wymaga dodatkowego rozpoznania. Organizacja może wykorzystać przydatny wariant zwykły, a złożony pozostawić poza przyjętym zakresem. Nie utożsamia wówczas wyboru konkretnego zasobu z potwierdzeniem dostępności całej biblioteki.

Jeżeli zasób ma rozpoznane ograniczenie, organizacja ustala, czy dotyczy przewidywanego użycia i czy występuje możliwość zapewnienia oczekiwanych właściwości przez dostosowanie, konfigurację, inny wariant lub zmianę rozwiązania. Brak uprawnienia do modyfikacji zewnętrznego zasobu nie oznacza automatycznie braku możliwości działania. Z3 wspiera rozpoznawanie i rozstrzyganie takich ograniczeń.

---

## 6. Informacje potrzebne do doboru i prawidłowego stosowania

### 6.1. Opis przeznaczenia i warunków stosowania

Zasób jest przydatny do wielokrotnego użycia, gdy osoby podejmujące decyzje i wykonujące prace mogą ustalić, do czego służy, w jakich warunkach go stosować, które właściwości zapewnia i co trzeba zapewnić w rezultacie.

Informacje mogą mieć postać krótkiej instrukcji, opisu szablonu, specyfikacji komponentu, adnotacji w projekcie, dokumentacji systemu projektowego, pliku w repozytorium lub powiązanych materiałów.

| Informacja | Znaczenie dla stosującego zasób |
| --- | --- |
| Przeznaczenie | umożliwia wybór zasobu odpowiadającego potrzebie i zadaniu użytkownika; |
| Przewidywane użycia i przykłady | pokazują przydatne zastosowania i pomagają unikać używania zasobu do innych celów; |
| Oczekiwane właściwości | wyjaśniają, które właściwości zasób zapewnia, a które zależą od konkretnego użycia; |
| Warianty i konfiguracja | określają parametry, opcje i warunki wykorzystania określonych odmian; |
| Zasady uzupełniania informacji | pomagają zapewnić właściwe etykiety, tytuły, instrukcje, opisy, relacje, komunikaty i treści; |
| Zależności, łączenie i przekształcenia | wskazują warunki prawidłowego współdziałania z innymi elementami oraz zachowania dostępności w rezultatach; |
| Dopuszczalne dostosowania i ograniczenia | pomagają zachować istotne właściwości i rozpoznać zmianę wymagającą dodatkowego sprawdzenia lub rozstrzygnięcia; |
| Podstawa wiedzy i zakres sprawdzeń | pozwalają wykorzystać przydatne wcześniejsze wyniki i ustalić, co pozostaje do sprawdzenia; |
| Źródło, wersja, status i wsparcie | pozwalają odnaleźć właściwy zasób i aktualne wskazówki oraz zgłosić problem. |

Opis jest odpowiedni do potrzeb odbiorców. Informacja techniczna dla programisty może różnić się od krótkiej instrukcji wypełniania szablonu dla redaktora. W obu przypadkach istotne jest, aby potrzebne informacje były dostępne i zrozumiałe dla osób korzystających z nich w momencie wykonywania pracy.

### 6.2. Karta zasobu wielokrotnego wykorzystania

Karta stanowi wzór informacji przydatnych do projektowania, doboru, przyjęcia, stosowania, dostosowania i aktualizowania zasobu. Może mieć postać części istniejącej dokumentacji lub zestawu odsyłaczy do przydatnych informacji.

| Informacja | Ustalenie lub odsyłacz |
| --- | --- |
| Nazwa lub identyfikator zasobu, rodzaj i przeznaczenie | |
| Lokalizacja lub źródło, identyfikacja wersji, konfiguracji i wariantu | |
| Osoba, zespół lub podmiot odpowiedzialny za zasób oraz sposób zgłaszania problemu | |
| Przewidywane zastosowania, cele użytkowników i konteksty korzystania | |
| Mające zastosowanie wymagania oraz oczekiwane właściwości dostępnościowe | |
| Właściwości zapewniane przez zasób | |
| Właściwości zależne od treści, konfiguracji, stosowania i integracji | |
| Warunki poprawnego użycia, instrukcje i przykłady | |
| Warunki dostosowania, łączenia i przekształcania oraz istotne zależności | |
| Podstawa wiedzy: ustalenia badań, wyniki sprawdzeń, wersje, warunki i zakres | |
| Znane ograniczenia, zastosowania nieprzydatne i zagadnienia nierozpoznane | |
| Rozstrzygnięcie o przydatności oraz zakres przyjętego stosowania | |
| Potrzebne sprawdzenia w konkretnym zastosowaniu | |
| Znane zastosowania lub sposób ich identyfikowania, stosownie do ryzyka | |
| Zmiany wersji, ich znaczenie, potrzebne aktualizacje i sposób powiadamiania o zmianach | |

Informacje mogą być rozwijane w toku prac. W prostej sytuacji wystarcza zwięzły opis zasobu z odsyłaczem do właściwej wersji i potrzebnych wyników sprawdzeń. W systemie projektowym część informacji może wynikać z dokumentacji, historii zmian i narzędzi zarządzania wersjami. Karta nie wymaga ich ponownego zapisywania.

### 6.3. Uproszczony opis dla niewielkich prac

Przykład informacji udostępnianej przy szablonie ogłoszenia:

> Ogłoszenie o zajęciach, wersja 2. Szablon przeznaczony do informacji o wydarzeniach i zapisach. Zachować strukturę nagłówków i sekcji, korzystać ze stylów, zastąpić wszystkie przykładowe treści aktualnymi informacjami, zapewnić zrozumiałe odsyłacze i odpowiedniki informacji graficznych. W razie dodawania tabeli lub innej struktury rozpoznać jej właściwości. Sprawdzić gotową treść, także po ewentualnym eksporcie; wskazany sposób eksportowania sprawdzono w określonej wersji narzędzia. Aktualna wersja, instrukcja i kontakt do osoby odpowiedzialnej znajdują się w uzgodnionym miejscu przechowywania materiałów.

Uproszczenie nie zwalnia z rozpoznania istotnych właściwości zasobu. W przykładzie opis odsyła do podstawy wiedzy i właściwego środowiska przygotowania, których ustalenie ma znaczenie dla przydatności szablonu.

---

## 7. Prawidłowe stosowanie i dostosowywanie zasobów

### 7.1. Dobór do konkretnego zastosowania

Przed zastosowaniem przyjętego zasobu organizacja rozpoznaje, czy określone użycie mieści się w jego rozpoznanym przeznaczeniu, zakresie i warunkach stosowania.

Przykładowe pytania:

- Czy zasób odpowiada celowi i zadaniu użytkownika w danym rozwiązaniu?
- Czy zastosowanie odpowiada przyjętym wymaganiom, potrzebom i warunkom korzystania?
- Czy wykorzystujemy rozpoznaną wersję i odpowiedni wariant?
- Czy konfiguracja, zależności i środowisko są zgodne z warunkami użycia?
- Jakie treści, wartości, etykiety, instrukcje, dane lub zachowania trzeba zapewnić podczas wykonania?
- Jak zasób będzie współdziałać z innymi elementami i jaki może mieć wpływ na całe zadanie?
- Jakie wcześniejsze wyniki sprawdzeń można wykorzystać, a które właściwości wymagają sprawdzenia w konkretnym rezultacie?

Jeżeli potrzebne informacje i ustalenia są aktualne, nie trzeba odtwarzać całego rozpoznania zasobu. Jeśli zakres zastosowania wykracza poza opisane i rozpoznane warunki, organizacja uzupełnia wiedzę potrzebną do jego przyjęcia lub rozpatruje inne rozwiązanie.

Spójność nie oznacza stosowania tego samego zasobu bez względu na zadanie. Użycie komponentu przeznaczonego do rozwijania dodatkowych informacji do obsługi podstawowej nawigacji może wymagać innych właściwości i zachowań. Zmiana przeznaczenia takiego zasobu wymaga rozpoznania właściwości i zachowania, nie tylko zmiany etykiety i wyglądu.

### 7.2. Dostosowywanie w granicach rozpoznanych właściwości

Zasób może umożliwiać zmianę treści, ustawień, stylów, układu, wariantu funkcjonalnego lub kodu. Organizacja rozpoznaje wpływ takiego dostosowania na dostępność. Uwzględnia, że pozornie niewielka zmiana może naruszyć istotną właściwość.

| Przykładowe dostosowanie | Ryzyko | Co rozpoznać i sprawdzić? |
| --- | --- | --- |
| Zmiana treści etykiety lub instrukcji | Nierozpoznawalne przeznaczenie funkcji, niezgodność instrukcji z faktycznym zachowaniem, odmienna nazwa dostępna. | Czy treść jest przydatna dla zadania, rozpoznawalna i poprawnie udostępniana? |
| Zmiana kolorów, wielkości, odstępów lub obramowania | Utrata kontrastu, widoczności fokusu, czytelności albo możliwości korzystania przy zmianie warunków prezentacji. | Czy odpowiednie właściwości zachowano także w ważnych stanach i rzeczywistym układzie? |
| Zmiana zachowania komponentu | Nieprzewidywalna interakcja, utrata możliwości obsługi lub nieprawidłowa informacja o stanie. | Czy sposób działania odpowiada przeznaczeniu i jest dostępny dla przewidywanych sposobów obsługi? |
| Zastąpienie elementu inną technologią | Utrata semantyki, właściwości interakcji lub współpracy z technologiami wspomagającymi. | Czy uzyskano równoważne wymagane właściwości, a nie jedynie podobny wygląd? |
| Zmiana stylu i układu szablonu dokumentu | Utrata właściwej struktury, kolejności odczytu, właściwości tabel i odsyłaczy. | Czy struktura i znaczenie informacji pozostają dostępne również w formacie wynikowym? |
| Zmiana wersji biblioteki lub połączenie z innym zasobem | Zmiana działania mechanizmów, parametrów lub zależności, nowe konflikty w złożonej strukturze. | Czy wcześniejsze ustalenia pozostają przydatne, jakie właściwości trzeba ponownie sprawdzić? |

Jeżeli dostosowanie mieści się w rozpoznanych warunkach użycia, wystarcza odpowiedni do ryzyka sposób sprawdzenia rezultatu. Jeżeli zmienia właściwości lub przeznaczenie zasobu, może wymagać potraktowania go jako odmiany, dla której trzeba ustalić własne warunki stosowania i uzyskać odpowiednie dowody.

Organizacja nie wprowadza niekontrolowanych zmian do wspólnego zasobu tylko w celu usunięcia lokalnej trudności. Ustala, czy jest to problem samego zasobu, jego użycia, integracji lub brakującego wariantu. Stosownie do ustaleń koryguje zastosowanie, opracowuje rozpoznaną odmianę albo kieruje potrzebę poprawy do osoby lub podmiotu odpowiedzialnego za zasób.

### 7.3. Współdziałanie zasobów w złożonych strukturach

Komponenty, wzorce i szablony są wykorzystywane w rzeczywistych rozwiązaniach, na które wpływają także inne elementy i decyzje. Dostępność pojedynczych zasobów nie jest dowodem dostępności ich złożenia.

Przykładowe zagadnienia do rozpoznania:

| Złożenie lub użycie | Przykładowa trudność | Zagadnienie do rozpatrzenia |
| --- | --- | --- |
| Wielokrotne użycie tego samego komponentu pola formularza | Powielenie identyfikatora, błędne powiązanie etykiety lub komunikatu z polem. | Unikatowość identyfikacji i prawidłowość relacji w konkretnym formularzu. |
| Połączenie elementu nawigacyjnego z mechanizmem zmiany widoku | Dostępny element sterujący, lecz po zmianie widoku użytkownik nie rozpoznaje aktualnego miejsca. | Zachowanie całej interakcji, komunikowanie zmiany i logiczna kolejność fokusu. |
| Połączenie pola, walidacji i podsumowania błędów | Poszczególne elementy można odczytać, lecz użytkownik nie potrafi znaleźć miejsca wymagającego poprawy. | Powiązanie informacji o błędach z polami, przebieg poprawy i powrotu do zadania. |
| Użycie komponentu wewnątrz okna dialogowego | Kontrolka działa w izolacji, lecz dostęp do niej lub zamknięcie dialogu nie są możliwe w złożonej strukturze. | Zachowanie fokusu, możliwość obsługi całego dialogu i powrotu do zadania. |
| Zastosowanie styli, motywu lub układu do wspólnych komponentów | Właściwości wizualne i fokus ulegają zmianie wskutek nadpisania stylów lub przesłonięcia elementu. | Sprawdzenie prezentacji, interakcji i fokusu w rzeczywistym układzie, także przy powiększeniu. |
| Wykorzystanie szablonu do generowania dokumentów | Struktura jest poprawna dla przykładowych danych, a rzeczywiste dane powodują tworzenie pustych sekcji, niezrozumiałych tabel lub błędnych relacji. | Sprawdzenie reprezentatywnych danych, wariantów i dokumentów wynikowych. |
| Eksport treści utworzonej za pomocą szablonu | Utrata struktury, relacji, informacji alternatywnych lub kolejności w formacie wynikowym. | Dobór sposobu przekształcenia i sprawdzenie rzeczywistego dokumentu. |

Weryfikacja złożonego rozwiązania nie polega na powtarzaniu listy odrębnych testów każdego komponentu bez uwzględnienia relacji. Organizacja rozpatruje, czy właściwości elementów zachowują się we wzajemnym połączeniu, oraz jakie nowe właściwości i ryzyka wynikają z tego połączenia.

Projektowanie dostępności całych zadań i wykonywanie rozwiązań zgodnie z oczekiwanymi właściwościami rozwija Z4. Z5 koncentruje się na prawidłowości zastosowania zasobów w tych rozwiązaniach.

### 7.4. Sprawdzanie w rzeczywistym zastosowaniu

Przydatność pochodzących z wcześniejszych sprawdzeń informacji ocenia się w stosunku do wersji, konfiguracji, kontekstu i rzeczywistego przedmiotu decyzji. Organizacja rozróżnia:

- właściwości niezmienionego zasobu, dla których istnieją przydatne wyniki sprawdzeń;
- właściwości zależne od konkretnej konfiguracji, treści i uzupełnienia zasobu;
- właściwości, które wynikają z dostosowania, złożenia, integracji i przekształcenia;
- właściwości całego zadania lub udostępnianej treści, których nie można potwierdzić na podstawie sprawdzenia pojedynczego elementu.

Organizacja wykorzystuje odpowiednio wyniki dotyczące pierwszej grupy i zapewnia potrzebne sprawdzenia pozostałych właściwości. W razie istotnej zmiany wersji, konfiguracji lub warunków korzystania ponownie rozpoznaje przydatność dowodów. Nie zastępuje potwierdzania właściwości rozwiązania przywoływaniem wyniku dotyczącego innego przedmiotu.

Sprawdzenie konkretnego użycia może ujawnić brak instrukcji, niewłaściwy sposób konfiguracji, ograniczenie wcześniej nierozpoznane lub nową potrzebę projektową. Informacje te są wykorzystywane do korekt rezultatu i doskonalenia zasobu. Akceptowanie rezultatów na podstawie adekwatnych dowodów rozwija Z6.

---

## 8. Utrzymywanie przydatności zasobów i reagowanie na problemy

### 8.1. Aktualny zasób i aktualna wiedza o zasobie

Organizacja udostępnia osobom korzystającym z zasobów przydatną wersję wraz z aktualnymi informacjami o jej przeznaczeniu, właściwościach, warunkach użycia i ograniczeniach.

Przydatny sposób działania pozwala odpowiednio do potrzeb:

- jednoznacznie odnaleźć właściwy zasób i jego dokumentację;
- zidentyfikować wersję, wariant, konfigurację i zależności, które mają znaczenie dla właściwości;
- ustalić, których wersji i warunków dotyczą wyniki badań, sprawdzeń i instrukcje;
- odróżnić zasoby przyjęte do stosowania od rozwijanych, zastąpionych, wycofanych lub nieprzydatnych w aktualnych warunkach;
- rozpoznać, czy i w jakich rozwiązaniach zasób jest stosowany;
- uzyskać pomoc, zgłosić problem i otrzymać informację o zmianie;
- ustalić sposób postępowania z dotychczasowymi zastosowaniami po zmianie lub wycofaniu zasobu.

W niewielkiej organizacji wystarczyć może uzgodnione miejsce przechowywania aktualnych szablonów, instrukcji i informacji o zmianach. W większej – repozytorium lub system projektowy, dokumentacja wersji, powiązania z projektami i sposób przekazywania informacji zainteresowanym osobom. Nie istnieje jeden konieczny sposób techniczny realizowania tych funkcji.

Przydatność zasobu ocenia się nie tylko po upływie umownego okresu, lecz także w związku ze zdarzeniami mogącymi ją zmienić, np. ujawnieniem problemu, zmianą wymagań, aktualizacją narzędzia lub biblioteki, zmianą konfiguracji i warunków korzystania, nowym zastosowaniem, utratą wsparcia lub dostępu do dokumentacji.

### 8.2. Odpowiedzialność za zasób i za jego użycie

| Funkcja | Przykładowa odpowiedzialność |
| --- | --- |
| Projektowanie i utrzymywanie zasobu | Zapewnianie oczekiwanych właściwości zasobu, wiedzy o warunkach użycia, podstaw rozpoznania i aktualnych informacji. |
| Wybór zasobu w organizacji lub projekcie | Rozpoznawanie przydatności do przewidywanych zastosowań, odpowiednich warunków i ograniczeń, uzyskiwanie potrzebnych rozstrzygnięć. |
| Stosowanie zasobu | Prawidłowe wykonanie w granicach przyjętych rozwiązań, rozpoznanie wątpliwości, ograniczeń i potrzeby dostosowania. |
| Sprawdzanie zasobu i rezultatów | Dostarczanie przydatnej wiedzy o właściwościach zasobu, konkretnych zastosowaniach, zmianach i skuteczności korekt. |
| Rozstrzyganie i organizowanie reakcji | Podejmowanie decyzji o przyjęciu, ograniczeniu użycia, zmianie, wycofaniu lub zastąpieniu zasobu; zapewnianie możliwości działania wobec już istniejących zastosowań. |

Funkcje nie wymagają tworzenia osobnych stanowisk. W niewielkim podmiocie jedna osoba może przygotować i utrzymywać szablon, stosować go oraz sprawdzać rezultaty. Wspólne zasoby mogą być utrzymywane przez inną jednostkę, dostawcę lub społeczność. Organizacja zachowuje jednak odpowiedzialność za dobór, prawidłowe zastosowanie oraz dostępność tworzonych z ich użyciem rozwiązań.

W razie braku samodzielnych możliwości organizacja określa zakres wpływu i zapewnia potrzebne wsparcie. W przypadku zasobów zarządzanych przez inny podmiot rozpoznaje możliwości uzyskania poprawy, aktualizacji, informacji o ograniczeniach oraz wprowadzenia odpowiedniego rozwiązania w oczekiwanym czasie. Z1 wspiera organizowanie tych warunków i odtwarzanie utraconej zdolności.

### 8.3. Rozpoznawanie źródła problemu

Problem ujawniony podczas użycia zasobu może wynikać z różnych przyczyn.

| Możliwa przyczyna | Przykładowa reakcja |
| --- | --- |
| Nieprawidłowa właściwość wspólnego zasobu | Ustalenie zakresu zastosowań, korekta zasobu u źródła lub uzyskanie poprawy od podmiotu odpowiedzialnego; sprawdzenie skuteczności korekty i istniejących użyć. |
| Nieprzydatność zasobu do określonego zadania | Zmiana doboru, projektowanego przebiegu lub zakresu użycia, rozpoznanie potrzeby innego zasobu bądź wariantu. |
| Błąd konfiguracji lub wykonania w konkretnym rozwiązaniu | Korekta lokalnego zastosowania i odpowiednie sprawdzenie, rozpoznanie potrzeby usprawnienia instrukcji lub mechanizmów zasobu. |
| Właściwości powstające w połączeniu z innymi elementami | Rozpoznanie zależności, korekta złożenia lub integracji, ewentualnie zmiana wspólnych warunków stosowania. |
| Nieaktualna wersja, dokumentacja lub wynik sprawdzenia | Ustalenie aktualnego stanu, uzyskanie przydatnej wersji albo uzupełnienie wiedzy, rozpoznanie rozbieżności pomiędzy zastosowaniami. |
| Niedostateczne warunki działania lub nieskuteczny sposób organizowania prac | Zapewnienie potrzebnego wsparcia, zmiana sposobu przekazywania informacji, uzyskiwania rozstrzygnięć lub udostępniania zasobów. |

Rozpoznanie przyczyny ma znaczenie dla zakresu działania. Naprawianie każdego dokumentu tworzonego z nieprawidłowego szablonu nie usuwa źródła powielania bariery. Sama korekta szablonu nie poprawia natomiast automatycznie wcześniej opublikowanych dokumentów.

Podobnie zmiana komponentu w bibliotece może nie zmienić jego kopii, oddzielnych wdrożeń lub lokalnych odmian. Organizacja rozpoznaje faktyczny sposób korzystania z zasobu i uwzględnia istniejące zastosowania.

### 8.4. Reagowanie na problem i zmianę zasobu

Po rozpoznaniu bariery lub istotnej zmiany organizacja, stosownie do znaczenia problemu:

1. Identyfikuje zasób, właściwość, wersję, konfigurację, zastosowanie i warunki, w których problem ujawniono.
2. Ustala, czy problem jest wspólny dla innych zastosowań, czy wynika z konkretnego użycia; rozpoznaje skutki dla użytkowników.
3. Podejmuje potrzebne działania zapobiegające dalszemu powielaniu problemu (np. przekazuje ostrzeżenie, ogranicza użycie problematycznego wariantu, udostępnia przydatne rozwiązanie).
4. Rozpoznaje możliwości korekty samego zasobu, sposobu jego użycia lub rozwiązania, w którym występuje.
5. Zapewnia właściwe rozstrzygnięcie i wykonanie działań, w tym zgłoszenie problemu podmiotowi utrzymującemu zasób, jeżeli jest to potrzebne.
6. Sprawdza skorygowany zasób, odpowiednie zastosowania i możliwy niepożądany wpływ zmiany. Aktualizuje dokumentację oraz warunki stosowania.
7. Udostępnia odpowiednim osobom przydatną wersję i informacje, koordynuje potrzebne zmiany w istniejących zastosowaniach oraz ustala ich rzeczywisty wynik.

Jeżeli problem nie może być skorygowany w potrzebnym czasie, organizacja rozpoznaje rozwiązania zastępcze, możliwy zakres działania i odpowiednie potrzeby rozstrzygnięć. Zgłoszenie problemu dostawcy nie jest potwierdzeniem rozwiązania problemu. Plan aktualizacji lub wydanie poprawionej wersji nie potwierdzają usunięcia barier w istniejących wdrożeniach.

Sposób rozpoznawania zakresu oddziaływania przed zmianą, sprawdzania rzeczywistych skutków po zmianie i potwierdzania skuteczności korekt rozwija Z7. Z5 dostarcza w tym celu wiedzy o zasobie, wersjach, warunkach stosowania, zależnościach i znanych zastosowaniach. Szersze zarządzanie problemami dostępności oraz zapewnianie ciągłości wiedzy pozostają przedmiotem powiązanych zaleceń.

### 8.5. Upowszechnianie przydatnych rozwiązań

Organizacja wykorzystuje wiedzę z prac projektowych, wykonawczych, badań i rozwiązywania problemów do rozwijania przydatnych zasobów. Może korzystać z doświadczeń osób stosujących szablony, komponenty i wzorce, a także przekazywać własne ustalenia podmiotom utrzymującym wspólne zasoby.

Upowszechnianie rozwiązania obejmuje nie tylko udostępnienie pliku lub kodu. Potrzebne są informacje umożliwiające jego prawidłowy dobór i stosowanie, w tym opis przeznaczenia, właściwości, warunków i podstawy rozpoznania. Organizacja nie rozszerza automatycznie zakresu przydatności tylko z powodu pozytywnego wyniku jednego zastosowania.

---

## 9. Przykłady zastosowania

Przykłady mają charakter ilustracyjny. Sytuacje, oznaczenia, zasoby, ustalenia i decyzje są fikcyjne. Nie stanowią wyników rzeczywistych sprawdzeń, potwierdzenia dostępności konkretnych produktów ani gotowych specyfikacji wszystkich związanych z nimi wymagań.

### 9.1. Przykład A. Dobór i przygotowanie szablonu dokumentów w małej organizacji

#### Sytuacja

Szkoła przygotowuje ogłoszenia i dokumenty informacyjne dla rodziców i kandydatów. Dokumenty są tworzone przez różne osoby, a następnie publikowane między innymi w formacie PDF. Wcześniejsze dokumenty mają zróżnicowaną strukturę, wygląd i właściwości dostępnościowe. Organizacja chce wykorzystywać wspólny szablon zamiast w każdym dokumencie odtwarzać podstawowe ustalenia.

Szkoła rozpoznaje, że potrzeba dotyczy nie tylko ujednolicenia wyglądu, ale również dostępnej struktury, czytelności, możliwości prawidłowego przygotowania treści i zachowania potrzebnych właściwości w formacie wynikowym. Wykorzystuje przydatną wiedzę o potrzebach użytkowników i dokumentach wcześniej udostępnianych.

#### Rozpatrywanie zasobów

| Możliwość | Rozpoznanie | Rozstrzygnięcie |
| --- | --- | --- |
| Dotychczasowy dokument jako wzór | Zawiera użyteczny układ informacji, lecz nagłówki utworzono przez zmianę wyglądu tekstu, a część struktury jest oparta na tabeli użytej do rozmieszczenia informacji. | Wykorzystać przydatną wiedzę o układzie informacji, nie powielać nieprawidłowego wykonania. |
| Szablon udostępniony przez inną jednostkę | Dostępne style i prosta struktura odpowiadają części potrzeb; trzeba rozpoznać warunki użycia w posiadanym edytorze i zachowanie struktury po eksporcie. | Rozważyć po sprawdzeniu reprezentatywnego przykładu i dostosowaniu do potrzeb szkoły. |
| Opracowanie nowego szablonu we własnym zakresie | Może odpowiadać potrzebom, lecz wymaga przygotowania i sprawdzenia właściwości, w tym umiejętności tworzenia dokumentu źródłowego i eksportu. | Rozważyć, jeśli istniejący zasób nie może być przydatnie dostosowany. |

W modelowym przypadku szkoła korzysta ze wspólnego szablonu i dostosowuje strukturę informacji do swoich potrzeb. Osoba przygotowująca szablon korzysta ze wsparcia w rozpoznaniu właściwości dokumentu oraz sposobu eksportu.

#### Przykładowe ustalenia dotyczące właściwości i warunków użycia

| Właściwość lub obszar | Co zapewnia szablon? | Co zależy od zastosowania? |
| --- | --- | --- |
| Struktura | Przydatne style nagłówków, akapitów i list oraz wzór logicznego układu informacji. | Dobór właściwych poziomów nagłówków, rzeczywiste znaczenie sekcji, poprawne użycie stylów, unikanie zbędnych pustych sekcji. |
| Prezentacja | Ustalone czytelne style i kolory, odpowiedni układ podstawowych treści. | Zastosowane obrazy, dodatkowe wyróżnienia, nowe elementy i dłuższe treści. |
| Identyfikacja dokumentu | Miejsce i wskazówki do ustawienia właściwego tytułu oraz języka. | Rzeczywisty tytuł dokumentu, język treści i ewentualne zmiany języka odpowiednio do formatu. |
| Obrazy i odsyłacze | Instrukcje dotyczące uzupełniania informacji i użycia odsyłaczy. | Znaczenie aktualnych obrazów, teksty alternatywne, znaczenie i poprawność odsyłaczy. |
| Tabele | Przykład prostej tabeli danych, jeśli występuje w danym rodzaju dokumentu, wraz z opisem właściwej struktury. | Sens i układ danych, właściwe nagłówki i relacje, ewentualne złożone struktury nieprzewidziane w szablonie. |
| Eksport | Rozpoznany sposób generowania oznakowanego pliku PDF w określonym środowisku. | Poprawny wybór ustawień, zachowanie dostępności rzeczywistego uzupełnionego dokumentu i jego sprawdzenie po konwersji. |

Szkoła przygotowuje reprezentatywny dokument próbny z treścią, odsyłaczem oraz prostą tabelą, jeśli są charakterystyczne dla planowanych publikacji. Sprawdza odpowiednie właściwości w pliku źródłowym oraz po eksporcie. Przydatne wyniki wykorzystuje do wyboru szablonu i sposobu przekształcenia, a nie do uznania za dostępne wszystkich przyszłych dokumentów.

Przykładowy wynik próby: style nagłówków w pliku źródłowym są właściwie stosowane, ale pierwszy sposób eksportu nie zachowuje potrzebnego oznakowania struktury. Organizacja identyfikuje właściwy sposób eksportowania, dostosowuje instrukcję i sprawdza poprawiony plik. W razie braku możliwości wykonania potrzebnego sprawdzenia uzyskuje wsparcie.

#### Uproszczony zapis zasobu

| Informacja | Modelowy zapis |
| --- | --- |
| Identyfikacja i przeznaczenie | S-01, wersja 2, szablon dokumentów informacyjnych szkoły. |
| Źródło i warunki | Dostosowany wspólny szablon; aktualna wersja we wskazanym miejscu udostępniania, informacja o używanym i sprawdzonym środowisku przygotowania i eksportu. |
| Właściwości i instrukcja | Opis właściwości według powyższej tabeli. Krótkie wskazówki uzupełniania i sprawdzania dokumentu dla osób przygotowujących treści. |
| Podstawa | Modelowe wyniki sprawdzenia reprezentatywnego dokumentu w wersji źródłowej i po eksporcie. |
| Zakres stosowania | Dokumenty o rozpoznanej strukturze; inne rodzaje, np. interaktywne formularze PDF, nie są objęte tym rozpoznaniem. |
| Sprawdzenia w użyciu | Każdy gotowy dokument w zakresie wynikającym z wprowadzonej treści, struktury i sposobu konwersji. Przy istotnym odstępstwie od wzoru – określenie odpowiedniego dodatkowego zakresu sprawdzenia. |
| Aktualność i problemy | Wskazana osoba utrzymuje aktualny szablon i instrukcję; rozpoznane bariery i problemy eksportowania są zgłaszane i uwzględniane w dalszych pracach. |

Przy kolejnych publikacjach szkoła sprawdza dokumenty w zakresie odpowiednim do konkretnych rezultatów i wykorzystuje przydatną wiedzę o szablonie. Nie odtwarza każdorazowo całej oceny szablonu. W razie zmiany narzędzia, sposobu eksportowania, układu lub rodzaju dokumentów ponownie ocenia przydatność wcześniejszych ustaleń.

Przykład powiązany jest z zagadnieniami przekształcania dokumentów w Z4 (przykład C). Z5 dotyczy przydatności szablonu i warunków jego stosowania. Z4 dotyczy wykonania oraz zachowania dostępności w rzeczywistym rezultacie.

### 9.2. Przykład B. Projektowanie i stosowanie wspólnego komponentu pola formularza

#### Sytuacja

Organizacja rozpoznaje powtarzające się problemy dotyczące etykiet pól, instrukcji, stanów błędu i rozbieżności między formularzami wykorzystywanymi w różnych usługach. Postanawia opracować wspólny, wielokrotnie wykorzystywany komponent pola tekstowego. Nie chodzi wyłącznie o wspólny wygląd kontrolki.

Wybór wykorzystuje przydatne wyniki badań oraz sprawdzeń wcześniej tworzonych formularzy. Przykładowe odniesienia do wymagań WCAG dotyczą: struktury i relacji (1.3.1), etykiet lub instrukcji (3.3.2), identyfikacji błędu (3.3.1), nazwy, roli i wartości (4.1.2) oraz obsługi i widoczności fokusu w granicach właściwych wymagań. Nie jest to pełny zakres wymagań dotyczących pola lub formularza.

#### Przyjęta specyfikacja zasobu

| Obszar | Właściwość i warunek użycia |
| --- | --- |
| Przeznaczenie | Wprowadzanie danych tekstowych, odpowiadających określonemu zadaniu; inne rodzaje danych lub zachowań mogą wymagać innego zasobu. |
| Etykieta i identyfikacja | Komponent zapewnia mechanizm poprawnego powiązania widocznej etykiety z polem. Stosujący przekazuje właściwą, zrozumiałą etykietę. |
| Instrukcja | Komponent umożliwia powiązanie przydatnych informacji z polem. Stosujący ustala potrzebę i treść instrukcji, np. wymagany format danych. |
| Stan wymagany | W odpowiednim wariancie komponent umożliwia poprawne oznaczenie i udostępnianie informacji o wymaganym polu. Stosujący ustala, które dane i dlaczego są wymagane. |
| Stan błędu | Komponent zapewnia przewidziane mechanizmy tekstowej identyfikacji błędu i programowych relacji. Stosujący zapewnia prawidłową walidację, treść komunikatu i spójność z mechanizmem poprawy danych. |
| Obsługa i prezentacja | Komponent zapewnia przewidziany sposób obsługi oraz właściwości prezentacji w rozpoznanym zakresie. Dostosowanie wyglądu, umieszczenie w układzie lub zmiana zachowania wymaga odpowiedniego sprawdzenia. |
| Wielokrotne użycie | Mechanizm identyfikowania egzemplarzy pozwala zachować relacje dla wielu pól. Sposób tworzenia identyfikatorów i powiązań jest właściwy dla implementacji. |
| Warunki i ograniczenia | Komponent nie określa samodzielnie przebiegu walidacji całego formularza, treści podsumowania błędów, sposobu zmiany kroku ani zachowania danych podczas powrotu. |

#### Przyjęcie do stosowania

Zespół przygotowuje reprezentatywne realizacje: pole zwykłe, pole z instrukcją, wymagane pole, pole w stanie błędu oraz kilka egzemplarzy na jednej stronie. Sprawdza oczekiwane właściwości w istotnych wariantach, z odpowiednimi danymi i w potrzebnych środowiskach. Zachowuje wynik i zakres rozpoznania.

Komponent przyjmuje do użycia w rozpoznanych wariantach, udostępniając aktualną wersję, opis parametrów i warunków oraz przykłady. Nie opisuje go jako potwierdzenia dostępności dowolnego formularza. Zespół wskazuje, które zagadnienia pozostają zależne od zastosowania.

#### Dwa konkretne użycia

| Zastosowanie | Co można wykorzystać ze wspólnego zasobu? | Co trzeba zapewnić i sprawdzić w danym rozwiązaniu? |
| --- | --- | --- |
| Formularz zapisów na wydarzenie | Mechanizmy etykiet, instrukcji, identyfikacji pola, prezentacji i stanu błędu. | Przydatne nazwy pól, właściwy zakres danych, walidację adresu e-mail, komunikat i możliwość poprawienia danych. Zachowanie formularza po wysłaniu. |
| Wieloetapowe zgłoszenie z danymi kontaktowymi | Te same mechanizmy pola w kilku krokach i w zakresie dostępnych wariantów. | Etykiety odpowiednie do kontekstu, unikatowość identyfikatorów, relacje z błędami i podsumowaniem, logiczny powrót do edycji, zachowanie danych i cały przebieg zadania. |

W drugim użyciu zespół może wykorzystać ustalenia z Z2, Z3 i Z4 dotyczące wieloetapowej usługi cyfrowej. Z5 dostarcza informacji o konkretnym zasobie i warunkach jego stosowania. Nie zastępuje projektu przejść, obsługi błędów ani końcowego sprawdzenia zintegrowanej usługi.

#### Przykładowa rozbieżność w zastosowaniu

W jednym formularzu podczas lokalnego dostosowania nadano dwóm polom ten sam identyfikator. Powiązania etykiet z polami i komunikatów z odpowiednimi polami przestały być prawidłowe.

Zespół rozróżnia właściwości komponentu od właściwości lokalnego zastosowania. Rozpoznaje, czy powielanie identyfikatorów wynika z konstrukcji komponentu, czy z nieprawidłowego sposobu przekazania parametrów. W modelowym przypadku komponent obsługuje unikatowe identyfikatory, lecz lokalna konfiguracja nie spełnia warunków użycia. Zespół koryguje konfigurację, ponownie sprawdza relacje w formularzu i uzupełnia instrukcję o przykład użycia kilku instancji.

Jeżeli problem okazałby się wspólny dla komponentu, potrzebna byłaby jego korekta i rozpoznanie pozostałych zastosowań. Nie wystarczyłoby poprawienie pojedynczego formularza.

### 9.3. Przykład C. Dobór zasobu z zewnętrznej biblioteki

#### Sytuacja

Urząd rozpatruje wykorzystanie gotowej biblioteki komponentów do nowej usługi. Zewnętrzny zasób obejmuje między innymi rozbudowane widżety i komponenty formularzy. Dokumentacja wskazuje możliwości wspierania dostępności, lecz część informacji dotyczy innych wersji lub przykładów demonstracyjnych.

Jedną z rozpatrywanych funkcji jest przedstawianie i sortowanie zestawienia informacji. Organizacja ustala, że użytkownicy potrzebują odczytać dane, odnaleźć odpowiednie pozycje oraz w określonych przypadkach zmienić ich kolejność. Nie przesądza, że do realizacji celu potrzebna jest rozbudowana interaktywna siatka danych.

#### Rozpoznanie zasobu i wariantów

| Możliwość | Podstawa rozpoznania i ograniczenia | Dalsze działanie |
| --- | --- | --- |
| Rozbudowany komponent tabeli z zewnętrznej biblioteki | Dokumentacja opisuje sortowanie i dodatkowe operacje. Brak wystarczającego rozpoznania istotnych sposobów obsługi w przewidzianej wersji. | Sprawdzić przydatność funkcji do rzeczywistego zadania oraz istotne zachowania, m.in. dostęp do danych, sterowanie sortowaniem i rozpoznanie stanu. |
| Prostszy wzorzec tabeli wykorzystujący semantyczną strukturę HTML | Dobrze rozpoznany sposób udostępniania tabelarycznych relacji, odpowiedni dla części zadań. Jeżeli potrzebne jest sortowanie, wymaga prawidłowego projektu tego mechanizmu. | Sprawdzić właściwości w przewidzianym zakresie informacji oraz potrzebne funkcje. |
| Dostosowanie zewnętrznego komponentu | Może być możliwe przy odpowiednim dostępie do konfiguracji lub kodu. Nie wiadomo, czy dostosowanie będzie można zachowywać po aktualizacjach. | Uzyskać wiedzę o wymaganych zmianach, warunkach ich utrzymywania i adekwatnych dowodach. |

W modelowej próbie technicznej komponent zewnętrzny pozwala odczytywać część danych, ale w badanej konfiguracji nie zapewnia obsługi zmiany kolejności odpowiednim sposobem niewymagającym precyzyjnego wskazywania; dodatkowo użytkownicy nie otrzymują dostępnej informacji o aktualnym sortowaniu. Ustalenie odnosi się do rozpatrywanej wersji i zakresu próby, nie do wszystkich komponentów biblioteki.

Organizacja ustala, że prostszy wzorzec wykorzystujący tabelę danych i odpowiednio zaprojektowane mechanizmy sortowania odpowiada zadaniu. W modelowym przypadku uzyskuje wystarczającą podstawę do jego wyboru i określa potrzebne sprawdzenia rzeczywistego wykonania. Ograniczony komponent nie jest przyjmowany do tego zastosowania. Inne zasoby biblioteki mogą podlegać odrębnemu rozpoznaniu.

Zespół przekazuje podmiotowi utrzymującemu bibliotekę przydatną informację o rozpoznanym problemie, wersji, warunkach i skutku dla użytkownika. Nie traktuje zgłoszenia, obietnicy poprawy ani samego opublikowania aktualizacji jako potwierdzenia możliwości bezpiecznego wykorzystania komponentu. Jeżeli później rozważa jego zastosowanie, sprawdza przydatność odpowiedniej wersji i warunków użycia.

### 9.4. Przykład D. Zmiana wspólnego komponentu i wpływ na kilka usług

#### Sytuacja

W organizacji wspólny komponent pola formularza jest używany w usłudze zapisów na wydarzenia i usłudze wieloetapowego składania zgłoszeń. Pierwsza usługa importuje komponent jako współdzieloną zależność, druga korzysta z utrzymywanej lokalnie odmiany.

Użytkownik zgłasza problem z rozpoznaniem komunikatu o błędzie w jednej z usług. Badanie problemu wskazuje przyczynę w komponencie: w określonym stanie aktualizacja powoduje utratę programowego powiązania pola z potrzebną informacją o błędzie. Jest to odrębny modelowy przypadek K, rozwijany w [Z6, 9.5](./sprawdzanie-i-akceptowanie-rezultatow-prac.md#95-przykład-e-problem-wspólnego-komponentu-w-kilku-usługach) i [Z7, 9.3](./analizowanie-i-sprawdzanie-wplywu-zmian-na-dostepnosc.md#93-przykład-c-zmiana-wspólnego-komponentu-pola-formularza), a nie błąd modułu załączników (ciąg B).

#### Rozpoznanie i reakcja

| Przedmiot | Przykładowe działanie i oczekiwany rezultat |
| --- | --- |
| Identyfikacja problemu | Ustalić komponent, wersję, stan, warunki korzystania, właściwość i konsekwencję dla użytkowników. Zachować przydatny dowód. |
| Rozpoznanie zastosowań | Ustalić, gdzie występuje wersja komponentu z problemem, w tym sposób użycia w zależnościach i lokalnych odmianach. Nie ograniczać rozpoznania do usługi, w której problem zgłoszono. |
| Zapobieganie powielaniu | Przekazać zainteresowanym osobom informację o problemie oraz potrzebnych ograniczeniach dalszego stosowania tej wersji w zakresie dotkniętym barierą. |
| Korekta u źródła | Poprawić mechanizm powiązania oraz sprawdzić właściwości skorygowanego komponentu w odpowiednich stanach i wariantach, w tym skutki dla instrukcji i innych relacji. |
| Zmiana we wspólnym zasobie | Udostępnić poprawioną wersję, opisać zakres zmiany, wyniki sprawdzeń, potrzebne warunki i działania związane z jej stosowaniem. |
| Istniejące zastosowania | Rozpoznać wpływ zmiany na obie usługi, ustalić możliwość aktualizacji i sposób poprawy lokalnej odmiany, sprawdzić rzeczywiście zmienione przebiegi. |
| Potwierdzenie | Uzyskać dowody usunięcia bariery w każdej właściwej wersji rzeczywistego rozwiązania stosownie do zakresu i ryzyka; uzupełnić wiedzę o pozostałych zastosowaniach. |

W modelowym przypadku zasób K-KOMP zmienia się z wersji 1.4 na 1.5, usługa zapisów K-U1 z 2.0 na 2.1 (korzysta z K-KOMP 1.5), a usługa składania zgłoszeń K-U2 nadal ma wersję 3.0 lokalnej odmiany komponentu opartej na 1.4. Pierwsza usługa może skorzystać z nowej wersji komponentu, lecz wymaga potwierdzenia jej aktualizacji i przydatności w rzeczywistym formularzu. Druga nie uzyska poprawki automatycznie. Organizacja rozpoznaje, czy może zastąpić odmianę nową wersją, czy potrzebuje uwzględnić korektę w lokalnym rozwiązaniu, zweryfikować jego zależności i odpowiednio je sprawdzić.

W modelowym zapisie organizacja odróżnia:

- potwierdzenie skuteczności korekty w zasobie;
- udostępnienie poprawionej wersji;
- aktualizację określonego zastosowania;
- potwierdzenie skuteczności korekty w rzeczywistym rozwiązaniu;
- pozostałe zastosowania oczekujące na zmianę lub rozpoznanie.

Pozwala to nie utożsamiać poprawy wspólnego komponentu z usunięciem bariery we wszystkich usługach. Analizowanie i sprawdzanie wpływu zmiany oraz skuteczności korekt rozwija Z7, a Z5 wspiera zapewnienie przydatnego zasobu, wiedzy o jego zmianie i możliwości wykorzystania przez zainteresowane zespoły.

---

## 10. Rozpoznawanie skuteczności praktyk

### 10.1. Pytania o skuteczność

Organizacja rozpoznaje, czy wspólne i zewnętrzne zasoby rzeczywiście wspierają kształtowanie dostępności, a nie tylko czy istnieje stosowany katalog lub biblioteka.

- Czy zasoby odpowiadają rzeczywistym potrzebom tworzonych rozwiązań i czy wykorzystywane są dostępne, przydatne zasoby?
- Czy organizacja potrafi wyjaśnić przyjęty sposób pozyskania i podstawę wyboru zasobu?
- Czy właściwości zasobów, ich przydatność i warunki użycia rozpoznano przed przyjęciem do stosowania?
- Czy osoby stosujące zasoby wiedzą, które właściwości zapewnia zasób, które zależą od konkretnego użycia i co trzeba sprawdzić w rezultacie?
- Czy zasoby są prawidłowo wykorzystywane i dostosowywane oraz czy zachowują istotne właściwości w złożonych strukturach?
- Czy wyniki wcześniejszych sprawdzeń są wykorzystywane tam, gdzie pozostają przydatne, bez pomijania potrzebnych sprawdzeń rzeczywistego zastosowania?
- Czy powtarzające się bariery są rozpoznawane i usuwane u źródła?
- Czy poprawy i aktualizacje zasobów przekładają się na rzeczywiste rezultaty w odpowiednich zastosowaniach?
- Czy osoby korzystające z zasobu mają dostęp do właściwej wersji i aktualnych informacji oraz możliwość zgłaszania trudności?
- Czy organizacja potrafi zachowywać i odtwarzać dostęp do przydatnych zasobów i wiedzy o nich po zmianie osoby, wykonawcy, podmiotu wspierającego lub narzędzia?

Przykładowe dowody obejmują rozpoznanie potrzeb i przydatności zasobu, jego specyfikację i warunki użycia, dostępne wyniki sprawdzeń, właściwości reprezentatywnych zastosowań, stwierdzenie i skorygowanie rozbieżności, przydatne zapisy zmian oraz potwierdzenie skuteczności poprawek. Dowodem skuteczności nie jest samo posiadanie biblioteki, szablonu lub opisu komponentu.

Organizacja może obserwować, czy ogranicza powtarzanie znanych błędów, czy poprawia się spójność podobnych rozwiązań oraz czy sprawniej rozpoznaje i usuwa problemy wynikające ze wspólnej przyczyny. Interpretacja takich informacji uwzględnia zakres użytkowania zasobów, sposób rozpoznawania problemów i charakter prac. Nie zastępuje dowodów dotyczących dostępności konkretnych rozwiązań.

### 10.2. Typowe niedostatki praktyk i sposoby reagowania

| Niedostatek | Konsekwencja | Sposób reagowania |
| --- | --- | --- |
| Organizacja powiela rozwiązania mimo istnienia przydatnego wspólnego zasobu. | Zbędne nakłady, niespójność, ponowne popełnianie znanych błędów. | Rozpoznać przydatne zasoby i warunki ich stosowania, zapewnić dostęp do nich. |
| Zasób przyjęto ze względu na wygląd, źródło pochodzenia lub ogólną deklarację. | Właściwości i ograniczenia nie są rozpoznane. | Ustalić zakres wymagań i pozyskać adekwatne dowody. |
| Projekt zasobu nie uwzględnia odmian, istotnych stanów lub sposobów użycia. | Bariery ujawniają się w kolejnych zastosowaniach. | Opracować i sprawdzić reprezentatywne warianty, określić granice przydatności. |
| Zasób udostępniono bez informacji o przeznaczeniu i warunkach stosowania. | Osoby wykonujące prace muszą odtwarzać ustalenia, nieświadomie zmieniają właściwości lub stosują zasób niezgodnie z przeznaczeniem. | Udostępnić potrzebne instrukcje, przykłady, zakres sprawdzeń i informacje o ograniczeniach. |
| Wyniki sprawdzeń samego zasobu uznano za dowód dostępności całego rozwiązania. | Pominięcie barier wynikających z treści, konfiguracji, złożenia i przebiegu zadania. | Rozpoznać zakres przydatności wcześniejszych dowodów; sprawdzić rzeczywiste użycie. |
| Za każdym razem powtarza się wszystkie sprawdzenia niezmienionego zasobu, mimo istnienia wiarygodnych wyników. | Zbędne powielanie prac, mniejsza dostępność zasobów badawczych dla nierozpoznanych właściwości. | Wykorzystywać dowody odpowiednie do wersji i warunków; uzupełniać zakres w miejscu powstawania nowych właściwości. |
| Dostosowanie zasobu polega jedynie na zmianie wyglądu lub kodu bez rozpoznania skutków. | Utrata właściwości dostępnościowych, nowe bariery i nieprzydatność wcześniejszych wyników. | Rozpoznać wpływ zmiany, udokumentować istotną odmianę, sprawdzić odpowiedni zakres. |
| Naprawiane są pojedyncze rezultaty z nieprawidłowego wspólnego zasobu. | Źródło powielania barier pozostaje, problemy powracają. | Rozpoznać wspólną przyczynę, skorygować zasób lub sposób jego użycia i potwierdzić poprawę. |
| Poprawiono zasób, ale nie rozpoznano dotychczasowych zastosowań. | Starsze kopie, lokalne odmiany i istniejące rezultaty wciąż zawierają bariery. | Ustalić zależności i zastosowania, zaplanować działania w rozwiązaniach oraz sprawdzić ich skutki. |
| Utracono dostęp do właściwego zasobu, dokumentacji lub wsparcia. | Wykonawcy powracają do niewłaściwych wzorców lub nie potrafią wprowadzać korekt. | Odtworzyć dostęp do przydatnych zasobów i wiedzy, zapewnić odpowiedzialność i trwałość wsparcia. |

Materiał [Macierz dojrzałości praktyk](macierz-dojrzalosci-praktyk-projektowania-i-tworzenia-dostepnych-rozwiazan-cyfrowych.md) wspiera rozpoznawanie dojrzałości praktyk, przede wszystkim M13 (projektowanie i wykorzystywanie wspólnych zasobów), także powiązanych obszarów M14, M17, M20–M24. Z1 rozwija praktyki organizowania warunków, usuwania przyczyn nieskuteczności i utrzymywania zdolności organizacji.

---

## 11. Powiązania z innymi materiałami i istniejącymi źródłami

### 11.1. Współdziałanie załączników

| Materiał | Co wykorzystuje Z5? | Co powstaje w zakresie Z5? |
| --- | --- | --- |
| [Z1. Organizowanie prac nad dostępnymi rozwiązaniami cyfrowymi](./organizowanie-prac-nad-dostepnymi-rozwiazaniami-cyfrowymi.md) | Ustalenia dotyczące odpowiedzialności, kompetencji, dostępu do zasobów, współpracy, wsparcia i dokumentowania. | Informacje o potrzebach, przydatności i trwałości dostępu do zasobów oraz możliwości ich poprawiania. |
| [Z2. Rozpoznawanie potrzeb użytkowników i wykorzystywanie wyników badań w projektowaniu](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md) | Wiedzę o potrzebach, zadaniach, sposobach korzystania i doświadczeniach użytkowników. | Ustalenia dotyczące powtarzalnych potrzeb, zakresu przydatności i ograniczeń zasobów w różnych zastosowaniach. |
| [Z3. Rozpatrywanie i podejmowanie decyzji funkcjonalnych, projektowych i technicznych](./rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych.md) | Mające zastosowanie wymagania, wybory funkcjonalne i techniczne, rozpoznanie wykonalności i sposoby rozstrzygania ograniczeń. | Informacje o wariantach zasobów, ich właściwościach, zależnościach, warunkach stosowania i potrzebach rozstrzygnięć. |
| [Z4. Przekładanie wymagań dostępności na projekt i wykonanie rozwiązania](./przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania.md) | Informacje o projekcie, wykonaniu, przekształceniach i rozbieżnościach. | Wybrane lub zaprojektowane zasoby, informacje o oczekiwanych właściwościach i warunkach ich prawidłowego wykorzystania. |
| [Z6. Sprawdzanie i akceptowanie rezultatów prac](./sprawdzanie-i-akceptowanie-rezultatow-prac.md) | Wyniki sprawdzeń zasobów i ich zastosowań oraz rozstrzygnięcia dotyczące rezultatów. | Określenie zasobu, jego właściwości, warunków i wcześniejszych dowodów, a także potrzeb sprawdzenia w danym zastosowaniu. |
| [Z7. Analizowanie i sprawdzanie wpływu zmian na dostępność](./analizowanie-i-sprawdzanie-wplywu-zmian-na-dostepnosc.md) | Ustalenia o skutkach zmian i potwierdzenie skuteczności korekt. | Informacje o wersjach, ograniczeniach, zależnościach, znanych zastosowaniach i potrzebie aktualizacji zasobów. |

Granice między materiałami dotyczą funkcji praktyk. Jedna czynność może dostarczyć wiedzy lub rezultatu przydatnego dla kilku materiałów. Sprawdzenie nowej wersji komponentu może równocześnie dostarczyć wiedzy o jego przydatności do użycia i podstawy akceptacji sprawdzanego rezultatu. Nie wymaga to zbędnego powtarzania badań i dokumentowania tych samych ustaleń.

### 11.2. Powiązania z innymi zaleceniami

- Zalecenia dotyczące **standardów tworzenia i publikacji treści cyfrowych** oraz **organizowania procesu tworzenia i publikacji treści** – rozwijają zasady i warunki tworzenia dostępnych treści. Z5 wspiera projektowanie, dobór i wykorzystywanie szablonów oraz innych zasobów wpływających na te rezultaty.
- Zalecenia dotyczące **zapewniania zdolności do badania dostępności cyfrowej** oraz **obserwowania i oceniania stanu dostępności i zgodności** – wspierają uzyskiwanie wiedzy wykorzystywanej przy doborze i sprawdzaniu zasobów oraz ich rzeczywistych zastosowań.
- Zalecenia dotyczące **rozwiązywania problemów dostępności cyfrowej** – wspierają rozpoznawanie przyczyn i organizowanie rozwiązywania problemów, również powtarzających się z powodu wspólnych zasobów.
- Zalecenia dotyczące **zapewniania dostępności cyfrowej rozwiązań cyfrowych w cyklu życia** – wspierają ciągłość wymagań, wiedzy, decyzji i zobowiązań w rozwiązaniach wykorzystujących zasoby wielokrotnego użycia.
- Zalecenia dotyczące **wzajemnego wsparcia jednostek i podmiotów** – wspierają organizowanie wspólnego pozyskiwania, opracowywania, udostępniania i utrzymywania przydatnych zasobów oraz wiedzy. Z5 odnosi się do właściwości i sposobów stosowania tych zasobów.
- Zalecenia w wymiarze **Zaopatrzenie**, w tym dotyczące wymagań dostępności przy nabywaniu technologii i oceny ofert oraz odbioru rozwiązań – wspierają pozyskiwanie produktów, narzędzi i zasobów oraz odpowiednich informacji i dowodów. Z5 nie ustanawia odrębnej metodyki zakupów.

### 11.3. Przydatne źródła metodyczne i techniczne

Organizacja korzysta z właściwych źródeł wymagań i technik, ustalanych stosownie do rodzaju zasobu, przewidywanego zastosowania i podstawy wymagań (Z3). W tworzeniu i stosowaniu zasobów mogą być przydatne m.in.:

- W3C WAI, [ARIA Authoring Practices Guide – wprowadzenie](https://www.w3.org/WAI/ARIA/apg/about/introduction/) oraz [informacje o ograniczeniach i stosowaniu przykładów](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/) – wzorce i wskazówki dotyczące właściwości interakcji oraz wykorzystania mechanizmów dostępności w interfejsach webowych, z objaśnieniem granic stosowania przykładowego kodu.
- W3C WAI, [Kurs dotyczący dostępnych formularzy](https://www.w3.org/WAI/tutorials/forms/) – przykłady projektowania i wykonywania formularzy, ich struktury, etykiet, instrukcji i informacji zwrotnej.
- W3C, [Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/) – przydatne wskazówki odnoszące się do narzędzi do tworzenia treści webowych, wspierania dostępnego autorstwa i szablonów.
- W3C WAI, [Techniki WCAG 2.2](https://www.w3.org/WAI/WCAG22/Techniques/) – przykładowe sposoby osiągania właściwości dostępności, również dokumentów PDF. Techniki pomagają w projektowaniu i określaniu warunków użycia; nie stanowią powszechnie obowiązkowych sposobów wykonania.
- GOV.UK Design System, [Accessibility](https://design-system.service.gov.uk/accessibility/), [Accessibility strategy](https://design-system.service.gov.uk/accessibility/accessibility-strategy/) i [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/) – przykłady systemowego zapewniania przydatności zasobów, ich rozwijania, sprawdzania i wykorzystywania w usługach.
- U.S. Web Design System, [Text input – accessibility tests](https://designsystem.digital.gov/components/text-input/accessibility-tests/) – przykład udostępnienia wyników sprawdzeń komponentu wraz z zagadnieniami wymagającymi sprawdzenia w konkretnym projekcie.

Przywołanie istniejących systemów projektowych służy pokazaniu przydatnych praktyk. Nie oznacza rekomendacji przyjęcia konkretnego systemu, jego przeniesienia do innych organizacji bez rozpoznania przydatności ani stosowania jego podstawy prawnej jako obowiązującej dla polskich podmiotów publicznych.

---

**Nota redakcyjna**: Załącznik Z5 – projekt po uzgodnionych korektach, opracowany ze wsparciem sztucznej inteligencji przeznaczony do uzgodnienia i kontroli publikacyjnej. Przykłady zasobów, zastosowań, sprawdzeń i decyzji oraz fragmenty kodu mają charakter ilustracyjny; nie są potwierdzeniem dostępności rzeczywistej implementacji.
