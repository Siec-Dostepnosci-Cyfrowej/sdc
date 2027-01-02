# Redakcja zalecenia „Przetwarzanie zgłoszeń” — usunąć „niniejszym”

- **ID:** `a980869a-7adb-43f6-b64f-346ba0a9a9d6`
- **Waga:** Istotne — pojedyncze miejsca do poprawy
- **Zarejestrowano:** 2026-12-30 · **Źródło:** przegląd zestawienia opracowań (uwaga zgłoszona 2026-12-30)
- **Zakres:** ogólne (bez zakresu)

## Lokalizacja

- `documentation/docs/cykltik/wymiar-cykl-zycia-tik/zestawienie-opracowan.md:143` — punkt pod statusem „przyjąć z uwagami" w sekcji „Przetwarzanie zgłoszeń problemów z dostępnością cyfrową": „należy zredagować zalecenie i usunąć słowa „niniejszym""
- `documentation/docs/cykltik/przetwarzanie-zgloszen/przetwarzanie-zgloszen-problemow-z-dostepnoscia.md:16` — zdanie otwierające zalecenia: „Celem niniejszego zalecenia jest ustalenie ram postępowania w przypadku zgłoszeń dotyczących problemów z dostępnością cyfrową, w tym ich identyfikacji, rejestracji, analizy oraz dostarczenie wskazówek i rekomendacji dotyczących rozwiązywania tych problemów, niezależnie od tego, czy zostały one zgłoszone przez użytkowników, czy wykryte w ramach monitoringu, przeglądów okresowych, audytów lub testów."

## Co jest nie tak

- Punkt z `zestawienie-opracowan.md:143` to niedokończona instrukcja redakcyjna opublikowana jako treść dokumentu zestawienia — czytelnik widzi notatkę warsztatową zamiast informacji o statusie opracowania.
- Zdanie z `przetwarzanie-zgloszen-...md:16` jest nominalne i ma ok. 49 słów (limit z `GUIDELINES.md`: jedno zdanie = jedna myśl, maks. 20–25 słów). Zaczyna się od konstrukcji „Celem niniejszego zalecenia jest…", czyli od odniesienia do samego dokumentu, a nie od tego, co zalecenie robi. Formę „niniejszego" (z rodziny „niniejszym" z notatki) warto zastąpić czasownikiem osobowym, np. „Zalecenie określa zasady postępowania…" — z zachowaniem informacji o identyfikacji, rejestracji i analizie zgłoszeń oraz o ich źródłach (użytkownicy, monitoring, przeglądy, audyty, testy).
- To jedyne wystąpienie rdzenia „niniejsz" w katalogu `przetwarzanie-zgloszen/` (sprawdzono `grep -ri niniejsz`).

## Dlaczego nie zostało naprawione teraz

Bieżąca praca na branchu `napraw-mdlint-auto` to wyłącznie mechaniczne poprawki `markdownlint --fix` (puste linie, interpunkcja nagłówków) — bez zmian treści. Redakcja zdania w zaleceniu jest zmianą treści poza tym zakresem, a punkt w zestawieniu powinien zniknąć dopiero po faktycznym wykonaniu redakcji, bo dokumentuje status „przyjąć z uwagami". Obie części odłożono razem w tej pozycji.

## Decyzja / potrzebne wejście

- Autor opracowania (wg zestawienia: Cezary Tomczyk) zatwierdza nowe brzmienie zdania otwierającego zalecenia — w szczególności, czy wystarczy je skrócić i przepisać osobowo, czy dokument wymaga szerszej redakcji prostym językiem.
- Po redakcji: usunąć punkt z `zestawienie-opracowan.md:143` i zdecydować, czy status sekcji wraca do „Przyjąć".

## Jak zweryfikować

1. `grep -ri niniejsz documentation/docs/cykltik/przetwarzanie-zgloszen/` nie zwraca wyników (albo każde pozostałe wystąpienie jest świadomie uzasadnione).
2. Zdanie otwierające zalecenia ma maks. 25 słów, czasownik osobowy zamiast nominalizacji i zachowaną informację o źródłach zgłoszeń (reguły `GUIDELINES.md`: jedno zdanie = jedna myśl, konkret zamiast ogólnika); da się je przeczytać na głos bez powtórzeń.
3. W `zestawienie-opracowan.md` nie ma już punktu „należy zredagować zalecenie…", a status sekcji odpowiada stanowi faktycznemu.
4. `npm run lint:md` dla zmienionych plików bez błędów; `npm run build` przechodzi.
