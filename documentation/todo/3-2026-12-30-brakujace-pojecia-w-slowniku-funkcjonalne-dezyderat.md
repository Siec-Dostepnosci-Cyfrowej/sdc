# Brakujące pojęcia w słowniku: badanie funkcjonalne, standard funkcjonalny, dezyderat

- **ID:** `0cb72e57-37b9-48ae-87aa-8d18e744a536`
- **Waga:** Drobne — usprawnienia stylu
- **Zarejestrowano:** 2026-12-30 · **Źródło:** przegląd PR #527 (review ctomczyk)
- **Zakres:** przegląd PR #527

## Lokalizacja

- `documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/podstawy-koncepcyjne-samodzielnego-sprawdzania-dostepnosci-cyfrowej.md:86` — „funkcjonalne badanie dostępności"; `:96` — „Standard funkcjonalny opisuje oczekiwane działanie"; `:142` — „przedmiotem odrębnego dezyderatu"
- `documentation/slownik/slownik.json` — brak terminów dla: badanie funkcjonalne, standard funkcjonalny, dezyderat (są pokrewne: „badanie dostępności cyfrowej", „funkcjonalność")

## Co jest nie tak

- Pakiet wprowadza i wielokrotnie używa pojęć „badanie funkcjonalne" i „standard funkcjonalny" bez definicji w słowniku; pierwsze użycie nie jest objaśnione jednym zdaniem (reguła 5 `GUIDELINES.md`).
- Słowo „dezyderat" (`:142`) występuje raz, w odnośniku do odrębnego dokumentu, i nie jest nigdzie wyjaśnione — czytelnik spoza prac Sieci prawdopodobnie go nie zna.

## Dlaczego nie zostało naprawione teraz

Uwaga zgłoszona w przeglądzie PR #527 jako drobna, bez odpowiedzi autora. Dopisanie terminów do słownika zmienia `slownik.json` poza zakresem PR dokumentu i wymaga decyzji o zakresie definicji.

## Decyzja / potrzebne wejście

- Dla każdego pojęcia wybrać: dodać wpis do `documentation/slownik/slownik.json` (pola `term`, `definition`, `definitionType`, `relatedTerms`, `references`) albo przepisać miejsca użycia zwykłymi słowami.
- Dla „dezyderatu" dodatkowo: czy odnośnik ma wskazywać konkretny dokument, czy ogólne sformułowanie wystarczy po objaśnieniu terminu.

## Jak zweryfikować

1. `Walidacja słownika` w CI przechodzi; wpisy są posortowane alfabetycznie po `term`.
2. Pierwsze wystąpienie każdego pojęcia w dokumencie linkuje się automatycznie (`linkOnlyFirstOccurrence`) albo pojęcie jest objaśnione w tekście przy pierwszym użyciu.
3. `npm run build` przechodzi, a w podglądzie nie ma nowych ostrzeżeń o kotwicach słownika z tego pakietu.

## Kontekst przeglądu

Przegląd PR #527 (pakiet „Samodzielne sprawdzanie dostępności cyfrowej w organizacji", HEAD bd04035, 2026-12-29/30). Część uwag autor wprowadził w commitcie bd04035, pozostałe pozycje świadomie odroczył do dokumentu końcowego; odroczone pozycje zapisano w tym rejestrze zamiast dopisywać je do opisu PR.
