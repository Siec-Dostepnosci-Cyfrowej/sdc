# Status dokumentu „Stosowanie i rozwijanie Biblioteki testów dostępności cyfrowej"

- **ID:** `b12edd3f-3950-4286-a29b-fea03ed1307a`
- **Waga:** Istotne — pojedyncze miejsca do poprawy
- **Zarejestrowano:** 2026-12-30 · **Źródło:** przegląd PR #527 (review ctomczyk)
- **Zakres:** przegląd PR #527

## Lokalizacja

- `documentation/docs/cykltik/biblioteka-testow-dostepnosci/stosowanie-i-rozwijanie-biblioteki-testow-dostepnosci-cyfrowej.md:1-13` (front matter: `sidebar_label: Zalecenie`, `wersja_robocza: true`)
- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji.md:274` (historia wersji 0.1: nowe zalecenie „w miejsce projektu «Stosowanie i rozwijanie Biblioteki testów dostępności cyfrowej»")

## Co jest nie tak

- W serwisie pozostają dwa równoległe dokumenty oznaczone jako „Zalecenie": dotychczasowy dokument o stosowaniu i rozwijaniu Biblioteki oraz nowe zalecenie o samodzielnym sprawdzaniu, które według opisu PR i historii wersji je zastępuje.
- Żaden z nich nie odsyła do drugiego. Czytelnik trafiający na starszy dokument nie dowie się, że jego następca istnieje ani jaki jest jego status.

## Dlaczego nie zostało naprawione teraz

Odpowiedź autora w PR #527 (2026-12-29): „rozwiązanie w przygotowaniu". Rozstrzygnięcie statusu starszego dokumentu wykracza poza zakres PR wprowadzającego nowe zalecenie.

## Decyzja / potrzebne wejście

- Wybrać sposób oznaczenia zastąpienia: nota w starszym dokumencie, przekierowanie (redirect) albo wycofanie dokumentu.
- Zdecydować o odsyłaczu ze starszego dokumentu do nowego zalecenia i odwrotnie.

## Jak zweryfikować

1. Po decyzji build przechodzi (linki między dokumentami i ewentualne redirecty działają).
2. Ze starszego dokumentu wynika jego status i wskazuje nowy dokument; z nowego — na czym opiera się zmiana względem poprzednika.

## Kontekst przeglądu

Przegląd PR #527 (pakiet „Samodzielne sprawdzanie dostępności cyfrowej w organizacji", HEAD bd04035, 2026-12-29/30). Część uwag autor wprowadził w commitcie bd04035, pozostałe pozycje świadomie odroczył do dokumentu końcowego; odroczone pozycje zapisano w tym rejestrze zamiast dopisywać je do opisu PR.
