---
id: rozpatrywanie-i-podejmowanie-decyzji-funkcjonalnych-projektowych-i-technicznych
title: Rozpatrywanie i podejmowanie decyzji funkcjonalnych, projektowych i technicznych
description: Przewodnik rozpoznawania wymagań, rozpatrywania wariantów rozwiązań, oceny ich wykonalności i przydatności oraz rozstrzygania trudności i ograniczeń z uwzględnieniem dostępności cyfrowej.
sidebar_label: Podejmowanie decyzji
sidebar_position: 5
tags: [cykl życia rozwiązania cyfrowego, dostępność cyfrowa, projektowanie, tworzenie, rozwijanie, zarządzanie jakością]
opracowanie: Stefan Wajda
data_zgloszenia: 22 grudnia 2026 r.
ostatnia_aktualizacja: 22 grudnia 2026 r.
wersja_robocza: true
---


## 1. Cel i przeznaczenie materiału

Materiał stanowi załącznik Z3 do zalecenia 19 Sieci Dostępności Cyfrowej „Projektowanie i tworzenie dostępnych rozwiązań cyfrowych”.

Jego celem jest pomoc organizacji w dokonywaniu wyborów dotyczących rozwiązań cyfrowych, które umożliwią osiągnięcie oczekiwanych właściwości dostępnościowych i realizowanie celów różnorodnych użytkowników, oraz w uzyskiwaniu właściwych rozstrzygnięć w razie trudności, ograniczeń i potrzeby zmiany przyjętych rozwiązań.

Wiele problemów dostępności powstaje nie wskutek błędnego wykonania, lecz w wyniku wcześniejszych decyzji dotyczących rodzaju rozwiązania, sposobu realizacji zadania, organizacji informacji lub doboru technologii. Prawidłowe wykonanie niewłaściwie zaprojektowanego rozwiązania nie prowadzi do osiągnięcia oczekiwanego rezultatu.

### 1.1. Kiedy korzystać z materiału

Przewodnik jest przydatny, gdy organizacja:

- wybiera rodzaj i formę rozwiązania, np. sposób udostępnienia informacji, dokumentu lub usługi;
- rozpatruje warianty przebiegu zadania, funkcji, struktury informacji lub sposobów korzystania;
- wybiera technologię, platformę, narzędzie autorskie, komponent lub sposób integracji;
- rozpoznaje wymagania dostępności istotne dla podejmowanej decyzji;
- nie dysponuje wystarczającą wiedzą o przydatności albo wykonalności przyjmowanych założeń;
- rozpoznaje nowe lub odziedziczone ograniczenia, w tym zależności od innych podmiotów;
- potrzebuje rozstrzygnięcia rozbieżności lub zmiany rozwiązania przyjętego wcześniej;
- chce zachować wiedzę o podstawach decyzji dla osób projektujących, wykonujących, sprawdzających i rozwijających rozwiązanie.

Materiał jest przeznaczony także dla osób samodzielnie przygotowujących treści i proste rozwiązania. Nie zakłada istnienia odrębnych zespołów projektowych ani formalnych organów zatwierdzających każdą decyzję.

### 1.2. Oczekiwany rezultat

Po skorzystaniu z przewodnika organizacja potrafi:

- ustalić mające zastosowanie wymagania dostępności oraz odnieść je do przedmiotu decyzji;
- rozpoznać możliwe rozwiązania i ich konsekwencje dla różnorodnych użytkowników;
- ocenić możliwość uzyskania oczekiwanych właściwości w przewidywanych warunkach korzystania;
- ustalić znaczenie ograniczeń, ich przyczyny i możliwy zakres wpływu na ich usunięcie;
- podejmować uzasadnione decyzje albo rozpoznawać potrzebę uzupełnienia wiedzy, zapewnienia warunków działania lub uzyskania rozstrzygnięcia;
- zapisywać podstawy istotnych decyzji w formie przydatnej do dalszych prac.

Materiał nie ustanawia nowych wymagań dostępności, obligatoryjnej metodyki oceny wariantów, kompletnej metodyki doboru technologii ani procedury zamawiania lub odbioru rozwiązań. Nie rozstrzyga również podstaw prawnych stosowania wyjątków lub odstępstw. Koncentruje się na funkcji podejmowania decyzji w procesie kształtowania dostępności.

---

## 2. Podejmowanie decyzji z uwzględnieniem dostępności

### 2.1. Przedmioty decyzji

Dostępność jest uwzględniana przy dokonywaniu wszystkich istotnych wyborów dotyczących rozwiązania, a nie jedynie przy podejmowaniu decyzji określanych jako dostępnościowe.

| Przedmiot decyzji | Pytanie ilustrujące przedmiot wyboru | Znaczenie dla dostępności |
| --- | --- | --- |
| Rodzaj i forma rozwiązania | Czy cel realizować za pomocą strony z informacją, dokumentu, formularza, aplikacji lub połączenia kilku form? | Możliwość uzyskania informacji i wykonania zadania różnymi sposobami. |
| Zakres i funkcje | Jakiej funkcji użytkownik rzeczywiście potrzebuje? Jakie czynności można uprościć lub wyeliminować? | Ograniczanie zbędnych barier związanych z przebiegiem i wymaganiami zadania. |
| Przebieg zadania | Czy użytkownik realizuje zadanie w jednym widoku, w kilku krokach lub z możliwością powrotu? | Orientacja, ciągłość działania, obsługa błędów i zakończenie zadania. |
| Struktura, treść i interakcja | W jaki sposób przekazywać informacje i umożliwiać wybór, wprowadzenie danych lub uzyskanie wyniku? | Możliwość percepcji, rozumienia, nawigacji, obsługi i współpracy z technologiami wspomagającymi. |
| Technologia i architektura | Jaka technologia umożliwia osiąganie wymaganych właściwości w przyjętym środowisku? | Dostępność mechanizmów technologicznych oraz możliwość ich prawidłowego użycia i utrzymania. |
| Komponent, wzorzec lub szablon | Czy wykorzystać zasób istniejący, dostosować go czy opracować inny? | Przydatność zasobu w konkretnym zastosowaniu i ryzyko powielania barier. |
| Konfiguracja, integracja i przekształcenie | W jaki sposób połączyć rozwiązania lub przekształcić treść bez utraty istotnych właściwości? | Wpływ konfiguracji i zależności na dostępność rzeczywistego rezultatu oraz całego zadania. |
| Zmiana istniejącego lub przyjętego rozwiązania | Czy zachować dotychczasowe rozwiązanie, poprawić je, zmienić zakres albo zastosować inne? | Zachowanie osiągniętych właściwości, usuwanie barier i ograniczanie ryzyka wprowadzenia nowych. |

Rozróżnienie decyzji funkcjonalnych, projektowych i technicznych porządkuje pytania, ale nie oznacza odrębnych etapów realizacji. Wynik próby technicznej może prowadzić do zmiany funkcji lub przebiegu zadania, a wyniki badań z użytkownikami do rozpatrzenia innej technologii.

### 2.2. Co stanowi podstawę decyzji

| Rodzaj informacji | Znaczenie w podejmowaniu decyzji |
| --- | --- |
| Cel użytkownika i zadania | Pozwalają ustalić, jaki rezultat ma osiągnąć użytkownik, nie tylko jakie rozwiązanie ma powstać. |
| Wymagania dostępności | Określają właściwości, które organizacja zapewnia odpowiednio do mających zastosowanie wymagań. |
| Wiedza o użytkownikach | Umożliwia rozpoznanie potrzeb, sposobów i warunków korzystania oraz skutków poszczególnych wariantów. |
| Wariant rozwiązania | Przedstawia możliwy sposób osiągnięcia rezultatu z określonymi właściwościami, zależnościami i warunkami realizacji. |
| Ustalenie o wykonalności | Dostarcza wiedzy o możliwości osiągnięcia oczekiwanych właściwości w określonym zastosowaniu. |
| Ograniczenie | Wskazuje okoliczność utrudniającą lub uniemożliwiającą realizację przyjętego rozwiązania w rozpoznanych warunkach. |
| Ryzyko | Wskazuje możliwość wystąpienia niepożądanego skutku i potrzebę odpowiedniego działania mimo niepełnej wiedzy. |
| Dowód | Dostarcza podstawy wniosku dotyczącego wymagania, potrzeby, przydatności lub wykonalności wariantu, w granicach jego zakresu i jakości. |
| Rozstrzygnięcie | Określa, co przyjęto i na jakiej podstawie, albo jakie informacje, działania czy decyzje są jeszcze potrzebne. |

Organizacja odróżnia stwierdzoną barierę od ryzyka wystąpienia bariery oraz rozpoznane ograniczenie od przypuszczenia dotyczącego ograniczenia. Brak dowodu spełnienia wymagania nie jest sam przez się dowodem jego niespełnienia. Nie stanowi też podstawy do uznania, że wymaganie jest spełnione.

Wymagania, potrzeby, ryzyka i możliwości nie są równoważnymi pozycjami w rankingu. Wymagania, które mają zastosowanie, stanowią warunki osiągnięcia oczekiwanego rezultatu. Organizacja nie uznaje niższej ceny, krótszego czasu realizacji, popularności lub atrakcyjności wizualnej za kompensację niespełnienia takiego wymagania. Wśród możliwych rozwiązań uwzględnia natomiast ich koszty, przydatność, trwałość i inne istotne właściwości.

### 2.3. Podstawowy sposób działania

Organizacja:

1. Określa przedmiot decyzji, cel użytkownika i oczekiwany rezultat oraz moment, w którym potrzebny jest wybór.
2. Rozpoznaje wymagania, potrzeby użytkowników i przydatną wiedzę o istniejących rozwiązaniach.
3. Rozpatruje możliwe warianty, ich właściwości, konsekwencje dla dostępności i ryzyka.
4. Uzyskuje odpowiednią do znaczenia decyzji podstawę oceny wykonalności, rozpoznaje ograniczenia i możliwe sposoby ich przezwyciężania.
5. Dokonuje uzasadnionego wyboru, kieruje zagadnienie do uzupełniającego rozpoznania albo uzyskuje rozstrzygnięcie wykraczające poza możliwości uczestników prac.
6. Zachowuje podstawę decyzji, przekłada istotne ustalenia na projekt i zadania oraz określa potrzebne sprawdzenia.
7. Powraca do decyzji, gdy nowe ustalenia lub zmiana warunków mogą podważać jej podstawę.

Działania nie tworzą obowiązkowej sekwencji odrębnych etapów. Mogą być realizowane w jednym zadaniu, przeplatać się i powtarzać. Nie każde zadanie wymaga rozpatrywania kilku sztucznie tworzonych wariantów, jeśli przydatność istniejącego rozwiązania jest dobrze uzasadniona i nie pojawiły się okoliczności mogące ją podważać.

### 2.4. Uproszczony sposób działania

W niewielkich pracach organizacja może korzystać z kilku pytań, utrwalając odpowiedzi w istniejącym opisie projektu lub zadania:

1. Co użytkownik chce osiągnąć i jakiej decyzji potrzeba?
2. Jakie wymagania dostępności i potrzeby użytkowników są istotne dla tego wyboru?
3. Jakie rozwiązania są możliwe, jakie mają konsekwencje dla użytkowników i czy można je wykonać?
4. Co już potwierdzono, a czego jeszcze nie wiadomo? Czy istnieje ograniczenie i kto może wpłynąć na jego usunięcie?
5. Co przyjęto i dlaczego albo jakie rozstrzygnięcie, wsparcie czy sprawdzenie jest potrzebne?
6. Co wynika z decyzji dla projektu, wykonania i sprawdzeń? Gdzie zachowano potrzebną wiedzę?

Proporcjonalność dotyczy sposobu rozpoznawania, porównywania i dokumentowania. Nie oznacza ograniczenia zakresu mających zastosowanie wymagań. Niewielka organizacja prowadząca ważną usługę lub dokonująca trudno odwracalnego wyboru może potrzebować więcej wiedzy i większego wsparcia niż duża organizacja w prostym, powtarzalnym zadaniu.

---

## 3. Rozpoznawanie wymagań dostępności właściwych dla przedmiotu decyzji

### 3.1. Rozróżnienie źródła wymagania od sposobu jego realizacji

Rozpoznanie wymagań nie polega na przywołaniu ogólnego hasła „zgodność z WCAG” bez określenia, do jakiego rozwiązania, zakresu i kontekstu ma się ono odnosić.

Organizacja rozróżnia:

- wymagania wynikające z mających zastosowanie przepisów i źródeł, do których te przepisy się odnoszą;
- wymagania wynikające z przyjętych zobowiązań, standardów organizacji, uzgodnień, warunków zamówienia lub innych właściwych podstaw;
- oczekiwane właściwości wynikające z rozpoznanych potrzeb użytkowników i zamierzonych celów, również wykraczające poza minimalne wymagania;
- techniki, instrukcje i wzorce, które opisują możliwe sposoby osiągania właściwości;
- podstawy i metody sprawdzenia określonej właściwości.

Technika realizacji nie jest automatycznie wymaganiem. Wskazówki dotyczące użycia określonego elementu HTML mogą być przydatne, ale nie stanowią powszechnego obowiązku zastosowania tego samego mechanizmu w dokumentach, aplikacjach natywnych i innych technologiach. Wybór sposobu wykonania pozostaje przedmiotem projektu i jego realizacji.

Jednocześnie samo wskazanie techniki, komponentu lub narzędzia jako wspierającego dostępność nie potwierdza osiągnięcia wymaganej właściwości w konkretnym rezultacie.

### 3.2. Ustalanie właściwego zakresu

Organizacja rozpoznaje wymagania w odniesieniu do rozwiązania jako całości i części, których dotyczy podejmowana decyzja. Uwzględnia także funkcje, zależności i warunki korzystania, które mogą się zmienić wskutek wyboru.

Przykładowe pytania:

| Obszar | Pytania pomagające ustalić zakres |
| --- | --- |
| Przedmiot | Jakiego produktu, usługi, treści, funkcji, dokumentu lub etapu zadania dotyczy wybór? |
| Podstawa | Jakie przepisy, normy, standardy, zobowiązania lub inne ustalenia mają zastosowanie? Jaką wersję źródła przyjęto i dlaczego? |
| Rodzaj rozwiązania | Czy rozwiązanie jest treścią webową, dokumentem nietożsamym z web, oprogramowaniem, narzędziem autorskim, usługą złożoną lub obejmuje kilka takich części? |
| Funkcje i właściwości | Które wymagania odnoszą się do przewidywanych funkcji, treści, sposobu interakcji, komunikacji i współpracy z innymi rozwiązaniami? |
| Warunki stosowania | Czy określone wymaganie zależy od występowania danej funkcji, rodzaju treści, technologii albo innych warunków? |
| Zakres wpływu decyzji | Czy wybór dotyczy więcej niż pojedynczej kontrolki lub formatu, np. innych kroków, składowych, powiązanych treści i narzędzi redakcyjnych? |
| Wiedza i sporne kwestie | Co wiadomo o zakresie wymagań, czego nie ustalono i kto może pomóc wyjaśnić wątpliwość? |

Rozpoznanie zakresu wymagań jest rozwijane, gdy zmienia się przedmiot projektowania. Wybór innej formy, np. oprogramowania zamiast publikacji webowej, może powodować zmianę właściwych odniesień technicznych. Nie oznacza automatycznie zmiany obowiązków prawnych; ich zakres wynika z odpowiedniej podstawy.

Zakres wymagań dotyczących decyzji nie jest tożsamy z pełnym zakresem wymagań dotyczących całego rozwiązania. Organizacja może skorzystać z rozpoznania już dokonanego dla rozwiązania i doprecyzować zagadnienia, których dotyczy wybór. Wymagania nieuwzględnione w szczegółowym opisie danej decyzji nie przestają mieć zastosowania do rozwiązania.

### 3.3. Korzystanie ze źródeł

Punktem wyjścia jest ustalenie, jakie wymagania obowiązują lub zostały przyjęte dla danego rozwiązania, a nie wybór najłatwiejszej do zastosowania listy kontrolnej. Przydatnymi punktami odniesienia mogą być:

| Źródło | Sposób korzystania przy podejmowaniu decyzji |
| --- | --- |
| [Ustawa o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych](https://eli.gov.pl/eli/DU/2019/848/ogl), w aktualnym brzmieniu | Ustalenie zakresu mających zastosowanie obowiązków, w tym wymagań wskazanych w ustawie i załączniku. |
| [ETSI EN 301 549 V3.2.1 (2021-03)](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf) i odpowiednie wydanie Polskiej Normy | Rozpoznawanie wymagań dotyczących właściwości produktów i usług ICT, odpowiednio do podstawy, wersji i przedmiotu decyzji. Norma zawiera między innymi odrębne części dotyczące treści webowych (9), dokumentów nietożsamych z web (10), oprogramowania (11) oraz wymagania odnoszące się do innych właściwości produktów i usług. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) i właściwa wersja WCAG | Rozpoznawanie kryteriów sukcesu w kontekście treści webowych, z uwzględnieniem warunków i zakresu zgodności. Wersja przyjęta do projektowania nie zastępuje ustalenia wersji i zakresu wymagań mających zastosowanie. |
| [WCAG2ICT](https://www.w3.org/TR/wcag2ict/) | Wykorzystywanie wskazówek informacyjnych dotyczących odnoszenia WCAG do dokumentów i oprogramowania nietożsamych z web. Materiał nie ustanawia autonomicznych wymagań. |
| [ATAG 2.0](https://www.w3.org/TR/ATAG20/) | Rozpoznawanie istotnych zagadnień dostępności narzędzi do tworzenia treści webowych: możliwości korzystania z narzędzia przez twórców oraz wspierania wytwarzania dostępnych treści. |
| [Objaśnienia WCAG i techniki W3C](https://www.w3.org/WAI/WCAG22/Understanding/understanding-techniques) | Interpretowanie kryteriów i rozpatrywanie możliwych sposobów ich spełniania. Dobór techniki zależy od kontekstu, właściwej technologii i jej wspierania dostępności. |
| Wymagania i uzgodnienia organizacji, dokumentacja produktu, wyniki ocen oraz instrukcje projektowe i techniczne | Ustalanie zakresu dodatkowych oczekiwań, możliwych sposobów realizacji, zależności i warunków użycia. |

Na przykład przy projektowaniu strony internetowej lub aplikacji mobilnej objętej ustawą o dostępności cyfrowej organizacja ustala wymagania na podstawie jej aktualnego brzmienia, w tym art. 5 i załącznika. W art. 5 ust. 3 przewidziano uznanie wymagań załącznika za spełnione w przypadku zapewnienia dostępności z uwzględnieniem wymagań pkt 9, 10 i 11 Polskiej Normy wprowadzającej ETSI EN 301 549 V3.2.1:2021. Odniesienie to pomaga rozpoznać właściwe wymagania dla różnych rodzajów zasobów. Nie oznacza automatycznego objęcia wszystkich rozwiązań cyfrowych tym samym zakresem obowiązków ani przyjęcia WCAG 2.2 jako obowiązującej podstawy ustawowej przez sam fakt opublikowania nowszej wersji WCAG.

Wskazane wydania i materiały stanowią punkty odniesienia zgodne z zakresem tego opracowania, nie wykaz obowiązujących wymagań dla wszystkich produktów i usług. Przed przyjęciem podstawy wymagań organizacja rozpoznaje aktualne przepisy, wersje źródeł, właściwe warunki ich stosowania oraz swoje zobowiązania.

W razie wątpliwości korzysta z odpowiedniego wsparcia, np. osoby posiadającej kompetencje w badaniu dostępności, specjalisty technologicznego, osoby interpretującej wymagania prawne lub osoby odpowiedzialnej za określenie wymagań w pracach powierzanych. Nie zastępuje wyjaśnienia wątpliwości domniemaniem, że wymaganie nie ma zastosowania.

### 3.4. Odniesienie wymagań do przedmiotu wyboru

W rozpatrywaniu decyzji przydatne może być zestawienie wymagania, obszaru jego zastosowania, znaczenia dla wyboru i podstawy rozpoznania. Nie musi ono stanowić odrębnego dokumentu.

Przykład: organizacja rozpatruje sposób udostępnienia funkcji dodawania załącznika w usłudze webowej. W tabeli wskazano przykładowe odniesienia do WCAG, nie pełny zakres wymagań dla usługi ani dla całego modułu.

| Zagadnienie i przykładowe odniesienie | Znaczenie dla wyboru rozwiązania | Pytanie lub potrzeba dowodowa |
| --- | --- | --- |
| Obsługa klawiaturą – WCAG 2.1.1 | Funkcji wyboru pliku nie można oprzeć wyłącznie na czynności przeciągania obiektu za pomocą wskaźnika. | Czy moduł zapewnia dostępny mechanizm wyboru pliku oraz obsługę istotnych działań klawiaturą? |
| Informacje i relacje, etykiety lub instrukcje – WCAG 1.3.1, 3.3.2 | Użytkownik może rozpoznać pole, jego znaczenie i istotne warunki dodania pliku; sposób prezentowania instrukcji jest częścią projektu. | Jak instrukcje, etykiety i zależności można zapewnić w każdym rozpatrywanym wariancie? |
| Identyfikacja błędu – WCAG 3.3.1 | Niepowodzenie musi być możliwe do rozpoznania w odniesieniu do wykrytego błędu wprowadzania danych, w zakresie kryterium. | Czy można zapewnić tekstową identyfikację błędu, także przy ograniczeniach gotowego modułu? |
| Nazwa, rola, wartość oraz komunikaty o stanie – WCAG 4.1.2, 4.1.3 | Właściwe informacje o kontrolkach i istotnych zmianach stanu są dostępne programowo, stosownie do zakresu kryteriów. | Czy technologia i integracja umożliwiają udostępnienie tych informacji w używanych środowiskach? Czy udostępnienie komunikatu nie jest zależne wyłącznie od zmiany wizualnej? |
| Kolejność fokusu – WCAG 2.4.3 | W projekcie można zachować logiczne poruszanie się między elementami i etapami działania. | Jak moduł wpływa na kolejność fokusu po wyborze pliku, wystąpieniu błędu lub zmianie widoku? |
| Cały przebieg zgłoszenia i przydatność dla użytkownika | Wybór modułu uwzględnia możliwość ukończenia zadania, nie tylko wywołania funkcji wyboru pliku. | Czy użytkownik rozpoznaje rezultat, może poprawić błąd i kontynuować zadanie? Co trzeba potwierdzić w integracji? |

Przytoczone identyfikatory pomagają powiązać decyzję z konkretnymi kryteriami. Dokładne znaczenie i warunki ich stosowania ustala się na podstawie właściwego tekstu wymagań. Nie są one skróconymi zamiennikami kryteriów.

Takie rozpoznanie pozwala trafniej określić pytania dotyczące użytkowników (Z2), wariantów i wykonalności (Z3) oraz późniejsze właściwości projektu (Z4). Dobór szczegółowego sposobu wykonania i metody sprawdzenia jest rozwijany stosownie do dokonanego wyboru.

### 3.5. Wymagania, które nie mają zastosowania, i brak rozpoznania

W odniesieniu do konkretnego rozwiązania organizacja może ustalić, że warunki stosowania danego wymagania nie występują. Inna sytuacja zachodzi, gdy wymaganie ma zastosowanie, lecz nie ustalono sposobu jego spełnienia, nie uzyskano dowodu albo rozpoznano niespełnienie.

Przykładowo wymaganie dotyczące określonego rodzaju treści multimedialnej może nie mieć zastosowania do rozwiązania, w którym takiej treści nie przewidziano. Jeżeli treść występuje, ale narzędzie lub wykonawca nie pozwala przygotować potrzebnego odpowiednika, jest to zagadnienie wykonalności lub ograniczenia, a nie automatycznie brak zastosowania wymagania.

Organizacja zachowuje tę różnicę w rozpoznawaniu zakresu i rozstrzyganiu trudności. Jeżeli nie można ustalić zastosowania wymagania, wskazuje potrzebę wyjaśnienia, a nie uznaje go za nieobowiązujące.

---

## 4. Rozpatrywanie możliwych rozwiązań

### 4.1. Rozpoczynanie od celu, a nie od przyjętej formy

Organizacja rozpatruje możliwe sposoby realizacji tego, co użytkownik chce osiągnąć. Wyodrębnienie potrzebnej funkcji może prowadzić do wyboru rozwiązania prostszego, bardziej dostępnego i łatwiejszego do utrzymania niż początkowo zakładano.

Przykład: jeżeli celem jest odszukanie informacji o terminach i zasadach przyjęć, przed wyborem rozbudowanego kalendarza organizacja rozważa uporządkowaną listę, tabelę, wyszukiwarkę lub kombinację form. Potrzeba użytkownika nie przesądza od razu o rodzaju kontrolki czy platformy. Jeżeli zasadniczym celem jest skuteczne złożenie zgłoszenia, sama możliwość wprowadzenia danych do formularza nie rozstrzyga o przydatności całej usługi.

W określonych przypadkach rodzaj lub forma rozwiązania może wynikać z innych wymagań, np. dotyczących obiegu dokumentu lub przechowywania informacji. Wtedy organizacja rozpatruje warianty w granicach tych ustaleń albo uzyskuje rozstrzygnięcie o możliwości ich zmiany. Nie przyjmuje bez sprawdzenia, że dotychczasowy sposób działania jest jedynym dopuszczalnym.

### 4.2. Rozpoznawanie wariantów

Stosownie do charakteru decyzji organizacja może rozpatrywać:

- wykorzystanie sprawdzonego rozwiązania bez istotnych zmian;
- dostosowanie istniejącego rozwiązania, komponentu, szablonu lub platformy;
- inną formę lub strukturę udostępniania informacji albo inny przebieg zadania;
- wykorzystanie innej technologii lub innego rozwiązania technicznego;
- zmianę organizacji zadania i ograniczenie zbędnych czynności;
- połączenie dostępnych sposobów korzystania, jeżeli odpowiada potrzebom i wymaganiom;
- pozyskanie wsparcia lub zmianę warunków realizacji, które umożliwią zastosowanie rozpatrywanego rozwiązania.

Wariant z zachowaniem istniejącego sposobu działania jest rzeczywistą możliwością do rozpatrzenia, gdy można ocenić jego przydatność. Nie otrzymuje pierwszeństwa tylko dlatego, że jest znany i był stosowany wcześniej.

Organizacja korzysta z ustaleń badań z użytkownikami i wcześniejszych doświadczeń, oceniając ich przydatność w obecnym kontekście (Z2). Rozpoznanie wariantów może wskazać nowe pytania badawcze. Nie trzeba prowadzić odrębnego badania każdego wariantu, jeżeli istnieje wystarczająca podstawa wyboru lub odrzucenia go.

### 4.3. Kryteria porównania

| Obszar porównania | Co rozpatruje organizacja? |
| --- | --- |
| Mające zastosowanie wymagania | Czy wariant daje podstawę do osiągnięcia wymaganych właściwości? Czy rozpoznano niespełnienie, brak zastosowania, istotną niewiedzę lub warunek realizacji? |
| Cele i potrzeby użytkowników | Czy wariant umożliwia wykonanie całego zadania różnorodnym użytkownikom, w przewidywanych warunkach i bez zbędnych barier? |
| Wykonalność techniczna | Czy dostatecznie rozpoznano możliwość osiągnięcia właściwości w konkretnej technologii, konfiguracji i integracji? |
| Warunki organizacyjne | Czy są dostępne odpowiednie kompetencje, narzędzia, uprawnienia, czas, środki i wsparcie? Jak można uzupełnić braki? |
| Ryzyko i zależności | Gdzie mogą powstać bariery, jakie będą ich skutki i od czego zależy zapobieganie im? |
| Odwracalność wyboru | Jak trudna będzie zmiana, jeżeli założenia okażą się nietrafne? Czy można sprawdzić wariant przed utrwaleniem wyboru? |
| Trwałość i rozwijanie | Czy możliwe jest zachowywanie dostępności przy kolejnych zmianach? Czy istnieje ryzyko uzależnienia od niewspieranego komponentu lub niedostępnego wykonawcy? |
| Nakłady i inne cele | Jakie zasoby są potrzebne do wykonania, sprawdzenia, utrzymania i zmiany rozwiązania? Jak wariant oddziałuje na bezpieczeństwo, ochronę informacji i inne uzasadnione cele? |

Znaczenie poszczególnych kryteriów zależy od konkretnego wyboru. Przy porównywaniu wariantów organizacja oddziela warunki, które muszą być spełnione, od kryteriów preferencji i dodatkowych korzyści. Nie sumuje niespełniania wymagań z pozytywnymi właściwościami innych obszarów w sposób prowadzący do uznania niespełnienia za dopuszczalne.

Wymagania dotyczące bezpieczeństwa, ochrony informacji, sposobu realizacji zadania i dostępności mogą stwarzać potrzebę rozpatrzenia wariantów uwzględniających kilka celów jednocześnie. Konflikt pomiędzy założeniami wymaga rozpoznania, a nie automatycznej rezygnacji z jednej z wymaganych właściwości.

### 4.4. Uwzględnianie ryzyka i niepewności

Rozpatrywanie ryzyka uwzględnia możliwy skutek dla użytkownika, zakres osób i zadań narażonych na barierę, możliwość zapobiegania barierze oraz jakość posiadanej wiedzy. Nie ogranicza się do szacowania prawdopodobieństwa na podstawie liczby wcześniejszych zgłoszeń.

Przykładowe pytania:

- Czy potencjalna trudność uniemożliwi realizację celu, spowoduje konieczność skorzystania z pomocy, utratę czasu lub powtarzanie pracy?
- Czy problem dotyczy ważnego albo niezbędnego etapu zadania?
- Czy ta właściwość zależy od produktu lub konfiguracji, na które organizacja ma ograniczony wpływ?
- Czy występuje ryzyko powielenia bariery przez szablon, komponent lub platformę?
- Czy po podjęciu decyzji jej zmiana będzie trudna lub kosztowna?
- Co można ustalić wcześniej za pomocą konsultacji, badań, prototypu, próby technicznej lub istniejącego dowodu?

Bariera dotycząca niewielkiej liczby użytkowników może uniemożliwiać im wykonanie istotnego zadania. Ryzyko nie jest wyłącznie funkcją liczby użytkowników. Dodatkowo brak zgłoszeń może wynikać z niemożności korzystania lub zaniechania zadania.

Ważne i trudno odwracalne wybory wymagają odpowiedniej podstawy przed utrwaleniem rozwiązania, np. przed zakupem platformy, przyjęciem formatu w całej organizacji lub wdrożeniem wspólnego komponentu. W drobnych, łatwo odwracalnych wyborach odpowiednie może być wykorzystanie aktualnej wiedzy i wykonanie prostego sprawdzenia.

### 4.5. Przykładowa forma porównania

| Informacja | Wariant A | Wariant B | Wariant C (jeżeli potrzebny) |
| --- | --- | --- | --- |
| Sposób realizacji celu | | | |
| Wymagania i oczekiwane właściwości | | | |
| Przydatność w przewidywanych warunkach korzystania | | | |
| Dowody, ograniczenia i nierozpoznane zagadnienia | | | |
| Warunki wykonalności i zakres wpływu | | | |
| Ryzyka dla użytkowników i możliwość reakcji | | | |
| Nakłady, trwałość i odwracalność | | | |
| Wniosek: przydatność, warunki lub dalsze działania | | | |

Porównanie nie jest obowiązkową punktacją. W prostej sytuacji wystarcza zwięzłe przedstawienie przyjętego wariantu i powodu, dla którego nie ma potrzeby dalszego rozpatrywania innych możliwości. W sytuacji złożonej tabela może stanowić część karty decyzji opisanej w sekcji 8.

---

## 5. Rozpoznawanie wykonalności i przydatności technologii

### 5.1. Przedmiot oceny wykonalności

Wykonalność oznacza tutaj możliwość osiągnięcia oczekiwanych właściwości rozwiązania w przewidywanych warunkach realizacji i korzystania. Nie sprowadza się do ustalenia, że dana technologia istnieje, działa albo jest przez producenta opisywana jako dostępna.

Organizacja rozróżnia:

- możliwość zapewnienia danej właściwości za pomocą określonej technologii;
- możliwość jej zapewnienia w konkretnym produkcie, wersji, konfiguracji i zastosowaniu;
- możliwość prawidłowej realizacji w warunkach organizacji, w tym przy wykorzystaniu dostępnych narzędzi, kompetencji i wsparcia;
- możliwość zachowania właściwości w zintegrowanym rozwiązaniu oraz podczas kolejnych prac;
- wiedzę o rzeczywistych właściwościach wykonanego rezultatu.

Rozpoznanie możliwości technicznej nie jest jeszcze potwierdzeniem prawidłowego wykonania ani zgodności gotowego rozwiązania. Podobnie brak możliwości wykonania pracy przez konkretną osobę nie przesądza o niewykonalności technicznej.

### 5.2. Pytania przy wyborze technologii, platformy i komponentów

| Obszar | Pytania pomocnicze |
| --- | --- |
| Właściwości podstawowe | Czy technologia i konkretne rozwiązanie umożliwiają zapewnienie potrzebnej struktury, semantyki, identyfikacji elementów, interakcji i informacji o stanie? |
| Sposoby obsługi | Czy można zapewnić obsługę odpowiednimi sposobami, np. bez precyzyjnego wskazywania, za pomocą klawiatury, metod alternatywnych lub dotyku? |
| Współpraca z technologiami wspomagającymi | Czy rozwiązanie udostępnia właściwe informacje, stany i mechanizmy interakcji? Jak sprawdzić współpracę w istotnych środowiskach i przy rzeczywistych zadaniach? |
| Prezentacja i preferencje | Czy można zapewnić potrzebne właściwości prezentacji, indywidualne ustawienia użytkowników i odpowiednie zachowania przy zmianie warunków wyświetlania? |
| Konfiguracja i dostosowanie | Czy potrzebne właściwości występują w standardowej konfiguracji? Czy można je uzyskać przez dostępne ustawienia, rozszerzenie lub zmianę kodu? |
| Integracja | Czy właściwości zachowują się podczas łączenia komponentów, przechodzenia między widokami i korzystania z usług zewnętrznych? Czy dostępny element działa także w całym zadaniu? |
| Narzędzia autorskie | Czy osoby przygotowujące i redagujące treści mogą korzystać z narzędzia? Czy narzędzie umożliwia tworzenie, sprawdzanie i zachowywanie potrzebnych właściwości treści w rzeczywistym procesie publikowania lub konwersji? |
| Wersje i utrzymanie | Czy będzie możliwe zachowywanie właściwości po aktualizacji, zmianie konfiguracji lub komponentu? Kto zapewnia wsparcie i usuwanie problemów? |
| Warunki działania | Czy organizacja ma potrzebne uprawnienia, kompetencje, dokumentację, dostęp do środowiska próbnego i środki? Jakie zasoby można uzyskać wspólnie lub zewnętrznie? |
| Zakres własnego wpływu | Które właściwości organizacja może zmieniać, a które zależą od producenta, dostawcy, podmiotu prowadzącego platformę lub innej organizacji? |

Pytania odnoszą się do przedmiotu wyboru. Nie tworzą uniwersalnej listy testów produktu. Inne zagadnienia będą istotne przy wyborze narzędzia do edycji dokumentów, inne przy wyborze komponentu formularza lub integracji usługi uwierzytelniającej.

W przypadku narzędzi autorskich przydatne są odwołania do wymagań i wskazówek odnoszących się zarówno do dostępności samego narzędzia, jak i do wspierania wytwarzania dostępnych treści. Przykładowe punkty odniesienia to właściwe wymagania EN 301 549 dotyczące narzędzi autorskich (11.8 w wydaniu V3.2.1) oraz ATAG 2.0 w zakresie narzędzi do tworzenia treści webowych. Rozpoznanie rodzaju narzędzia i podstawy wymagań poprzedza przypisanie konkretnych postanowień.

### 5.3. Podstawy rozpoznania wykonalności

| Źródło lub sposób uzyskania wiedzy | Przykładowa przydatność | Ograniczenia wymagające uwzględnienia |
| --- | --- | --- |
| Właściwa specyfikacja i dokumentacja techniczna | Wskazują możliwości, mechanizmy i warunki przewidziane przez technologię lub produkt. | Nie dowodzą, że mechanizmy zostały właściwie zaimplementowane, skonfigurowane i zastosowane. |
| Informacja dostawcy lub raport o zgodności produktu | Pozwala rozpoznać deklarowane właściwości, zakres wspierania wymagań oraz znane ograniczenia. | Istotne są wersja, zakres, podstawa i aktualność informacji. Nie rozstrzyga o właściwościach nieobjętych raportem ani o przyszłej konfiguracji i integracji. |
| Wcześniejsze wyniki sprawdzeń i doświadczenia | Mogą dostarczać wiedzy o sprawdzonym sposobie realizacji i rozpoznanych problemach. | Trzeba ustalić zgodność przedmiotu, wersji, konfiguracji, kontekstu i potrzeby decyzji. |
| Konsultacja ze specjalistą, innym podmiotem lub użytkownikami | Ułatwia rozpoznanie potrzeb, możliwości i ograniczeń, a także ustalenie pytań do dalszych prób. | Opinia lub doświadczenie nie zastępują dowodu dotyczącego określonego zachowania, gdy wniosek wymaga takiego dowodu. |
| Demonstracja, środowisko próbne lub próba techniczna | Pozwalają sprawdzić możliwość uzyskania wskazanych właściwości w określonym produkcie i środowisku. | Wyniki nie obejmują automatycznie pozostałych właściwości, innych wersji, środowisk i przebiegów zadań. |
| Prototyp i badanie z użytkownikami | Umożliwiają rozpoznanie przydatności projektowanego przebiegu, sposobów korzystania i niektórych właściwości technicznych. | Wnioski zależą od właściwości prototypu, zakresu badań i potrzebnych środowisk. Prototyp nie jest gotowym produktem. |

Organizacja może łączyć źródła wiedzy. Istotna informacja z dokumentacji może wskazywać możliwość dostosowania modułu, próba techniczna potwierdzić działanie mechanizmu, a badanie projektu z użytkownikami ujawnić, że mimo tego mechanizmu przebieg zadania wymaga zmiany.

W razie ważnej niepewności organizacja pozyskuje dowód odnoszący się bezpośrednio do zagadnienia, zanim dokona wyboru zależnego od jego rozstrzygnięcia.

### 5.4. Przygotowywanie próby technicznej na potrzeby decyzji

Próba techniczna nie musi być rozbudowanym prototypem kompletnej usługi. Może odnosić się do określonej właściwości, ograniczenia lub sposobu połączenia elementów, których rozpoznanie ma istotne znaczenie dla wyboru.

Przykładowe informacje potrzebne do przygotowania i wykorzystania próby:

| Informacja | Pytanie |
| --- | --- |
| Decyzja | Jakiego wyboru dotyczy próba i przed czym ma uchronić organizację? |
| Założenie i oczekiwana właściwość | Co ma zostać potwierdzone lub podważone? |
| Przedmiot próby | Jaką wersję produktu, komponent, konfigurację, fragment funkcji lub przebieg zadania sprawdzamy? |
| Warunki | Jakie zależności, środowiska, technologie wspomagające, sposoby korzystania i dane mają znaczenie? |
| Sposób sprawdzenia | Jak zaobserwować oczekiwane zachowanie oraz istotne stany lub przejścia? Jakich kompetencji potrzeba? |
| Kryterium wniosku | Jakie ustalenie pozwoli uznać założenie o wykonalności za wsparte wynikiem? Co wskaże potrzebę korekty lub dalszego rozpoznania? |
| Wynik i ograniczenia | Co rzeczywiście potwierdzono, czego nie sprawdzono, pod jakimi warunkami rezultat jest przydatny? |
| Rozstrzygnięcie | Co wynika z próby dla wyboru rozwiązania? Jakie warunki trzeba zachować i co będzie jeszcze sprawdzane? |

Przykład: przy wyborze platformy przeznaczonej do udostępniania dokumentów można zweryfikować próbkę procesu tworzenia, eksportu i publikowania dokumentu zawierającego istotną strukturę, tekst alternatywny i tabelę. Przy wyborze modułu zgłoszenia można sprawdzić dodawanie pliku, informowanie o wyniku i obsługę niepowodzenia w reprezentatywnym fragmencie planowanej integracji. W każdym przypadku przedmiot, wersja, konfiguracja i badane właściwości są identyfikowane w zapisie.

Organizacja odróżnia próbę sprawdzającą możliwość uzyskania właściwości od późniejszego potwierdzenia jej rzeczywistego wykonania. Dobór metod badawczych, adekwatność dowodów do akceptacji i sprawdzanie rezultatów rozwija Z6. Ocena prototypu z użytkownikami służąca poznawaniu ich potrzeb i przydatności założeń jest przedmiotem Z2.

### 5.5. Formułowanie wniosku o wykonalności

W odniesieniu do określonego założenia organizacja może rozpoznać jedną z sytuacji:

- **Uzyskano podstawę potwierdzenia możliwości realizacji.** Wskazuje się właściwość, warunki i zakres, których dotyczy ustalenie.
- **Możliwość realizacji zależy od zapewnienia określonych warunków.** Wskazuje się potrzebne zasoby, kompetencje, konfigurację, wsparcie lub zmianę rozwiązania.
- **Wykonalność nie jest jeszcze dostatecznie rozpoznana.** Określa się zagadnienia wymagające wyjaśnienia, próby lub innego dowodu.
- **Przyjęte założenie nie jest wykonalne w rozpoznanych warunkach.** Określa się zakres i przyczynę ograniczenia oraz rozpatruje inne możliwości.

Są to przykładowe kategorie rozstrzygnięć, nie klasyfikacja zgodności i nie obowiązkowa skala oceny technologii.

Przykład: udana próba obsługi dostępnej kontrolki w wersji demonstracyjnej wspiera wniosek o możliwości zapewnienia tej właściwości w danej technologii. Nie rozstrzyga, czy identyczna dostępność wystąpi po integracji, zmianie stylów, dodaniu mechanizmu obsługi błędów lub konfiguracji przez organizację.

Wniosek o niewykonalności nie wykracza poza to, co ustalono. Jeżeli niepowodzenie dotyczy określonej wersji produktu albo braku uprawnień do modyfikacji, organizacja nie utożsamia go z niewykonalnością w całej klasie technologii. Rozpoznaje, czy ograniczenie można przezwyciężyć, korzystając z innej wersji, konfiguracji, narzędzia, wsparcia lub innej formy rozwiązania.

---

## 6. Rozpoznawanie i przezwyciężanie ograniczeń

### 6.1. Charakter, przyczyna i zakres ograniczenia

Ograniczenia mogą wynikać z właściwości technologii i produktu, wcześniejszych decyzji, sposobu organizowania prac, dostępnych kompetencji, zasobów, uprawnień lub zależności od innych podmiotów. Rozpoznanie ich charakteru ułatwia wybranie odpowiedniego sposobu reakcji.

| Charakter ograniczenia | Przykład | Możliwe kierunki działania |
| --- | --- | --- |
| Technologiczne | Przyjęta technologia lub sposób jej użycia nie umożliwia uzyskania oczekiwanej właściwości. | Rozpoznanie innego sposobu realizacji, technologii lub formy rozwiązania i adekwatnych dowodów. |
| Produktowe lub konfiguracyjne | Produkt nie udostępnia potrzebnej właściwości w wybranej wersji albo konfiguracji. | Zmiana ustawień, komponentu lub wersji, dostosowanie produktu, uzyskanie wsparcia producenta, wybór innego rozwiązania. |
| Odziedziczone | Zestaw wcześniejszych decyzji, architektura, szablon lub integracja wpływają na dostępność rozwijanego rozwiązania. | Rozpoznanie zależności, zakresu wpływu i możliwości zmiany – od korekty u źródła po zmianę przebiegu lub plan zastąpienia rozwiązania. |
| Kompetencyjne | Osoba wykonująca prace nie zna sposobu zapewnienia danej właściwości. | Uzyskanie wiedzy, instrukcji, konsultacji, pomocy specjalisty lub powierzenie określonego zadania. |
| Zasobowe i czasowe | Brakuje potrzebnego narzędzia, środowiska próbnego, środków lub czasu na zaplanowane działanie. | Uzupełnienie zasobów, zmiana planu, uproszczenie rozwiązania, wykorzystanie zasobów wspólnych lub zewnętrznych. |
| Organizacyjne i decyzyjne | Rozstrzygnięcie wykracza poza uprawnienia wykonawcy; zakres, odpowiedzialność albo warunki współpracy są niejasne. | Ustalenie odpowiedzialności i uprawnień, uzyskanie rozstrzygnięcia, korekta sposobu organizowania prac. |
| Zależność od innego podmiotu | Moduł, platforma, usługa lub szablon są zarządzane przez inny podmiot; organizacja nie ma dostępu do potrzebnej konfiguracji. | Rozpoznanie zakresu wpływu, zgłoszenie potrzeby korekty, uzgodnienie działań wspólnych, rozpatrzenie innego sposobu zapewnienia właściwości. |
| Inne wymagania i zobowiązania | Przyjęty sposób ochrony informacji, obieg dokumentów lub warunki integracji ograniczają możliwe rozwiązania. | Ustalenie rzeczywistych wymagań, poszukiwanie wariantów spełniających je łącznie, uzyskanie właściwych rozstrzygnięć. |

Jedno ograniczenie może mieć kilka przyczyn. Odziedziczony moduł formularza może mieć niedostępny sposób obsługi, a zarazem pozostawać poza bezpośrednim wpływem administratora jednostki. Zastąpienie go może wymagać dokonania wyboru technologicznego oraz uzgodnienia z podmiotem zarządzającym wspólną platformą.

Rozpoznawanie przyczyn zapobiega kierowaniu problemu wyłącznie do osób, które nie dysponują środkami jego rozwiązania, oraz przyjmowaniu rezygnacji z wymaganej właściwości jako pierwszej reakcji.

### 6.2. Rozpoznawanie zakresu wpływu

Organizacja rozpoznaje, które działania może podjąć:

- samodzielnie w ramach własnych uprawnień i zasobów;
- po zapewnieniu dodatkowych kompetencji, czasu, środków lub narzędzi;
- we współpracy z inną jednostką lub podmiotem zarządzającym rozwiązaniem;
- z udziałem wykonawcy, producenta, dostawcy lub specjalistycznego wsparcia;
- po zmianie wcześniej przyjętego rozwiązania, warunków prac albo innych uzgodnień.

Jeżeli organizacja nie może zmienić określonej właściwości gotowego produktu, rozpoznaje też zakres wpływu na sposób jego wykorzystania. Może mieć możliwość wyboru innego komponentu, konfiguracji dostępnej wersji albo innego przebiegu zadania. Niekiedy żaden z rozpoznanych sposobów nie pozwala osiągnąć oczekiwanej właściwości – wtedy potrzebne jest właściwe rozstrzygnięcie, a nie deklaracja rozwiązania problemu.

Zdolność organizacji do działania nie jest tożsama z możliwością samodzielnego wykonania wszystkich prac przez jej pracowników. Uzyskiwanie trwałego i przydatnego wsparcia, dokonywanie uzgodnień i tworzenie warunków działania są częścią jej zdolności organizacyjnej (Z1).

### 6.3. Informacje potrzebne do rozstrzygnięcia ograniczenia

| Informacja | Pytanie do rozstrzygnięcia |
| --- | --- |
| Przedmiot i oczekiwana właściwość | Której funkcji, treści, technologii, decyzji lub zadania dotyczy ograniczenie? |
| Podstawa i charakter | Co faktycznie ustalono o ograniczeniu? Jakie są jego przyczyny, a co jest nadal hipotezą? |
| Skutek dla dostępności | Jakie wymagania, potrzeby i cele użytkowników mogą być dotknięte? Czy istnieje już bariera, czy rozpoznano ryzyko? |
| Zakres wpływu | Co można zmienić w danym rozwiązaniu i kto ma do tego uprawnienia? |
| Sposoby reakcji | Czy możliwa jest korekta, inna konfiguracja, zmiana wariantu, uzyskanie wsparcia, zmiana planu, ograniczenie rozmiaru przedsięwzięcia z zachowaniem wymaganej dostępności? |
| Rozstrzygnięcie i dalsze działania | Kto podejmuje decyzję? Jakie są warunki, terminy i potrzebne sprawdzenia? Co pozostaje nierozstrzygnięte? |

Nie każde ograniczenie wymaga formalnej eskalacji. Osoba wykonująca zadanie może samodzielnie rozwiązać prostą rozbieżność w granicach przyjętych ustaleń. Istotne ograniczenie, które wpływa na przyjęte wymagania, postać rozwiązania lub możliwość osiągnięcia celu, wymaga rozstrzygnięcia odpowiedniego do zakresu odpowiedzialności.

### 6.4. Odziedziczone ograniczenia i prace rozwojowe

Rozpoznawanie wcześniej podjętych decyzji, znanych barier i zależności jest przydatne przy wyborze zakresu oraz sposobu zmian. Organizacja nie traktuje dotychczasowych właściwości rozwiązania jako niezmiennych tylko dlatego, że powstały przed rozpoczęciem aktualnych prac.

Rozpatruje między innymi:

- możliwość zachowania przydatnych właściwości i rozwiązań;
- możliwość usunięcia przyczyny znanej bariery podczas planowanej zmiany;
- możliwość zmiany wspólnego komponentu lub szablonu zamiast wielokrotnego korygowania rezultatów;
- konsekwencje rozwijania rozwiązania opartego na ograniczonej technologii;
- ograniczenia pozostające poza obecnym zakresem wpływu oraz potrzeby współpracy, wsparcia lub zmiany rozwiązania.

Jeżeli nie można usunąć rozpoznanego problemu w ramach konkretnej pracy, organizacja określa, które działania są możliwe, jakie problemy pozostają oraz kto i w jakim trybie może doprowadzić do ich rozstrzygnięcia. Nie akceptuje niespełnienia wymagania tylko dlatego, że problem występował wcześniej lub nie był pierwotnie objęty zakresem przedsięwzięcia.

Z3 wspiera wybór sposobu działania. Z7 rozwija rozpoznawanie i sprawdzanie przewidywanych i rzeczywistych skutków zmiany dla dostępności. Szersze zarządzanie problemami, zapewnianie ich rozwiązywania i ciągłości wiedzy pozostaje przedmiotem powiązanych zaleceń.

---

## 7. Podejmowanie i aktualizowanie decyzji

### 7.1. Rozstrzygnięcia możliwe w toku projektowania

Wynik rozpatrzenia dostępnych informacji nie zawsze jest ostatecznym wyborem rozwiązania. Stosownie do uzyskanych ustaleń organizacja:

- przyjmuje wariant, którego wybór ma odpowiednią podstawę;
- przyjmuje rozwiązanie projektowe z określonymi, rozpoznanymi warunkami realizacji i potrzebami sprawdzeń;
- przyjmuje roboczą hipotezę na potrzeby dalszego rozpoznania, np. do wykonania prototypu, bez przesądzania wyboru docelowego;
- odrzuca wariant lub zmienia założenie, które nie odpowiada wymaganiom, potrzebom albo wykonalności;
- uzupełnia wiedzę lub zapewnia brakujące warunki, przed wyborem zależnym od tych ustaleń;
- uzyskuje rozstrzygnięcie sprawy wykraczającej poza zakres uprawnień i możliwości uczestników prac.

Zgoda na wykonanie próby technicznej lub prototypu jest inną decyzją niż wybór docelowej technologii. Przyjęcie projektu pod określonymi warunkami nie oznacza potwierdzenia, że warunki te zostały już spełnione.

Przykładowo można rozpocząć opracowywanie koncepcji formularza i treści komunikatów, pozostawiając nierozstrzygnięty wybór modułu załączników. Nie przesądza się wtedy technologii ani nie kontynuuje prac zależnych od jej wyboru, jeżeli istotna niewiedza o wykonalności podważa podstawę takiego wyboru.

### 7.2. Warunki decyzji i możliwość kontynuowania prac

| Sytuacja | Możliwy sposób działania | Granica wniosku |
| --- | --- | --- |
| Wymagania i potrzeby są rozpoznane, przydatność wariantu ma odpowiednią podstawę. | Przyjąć rozwiązanie z określeniem potrzebnych właściwości i sprawdzeń. | Wybór nie potwierdza jeszcze prawidłowego wykonania. |
| Istnieje potwierdzona możliwość realizacji przy określonej konfiguracji lub uzyskaniu wsparcia. | Przyjąć uzasadniony wariant z wyraźnym warunkiem, odpowiedzialnością i sposobem potwierdzenia jego spełnienia w potrzebnym czasie. | Nie uznawać warunku za spełniony na podstawie samego zapisu. Nie utrwalać wyboru zależnego od warunku, którego spełnienie pozostaje istotnie niepewne. |
| Brakuje istotnej wiedzy o potrzebach lub technologii. | Uzupełnić rozpoznanie, wykonać próbę lub prototyp; kontynuować działania niezależne od tej decyzji. | Nie traktować hipotezy lub obietnicy dostawcy jako ostatecznego potwierdzenia. |
| Rozpoznano trwałe ograniczenie przyjętego wariantu. | Rozpatrzyć inny sposób realizacji i zakres wpływu albo uzyskać właściwe rozstrzygnięcie. | Samo stwierdzenie ograniczenia nie oznacza dopuszczenia niespełnienia wymagania. |
| Wykonanie wymaga istotnej zmiany przyjętego rozwiązania. | Rozpoznać wpływ, uzyskać decyzję i zaktualizować projekt, zadania oraz zakres sprawdzeń przed zmianą. | Nie wdrażać zmiany dostępności jako nieuzgodnionego skutku ubocznego prac. |

Warunki, od których uzależnione jest osiągnięcie oczekiwanej właściwości, wynikają z rzeczywistego rozpoznania. Organizacja określa, kto i kiedy potwierdza ich spełnienie oraz co się dzieje, gdy nie można ich spełnić. W ważnych lub trudno odwracalnych wyborach odpowiednia podstawa musi być uzyskana przed utrwaleniem wyboru, nie dopiero przed jego formalnym odbiorem.

Nie oznacza to konieczności potwierdzania wszystkich właściwości przyszłego rozwiązania przed rozpoczęciem jego tworzenia. Rozpoznaje się zagadnienia właściwe dla aktualnej decyzji i stosownie planuje uzyskiwanie wiedzy o projekcie oraz wykonaniu.

### 7.3. Odpowiedzialność i możliwość rozstrzygania

W prostych pracach osoba przygotowująca rozwiązanie może jednocześnie rozpoznawać wymagania, rozpatrywać warianty i dokonywać wyboru, o ile posiada potrzebną wiedzę oraz możliwość działania. Jeżeli brakuje jej kompetencji, zasobów lub uprawnienia do zmiany przyjętego rozwiązania, uzyskuje wsparcie lub rozstrzygnięcie.

W bardziej złożonych pracach decyzje mogą wymagać współdziałania:

- osób odpowiedzialnych za cel i zakres rozwiązania;
- projektantów, twórców treści i osób wykonujących prace techniczne;
- osób prowadzących badania z użytkownikami lub posiadających kompetencje badawcze;
- osób odpowiedzialnych za wymagania, bezpieczeństwo, ochronę informacji albo inne istotne uwarunkowania;
- osób mających uprawnienia do decyzji o zasobach, planie prac, rozwiązaniu technologicznym lub warunkach współpracy;
- wykonawców i podmiotów zarządzających rozwiązaniami, od których zależy osiągnięcie właściwości.

Organizacja ustala stosownie do potrzeb, kto przygotowuje podstawę decyzji, kto może dokonać rozstrzygnięcia oraz kto zapewnia jego realizację. Koordynator dostępności lub specjalista może uczestniczyć w rozpoznaniu wymagań, ryzyk i możliwych rozwiązań. Nie jest jednak domyślnie osobą odpowiedzialną za wszystkie decyzje funkcjonalne i techniczne ani za wybory wymagające uprawnień decyzyjnych kierownika lub innej osoby.

Wykonawca prac może podejmować ustalone decyzje projektowe i techniczne w zakresie powierzonych zadań. Istotne zmiany wykraczające poza uzgodniony zakres i wpływające na wymagania lub zamierzony rezultat wymagają właściwego uzgodnienia. Powierzenie prac nie zastępuje odpowiedzialności organizacji za zapewnienie właściwych rozstrzygnięć.

### 7.4. Rozpoznawanie potrzeby zmiany przyjętego rozwiązania

Nowe ustalenia mogą podważyć podstawę decyzji, np. gdy:

- badania z użytkownikami ujawnią istotną wcześniej nierozpoznaną potrzebę;
- próba techniczna wykaże, że przyjęta właściwość nie jest możliwa do uzyskania w przewidzianej konfiguracji;
- zmieni się technologia, komponent, dostawca, zakres lub harmonogram prac;
- nie spełniono przyjętego warunku;
- wynik sprawdzenia wykaże, że potrzebna jest zmiana rozwiązania, a nie jedynie korekta błędu wykonania.

Organizacja rozpoznaje, czy chodzi o doprecyzowanie lub prawidłowe wykonanie przyjętego rozwiązania, czy o istotną zmianę jego założenia. Istotność zmiany wynika z jej wpływu na wymagania, potrzeby użytkowników, spodziewane właściwości, zależności i warunki wcześniejszego wyboru. Nie zależy wyłącznie od rozmiaru zmiany w kodzie lub treści.

Zastąpienie jednego sposobu wykonania innym, w granicach przyjętych właściwości i uprawnień, może stanowić zwykłe zadanie wykonawcze. Wprowadzenie sposobu korzystania, który zmienia dostęp do funkcji albo podważa założenia sprawdzonego projektu, wymaga rozpatrzenia i uzgodnienia przed wprowadzeniem.

Organizacja zachowuje wiedzę o zmienionym ustaleniu i nowej podstawie wyboru. Aktualizuje projekt, informacje wykonawcze, zależności i potrzeby sprawdzeń. Z7 wspiera rozpoznawanie przewidywanych i rzeczywistych konsekwencji zmiany; Z4 wspiera prawidłowe wykonanie zmienionego rozwiązania.

### 7.5. Granica decyzji projektowej i odstępstwa

Rozpoznanie, że w aktualnych warunkach określone wymaganie nie jest spełnione lub jego spełnienie jest zagrożone, jest podstawą do poszukiwania rozwiązania, zapewnienia warunków działania i uzyskania odpowiedniego rozstrzygnięcia. Nie stanowi samoistnej podstawy prawnej odstępstwa.

Decyzja o wyborze technologii, zmianie funkcji, ograniczeniu zakresu prac, przyjęciu planu korekty lub sposobie tymczasowego działania nie jest równoznaczna z formalnym rozstrzygnięciem dotyczącym możliwości niespełnienia obowiązku zapewniania dostępności cyfrowej. Nie zastępuje też odrębnych obowiązków związanych z zapewnianiem dostępu do informacji i usług.

Jeżeli w toku prac organizacja stwierdza potrzebę rozpatrzenia przewidzianego we właściwych przepisach wyjątku lub odstępstwa, kieruje sprawę do właściwego, odrębnego rozstrzygnięcia. Dostarcza przydatne ustalenia o rozpatrywanym elemencie, ograniczeniach, rozważonych sposobach działania i skutkach dla użytkowników. Z3 nie określa podstaw ani trybu takiego rozstrzygnięcia; służy temu powiązane zalecenie dotyczące stosowania odstępstw.

Zaplanowana korekta albo inny sposób udostępnienia informacji nie uprawniają do opisywania istniejącego niespełnienia jako usuniętego, spełnienia wymagania jako potwierdzonego lub całego rozwiązania jako dostępnego bez odpowiedniej podstawy.

---

## 8. Zapisywanie podstaw istotnych decyzji

### 8.1. Karta decyzji funkcjonalnej, projektowej lub technicznej

Karta jest pomocą w rozpatrywaniu i zapisywaniu podstaw decyzji. Może być wykorzystana jako część opisu projektu, zadania, uzgodnienia z wykonawcą, rejestru decyzji lub innego materiału roboczego.

| Informacja | Ustalenie lub odsyłacz |
| --- | --- |
| Identyfikator lub nazwa decyzji, projekt i przedmiot | |
| Cel użytkownika, oczekiwany rezultat i znaczenie decyzji | |
| Moment potrzebnego rozstrzygnięcia i zakres zależnych prac | |
| Mające zastosowanie wymagania, ich źródło, wersja i zakres istotny dla decyzji | |
| Wiedza o użytkownikach, zadaniach i warunkach korzystania | |
| Rozpatrywane rozwiązania, w tym przydatność wcześniej stosowanego rozwiązania | |
| Porównanie istotnych właściwości, ryzyk, nakładów i odwracalności | |
| Podstawy rozpoznania wykonalności: ustalenia, dowody, przedmiot, wersja i warunki | |
| Rozpoznane ograniczenia, zakres wpływu i możliwe sposoby reakcji | |
| Brakująca wiedza lub warunki potrzebne do dokonania wyboru | |
| Rozstrzygnięcie i uzasadnienie (co przyjęto, odrzucono lub pozostawiono do rozstrzygnięcia) | |
| Warunki realizacji oraz odpowiedzialność i sposób ich potwierdzenia | |
| Osoba lub osoby odpowiedzialne za rozstrzygnięcie, moment jego podjęcia | |
| Konsekwencje dla projektu, wykonania i potrzebnych sprawdzeń | |
| Powiązania z innymi decyzjami i okoliczności uzasadniające ponowne rozpatrzenie | |

Nie wszystkie informacje muszą się znajdować w jednym miejscu. Organizacja może przywołać istniejący opis wymagań, wyniki badań, porównanie wariantów lub dokumentację próby. W prostym zadaniu wystarcza odpowiednio krótszy zapis, a w złożonej decyzji można rozszerzyć informacje w zakresie istotnym dla jej przedmiotu.

### 8.2. Uproszczony zapis decyzji

Przy niewielkiej zmianie lub wyborze opartym na dobrze rozpoznanych wymaganiach i sprawdzonym sposobie działania użyteczne mogą być cztery elementy zapisu:

- **Przedmiot i podstawa:** co rozpatrywano oraz jakie wymagania, potrzeby i ustalenia były istotne.
- **Przyjęte rozwiązanie:** co wybrano i dlaczego.
- **Warunki i otwarte zagadnienia:** co musi być zapewnione albo jeszcze rozpoznane.
- **Znaczenie dla prac:** co ma zostać wykonane, sprawdzone lub uzgodnione; gdzie znajdują się powiązane informacje.

Przykład: „D-04. Informacje o cyklicznych zajęciach będą udostępniane jako uporządkowana treść HTML, przy wykorzystaniu sprawdzonego szablonu. Ustalenie wynika z potrzeb szybkiego odnajdywania terminów i warunków zapisów oraz możliwości udostępnienia struktury informacji w stosowanym systemie. Sprawdzić właściwości każdej opublikowanej informacji i aktualność danych. Ponownie rozpatrzyć sposób udostępniania, jeżeli zmieni się przebieg zapisów lub narzędzie publikowania”.

### 8.3. Zachowywanie powiązań i aktualności wiedzy

Podstawy decyzji zaczyna się utrwalać podczas projektowania, od rozpoznania wymagań, potrzeb użytkowników i możliwych rozwiązań. Informacje rozwija się w miarę uzyskiwania nowych ustaleń.

Przydatny zapis umożliwia odtworzenie związku między:

- pytaniem projektowym oraz mającymi zastosowanie wymaganiami;
- wiedzą o potrzebach, wynikami badań i rozpoznaniem wykonalności;
- rozpatrywanymi wariantami, warunkami i przyjętym wyborem;
- projektem, informacjami wykonawczymi i osiągniętym rezultatem;
- dowodami ze sprawdzeń oraz kolejnymi rozstrzygnięciami.

Organizacja zapewnia możliwość ustalenia przedmiotu i aktualności decyzji. Zapis wcześniejszej decyzji nie jest usuwany bez zachowania istotnej wiedzy o zmianie jej podstawy i o powiązanych pracach. Odpowiednio do znaczenia zmiany zachowuje się, co zostało zastąpione, przez jakie rozstrzygnięcie, z jakiego powodu oraz w odniesieniu do jakiej wersji lub zakresu.

Identyfikatory i odsyłacze są narzędziami przydatnymi do powiązania informacji, a nie wymaganym schematem dokumentowania. Z1 wspiera organizowanie narastającej dokumentacji dostępności. Z2, Z4, Z6 i Z7 dostarczają i wykorzystują informacje powiązane z decyzjami.

---

## 9. Przykłady zastosowania

Przykłady mają charakter ilustracyjny. Sytuacje, ustalenia, próby, dowody i decyzje są fikcyjne. Nie stanowią wyników rzeczywistych badań, potwierdzenia zgodności konkretnych produktów ani wzorcowych rozstrzygnięć możliwych do bezpośredniego przeniesienia do każdego projektu.

### 9.1. Przykład A. Wybór formy udostępnienia informacji o zapisach

Kontynuacja [modelowego rozpoznania C-U01 i C-U02 w Z2](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md#92-przykład-b-mała-organizacja--projektowanie-informacji-o-zapisach). Dalszy projekt dodatkowego dokumentu przedstawia [Z4, 8.3](./przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania.md#83-przykład-c-przygotowanie-dokumentu-i-przekształcenie-do-formatu-pdf).

#### Sytuacja

Biblioteka przygotowuje ogłoszenia o cyklicznych zajęciach. Przyjęty dotychczas sposób publikowania polega na umieszczaniu graficznych ogłoszeń na stronie internetowej. Czasem udostępniany jest także plik PDF zawierający te same informacje. Organizacja chce zapewnić użytkownikom łatwe odszukanie warunków, terminu, kosztu i sposobu zapisania się na zajęcia.

Pytanie projektowe dotyczy formy udostępniania informacji, nie tylko sposobu opisania istniejącej grafiki. Organizacja wykorzystuje przydatne ustalenia o doświadczeniach użytkowników z Z2, przykład B. Rozpoznaje też osoby, które dotąd nie mogły korzystać z ogłoszeń lub miały trudności z odszukaniem informacji.

#### Przykładowe rozpoznanie wymagań

W zależności od formy publikacji znaczenie mają między innymi:

- dostęp do istotnych informacji prezentowanych w postaci grafiki (WCAG 1.1.1);
- dostępna struktura informacji i relacji (WCAG 1.3.1);
- czytelność, w tym kontrast tekstu oraz możliwość dostosowywania jego prezentacji w granicach właściwych wymagań;
- w przypadku informacji webowej także wpływ zmiany rozmiaru i ułożenia treści na korzystanie (przykładowo WCAG 1.4.4 i 1.4.10);
- rozpoznawalność znaczenia odsyłaczy i czynności prowadzących do zapisania się;
- w przypadku dokumentu – właściwe wymagania dotyczące dokumentu i sposobu zachowania jego dostępności po przekształceniu i udostępnieniu.

Odniesienia są przykładami, a nie pełnym zakresem wymagań dla wykorzystanych form.

#### Porównanie wariantów

| Wariant | Przydatność i ryzyko dla użytkowników | Wykonalność i trwałość | Wniosek |
| --- | --- | --- | --- |
| A. Ogłoszenie wyłącznie w postaci grafiki, bez odpowiednio dostępnej informacji tekstowej | Istotne informacje nie są dostępne dla użytkowników, którzy nie mogą odczytać obrazu; sposób prezentowania utrudnia dostosowanie tekstu. | Wytworzenie grafiki jest proste, ale sama łatwość publikacji nie rozwiązuje problemu. | Odrzucić w tej postaci. |
| B. Informacja w dostępnym dokumencie PDF | Może być przydatna do pobrania, zachowania lub wydrukowania; użytkownik musi mieć możliwość odczytania struktury i treści w rzeczywistym pliku. | Narzędzie może umożliwiać uzyskanie odpowiedniej struktury. Potrzebne jest potwierdzenie właściwości po konwersji. | Rozważyć, gdy istnieje potrzeba dokumentu. Nie opierać wyboru tylko na deklaracji możliwości eksportu. |
| C. Uporządkowana treść HTML na stronie | Bezpośrednie uzyskanie informacji, rozpoznawalne sekcje, możliwość skorzystania z odsyłaczy i typowych mechanizmów nawigacji. | Biblioteka dysponuje szablonem i dostępem do edytora. Trzeba sprawdzić strukturę i prezentację w rzeczywistej opublikowanej treści. | Wariant preferowany dla podstawowego celu, po rozpoznaniu możliwości jego prawidłowej realizacji. |
| D. Treść HTML oraz dodatkowa grafika lub dokument | Pozwala odpowiedzieć również na uzasadnioną potrzebę dodatkowej formy; ważna jest spójność informacji. | Więcej treści do utrzymania i sprawdzenia. Rozpatrzyć przydatność każdej dodatkowej formy i dotyczące jej obowiązki. | Zastosować dodatkowe formy, gdy mają rozpoznaną funkcję i mogą być odpowiednio przygotowane oraz utrzymywane. |

#### Rozstrzygnięcie i konsekwencje

Przykładowa decyzja C-D00 (ciąg C): przyjąć uporządkowaną treść HTML jako podstawowy sposób udostępniania ogłoszeń. Zachować informacje o potrzebach użytkowników z Z2 i wykorzystać je do przygotowania struktury oraz treści szablonu. Dodatkowe formy mają uzasadnione przeznaczenie, a organizacja rozpoznaje właściwe dla każdej z nich wymagania. W modelowym przypadku 5 grudnia 2026 r. uzgodniono C-D01: obok podstawowej informacji HTML przygotować dodatkowy PDF do pobrania i wydruku na potrzeby osób chcących zachować ogłoszenie. Dokument powinien zachować strukturę, znaczący porządek, listę i działający odsyłacz (C-WYM01); sam wybór formy nie potwierdza tych właściwości. Nie zakłada, że publikacja dostępnej treści w jednej formie sama w sobie znosi wymagania dotyczące pozostałych udostępnianych zasobów.

Organizacja sprawdza pierwszą reprezentatywną realizację i wykorzystuje przydatną wiedzę do kolejnych publikacji. Prawidłowe przygotowywanie treści, zastosowanie szablonu i sprawdzenia pozostają przedmiotem dalszych praktyk Z4–Z6. Zmiana rodzaju zapisów lub systemu publikowania jest podstawą do ponownego rozpatrzenia przydatności wcześniejszego wyboru.

### 9.2. Przykład B. Wybór przebiegu zadania i modułu załączników

#### Sytuacja i zakres decyzji

Przykład rozwija przypadek wieloetapowej usługi cyfrowej przedstawiony w Z2 (przykład A) i Z4 (przykład B). Urząd rozpatruje sposób przyjmowania zgłoszeń zawierających dane i załącznik. Zadanie użytkownika obejmuje przygotowanie danych, wybór pliku, sprawdzenie i wysłanie zgłoszenia oraz rozpoznanie wyniku.

Istotne ustalenia z modelowego badania w Z2 dotyczą między innymi wcześniejszej informacji o wymaganych plikach (U-01), orientacji po zmianie kroku (U-02), rozpoznawania błędu i kontynuowania zadania (U-03), przydatności podsumowania (U-04) oraz niepełnego rozpoznania kontekstu mobilnego i przerwy w zadaniu (U-05). Organizacja odnosi te ustalenia do rozpatrywanych wyborów, zachowując ich zakres i ograniczenia.

Rozpoznaje przykładowe zagadnienia wymagań wskazane w sekcji 3.4 oraz inne wymagania odnoszące się do całego przebiegu. Ustala także ograniczenia związane z ochroną danych i dopuszczalnym sposobem przechowywania informacji. Nie przyjmuje, że wszystkie wprowadzone dane mogą być przechowywane bezwarunkowo.

#### Wybór funkcjonalny i projektowy

| Wariant przebiegu | Znaczenie dla użytkowników | Podstawa i ograniczenia |
| --- | --- | --- |
| F1. Jeden widok formularza | Może ułatwiać przegląd zakresu, ale przy rozbudowanym zadaniu może utrudniać orientację, odszukiwanie błędów i powrót do odpowiednich pól. | Istnieją wcześniejsze ustalenia o formularzu jednostronicowym; ich przydatność trzeba odnieść do nowego zakresu. |
| F2. Przebieg wieloetapowy z dostępną informacją przed rozpoczęciem, rozpoznawalnymi krokami, możliwością poprawy danych i podsumowaniem | Może ułatwiać dzielenie pracy na zrozumiałe części, jeśli przejścia, stany, powrót i obsługa błędów są właściwie zaprojektowane. | Ustalenia U-01–U-04 wspierają określone właściwości projektu; U-05 wskazuje potrzebę uzupełnienia wiedzy. Nie przesądzają o dostępności konkretnej implementacji. |

W modelowym przypadku urząd wybiera F2 na podstawie ustaleń dotyczących potrzeb i zdefiniowanych warunków przebiegu. Wskazuje konieczność dalszego rozpoznania istotnych warunków, w tym obsługi przerwy, zanim utrwali zależne od nich założenia.

#### Wybór techniczny

Przydatność modułu załączników staje się ważną podstawą decyzji B-D01. Urząd rozpatruje:

| Wariant | Potencjalne właściwości i ograniczenia | Potrzebna podstawa wyboru |
| --- | --- | --- |
| T1. Moduł w domyślnej konfiguracji | Standardowy moduł może ograniczyć nakłady, lecz demonstracja nie potwierdza jednoznacznie dostępnego komunikowania błędów w planowanej integracji. | Próba w konkretnej konfiguracji i w przebiegu zadania. |
| T2. Moduł w dostosowanej konfiguracji lub z korektą integracji | Możliwe jest wykorzystanie standardowych mechanizmów wyboru pliku oraz zapewnienie przydatnego komunikowania stanu i błędu, jeżeli technologia i uprawnienia to umożliwiają. | Próba techniczna istotnych stanów w reprezentatywnej integracji; ustalenie możliwości utrzymywania dostosowania. |
| T3. Inny moduł lub inny sposób realizacji funkcji | Może umożliwić uzyskanie oczekiwanych właściwości, ale wymaga rozpoznania kosztów, integracji, bezpieczeństwa i warunków utrzymania. | Odpowiednie rozpoznanie i próba, jeżeli dotychczasowy moduł nie pozwala uzyskać istotnych właściwości. |

#### Przykładowa próba techniczna

| Informacja | Przykładowy zapis |
| --- | --- |
| Przedmiot | B-PT01: reprezentatywny prototyp fragmentu integracji, identyfikowalna wersja modułu i konfiguracja. |
| Pytanie | Czy standardowy mechanizm wyboru pliku i informację o wyniku można udostępnić także bez polegania na wzroku i precyzyjnym wskazywaniu? |
| Zakres | Wybranie pliku, rozpoznanie etykiety, stanu oczekiwania, niepowodzenia i możliwości ponowienia; obsługa klawiaturą i wybrane odpowiednie środowiska technologii wspomagających. |
| Modelowe ustalenie | W domyślnej konfiguracji T1 można wybrać plik klawiaturą, lecz nie uzyskano dostępnej informacji o niepowodzeniu. W próbie T2 z dostosowaną konfiguracją i fragmentem korekty integracji potwierdzono możliwość rozpoznania komunikatu o niepowodzeniu oraz ponowienia w sprawdzonych warunkach. |
| Ograniczenia | Próba nie dotyczy wszystkich stanów gotowej usługi, wszystkich środowisk ani trwałości rozwiązania po aktualizacji. Nie potwierdza również działania w końcowej integracji. |

#### Przykładowy zapis decyzji B-D01

| Informacja | Przykładowe ustalenie |
| --- | --- |
| Przedmiot i podstawa | Moduł załączników w wieloetapowym zadaniu. B-WYM01 (w Z4: dostępność przebiegu i komunikowania wyniku), zagadnienia z sekcji 3.4 oraz ustalenia U-01–U-05 z Z2. |
| Rozstrzygnięcie | Wybrać T2 w warunkach potwierdzonych w próbie B-PT01 i po uzyskaniu odpowiedniego wsparcia lub uprawnień do zastosowania i utrzymywania korekty integracji. Odrzucić T1 w postaci niespełniającej oczekiwanych właściwości. Zachować T3 jako rozpatrywaną możliwość, jeżeli warunki T2 okażą się niewykonalne. |
| Uzasadnienie | T2 pozwala zachować funkcjonalność modułu i wykorzystać rozpoznaną możliwość zapewnienia istotnych właściwości. Dalsza realizacja musi zapewnić te właściwości w zintegrowanym rozwiązaniu. |
| Konsekwencje dla projektu | Określić warunki wyboru pliku, komunikowania stanu i błędów, ponawiania, przejść między krokami oraz zachowywania danych w uzgodnionym bezpiecznym zakresie. Przyjęty wybór przekłada się na zadania B-Z01–B-Z04 w Z4. |
| Potrzebne rozstrzygnięcia i sprawdzenia | Zapewnić możliwość zastosowania konfiguracji i korekty integracji przed utrwaleniem wyboru; zachować U-05 jako otwarte zadanie B-OT01: właściciel usługi organizuje sprawdzenie przerwania połączenia i istotnych środowisk mobilnych przed rozstrzygnięciem o całej usłudze. Następnie sprawdzić rzeczywiste właściwości modułu w całym zadaniu, w tym po błędzie. |

Przyjęty wybór nie oznacza akceptacji wykonanego modułu. W przykładzie B załącznika Z4 ustalenie B-S01 dotyczy już zintegrowanej wersji rozwiązania, w której stwierdzono rozbieżność w komunikowaniu niepowodzenia w badanym przebiegu. Jeżeli przyjęta możliwość wykazana w próbie nie została zrealizowana, rozstrzygnięcie B-R01 prowadzi do korekty konfiguracji lub integracji albo ponownego rozpatrzenia wyboru. Dalsze sprawdzenie odnosi się do rzeczywistej skorygowanej wersji.

W ten sposób można prześledzić związek między wiedzą o użytkownikach, rozpoznaniem wymagań, wyborem rozwiązania, informacją wykonawczą i wynikiem sprawdzenia bez utożsamiania ich wzajemnie.

### 9.3. Przykład C. Odziedziczone ograniczenie wspólnej platformy

#### Sytuacja

Mały podmiot publiczny publikuje informacje i dokumenty za pomocą platformy zarządzanej przez inną jednostkę organizacyjną. Administrator podmiotu może tworzyć treści i dobierać dostępne wzorce, lecz nie może zmieniać kodu szablonu ani niektórych mechanizmów generowania treści.

Podczas rozpatrywania potrzeby udostępniania nowych informacji rozpoznano, że wzorzec interaktywnego zestawienia nie zapewnia oczekiwanej obsługi klawiaturą w aktualnej konfiguracji. Jednocześnie platforma pozwala tworzyć zwykłe listy i strony tekstowe.

#### Rozpoznanie ograniczenia

| Obszar | Ustalenie |
| --- | --- |
| Przedmiot | Sposób udostępnienia informacji, w tym możliwość odszukania i odczytania pozycji zestawienia. |
| Charakter | Rozpoznana bariera w określonym komponencie i zależność od jednostki zarządzającej platformą. |
| Zakres wpływu podmiotu | Dobór wzorca, struktura i treść informacji, sposób powiązania z innymi stronami, zgłoszenie potrzeby korekty. Brak uprawnień do zmiany kodu komponentu. |
| Możliwość wpływu innych podmiotów | Jednostka zarządzająca platformą może podjąć działania konfiguracyjne lub uzyskać zmianę od dostawcy. |
| Ryzyko | Użytkownicy korzystający bez wskaźnika mogą nie mieć możliwości odszukania informacji przy zastosowaniu problematycznego wzorca; bariera może być powielana w innych jednostkach. |

#### Rozpatrywane rozwiązania

| Wariant | Znaczenie dla użytkowników i wykonalność | Rozstrzygnięcie |
| --- | --- | --- |
| C1. Użyć interaktywnego wzorca w obecnej postaci | Rozpoznane ograniczenie uniemożliwia uzyskanie istotnej właściwości w obecnej konfiguracji. | Nie wybierać tego wzorca w tej postaci. |
| C2. Udostępnić potrzebne informacje za pomocą odpowiednio uporządkowanej treści z dostępnymi odsyłaczami | Może umożliwić realizację celu bez uzależnienia od problematycznej interakcji. Trzeba potwierdzić przydatność dla zadania oraz właściwości wynikające ze stosowania platformy. | Wybrać, jeżeli odpowiada celowi i wymaganiom oraz można potwierdzić warunki realizacji. |
| C3. Uzyskać korektę wspólnego komponentu | Potencjalnie usuwa przyczynę bariery i umożliwia stosowanie interaktywnego wzorca w kilku jednostkach. Wymaga udziału podmiotu zarządzającego. | Skierować problem do właściwego podmiotu, uzgodnić potrzebne działania i sprawdzenia przed użyciem zmienionego wzorca. |

Podmiot nie przyjmuje, że brak uprawnień administratora oznacza niemożność zapewnienia dostępu do nowych informacji. Rozpatruje inny sposób ich udostępnienia i jednocześnie inicjuje działanie w sprawie bariery wspólnego komponentu.

Jeżeli prostsza forma nie pozwoliłaby zrealizować istotnych zadań użytkowników, organizacja nie uznałaby jej za wystarczającą tylko po to, aby zakończyć prace. Potrzebne byłoby dalsze rozpoznanie i odpowiednie rozstrzygnięcie z udziałem jednostki zarządzającej platformą.

Usunięcie ograniczenia wymaga potwierdzenia działania poprawionego komponentu w rzeczywistym zastosowaniu. Ustalenie jest przydatne również dla Z5 i Z7 oraz dla organizacji współdzielących zasoby.

### 9.4. Przykład D. Zmiana założenia w pracach powierzanych

#### Sytuacja

Podmiot publiczny powierza wykonawcy rozwijanie funkcji składania zgłoszeń. Zgodnie z przyjętym projektem użytkownik otrzymuje rozpoznawalną informację o błędach, poprawia dane i kontynuuje zadanie. Harmonogram ulega skróceniu. Wykonawca proponuje zastąpienie uzgodnionego sposobu informowania o błędach jedynie komunikatem wizualnym, który pojawia się na krótko w innym miejscu ekranu.

Zaproponowana zmiana nie jest prostym wyborem sposobu wykonania technicznego w granicach uzgodnionego projektu. Może podważać właściwości dostępnościowe i wcześniejszą podstawę decyzji.

#### Ustalenia potrzebne do rozstrzygnięcia

| Zagadnienie | Rozpoznanie i działanie |
| --- | --- |
| Przyczyna | Skrócenie harmonogramu i proponowane uproszczenie implementacji. Organizacja ustala, czy występuje także rzeczywiste ograniczenie technologiczne. |
| Wymagania i potrzeby | Użytkownik rozpoznaje błąd i może odpowiednio zareagować; przydatność informacji dla różnych sposobów korzystania i wymagania dotyczące identyfikacji błędów, komunikatów i obsługi. |
| Zakres wpływu | Zmianę projektu i harmonogramu może uzgodnić osoba mająca do tego uprawnienia; wykonawca może przedstawić możliwe sposoby realizacji. |
| Możliwe warianty | Zachować przyjęte właściwości, wykorzystując prostszą wykonalną implementację; zmienić organizację lub termin prac; rozpatrzyć inny przebieg, jeżeli zapewnia wymagane właściwości; uzyskać specjalistyczne wsparcie. |
| Rozstrzygnięcie | Nie przyjmować zmiany polegającej na usunięciu istotnej właściwości. Uzyskać odpowiednie uzgodnienie wykonalnego wariantu przed jego wprowadzeniem. |
| Konsekwencje | Zaktualizować zadania wykonawcze, opis zachowania i zakres sprawdzeń; sprawdzić rzeczywisty wynik poprawionego rozwiązania, także w całym zadaniu. |

Zadania niezależne od proponowanej zmiany mogą być kontynuowane, ale nie rozstrzyga się zależnych prac przez nieuzgodnione ograniczenie dostępności. Jeżeli wykonawca nie może w przyjętych warunkach zapewnić oczekiwanych właściwości, organizacja rozpoznaje rzeczywiste możliwości i uruchamia właściwe rozstrzygnięcie dotyczące sposobu realizacji. Samo odnotowanie przyczyny w raporcie nie stanowi podstawy akceptacji niespełnienia wymagania.

Powiązane materiały Z1, Z4, Z6 i Z7 wspierają organizowanie rozstrzygnięcia, prawidłowe wykonanie zmiany oraz ocenę jej rzeczywistego wpływu.

---

## 10. Rozpoznawanie skuteczności praktyk

### 10.1. Pytania o skuteczność

Organizacja rozpoznaje, czy sposób podejmowania decyzji rzeczywiście przyczynia się do osiągania oczekiwanych właściwości, a nie tylko do kompletności zapisów.

- Czy przed istotnymi wyborami rozpoznawane są mające zastosowanie wymagania i ich znaczenie dla konkretnego rozwiązania?
- Czy rozpatrywane warianty odnoszą się do celu użytkownika, a nie jedynie do przyjętej wcześniej technologii lub formy?
- Czy można wskazać, w jaki sposób wiedza o użytkownikach wpływa na wybory?
- Czy odpowiednio wcześnie uzyskiwana jest przydatna wiedza o wykonalności, warunkach użycia i ograniczeniach?
- Czy w razie istotnej niewiedzy organizacja podejmuje działania prowadzące do jej uzupełnienia, zamiast uznawać założenie za potwierdzone?
- Czy ograniczenia są rozpoznawane w sposób pozwalający określić ich przyczyny, zakres wpływu i możliwości przezwyciężania?
- Czy istotne zmiany i trudności są rozstrzygane przed wprowadzeniem zmiany lub kontynuowaniem zależnych prac?
- Czy decyzje przekładają się na projekt, zadania wykonawcze i odpowiednie sprawdzenia? Czy można odtworzyć ich podstawę i rozpoznać aktualność tej wiedzy?
- Czy wcześniejsze wybory okazały się przydatne w wykonaniu i użytkowaniu? Jeżeli nie, czy organizacja wyjaśnia przyczyny i koryguje sposób podejmowania decyzji?

Przykładowe dowody obejmują rozpoznanie zakresu wymagań, rozpatrzenie wariantów, udokumentowane ustalenia próby technicznej lub badań z użytkownikami, uzasadnioną decyzję, zapewnione warunki i wykonane działania, a także późniejsze wyniki sprawdzeń i reakcje na nie. Wypełnienie karty decyzji nie stanowi samo w sobie dowodu osiągnięcia dostępnego rezultatu.

Organizacja może obserwować, czy przyjęty sposób działania ogranicza powtarzanie nietrafnych wyborów, wykrywanie niewykonalnych założeń dopiero pod koniec prac i nieuzgodnione zmiany wpływające na dostępność. Przy interpretacji takich informacji uwzględnia zakres prac oraz zmiany w skuteczności rozpoznawania problemów. Nie zastępuje nimi dowodów dotyczących właściwości konkretnych rozwiązań.

### 10.2. Typowe niedostatki praktyk i sposoby reagowania

| Niedostatek | Konsekwencja | Sposób reagowania |
| --- | --- | --- |
| Przed wyborem rozwiązania wskazano wyłącznie ogólny standard dostępności. | Uczestnicy prac nie wiedzą, jakie zagadnienia mają znaczenie dla wyboru. | Rozpoznać i odnieść wymagania do przedmiotu decyzji, wyjaśnić wątpliwości i ustalić potrzebne dowody. |
| Wybór rodzaju rozwiązania lub technologii następuje przed rozpoznaniem celu użytkownika. | Projekt utrwala zbędne bariery albo nie odpowiada zadaniu. | Powrócić do rozpoznania potrzeb i rozpatrzeć przydatne warianty. |
| Wariant niespełniający istotnego wymagania uzyskał najlepszy wynik punktowy z uwagi na koszt lub inne zalety. | Niespełnienie wymagania zostaje ukryte przez agregowanie ocen. | Oddzielić wymagania od preferencji i rozpatrzyć warianty umożliwiające osiągnięcie oczekiwanych właściwości. |
| Przydatność technologii uznano na podstawie ogólnej deklaracji producenta. | Istotne ograniczenia konfiguracji lub integracji ujawniają się po dokonaniu wyboru. | Uzyskać dowody odnoszące się do właściwego zagadnienia, wersji i przewidywanych warunków. |
| Udana próba pojedynczej kontrolki została uznana za podstawę potwierdzenia dostępności usługi. | Pominięte bariery całego zadania, stanów i przejść. | Ograniczyć wniosek do zakresu próby; sprawdzić potrzebne właściwości w projekcie i rzeczywistym rozwiązaniu. |
| Brak kompetencji lub uprawnień pracownika uznano za niewykonalność techniczną. | Pominięto możliwość uzyskania wsparcia lub innego sposobu realizacji. | Rozpoznać charakter ograniczenia, zakres wpływu i możliwe warunki działania. |
| Istotną niewiedzę pominięto, ponieważ wyboru trzeba było dokonać szybko. | Rozstrzygnięcie zostało utrwalone bez potrzebnej podstawy. | Zmienić sposób prowadzenia prac, rozpoznać warunki, uzyskać dowody lub odpowiednie rozstrzygnięcie przed utrwaleniem wyboru. |
| Istotne zmiany wprowadzono w wykonaniu bez uzgodnienia. | Wcześniejsze ustalenia i dowody przestają być przydatne, a bariery narastają. | Rozpoznać wpływ, uzyskać rozstrzygnięcie przed wprowadzeniem zmiany, zaktualizować projekt i zaplanować sprawdzenia. |
| Udokumentowanie ograniczenia potraktowano jako zgodę na niespełnienie wymagania. | Brak odpowiedniego rozstrzygnięcia i niewykorzystanie możliwych sposobów działania. | Oddzielić rozstrzyganie problemu projektowego od odrębnych decyzji o ewentualnych odstępstwach. |
| Decyzje są zachowywane bez podstawy, warunków i informacji o zmianach. | Nie można ocenić przydatności wcześniej przyjętego rozwiązania ani odtworzyć powodów wyboru. | Utrwalać podstawy istotnych wyborów i powiązania z projektem oraz dowodami, aktualizować je w toku prac. |

Powtarzające się niedostatki mogą wskazywać na przyczyny organizacyjne, np. niejasny podział odpowiedzialności, brak czasu na weryfikowanie założeń, trudność w uzyskiwaniu wsparcia albo nieprzydatny sposób uzgadniania zmian. Z1 rozwija praktyki usuwania takich przyczyn i utrwalania skutecznych sposobów działania. Materiał [Macierz dojrzałości praktyk](macierz-dojrzalosci-praktyk-projektowania-i-tworzenia-dostepnych-rozwiazan-cyfrowych.md) wspiera rozpoznawanie poziomu dojrzałości praktyk, między innymi M01, M08, M10 i M19 oraz związanych z nimi obszarów dokumentowania (M20–M21).

---

## 11. Powiązania z innymi materiałami i istniejącymi źródłami

### 11.1. Współdziałanie załączników

| Materiał | Co wykorzystuje Z3? | Co powstaje w zakresie Z3? |
| --- | --- | --- |
| [Z1. Organizowanie prac nad dostępnymi rozwiązaniami cyfrowymi](./organizowanie-prac-nad-dostepnymi-rozwiazaniami-cyfrowymi.md) | Ustalenia o odpowiedzialności, uprawnieniach, możliwościach działania, planowaniu, kompetencjach, wsparciu i dokumentowaniu. | Potrzeby rozstrzygnięć i zapewnienia warunków, informacje o nieskutecznych praktykach, podjęte decyzje. |
| [Z2. Rozpoznawanie potrzeb użytkowników i wykorzystywanie wyników badań w projektowaniu](./rozpoznawanie-potrzeb-uzytkownikow-i-wykorzystywanie-wynikow-badan-w-projektowaniu.md) | Wiedzę o celach, potrzebach, różnorodnych sposobach korzystania i przydatności rozwiązań w rozpoznanych warunkach. | Pytania wymagające dalszego rozpoznania oraz wybory uwzględniające wiedzę o użytkownikach. |
| [Z4. Przekładanie wymagań dostępności na projekt i wykonanie rozwiązania](./przekladanie-wymagan-dostepnosci-na-projekt-i-wykonanie-rozwiazania.md) | Informacje o przydatności założeń, możliwościach wykonawczych, rozbieżnościach i potrzebie rozstrzygnięcia. | Rozpoznane wymagania, przyjęte rozwiązania, podstawy decyzji i warunki, które są konkretyzowane w projekcie i realizowane w wykonaniu. |
| [Z5. Projektowanie, dobór i stosowanie komponentów, wzorców i szablonów](./projektowanie-dobor-i-stosowanie-komponentow-wzorcow-i-szablonow.md) | Informacje o właściwościach zasobów, warunkach stosowania, ograniczeniach i możliwości zmiany. | Ustalenia dotyczące wyboru i potrzeb dostosowania zasobów, warunków uzyskania oczekiwanych właściwości. |
| [Z6. Sprawdzanie i akceptowanie rezultatów prac](./sprawdzanie-i-akceptowanie-rezultatow-prac.md) | Wyniki sprawdzeń, rozpoznanie jakości dowodów i wiedzę o rozbieżnościach. | Przedmiot rozstrzygnięcia, przyjęte założenia i warunki, potrzeby dowodowe, decyzje dotyczące istotnych zmian rozwiązań. |
| [Z7. Analizowanie i sprawdzanie wpływu zmian na dostępność](./analizowanie-i-sprawdzanie-wplywu-zmian-na-dostepnosc.md) | Ustalenia o wpływie rozpatrywanej lub dokonanej zmiany, w tym o zależnościach i skutkach korekt. | Rozstrzygnięcie dotyczące zmiany, jej warunków i powiązań z innymi pracami oraz potrzebnych sprawdzeń. |

Granica między materiałami dotyczy funkcji praktyk. Jedna próba prototypu może dostarczyć jednocześnie podstawy rozpoznania potrzeb (Z2), wyboru technologii (Z3) i rozstrzygnięcia o sprawdzanym rezultacie (Z6). Nie oznacza potrzeby powtarzania czynności ani tworzenia trzech równoległych opisów tych samych ustaleń.

### 11.2. Powiązania z innymi zaleceniami

- **Zapewnianie dostępności cyfrowej rozwiązań cyfrowych w cyklu życia** – wykorzystywanie i aktualizowanie wiedzy, decyzji i zobowiązań w całym okresie istnienia rozwiązania. Z3 dotyczy rozpatrywania i podejmowania decyzji kształtujących właściwości rozwiązania w toku prac.
- **Zapewnianie zdolności do badania dostępności cyfrowej** oraz **Obserwowanie i ocenianie stanu dostępności i zgodności** – uzyskiwanie wiarygodnej wiedzy wykorzystywanej przy wyborach oraz w dalszych sprawdzeniach. Z3 nie jest metodyką badań ani oceny zgodności.
- **Rozwiązywanie problemów dostępności cyfrowej** – rozstrzyganie potrzeb działania, organizowanie i weryfikowanie rozwiązywania problemów. Z3 wspiera wybór projektowego lub technicznego sposobu osiągnięcia właściwości w toku prac.
- **Zalecenia w wymiarze Zaopatrzenie**, w tym dotyczące definiowania i oceny wymagań w ofertach i odbioru rozwiązań – odpowiednie włączenie wymagań dostępności do wyboru, nabywania i odbierania rozwiązań. Z3 nie stanowi procedury zamawiania ani oceny ofert.
- **Zalecenie dotyczące stosowania odstępstw** – przeprowadzanie odrębnych rozstrzygnięć zgodnie z właściwą podstawą. Ustalenia Z3 dotyczące ograniczeń i rozpatrzonych wariantów mogą być przydatne dla takich rozstrzygnięć, nie zastępując ich.

### 11.3. Przydatne źródła

Punkty odniesienia do rozpoznawania wymagań i wskazówek technicznych zestawiono w sekcji 3.3. Dodatkowo przydatne są:

- Ministerstwo Cyfryzacji, [Omówienie wymogów dostępności cyfrowej dla podmiotów publicznych](https://www.gov.pl/web/dostepnosc-cyfrowa/omowienie-wymogow-dostepnosci-cyfrowej-dla-podmiotow-publicznych) – pomoc w rozpoznawaniu zakresu obowiązków w powiązaniu z aktualnym tekstem przepisów.
- W3C WAI, [Planning and Managing Web Accessibility](https://www.w3.org/WAI/planning-and-managing/) – wskazówki organizowania i integrowania dostępności z pracami.
- W3C WAI, [Involving Users in Web Projects for Better, Easier Accessibility](https://www.w3.org/WAI/planning/involving-users/) – wykorzystywanie wiedzy o użytkownikach podczas rozpatrywania i projektowania rozwiązań.
- W3C, [WCAG 2.2 – wymagania dotyczące zgodności](https://www.w3.org/TR/WCAG22/#conformance-reqs) – pomoc w rozpoznawaniu znaczenia całych stron i procesów oraz sposobów korzystania wspierających dostępność, odpowiednio do właściwego zakresu wymagań.
- W3C, [Accessibility Maturity Model](https://www.w3.org/TR/maturity-model/) – ujęcie praktyk systemowego uwzględniania dostępności w rozwoju ICT.

Z3 wykorzystuje przydatne istniejące materiały. Nie ustanawia własnego katalogu wymagań, technik ani obowiązkowych prób technicznych. Wskazane źródła metodyczne i techniczne nie są same przez się dodatkowymi obowiązkami prawnymi polskich podmiotów publicznych.


---


**Nota redakcyjna**: Załącznik Z3 – projekt po uzgodnionych korektach, opracowany ze wsparciem sztucznej inteligencji. Wersja przeznaczona do uzgodnienia i kontroli publikacyjnej.*

---
