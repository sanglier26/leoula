# leoula — Le ou la ?

Ćwiczenie rodzaju francuskich rzeczowników. Program pokazuje słowo, np. *robe*, a Ty wybierasz **LE** albo **LA** (lub **UN** / **UNE**). Błędne słowa wracają po kilku kartach, a potem w kolejnych dniach, aż je zapamiętasz. Wszystko działa offline.

**▶ Strona:** https://sanglier26.github.io/leoula/

**📱 Aplikacja na Androida (APK):** [pobierz najnowszą wersję](https://github.com/sanglier26/leoula/releases/download/apk/leoula.apk) · [wydania](https://github.com/sanglier26/leoula/releases)

## Co jest w środku

- **3368 rzeczowników** z tłumaczeniem na polski, liczbą mnogą i jedną z 14 kategorii; zakresy Top 100 / 250 / 500 / 1000 / 1500 / 2000 / 2500 / 3000 / wszystkie, według częstotliwości
- kafelki **LE / LA** albo **UN / UNE** — niebieski dla rodzaju męskiego, różowy dla żeńskiego
- tryb **standardowy** (tłumaczenie, formy, reguła końcówki) i **ekspresowy** (szybki błysk dobrze/źle i od razu następne słowo)
- tryby: Sesja dnia, Bez końca, 60 sekund, Moje błędy, Liczba mnoga
- powtórki w stylu fiszek Leitnera: 5 pudełek, odstępy 1 / 3 / 7 / 16 / 40 dni; zła odpowiedź wraca 2–4 karty później
- podpowiedzi z końcówek (-tion → żeński, -age → męski…) z ostrzeżeniem przy wyjątkach (la plage, l'eau)
- wymowa słowa po odpowiedzi (głos francuski z systemu), z przełącznikiem dźwięku
- statystyki: skuteczność, dni z rzędu, ostatnie 14 dni, męskie i żeńskie osobno, kategorie, najtrudniejsze słowa
- słownik z wyszukiwarką i ściągą końcówek

## Jak używać

- **W przeglądarce:** wejdź na stronę. Po pierwszej wizycie działa też bez internetu. Na telefonie: menu przeglądarki → „Dodaj do ekranu głównego”.
- **Jako aplikacja na Androida:** pobierz `leoula.apk` z [wydań](https://github.com/sanglier26/leoula/releases), otwórz go na telefonie i zgódź się na instalację z tego źródła. Aplikacja jest podpisana własnym certyfikatem autora, więc Play Protect może pokazać ostrzeżenie — wybierz „Zainstaluj mimo to”. Wymowa w aplikacji używa syntezatora mowy Androida; jeśli nic nie słychać, doinstaluj w ustawieniach telefonu głos francuski.

Postępy zapisują się lokalnie na urządzeniu. Żeby przenieść je między przeglądarką a telefonem, użyj **Ustawienia → Kopia postępów**.

## Dane

`data/words.json` — jedna tablica, rekord na linię:

```
["robe", "f", "sukienka", "O", "robes", 219]
```

słowo · rodzaj (`m`/`f`) · tłumaczenie · kategoria · liczba mnoga · pozycja w rankingu częstotliwości · opcjonalnie `1` = słowo używane tylko w liczbie mnogiej (np. *vacances*).

Kategorie: L ludzie, C ciało i zdrowie, D dom i przedmioty, J jedzenie i picie, M miasto i miejsca, P przyroda i zwierzęta, T czas, W praca i szkoła, U uczucia i umysł, R podróże i transport, S społeczeństwo, O ubrania, K kultura i rozrywka, A pojęcia ogólne.

Częstotliwość, rodzaj i liczba mnoga pochodzą z leksykonu [Lexique 3.83](http://www.lexique.org) (napisy filmowe i książki). Z listy usunięto rzeczowniki dwurodzajowe (*enfant*, *élève*), homonimy o różnym rodzaju (*le/la livre*, *tour*, *poste*), wulgaryzmy i przymiotniki.

## Struktura projektu

| Ścieżka | Co to jest |
| --- | --- |
| `src/index.html` | Cała aplikacja (HTML, CSS, JS). |
| `data/words.json` | Lista słów. |
| `public/` | Manifest, ikony i szablon service workera. |
| `scripts/build.js` | Buduje `dist/`: czcionki lokalnie (offline), lista słów, service worker. |
| `scripts/test.js` | Sprawdza listę słów (rodzaje, kategorie, duplikaty, ranking). |
| `android/` | Projekt Capacitor na Androida, opakowuje `dist/`. |

## Rozwój

Wymaga Node 24.

```sh
npm install
npm test
npm run build        # zapisuje dist/
npx serve dist       # albo dowolny serwer statyczny
```

## Wydania

Każdy push do `main`:

- workflow **Website** testuje, buduje i wrzuca `dist/` na GitHub Pages,
- workflow **Android APK** buduje APK i podpina `leoula.apk` pod wydanie `apk`.

APK jest podpisywany kluczem z sekretów `LEOULA_KEYSTORE_BASE64` i `LEOULA_KEYSTORE_PASSWORD` (alias klucza: `leoula`), dzięki czemu nowe wersje instalują się na starych. Bez tych sekretów workflow buduje APK w wersji debug. Zachowaj kopię pliku z kluczem — każda aktualizacja musi być podpisana tym samym kluczem.
