---
id: sprawdzanie-wynikow-AI-i-podstaw-ocen-dostepnosci
title:  Sprawdzanie wyników AI i podstaw ocen dostępności
description: Wskazówki dotyczące rzeczywistego sprawdzania wyników AI, podstaw normatywnych i metodycznych oraz adekwatności ustaleń o dostępności.
sidebar_label: Sprawdzanie wyników i podstaw ocen
sidebar_position: 4
tags: [dostępność cyfrowa, sztuczna inteligencja, AI, dokumentowanie, wyniki AI, weryfikacja, odpowiedzialność]
opracowanie: Maciej Budzisz, Stefan Wajda
data_zgloszenia: 27 grudnia 2026 r.
ostatnia_aktualizacja: 27 grudnia 2026 r.
wersja_robocza: true
---


**Od wskazania AI do wiarygodnego ustalenia o dostępności**

## 1. Przeznaczenie materiału

Materiał wspiera osoby wykorzystujące sztuczną inteligencję (AI) w przygotowywaniu i wykonywaniu badań, analizowaniu ich wyników i dokonywaniu ocen dostępności cyfrowej. Może być również wykorzystywany podczas sprawdzania wyników otrzymanych od wykonawcy.

Przedmiotem kontroli są wyniki mające wpływ na dokonywane ustalenia i podejmowane działania, także ustalenia o spełnianiu wymagań i wnioski o braku problemów. Wykorzystanie AI nie zmienia podstaw dokonywania wiarygodnych ocen dostępności.

---

## 2. Wynik AI, dowód i ustalenie

W pracach oceniających istotne jest rozróżnianie trzech elementów.

| Element | Znaczenie | Przykład |
| --- | --- | --- |
| Wynik AI | Informacja, wskazanie, analiza, klasyfikacja lub inny wytwór uzyskany z udziałem AI | „Przycisk nie ma dostępnej nazwy”. |
| Dowód | Informacja o rzeczywistych właściwościach badanego rozwiązania, pochodząca z odpowiednio przeprowadzonego badania i pozwalająca sprawdzić ustalenie | Wynik inspekcji przycisku w rzeczywistym interfejsie, wskazujący brak dostępnej nazwy, wraz z identyfikacją elementu i stanu interfejsu. |
| Ustalenie | Rozstrzygnięcie dokonane na podstawie dowodów, przy zastosowaniu właściwych wymagań i metod | W ustalonym stanie badanego formularza przycisk nie spełnia mającego zastosowanie wymagania dotyczącego dostępnej nazwy. |

AI może dostarczyć wiarygodny dowód, np. uczestniczyć w wykonaniu testu zweryfikowaną metodą, której wynik można powiązać z badaną właściwością rozwiązania. Nie każde wskazanie AI jest jednak dowodem, a nie każdy wiarygodny dowód wystarcza do dokonania określonego ustalenia.

Rzeczywiste sprawdzenie opiera się na niezależnych od samego przekonania systemu podstawach. Może polegać na inspekcji materiału źródłowego, badaniu funkcjonalnym, sprawdzeniu wyniku metodą automatyczną o rozpoznanej poprawności lub analizie już uzyskanych wiarygodnych dowodów. Nie wymaga zawsze udziału drugiej osoby ani ręcznego powtarzania każdego testu. Ponowne zadanie pytania temu samemu lub innemu systemowi AI i uzyskanie podobnej odpowiedzi nie jest samo w sobie niezależnym sprawdzeniem.

---

## 3. Sprawdzanie podstaw oceny

### 3.1. Wymagania i ich zastosowanie

Gdy AI proponuje podstawę oceny, interpretuje wymaganie albo przypisuje problem do wymagania, osoba prowadząca lub kontrolująca badanie sprawdza:

- z jakiego dokumentu i z jakiej wersji pochodzi wymaganie;
- czy wymaganie rzeczywiście istnieje i ma zastosowanie do badanego rodzaju rozwiązania, obiektu lub funkcji;
- jaki warunek określa wymaganie i czy uzyskane dowody dotyczą właśnie tego warunku;
- czy AI nie utożsamia przykładowej techniki, dobrej praktyki, ograniczenia narzędzia lub proponowanej naprawy z wymaganiem;
- czy nie pominięto innych wymagań mających zastosowanie do problemu.

Źródłem sprawdzenia są właściwe dokumenty normatywne i materiały wyjaśniające, a nie jedynie ich streszczenia wygenerowane przez AI. Zastosowanie WCAG do dokumentów i oprogramowania nietożsamych z web wymaga uwzględnienia właściwej podstawy oceny takiego rozwiązania, a nie automatycznego przenoszenia wszystkich założeń testów witryn internetowych.

### 3.2. Zakres i metody badań

Wiarygodność oceny zależy również od tego, jakie badania rzeczywiście przeprowadzono. Osoba kontrolująca ustala, czy AI poprawnie uwzględniła:

- mające zastosowanie wymagania;
- istotne funkcje, procesy, obiekty i stany rozwiązania;
- użytkowe sposoby korzystania z rozwiązania;
- potrzebne środowiska użytkowania, w tym technologie wspomagające;
- metody pozwalające ocenić poszczególne właściwości.

Raport przedstawiający wiele wyników nie potwierdza jeszcze odpowiedniego pokrycia zakresu badania. Lista znanych problemów nie odpowiada na pytanie o właściwości, których w ogóle nie zbadano. Kontrola uwzględnia zarówno prawdziwość wskazań, jak i możliwe pominięcia.

Gdy badanie określonej właściwości wymaga interakcji z rzeczywistym interfejsem, same wyniki analizy kodu albo obrazu interfejsu nie zastępują takiej interakcji. Symulacja zachowania czytnika ekranu przez AI nie jest dowodem działania rozwiązania z tą technologią. Nie zastępuje również badań z udziałem użytkowników, jeżeli ich wykonanie wynika z celu oceny.

---

## 4. Sprawdzanie metod i testów przygotowanych z udziałem AI

AI może przygotować opis testu, instrukcję dla testera, skrypt lub regułę automatyzującą badanie. Przed zastosowaniem takiego testu organizacja rozpoznaje, jakie właściwości rzeczywiście sprawdza i w jakich warunkach jego wynik jest wiarygodny.

Pomocny sposób sprawdzenia:

1. Ustalenie wymagania i warunku podlegającego sprawdzeniu.
2. Sprawdzenie zakresu zastosowania testu, warunków wstępnych, danych wejściowych i sposobu rozpoznawania wyniku.
3. Analiza, czy metoda dostarcza dowodu odnoszącego się do warunku wymagania, czy jedynie wskazówki do dalszej analizy.
4. Wykonanie testu na przypadkach o niezależnie ustalonych rezultatach, obejmujących prawidłowe i nieprawidłowe rozwiązania oraz – gdy występują – przypadki, do których test nie ma zastosowania.
5. Rozpoznanie błędnych wskazań, pominięć i warunków, w których test nie dostarcza miarodajnego wyniku.
6. Skorygowanie metody, określenie warunków jej poprawnego stosowania i zachowanie potrzebnych informacji o sprawdzeniu.

**Przykład:** skrypt wygenerowany przez AI wykrywa obrazy bez atrybutu alt. Przypadek prawidłowo opisanego obrazu, obraz informacyjny bez odpowiednika i obraz dekoracyjny z pustym atrybutem alt pomagają sprawdzić sposób działania skryptu. Dodatkowe przypadki obejmują niewłaściwy tekst alternatywny mimo obecnego atrybutu oraz inne sposoby zapewnienia odpowiednika. Próba pozwala określić, czego skrypt nie dowodzi: sama obecność atrybutu nie potwierdza spełnienia całego kryterium WCAG 1.1.1.

Prawidłowo zweryfikowany test można wielokrotnie wykorzystywać w rozpoznanych warunkach. Jeżeli dostępny jest odpowiedni, zweryfikowany scenariusz z Biblioteki testów dostępności cyfrowej, organizacja może wykorzystać go zamiast opracowywania nowego testu z udziałem AI. Kontrola konkretnego wyniku obejmuje ustalenie, czy test miał zastosowanie, został rzeczywiście i poprawnie wykonany, a dowód jest adekwatny do formułowanego ustalenia. Jeżeli zmiana testu albo badanej technologii istotnie wpływa na jego działanie, organizacja ponownie sprawdza przydatność metody.

---

## 5. Sprawdzanie konkretnego wyniku

Sposób kontroli zależy od twierdzenia, które ma zostać uznane za prawidłowe, a nie od formy odpowiedzi wygenerowanej przez AI.

### 5.1. Przykłady

| Wskazanie lub działanie AI | Sprawdzenie wyniku | Możliwe ustalenie |
| --- | --- | --- |
| „Obraz dekoracyjny nie jest zgodny, bo ma pusty atrybut alt”. | Ocena roli obrazu w kontekście, rzeczywistego sposobu jego udostępnienia oraz warunków WCAG 1.1.1. | Wskazanie odrzucone, jeżeli obraz rzeczywiście jest dekoracyjny i może zostać pominięty przez technologie wspomagające zgodnie z właściwym wymaganiem. |
| „Przycisk ma etykietę, ponieważ obok jest widoczny tekst”. | Sprawdzenie rzeczywistej dostępnej nazwy i roli przycisku, także w istotnych stanach interfejsu, z uwzględnieniem wymagań takich jak WCAG 4.1.2. | Widoczność tekstu nie potwierdza jeszcze prawidłowej dostępnej nazwy; ustalenie zależy od dowodu. |
| „Kolejność fokusu jest poprawna” na podstawie kodu. | Wykonanie odpowiedniego testu przemieszczania fokusu podczas interakcji, uwzględniającego stany zmieniane dynamicznie oraz znaczenie kolejności dla użytkownika. | Ustalenie ograniczone do zbadanych funkcji, stanów i środowiska. |
| AI wskazuje brak napisów w filmie. | Sprawdzenie rzeczywistych ścieżek i dostępnych funkcji odtwarzacza oraz charakteru materiału i mającego zastosowanie wymagania. W razie obecności napisów także ocena ich adekwatności, jeżeli tego dotyczy badanie. | Potwierdzenie, odrzucenie lub uzupełnienie wskazania na podstawie rzeczywistego materiału. |
| AI przygotowuje podsumowanie kilkuset ustaleń z monitoringu. | Porównanie ze źródłowymi danymi, sprawdzenie liczebności, przypisań, zasad grupowania i zachowania istotnych informacji; ocena zakresu monitoringu. | Synteza opisuje potwierdzone dane, a nie cały stan dostępności, jeśli badania obejmowały tylko część właściwości. |
| „Nie wykryto błędów; witryna jest zgodna”. | Ustalenie, jakie wymagania, obiekty, funkcje i stany rzeczywiście sprawdzono, zbadanie brakującego zakresu. | Brak wskazań może być informacją o wyniku określonego badania; nie jest samodzielną podstawą uznania witryny za zgodną. |

### 5.2. Przebieg sprawdzenia w przykładzie

AI wskazuje, że przycisk aktualizujący wyniki wyszukiwania na stronie urzędu nie ma dostępnej nazwy.

Osoba badająca:

1. Odszukuje przycisk w rzeczywistym interfejsie i zapisuje jego lokalizację oraz stan.
2. Sprawdza właściwą podstawę oceny, w tym warunek dotyczący dostępnej nazwy.
3. Bada nazwę przycisku w rzeczywistym drzewie dostępności albo inną metodą adekwatną do właściwości. W razie potrzeby sprawdza też działanie w technologii wspomagającej.
4. Ustala, czy dowód potwierdza brak nazwy, i odnosi ustalenie do stanu rozwiązania, którego dotyczyło badanie.
5. Zachowuje informację o wyniku sprawdzenia wraz z odwołaniem do dowodu. Przekazuje potwierdzone zgłoszenie do rozwiązania.

Jeżeli przycisk w rzeczywistym interfejsie ma prawidłową dostępną nazwę, osoba odrzuca błędne wskazanie AI. Jeżeli stan, którego dotyczy wskazanie, jest chwilowo niedostępny, pozostawia zagadnienie do sprawdzenia, zamiast uznawać je automatycznie za problem lub za wynik pozytywny.

---

## 6. Kwalifikowanie wyników po sprawdzeniu

Pomocnicza kwalifikacja pozwala oddzielić informacje robocze od podstaw ustaleń. Może być częścią istniejącego rejestru badań lub problemów.

| Status wyniku AI | Znaczenie | Sposób postępowania |
| --- | --- | --- |
| Potwierdzony | Odpowiednie dowody potwierdzają treść wskazania w określonym zakresie. | Może być wykorzystany do dokonania ustalenia, w granicach zakresu i podstaw potwierdzenia. |
| Wymaga dodatkowego sprawdzenia | Istnieją przesłanki do dalszych badań, a obecne podstawy są niewystarczające; organizacja rozpoznaje potrzebny kolejny krok. | Zaplanowanie sprawdzenia lub konsultacji; wykorzystanie jako wskazówki roboczej. |
| Niepotwierdzony | Po dotychczasowym sprawdzaniu nie uzyskano wystarczających podstaw rozstrzygnięcia i na tym etapie nie można go dokonać. | Zachowanie informacji o ograniczeniu, a w razie potrzeby eskalacja, użycie innej metody lub powrót do zagadnienia. |
| Odrzucony | Sprawdzenie wykazało nieprawidłowość wskazania lub brak podstaw jego zastosowania w danym przypadku, np. błędne przypisanie do wymagania. | Niewykorzystywanie odrzuconego wyniku jako podstawy ustalenia; w razie potrzeby korekta i analiza przyczyn błędu. |

Status dotyczy wyniku AI, a nie stanu zgodności obiektu. Potwierdzone wskazanie niezgodności może prowadzić do ustalenia wyniku negatywnego. Niepotwierdzone wskazanie niezgodności nie dowodzi spełnienia wymagania. Odrzucenie błędnego przypisania problemu do wymagania nie oznacza, że sam problem nie istnieje.

---

## 7. Kontrola przetwarzania i syntezy wyników

Jeżeli AI uczestniczy w opracowaniu raportu lub syntezy stanu, organizacja zachowuje powiązanie między istotnymi ustaleniami a dowodami źródłowymi. Sprawdza m.in.:

- czy rozpoznane problemy i ważne ograniczenia nie zostały pominięte lub zniekształcone;
- czy grupowanie powtarzalnych problemów zachowało informacje potrzebne do lokalizacji i usunięcia ich wystąpień;
- czy zestawienia liczbowe odnoszą się do właściwych jednostek, np. wystąpień, obiektów lub kryteriów, i czy nie zliczono tych samych wyników wielokrotnie;
- czy odróżniono wyniki badań od propozycji, zagadnień nierozstrzygniętych i obszarów niezbadanych;
- czy wnioski i propozycje priorytetów uwzględniają rzeczywisty wpływ problemów na użytkowników;
- czy wnioski o zgodności wynikają z zakresu i dowodów rzeczywiście przeprowadzonego badania.

Możliwe jest wykorzystanie automatycznego sprawdzenia spójności identyfikatorów, liczebności i powiązań ze źródłami. Ocena znaczenia problemu lub wpływu grupowania na treść ustaleń wymaga metody adekwatnej do tych właściwości.

---

## 8. Pomocniczy zapis sprawdzenia

Do istniejącego zapisu wyniku można dodać informacje potrzebne do odtworzenia podstaw jego sprawdzenia, na przykład:

| Pole | Treść |
| --- | --- |
| Przedmiot i zakres wyniku | … |
| Istotny wynik AI | … |
| Właściwe wymaganie i jego źródło | … |
| Metoda oraz dowód sprawdzenia | … |
| Status wyniku AI | … |
| Ustalenie na podstawie dowodów, jego zakres i ograniczenia | … |
| Dalsze działanie, jeżeli potrzebne | … |
| Osoba, data, odwołanie do dokumentacji | … |

Nie każda czynność pomocnicza wymaga takiego zapisu. Jego rozbudowanie zależy od znaczenia wyniku i potrzeby zachowania możliwości ponownego sprawdzenia.

---

## 9. Pytania kontrolne przed wykorzystaniem wyników

- Czy można wskazać źródło i właściwe wymaganie, na którym oparto ustalenie?
- Czy wiemy, co rzeczywiście zbadano, jaką metodą i w jakich warunkach?
- Czy metoda ma rozpoznaną przydatność do badanego zagadnienia?
- Czy istotne twierdzenia mają adekwatne podstawy dowodowe, niezależne od samej odpowiedzi AI?
- Czy rozpoznano możliwe pominięcia i zakres, którego dotąd nie zbadano?
- Czy wyników nierozstrzygniętych nie przedstawiono jako potwierdzonych ustaleń?
- Czy przy syntezie zachowano informacje istotne dla decyzji i dalszych działań?

---

**Nota redakcyjna:** Materiał przygotowano ze wsparciem sztucznej inteligencji na podstawie projektu zalecenia 25 w wersji 0.4 oraz skonsolidowanych podstaw koncepcyjnych. Przykłady mają charakter ilustracyjny – nie są kompletnymi scenariuszami testów ani dowodami walidacji metod. Projekt do uzgodnienia.
