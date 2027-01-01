# leoula — Le ou la ?

Nauka francuskich rzeczowników razem z rodzajnikiem. Najpierw słówka: program pokazuje *la table* i trzeba wpisać „stół”, albo pokazuje „stół” i trzeba wpisać *la table*. Słowa, które już były w sesji, trafiają do testu rodzaju: **LE** czy **LA** (albo **UN** / **UNE**). Wszystko działa offline.

**▶ Strona:** https://sanglier26.github.io/leoula/

**📱 Aplikacja na Androida (APK):** [pobierz najnowszą wersję](https://github.com/sanglier26/leoula/releases/download/apk/leoula.apk) · [wydania](https://github.com/sanglier26/leoula/releases)

## Co jest w środku

- **3368 rzeczowników** z tłumaczeniem na polski, liczbą mnogą i jedną z 14 kategorii; zakresy Top 100 / 250 / 500 / 1000 / 1500 / 2000 / 2500 / 3000 / wszystkie, według częstotliwości
- **słówka w dwie strony:** FR → PL (wpisujesz znaczenie po polsku) i PL → FR (wpisujesz słowo po francusku, najlepiej z rodzajnikiem), z przyciskiem **Nie wiem**
- **Plan nauki** (Ustawienia → Trzymaj się planu): wybierasz 6, 12, 18 albo 24 miesiące na opanowanie wszystkich słów z puli; aplikacja co dzień wylicza liczbę nowych słów (tak, żeby wszystkie weszły do nauki przed końcem planu, z zapasem na ostatnie powtórki) i pokazuje, czy jesteś zgodnie z planem, do przodu czy w tyle
- **paski postępu** pod nagłówkiem: Dziś (zrobione karty / wszystkie na dziś) i Całość (znane słowa z puli, jaśniej — w nauce, biała kreska — gdzie powinieneś być wg planu); w układzie kompaktowym podczas ćwiczenia skrócona linijka nad kartą
- **nowe słowo trzeba przepisać** po francusku (z rodzajnikiem i akcentami), zanim pójdzie się dalej; słowo jest czytane na głos przy pokazaniu i po przepisaniu (stuknij słowo, żeby usłyszeć je jeszcze raz)
- **litery z akcentami wyróżnione** — każdy rodzaj akcentu ma swój kolor i styl podkreślenia (ostry é zielony, ciężki è à ù pomarańczowy przerywany, daszek ê â î ô û fioletowy podwójny, tréma ë ï morski kropkowany, ç œ brązowy falisty); na karcie nowego słowa krótkie objaśnienie każdego akcentu ze skojarzeniem (np. daszek = zniknięte s: hôpital ~ hospital), a pod polem tylko te akcenty, które są w słowie
- **widoczny postęp powtórek:** pod każdą odpowiedzią kropki ●●○ i krok do opanowania (np. „Krok 2/3 · następny za 3 dni”, „Dziś już zaliczone · kolejny krok jutro”, „Od nowa”); w podsumowaniu sesji: ile słów o krok bliżej, ile opanowanych, ile od nowa i Moje błędy przed → po; na kafelku Moje błędy liczba na dziś albo kiedy następny krok. Błąd znika z listy po 3 dobrych odpowiedziach w kolejne terminy — dobra odpowiedź przed terminem nie przesuwa słowa
- **Słownik → Słowa:** filtry Znane / W nauce / Z błędami / Nieruszone z liczbami; przy każdym słowie postęp w obu kierunkach (●●○) i termin następnej powtórki; kliknięcie liczb przy pasku Całość otwiera listę znanych albo w nauce
- **podpowiedź przy wieloznacznych słowach:** gdy przy PL → FR to samo polskie znaczenie ma kilka słów francuskich (np. rodzaj → la sorte, le genre), pod zadaniem pojawia się pierwsza litera i liczba liter szukanego słowa
- **złe akcenty nie zaliczają** odpowiedzi PL → FR, ale nie cofają poziomu: słowo wraca w tej samej sesji, a po poprawie następny termin jest jutro (bez awansu); nie trafia do Moich błędów
- **Le ou la:** zawsze w trybie ekspresowym; pod kafelkiem wybór długości — 50, 100, 200 słów albo 30 s, 60 s, 120 s (na czas, z rekordem dla każdej długości)
- **głos:** automatycznie wybierany najlepszy dostępny francuski głos (Natural/Neural/Online/Google), w Ustawieniach wybór głosu, przycisk Posłuchaj i tempo mowy
- **Kampania i trening (od 4.0.0):** kampania = zakres z Ustawień (wszystkie słowa albo Top N) + plan, sesja dnia, Moje błędy i paski Dziś/Całość; Trening = FR → PL, PL → FR, Le ou la, Liczba mnoga i Kategorie. Każda kategoria ma własny pasek (znane / w nauce / razem) i przyciski Powtórki, +10 nowych, Przećwicz 20. Nowe słowa z treningu kategorii nie liczą się do dziennej porcji kampanii ani do paska Dziś (wiedza o słowie jest wspólna, więc w Całości są widoczne)
- **tryb ekspresowy:** po dobrej odpowiedzi przez chwilę widać poprawną formę
- **Liczba mnoga:** pokazane słowo z rodzajnikiem i tłumaczenie, rodzajnik les/des już wpisany — wpisuje się samą formę liczby mnogiej (akcenty muszą być dobre); po odpowiedzi reguła (np. -al → -aux, wyjątek -ou → -oux); tylko słowa już przerobione, jak w Le ou la
- **zakładka Nauka:** Rodzaj po końcówce (końcówki męskie/żeńskie z procentem pewności i przykładem) i Liczba mnoga (reguły z liczbą słów z bazy, przykładami i wyjątkami), przełączane na górze; Słownik zawiera już tylko słowa
- **Dodatki** (nie liczą się do postępów, nie zmieniają powtórek, pasków ani statystyk): **Zdania z luką** (500 zdań do najczęstszych słów, z polskim tłumaczeniem; wpisuje się brakujące słowo), **Dyktando** (słuchasz i piszesz z rodzajnikiem, przycisk „wolniej”), **Trudne słowa** (słowa z 3+ błędami: karta do przepisania i oba kierunki). Zdania: data/sent_a.txt i sent_b.txt → data/sentences.json
- **Algorytm powtórek FSRS (od 5.0.0):** FSRS-6 z domyślnymi parametrami (jak w ts-fsrs/Anki); każdy kierunek słowa ma stabilność i trudność; ocena wyliczana z odpowiedzi (błąd = nie pamiętam, poprawka akcentu/literówki/synonim = trudne, dobrze = dobre, szybko przy powtórce = łatwe); cel zapamiętania 90/93/95% (domyślnie 93%); dotychczasowe pudełka zamieniane na stabilność bez utraty postępów; „znane” = stabilność ≥ 7 dni w obu kierunkach. W Ustawieniach można wrócić do klasycznego algorytmu (odstępy 1–3–7–16–40–90–180–365 dni). Symulacja porównawcza: scripts/sim-fsrs.js
- **FR → PL i PL → FR:** do wyboru 50, 100 albo wszystkie słowa w nauce; kolejne sesje biorą inne słowa (najpierw te z błędem w poprzednim ćwiczeniu, potem wymagalne, potem najdawniej ćwiczone); słowo z błędem wraca w następnej sesji, aż odpowiesz dobrze
- **Trudna pisownia** (kafelek obok Poćwicz więcej; nie liczy się do postępów): 118 częstych słów i wyrażeń spoza słownika o trudnej pisowni, bez czasowników i liczebników (peut-être, aujourd'hui, qu'est-ce que, n'importe où, quelques-uns, bon appétit…); trzy przyciski (na telefonie same ikonki ▶ ✎ ☰): Ćwicz (PL → FR bez limitu, porcjami: najpierw słowa z błędem, potem najdawniej ćwiczone), Nauka (przepisywanie bez limitu) — obie trwają do Zakończ — i Lista (checklista (odznaczone słowa nie są odpytywane), akcenty, łącznik, apostrof i odstępy muszą się zgadzać (pomarańczowo z podpowiedzią, co poprawić); słowa z błędem wracają w następnej sesji; pasek wyniku ostatniej sesji. Źródło: data/spell.txt (wbudowane w index.html)
- **Sesja dnia** w dwóch wariantach z tej samej puli na dziś: **Powtórki** (wszystkie powtórki z terminem dzisiaj) albo **+ nowe** (te same powtórki i dzisiejsze nowe słowa); pod kafelkami wybór części dnia: ¼, ⅓, ½ albo całość (liczona od całej dziennej puli, więc 4 × ¼ = cały dzień); pasek Dziś pokazuje osobno powtórki i nowe
- **Moje błędy:** Na dziś (te z terminem dzisiaj), Na dziś + 10 (dodatkowe ćwiczenie, bez zmiany terminów) albo Wszystkie
- **Poćwicz więcej:** kolejna porcja nowych słów ponad dzienny limit — do wyboru 10, 20 albo 30; obok **Przećwicz dzisiejsze nowe** (wszystkie słowa wprowadzone dziś): „Jak nauka” (przepisanie + FR → PL + PL → FR) albo same „FR → PL i PL → FR”; bez wpływu na postępy
- **nowe słowa** (domyślnie 10 dziennie, od najczęstszych): najpierw karta ze słowem, tłumaczeniem i wymową, potem sprawdzenie w obie strony w tej samej sesji; przycisk **Już to znam** pomija słowa, które znasz
- **powtórki:** każdy kierunek osobno, w odstępach 1 / 3 / 7 / 16 / 40 / 90 dni; zła odpowiedź cofa słowo na początek i wraca jeszcze w tej samej sesji
- **sprawdzanie odpowiedzi:** dowolne ze znaczeń, bez wielkich liter i polskich znaków; brak akcentu albo jedna literówka jest uznana z uwagą; zły rodzajnik („le chose”) jest błędem; synonim z bazy („instant” zamiast „moment”) jest uznany; przycisk **Uznaj moją odpowiedź** dla własnych synonimów
- **słowo opanowane** = co najmniej 7-dniowy odstęp w obu kierunkach (albo „Już to znam”); tylko takie słowa trafiają do ćwiczenia Liczba mnoga; do Le ou la ? trafia każde słowo, które choć raz było w sesji dnia albo w „Poćwicz więcej”
- **rodzaj:** Le ou la ?, Liczba mnoga — kafelki niebieskie dla męskich i różowe dla żeńskich, podpowiedzi z końcówek
- **automatycznie dalej** po dobrej odpowiedzi (Ustawienia, domyślnie włączone): pasek na przycisku „Dalej” pokazuje, kiedy pojawi się następne słowo; po wyłączeniu aplikacja zawsze czeka na „Dalej” (tryb ekspresowy zostaje automatyczny)
- **układ kompaktowy** dla telefonu (przełącznik na ekranie startowym i w Ustawieniach): podczas ćwiczenia bez nagłówka, z niższą kartą i przyciskami, tak że zadanie, pole odpowiedzi, przycisk i klawiatura mieszczą się na ekranie bez przewijania
- tryb **standardowy** i **ekspresowy**, wymowa (głos francuski z systemu) z przełącznikiem dźwięku, przyciski z francuskimi akcentami przy wpisywaniu
- statystyki: znane i uczone słowa, nowe dziś, skuteczność FR → PL, PL → FR i le/la, dni z rzędu, ostatnie 14 dni, kategorie, najtrudniejsze słowa
- słownik z wyszukiwarką i tabelą końcówek

## Jak używać

- **W przeglądarce:** wejdź na stronę. Po pierwszej wizycie działa też bez internetu. Na telefonie: menu przeglądarki → „Dodaj do ekranu głównego”.
- **Jako aplikacja na Androida:** pobierz `leoula.apk` z [wydań](https://github.com/sanglier26/leoula/releases), otwórz go na telefonie i zgódź się na instalację z tego źródła. Aplikacja jest podpisana własnym certyfikatem autora, więc Play Protect może pokazać ostrzeżenie — wybierz „Zainstaluj mimo to”. Wymowa w aplikacji używa syntezatora mowy Androida; jeśli nic nie słychać, doinstaluj w ustawieniach telefonu głos francuski.

### Synchronizacja między urządzeniami

W **Ustawienia → Synchronizacja** wpisz ten sam kod na każdym urządzeniu (albo wylosuj nowy na pierwszym i przepisz go na pozostałych) i kliknij **Zapisz**. Od tej pory aplikacja sama pobiera postępy przy uruchomieniu i przed każdą sesją, a wysyła je po zakończeniu sesji i przy zamykaniu aplikacji. Przy każdym słowie zostaje nowszy stan, więc można ćwiczyć na zmianę na telefonie i komputerze. Ikona ☁ w nagłówku oznacza udaną synchronizację, ⚠︎ — błąd (np. brak internetu).

Kod działa jak hasło do profilu: kto go zna, widzi i zmienia te postępy. Serwer to Cloudflare Worker z bazą KV (`sync-worker/worker.js`, adres `https://leoula-sync.pturkowski.workers.dev`).

Bez kodu postępy zostają tylko na danym urządzeniu; można je też przenieść ręcznie przez **Ustawienia → Kopia postępów**.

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
| `sync-worker/worker.js` | Serwer synchronizacji (Cloudflare Worker + KV `SYNC`), scala postępy z kilku urządzeń. |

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
