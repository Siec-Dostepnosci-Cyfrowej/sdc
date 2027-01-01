# Powiązania zalecenia 26 — tytuły i linki do dokumentów

- **ID:** `981f7b5f-54c5-402c-af3e-943db9e70fd0`
- **Waga:** Istotne — pojedyncze miejsca do poprawy
- **Zarejestrowano:** 2026-12-30 · **Źródło:** przegląd PR #527 (review ctomczyk)
- **Zakres:** przegląd PR #527

## Lokalizacja

`documentation/docs/cykltik/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji/samodzielne-sprawdzanie-dostepnosci-cyfrowej-w-organizacji.md:246-257` (pkt 7 „Powiązania z innymi dokumentami Sieci", w szczególności lista `:250-255`)

## Co jest nie tak

- Nazwy dokumentów w pkt 7 są parafrasami ich rzeczywistych tytułów i nie prowadzą do nich (brak linków). Czytelnik nie odnajdzie wskazanych dokumentów po nazwie.
- Pierwszy punkt listy — „Zapewnianie dostępności rozwiązań cyfrowych w całym cyklu życia" (`:250`) — nie odpowiada tytułowi żadnego dokumentu w repo.
- Rzeczywiste tytuły różnią się od przywołanych, np.: „Kontrola dostępności treści cyfrowych przed publikacją" (nie „…dostępności przed publikacją"), „Odbiór rozwiązań cyfrowych pod kątem dostępności cyfrowej", „Aktywne pozyskiwanie opinii użytkowników o dostępności cyfrowej", „Przegląd i aktualizacja deklaracji dostępności cyfrowej".

## Dlaczego nie zostało naprawione teraz

Odpowiedź autora w PR #527 (2026-12-29): „Łącza dodamy po uzgodnieniu wszystkich nazw z dokumentem końcowym". Poprawka zależy od docelowych nazw dokumentów, dlatego odłożono ją do etapu dokumentu końcowego.

## Decyzja / potrzebne wejście

- Potwierdzić docelowe tytuły powiązanych dokumentów po uzgodnieniach dokumentu końcowego.
- Rozstrzygnąć pierwszy punkt pkt 7: usunąć go do czasu powstania dokumentu albo wskazać istniejący dokument, do którego faktycznie odsyła.

## Jak zweryfikować

1. W pkt 7 tytuły są zgodne z polami `title:` dokumentów docelowych.
2. Każdy odsyłacz ma link względny bez odwołań do nieistniejących stron (`npm run build` przechodzi przy `onBrokenLinks: 'throw'`).
3. Nie pozostaje odsyłacz do dokumentu „Zapewnianie dostępności rozwiązań cyfrowych w całym cyklu życia" w tej postaci.

## Kontekst przeglądu

Przegląd PR #527 (pakiet „Samodzielne sprawdzanie dostępności cyfrowej w organizacji", HEAD bd04035, 2026-12-29/30). Część uwag autor wprowadził w commitcie bd04035, pozostałe pozycje świadomie odroczył do dokumentu końcowego; odroczone pozycje zapisano w tym rejestrze zamiast dopisywać je do opisu PR.
