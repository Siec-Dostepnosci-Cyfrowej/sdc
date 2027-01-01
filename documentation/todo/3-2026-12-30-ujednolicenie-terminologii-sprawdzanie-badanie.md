# Ujednolicenie terminologii: sprawdzanie a badanie

- **ID:** `513c0ad0-0fba-4ae2-b222-4edd549fc42f`
- **Waga:** Drobne — usprawnienia stylu
- **Zarejestrowano:** 2026-12-30 · **Źródło:** przegląd PR #527 (review ctomczyk)
- **Zakres:** przegląd PR #527

## Lokalizacja

- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji.md:64` — „3.4. Włączanie sprawdzeń do wykonywanych zadań"
- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/macierz-dojrzalosci-praktyk-samodzielnego-sprawdzania-dostepnosci-cyfrowej.md:94` — „B1. Włączenie badań do zwykłej pracy" (ta sama praktyka 3.4 nazwana inaczej)
- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji.md:36-44` — „wyników badań dostępności", „zadań badawczych" w tekście o sprawdzaniu
- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/podstawy-koncepcyjne-samodzielnego-sprawdzania-dostepnosci-cyfrowej.md:132` — rozróżnienie badania funkcjonalnego od oceny zgodności

## Co jest nie tak

- „Sprawdzanie", „badanie" i „próba" używane są wymiennie w całym pakiecie, także w nazwach tych samych praktyk w zaleceniu i w macierzy. Czytelnik nie wie, czy to synonimy, ani które słowo jest docelowe.
- Podstawy koncepcyjne (pkt 6) rozróżniają badanie funkcjonalne od oceny zgodności, ale zalecenie i macierz nie trzymają się konsekwentnie tego rozróżnienia.

## Dlaczego nie zostało naprawione teraz

Odpowiedź autora w PR #527 (2026-12-29): spójność jest teraz ważna w opracowaniu do zalecenia, a pomysł zastępowania „badania" słowem „sprawdzanie" pojawi się w finale prac nad dokumentem końcowym. Podmiana słownictwa wymaga decyzji dla całego dokumentu końcowego, nie osobnego PR.

## Decyzja / potrzebne wejście

- Przyjąć docelową konwencję (np. „sprawdzanie" jako termin główny, „badanie" zarezerwowane dla badań specjalistycznych) i jej zakres w pakiecie oraz dokumencie końcowym.
- Rozstrzygnąć, czy rozróżnienie z pkt 6 podstaw (badanie funkcjonalne / ocena zgodności) obowiązuje w pozostałych dokumentach pakietu.

## Jak zweryfikować

1. Regułą 10 `GUIDELINES.md` — jeden termin, jedno znaczenie; nazwy praktyk w zaleceniu i macierzy są identyczne.
2. Przeszukanie pakietu pod kątem „sprawdzanie" / „badanie" / „badawcz" po podmianie nie zostawia niespójnych użyć poza świadomie zastrzeżonymi.
3. `npm run build` przechodzi.

## Kontekst przeglądu

Przegląd PR #527 (pakiet „Samodzielne sprawdzanie dostępności cyfrowej w organizacji", HEAD bd04035, 2026-12-29/30). Część uwag autor wprowadził w commitcie bd04035, pozostałe pozycje świadomie odroczył do dokumentu końcowego; odroczone pozycje zapisano w tym rejestrze zamiast dopisywać je do opisu PR.
