---
id: weryfikowanie-rezultatow-napraw-wykonywanych-z-wykorzystaniem-AI
title: Weryfikowanie rezultatów napraw wykonywanych z wykorzystaniem AI
description: Wskazówki dotyczące potwierdzania skuteczności napraw oraz sprawdzania skutków zmian i regresji, także przy powtarzalnych lub masowych operacjach AI.
sidebar_label: Weryfikowanie rezultatów napraw
sidebar_position: 5
tags: [dostępność cyfrowa, sztuczna inteligencja, AI, dokumentowanie, wyniki AI, weryfikacja, odpowiedzialność]
opracowanie: Maciej Budzisz, Stefan Wajda
data_zgloszenia: 27 grudnia 2026 r.
ostatnia_aktualizacja: 27 grudnia 2026 r.
wersja_robocza: true
---

**Jak potwierdzić skuteczność naprawy wykonanej z udziałem AI**

## 1. Przeznaczenie materiału

Materiał uzupełnia zalecenie 23 dotyczące systemowego rozwiązywania problemów dostępności cyfrowej o wskazówki związane z wykorzystaniem sztucznej inteligencji (AI). Dotyczy napraw, których sposób został opracowany z udziałem AI, oraz zmian wykonywanych przez system AI, samodzielnie lub przy udziale osoby.

Wykonanie poprawki nie jest równoznaczne z rozwiązaniem problemu. Weryfikacja służy potwierdzeniu, że rzeczywiście zapewniono potrzebną właściwość dostępności, dotychczas rozpoznana niezgodność została usunięta, a zmiana nie spowodowała nowych problemów albo utraty dostępności wcześniej zapewnionych funkcji.

---

## 2. Trzy przedmioty sprawdzenia

| Przedmiot | Pytanie | Przykład |
| --- | --- | --- |
| Wynik AI wykorzystywany do wykonania zmiany | Czy proponowany sposób rozwiązania problemu jest adekwatny? | Czy wygenerowany kod odpowiada rozpoznanemu problemowi z kontrolką formularza, zamiast usuwać potrzebną funkcję? |
| Rzeczywiście wykonana zmiana | Co zostało zmienione i czy operacje mieściły się w uzgodnionym zakresie? | Czy zmodyfikowano jedynie wskazany komponent, czy również inne używające go widoki? |
| Rezultat w zmienionym rozwiązaniu | Czy problem został usunięty i jakie są skutki zmiany dla dostępności? | Czy formularz można obsłużyć w odpowiednich stanach za pomocą klawiatury, z zachowaniem innych potrzebnych właściwości? |

Pierwszy przedmiot kontroli wiąże się ze sprawdzaniem wyników AI opisanym w załączniku Z2. Drugi i trzeci dotyczą wykonanych operacji i rezultatów naprawy. Sprawdzenia można łączyć w toku zwykłych prac, ale nie można utożsamiać oceny poprawności projektu naprawy z potwierdzeniem jej rzeczywistej skuteczności.

---

## 3. Organizacja weryfikacji

### 3.1. Przygotowanie prac

Przed wykonaniem zmiany organizacja rozpoznaje:

- problem, jego wystąpienia, podstawę rozpoznania i konsekwencje dla użytkowników;
- oczekiwany stan po rozwiązaniu problemu;
- przewidywany zakres zmian i zależności, przez które może zmienić się działanie innych elementów lub funkcji;
- sposób sprawdzenia skuteczności naprawy oraz możliwych regresji;
- warunki akceptacji, skorygowania lub wycofania zmiany.

Przydatnym punktem odniesienia jest dowód potwierdzający problem przed naprawą, np. wynik testu lub zapis przebiegu nieprawidłowej interakcji. Jeśli taki dowód już istnieje, organizacja może go wykorzystać zamiast powtarzać badanie. Jeżeli problem nie został wiarygodnie rozpoznany, jego występowanie wymaga ustalenia przed uznaniem proponowanej zmiany za naprawę.

Przed powierzeniem AI samodzielnych operacji organizacja rozpoznaje także, czy dysponuje informacjami o wykonanych zmianach, może ograniczyć ich zakres oraz – jeżeli jest to potrzebne – zatrzymać prace i przywrócić właściwy stan.

### 3.2. Sprawdzanie po wykonaniu naprawy

Osoba wykonująca lub kontrolująca weryfikację:

1. Identyfikuje zmieniony zasób, jego wersję i zakres wykonanej zmiany.
2. Przeprowadza badanie właściwości będącej przedmiotem naprawy w rzeczywiście zmienionym rozwiązaniu, w odpowiednich stanach i środowiskach.
3. Porównuje rezultat z oczekiwanym stanem i podstawą oceny.
4. Sprawdza możliwe regresje w obszarach, na które zmiana może oddziaływać.
5. Dokonuje ustalenia o skuteczności naprawy w zakresie potwierdzonym dowodami.
6. Wykorzystuje ustalenie do akceptacji lub ponownego skierowania zmiany do prac oraz do aktualizacji wiedzy o stanie dostępności.

Organizacja stosuje metody adekwatne do właściwości rozwiązania. Dla zmian treści mogą być to badania znaczenia i struktury informacji w kontekście publikacji; dla interaktywnych komponentów – badania funkcjonalne, w tym w odpowiednich środowiskach i z technologiami wspomagającymi.

Nie zawsze jest potrzebne ponowne badanie wszystkich właściwości rozwiązania. Zakres weryfikacji regresji wynika z zakresu i możliwych następstw zmiany oraz z wiedzy o zależnościach w rozwiązaniu.

### 3.3. Niezależność podstaw weryfikacji

Gdy AI proponuje naprawę i przygotowuje sprawdzający ją test, może przyjąć w obu działaniach to samo błędne założenie. Pozytywny wynik takiego testu nie stanowi wystarczającej podstawy akceptacji, dopóki organizacja nie rozpozna, że test sprawdza właściwy warunek i dostarcza wiarygodnego dowodu.

Organizacja może wykorzystać:

- wcześniej sprawdzony i odpowiedni test;
- test przygotowany z udziałem AI, którego poprawność sprawdzono w sposób opisany w załączniku Z2;
- odpowiednią inspekcję lub test funkcjonalny przygotowany przez osobę;
- połączenie automatycznych sprawdzeń i badań manualnych, zgodnie z przedmiotem weryfikacji.

Źródłem dowodu może być wynik zweryfikowanej metody automatycznej. Niezależność podstaw nie oznacza obowiązku ręcznego powtórzenia każdego sprawdzenia ani zawsze rozdzielenia wykonania naprawy i sprawdzenia między dwie osoby. Kompetentna osoba zapewnia jednak niezależną ocenę adekwatności metody i dowodów, a także wykonanie odpowiednich badań manualnych lub funkcjonalnych, jeżeli wymaga tego sprawdzana właściwość.

---

## 4. Przykłady weryfikacji

### 4.1. Modyfikacja interaktywnego komponentu

Problem: Po otwarciu okna dialogowego użytkownik klawiatury nie może przejść do jego zawartości w prawidłowy sposób. AI proponuje zmianę obsługi fokusu.

| Obszar | Sposób postępowania |
| --- | --- |
| Przed zmianą | Rozpoznanie sposobu otwierania okna, przebiegu fokusu i możliwości zakończenia interakcji. |
| Sprawdzenie propozycji | Analiza, czy proponowana obsługa odpowiada właściwościom tego rodzaju okna, zamiast jedynie nadawać elementom atrybuty. W przypadku dialogu modalnego uwzględnienie ograniczenia interakcji z tłem. |
| Weryfikacja naprawy | W rzeczywistym interfejsie sprawdzenie otwierania, przechodzenia do elementów okna, wykonania czynności, zamykania i odpowiedniego miejsca fokusu po zamknięciu. |
| Weryfikacja regresji | Sprawdzenie obsługi innych sposobów otwierania i zamykania, dostępnej nazwy i roli okna, pozostałych funkcji wykorzystujących wspólny komponent oraz adekwatnych środowisk użytkowania. |
| Ustalenie | Potwierdzenie usunięcia problemu tylko w zakresie uzyskanych dowodów; skierowanie pozostałych problemów do dalszych prac. |

### 4.2. Zmiana tekstowych odpowiedników obrazów

Problem: Niektóre obrazy informacyjne w artykule nie mają odpowiedników przekazujących znaczenie obrazu w kontekście. AI proponuje opisy.

Osoba redagująca porównuje propozycje z obrazami, treścią artykułu i – w przypadku danych lub specjalistycznych informacji – właściwym materiałem źródłowym. Sprawdza nie tylko to, czy opis przedstawia obraz, lecz także czy przekazuje istotną informację, czy nie wymaga innej formy odpowiednika i czy nie wprowadza błędnych informacji.

Po wprowadzeniu zmian sprawdza rzeczywistą publikację, w tym dostępność odpowiedników oraz sposób ich udostępnienia. Przykładową regresją jest nadanie opisów obrazom dekoracyjnym, które uprzednio były poprawnie pomijane, albo powtórzenie długiego opisu już znajdującego się obok obrazu.

### 4.3. Naprawa dokumentu

Problem: Dokument zawierający wyniki konsultacji ma nieprawidłowo oznaczoną strukturę nagłówków i niespójną kolejność odczytu. Narzędzie z funkcją AI proponuje i wykonuje zmiany struktury.

Organizacja pracuje na kopii, zachowuje materiał źródłowy, rozpoznaje zmienione elementy, a następnie sprawdza strukturę, zależności między nagłówkami i treścią oraz kolejność odczytu w gotowym dokumencie właściwymi metodami, w tym z technologią wspomagającą, jeżeli jest to potrzebne. Rozpatruje możliwe skutki dla tabel, przypisów i odnośników. Jeżeli narzędzie sygnalizuje poprawność struktury technicznej, nie stanowi to samo w sobie dowodu właściwego odtworzenia zależności znaczeniowych.

---

## 5. Naprawy powtarzalne i masowe

Wykorzystanie AI do operacji na dużej liczbie zasobów zwiększa możliwości pracy, ale także ryzyko powielania błędów i trudność rozpoznania ich skutków.

### 5.1. Ograniczanie skali skutków błędu

Przygotowując masową zmianę, organizacja może:

- rozpoznać zbiór zasobów i jego zróżnicowanie, np. rodzaje szablonów, dokumentów, obrazów lub funkcji;
- ustalić dopuszczalne operacje i wyłączyć z samodzielnego przetwarzania przypadki wymagające rozstrzygnięć, których system nie może wiarygodnie dokonać;
- wykonać operacje próbnie w środowisku roboczym na odpowiednio dobranych przykładach;
- przeprowadzać zmiany etapami, z możliwością zatrzymania kolejnych operacji, wycofania nieprawidłowych zmian i korekty sposobu pracy;
- zachowywać informacje o objętych operacją zasobach i rzeczywiście wykonanych zmianach;
- wykorzystywać zweryfikowane sprawdzenia automatyczne tam, gdzie pozwalają uzyskać dowody na dużą skalę;
- zaplanować badania manualne lub funkcjonalne w zakresie wynikającym z charakteru zmian.

### 5.2. Zakres weryfikacji a zakres ustalenia

Próba może służyć sprawdzeniu przydatności sposobu naprawy, rozpoznaniu typowych błędów i ustaleniu warunków dalszych operacji. Pozytywne wyniki badań kilku przypadków nie potwierdzają automatycznie skuteczności naprawy wszystkich niebadanych przypadków.

Przykład: organizacja przywraca prawidłową strukturę nagłówków w dużym zbiorze dokumentów. Wspólną właściwość techniczną można sprawdzić zweryfikowaną metodą dla wszystkich przetworzonych dokumentów. O prawidłowości znaczeniowej struktury w poszczególnych dokumentach rozstrzygają adekwatne dowody. Jeżeli sprawdzono ją tylko dla części zbioru, organizacja zachowuje informację o tym zakresie; nie deklaruje pełnego potwierdzenia na podstawie samego wyniku próby.

Zakres sprawdzenia i podstawy uogólnienia zależą od celu weryfikacji, jednorodności zmian, metody badania, konsekwencji błędu oraz dostępności innych dowodów. W razie ujawnienia systematycznego błędu organizacja ponownie rozpatruje również wcześniej przetworzone przypadki, których ten błąd może dotyczyć.

---

## 6. Wykorzystywanie rezultatów weryfikacji

| Rezultat sprawdzenia | Przykładowe działanie |
| --- | --- |
| Skuteczność naprawy potwierdzona, brak nowych problemów w sprawdzonym zakresie | Akceptacja zmiany odpowiednio do warunków odbioru; aktualizacja ustaleń o stanie dostępności i statusu problemu. |
| Naprawa nie rozwiązała problemu lub rozwiązała go częściowo | Kontynuowanie prac, z zachowaniem informacji o nierozwiązanym zakresie. |
| Zmiana spowodowała nowy problem lub regresję | Korekta lub wycofanie zmiany stosownie do skutków; ponowna weryfikacja; zarejestrowanie problemu zgodnie z przyjętym sposobem pracy. |
| Brak wystarczających dowodów skuteczności | Uzupełnienie badań, zapewnienie wsparcia lub pozostawienie problemu jako nierozstrzygniętego. Brak potwierdzenia nie stanowi podstawy uznania problemu za rozwiązany. |

Decyzja o wdrożeniu lub udostępnieniu rozwiązania, jeżeli zapada przy nieusuniętych problemach, jest odrębną decyzją organizacyjną podejmowaną na podstawie właściwych wymagań, okoliczności i rozpoznanego ryzyka. Nie zmienia ustaleń o stanie dostępności ani nie znosi obowiązków organizacji.

---

## 7. Pomocnicza karta weryfikacji naprawy

Kartę można wykorzystać w istniejącym rejestrze problemów, zadań, zmian lub dokumentacji odbioru.

| Informacja | Zapis |
| --- | --- |
| Problem, wystąpienia, dowód rozpoznania | … |
| Oczekiwana właściwość po naprawie | … |
| Zakres zmian i istotny udział AI | … |
| Właściwe warunki i testy weryfikacji | … |
| Zmienione rozwiązanie (wersja, lokalizacja) | … |
| Dowody skuteczności naprawy | … |
| Sprawdzone obszary potencjalnych regresji i dowody | … |
| Wynik i ograniczenia weryfikacji | … |
| Decyzja o zmianie i dalsze działania | … |
| Aktualizacja ustaleń o dostępności; osoba i data | … |

W przypadku niewielkiej naprawy, której rezultat jest sprawdzalny bezpośrednio, wystarczy odpowiedni zapis w dokumentacji wykonywanej pracy. Istotna pozostaje możliwość ustalenia, co sprawdzono, na jakiej podstawie i z jakim rezultatem.

---

**Nota redakcyjna:** Materiał przygotowano ze wsparciem sztucznej inteligencji na podstawie projektu zalecenia 25 w wersji 0.4 oraz skonsolidowanych podstaw koncepcyjnych. Przykłady mają charakter ilustracyjny – nie są kompletnymi scenariuszami testów. Projekt do uzgodnienia.
