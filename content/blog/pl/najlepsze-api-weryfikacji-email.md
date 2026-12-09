---
title: "Najlepsze API do weryfikacji email w 2026 roku: porównanie 11 API pod kątem ceny, limitów i obsługi catch-all"
seoTitle: "Najlepsze API do weryfikacji email: 11 API (2026)"
description: "Porównanie 11 API do weryfikacji email: cena za 1000 sprawdzeń, limity zapytań, rozmiar zadań, catch-all i opłaty za wyniki nieznane, z dokumentacji dostawców."
slug: najlepsze-api-weryfikacji-email
date: 2026-12-10
updated: 2026-12-10
keyword: najlepsze api do weryfikacji email
image: /blog/covers/pl/najlepsze-api-weryfikacji-email.webp
imageAlt: "Okładka porównania najlepszych API do weryfikacji email: 11 API, od 0,45 do 3,20 USD za 1000 sprawdzeń przy 1 milionie, dane sprawdzone w grudniu 2026"
cta: "Przetestuj API do weryfikacji email Giggal.ai z 1000 darmowych kredytów"
---

Najlepsze API do weryfikacji email zależy od tego, co przez nie wysyłasz. Formularz rejestracji potrzebuje szybkich pojedynczych sprawdzeń. Zespół od cold mailingu potrzebuje odpowiedzi dla adresów catch-all. Dostawca danych potrzebuje wysokich limitów zapytań i niskiej ceny przy milionach sprawdzeń. Żadne API nie wygrywa we wszystkich trzech przypadkach.

Ten przewodnik porównuje 11 API do weryfikacji email pod kątem faktów, które programista lub kupujący może sprawdzić. Są to: cena przy 10 000, 100 000 i 1 milionie sprawdzeń, limity zapytań, rozmiar zadania wsadowego, sposób zwracania wyników masowych, SDK, obsługa adresów catch-all oraz to, czy wyniki nieznane kosztują kredyt. Każdy fakt pochodzi z dokumentacji API i cennika danego dostawcy, odczytanych 9 i 10 grudnia 2026.

Zanim zaczniesz czytać, musisz wiedzieć dwie rzeczy. Po pierwsze, Giggal.ai tworzy jedno z tych API, więc też je tu opisujemy. Jego słabe strony podajemy tak samo wprost jak mocne. Po drugie, nie przeprowadziliśmy testu dokładności i nie powtarzamy deklaracji dokładności dostawców. Każdy dostawca mierzy dokładność po swojemu, więc tych liczb nie da się porównać. Ostatnia sekcja wyjaśnia, jak samodzielnie przetestować dokładność na własnych danych.

## Najlepsze API do weryfikacji email dla każdej potrzeby

Te wybory wynikają bezpośrednio z tabel poniżej. Przy każdym podajemy fakt, na którym się opiera.

- **Najniższa cena przy 10 000 i 100 000 sprawdzeń:** Giggal.ai, 9,90 USD i 76 USD. Następny jest Reoon: 11,90 USD i 116,40 USD.
- **Najniższa cena przy 1 milionie sprawdzeń:** MillionVerifier, 449 USD. DeBounce kosztuje 750 USD, a Giggal.ai 680 USD.
- **Najwyższy opublikowany limit zapytań:** ZeroBounce, 80 000 zapytań co 10 sekund na endpoincie validate.
- **Najwięcej oficjalnych SDK:** ZeroBounce, z bibliotekami dla 13 języków i platform.
- **Największe pojedyncze zadanie wsadowe:** Kickbox, do 1 miliona adresów w jednym zapytaniu wsadowym.
- **Wynik valid albo invalid dla adresów catch-all:** Giggal.ai i BounceBan. BounceBan pobiera 1 kredyt. Giggal.ai pobiera 1 kredyt przy pojedynczych sprawdzeniach i 1 dodatkowy kredyt za każdy adres catch-all w zadaniach wsadowych. Większość pozostałych API zwraca zamiast tego status catch-all albo risky.
- **Wyniki masowe wysyłane na twój serwer przez callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer i BounceBan. W pozostałych musisz odpytywać API o wyniki.

## Co robi API do weryfikacji email

API do weryfikacji email sprawdza, czy adres e-mail może odbierać pocztę. Twój kod wysyła adres, a API zwraca status, na przykład valid, invalid albo unknown, oraz flagi, które opisują adres.

Sprawdzenie przebiega w kilku krokach. Najpierw API sprawdza składnię. Potem wyszukuje rekordy MX domeny, aby znaleźć jej serwer pocztowy. Następnie łączy się z tym serwerem i pyta, czy skrzynka pocztowa istnieje. Zamyka połączenie, zanim zostanie wysłany jakikolwiek e-mail, więc właściciel adresu nic nie dostaje.

Większość API daje dwa sposoby wywołania:

- **Pojedyncze sprawdzenia (w czasie rzeczywistym).** Wysyłasz jeden adres i dostajesz wynik w tej samej odpowiedzi. To pasuje do formularzy rejestracji, formularzy pozyskiwania leadów i importów kilku rekordów do CRM.
- **Zadania masowe lub wsadowe.** Wysyłasz listę w jednym zapytaniu. API przetwarza ją w tle, a wyniki pobierasz później. To pasuje do czyszczenia list i dużych importów.

## API do weryfikacji email a API do walidacji email

Obu nazw używa się na określenie tego samego. Dostawcy też je mieszają. ZeroBounce nazywa swój produkt „email validation API”, a Kickbox nazywa ten sam rodzaj produktu „verification API”.

Jeśli ktoś je rozróżnia, różnica wygląda tak. Walidacja często oznacza sprawdzenia, które nie wymagają serwera pocztowego, na przykład sprawdzenie składni, domeny i domen jednorazowych. Są szybkie, więc pasują do formularzy. Weryfikacja oznacza pełne sprawdzenie, łącznie z połączeniem z serwerem pocztowym, które potwierdza, że skrzynka istnieje. Każde API w tym przewodniku wykonuje pełne sprawdzenie. Jeśli głównie chcesz sprawdzać adresy w trakcie ich wpisywania przez użytkowników, zobacz nasze [API do walidacji email](/email-validation-api) do sprawdzania w formularzach.

## Jak wybrać API do weryfikacji email: 9 rzeczy do porównania

### 1. Statusy wyników

Każde API zwraca główny status. Nazwy się różnią. Kickbox, Emailable, Bouncer i BounceBan używają deliverable, undeliverable, risky i unknown. ZeroBounce używa valid, invalid, catch-all, unknown, spamtrap, abuse i do_not_mail. NeverBounce używa valid, invalid, disposable, catchall i unknown.

Zanim napiszesz kod, przeczytaj w dokumentacji opis każdego statusu. Twój kod potrzebuje reguły dla każdego z nich: wysłać, usunąć albo sprawdzić ponownie później.

### 2. Jak API obsługuje adresy catch-all

Domena catch-all przyjmuje pocztę na każdy adres, prawdziwy czy nie. Dlatego zwykłe sprawdzenie nie odróżni prawdziwej skrzynki od literówki. Większość API zwraca dla takich adresów status taki jak catch-all, accept-all albo risky i zostawia decyzję tobie.

Ma to największe znaczenie dla list B2B. Wiele domen firmowych działa jako catch-all, więc duża część listy sprzedażowej może wrócić bez jasnej odpowiedzi. Niektóre API idą dalej. Sprawdzają, czy skrzynka istnieje, i zwracają valid albo invalid. Sprawdź w dokumentacji dwie rzeczy: czy API zwraca jednoznaczną odpowiedź dla adresów catch-all i czy kosztuje to dodatkowo. Nasz przewodnik [czym jest adres email catch-all](/blog/what-is-a-catch-all-email-address) wyjaśnia, jak to działa.

### 3. Czy wyniki nieznane kosztują kredyt

Wynik nieznany oznacza, że serwer pocztowy nie dał jasnej odpowiedzi. Większość API w tym przewodniku nie pobiera za niego opłaty albo zwraca kredyt. Kilka tego nie podaje. Jeśli twoja lista ma wiele wyników nieznanych, zmienia to twój realny koszt jednej użytecznej odpowiedzi.

### 4. Cena przy twoim wolumenie

Ceny za 1000 sprawdzeń spadają, gdy kupujesz więcej, i u każdego dostawcy spadają w innym tempie. Różnica jest duża. Przy 1 milionie sprawdzeń API z tego przewodnika kosztują od 449 USD do 3199 USD. Porównuj cenę przy wolumenie, którego naprawdę użyjesz, a nie cenę wejściową.

### 5. Limity zapytań

Limity zapytań określają, ile zapytań możesz wysłać w danym oknie czasowym. Formularz rejestracji potrzebuje tylko kilku zapytań na sekundę. Platforma, która weryfikuje miliony rekordów dziennie, potrzebuje dużo więcej. Sprawdź limit osobno dla pojedynczych sprawdzeń i dla zadań wsadowych, bo wiele API ustala je oddzielnie. Zapytaj, czy dostawca podnosi limity dla kont o dużym wolumenie.

### 6. Rozmiar zadania wsadowego i sposób zwracania wyników

Opublikowane rozmiary zadań wsadowych w tym przewodniku wynoszą od 50 000 adresów na zapytanie do 1 miliona, a API plikowe ZeroBounce nie podaje żadnego limitu. Wyniki wracają na jeden z dwóch sposobów. Przy callbacku (nazywanym też webhookiem) API po zakończeniu zadania wysyła wyniki na adres URL na twoim serwerze. Przy odpytywaniu (polling) twój kod co kilka sekund pyta API o status zadania, aż zadanie się zakończy. Callback wymaga mniej kodu. Odpytywanie nie wymaga publicznego adresu URL po twojej stronie.

### 7. SDK i uwierzytelnianie

Oficjalne SDK oszczędza ci pisania kodu HTTP. ZeroBounce podaje ich 13. Kilka API nie podaje żadnego, więc wywołujesz je jako zwykłe endpointy REST. To nie jest trudne, ale sprawdź, jak przesyłany jest klucz API. Niektóre API przyjmują go w parametrach adresu URL (query string). Klucze w adresach URL mogą trafić do logów serwera, więc nagłówek jest bezpieczniejszy.

### 8. Darmowe kredyty i tryb testowy

Większość dostawców daje od 100 do 1000 darmowych kredytów. Niektórzy oferują też sandbox albo klucz testowy, który nie zużywa kredytów. Klucz testowy pozwala zbudować i przetestować integrację bez płacenia za każde uruchomienie.

### 9. Czy kredyty wygasają

Większość dostawców w tym przewodniku podaje, że ich kredyty pay-as-you-go nigdy nie wygasają. Kredyty NeverBounce wygasają 12 miesięcy po zakupie. Ma to znaczenie, jeśli kupujesz duży pakiet, aby dostać niższą cenę za 1000.

## Porównanie cen API do weryfikacji email

Standardowe ceny pay-as-you-go z cennika każdego dostawcy, odczytane 9 i 10 grudnia 2026. To jednorazowe pakiety kredytów, a nie plany miesięczne. Nie uwzględniamy cen promocyjnych ograniczonych w czasie.

| API | 10 000 sprawdzeń | 100 000 sprawdzeń | 1 000 000 sprawdzeń | Za 1000 przy 1 mln | Najmniejszy zakup |
|---|---|---|---|---|---|
| Giggal.ai | 9,90 USD | 76 USD | 680 USD | 0,68 USD | 3000 kredytów za 5 USD |
| MillionVerifier | 39 USD | 149 USD | 449 USD | 0,45 USD | 10 000 kredytów za 39 USD |
| DeBounce | 25 USD | 135 USD | 750 USD | 0,75 USD | 5000 kredytów za 15 USD |
| Reoon | 11,90 USD | 116,40 USD | 972 USD | 0,97 USD | 10 000 kredytów za 11,90 USD |
| Clearout | 65 USD | 400 USD | 1400 USD | 1,40 USD | 5000 kredytów za 40 USD |
| BounceBan | ok. 40 USD | ok. 300 USD | ok. 1700 USD | ok. 1,70 USD | 10 000 kredytów |
| Bouncer | 60 USD | 400 USD | 2000 USD | 2,00 USD | 1000 kredytów za 8 USD |
| Emailable | 60 USD | 420 USD | 2100 USD | 2,10 USD | 5000 kredytów |
| NeverBounce | 50 USD | 400 USD | 2500 USD | 2,50 USD | 1000 kredytów za 8 USD |
| Kickbox | 70 USD | 500 USD | 2999 USD | 3,00 USD | 500 kredytów za 5 USD |
| ZeroBounce | 129 USD | 649 USD | 3199 USD | 3,20 USD | 2000 kredytów za 39 USD |

BounceBan publikuje cenę za kredyt dla każdego wolumenu na suwaku, więc powyższe kwoty to nasze własne wyliczenie na podstawie tych stawek. Clearout podaje swoje ceny jako „od” (onwards). Tam, gdzie mówi o tym dokumentacja, standardowe sprawdzenie przez API kosztuje 1 kredyt, tyle samo co w aplikacji webowej dostawcy.

## Porównanie obsługi catch-all i opłat za wyniki nieznane

Ta tabela pokazuje, co każde API zwraca dla adresu catch-all i czy płacisz za wyniki nieznane, zgodnie z dokumentacją i cennikiem każdego dostawcy.

| API | Co API zwraca dla adresu catch-all | Wyniki nieznane |
|---|---|---|
| Giggal.ai | Valid albo invalid, z oceną catch-all od 0 do 100. W cenie 1 kredytu przy pojedynczych sprawdzeniach. Zadania wsadowe sprawdzają adresy catch-all w drugim zadaniu, po 1 kredycie za adres. | Zwrot kredytu |
| BounceBan | Domyślnie weryfikuje adresy catch-all i adresy chronione przez bramkę bezpieczeństwa poczty, za 1 kredyt. Możesz to wyłączyć, a wtedy te adresy zwracają unknown za 0 kredytów. | Zwrot przy weryfikacji masowej; pojedyncze sprawdzenia kosztują 1 kredyt |
| ZeroBounce | Status catch-all. Osobna opcja Verify+ uruchamia drugą fazę dla wierszy catch-all w plikach masowych; jej cena nie jest podana w dokumentacji. | Bez opłaty |
| Clearout | Status catch-all. Funkcja Deep Verify może zwrócić odpowiedź tak lub nie na pytanie, czy wysyłka jest bezpieczna (safe to send). Kosztuje 5 kredytów za odpowiedź tak lub nie i 1 kredyt za risky. | Bez opłaty |
| MillionVerifier | Wynik catch_all. Jego strona główna podaje, że weryfikacja catch-all jest w cenie, bez dodatkowych kosztów. | Zwrot kredytu |
| Kickbox | Risky, z flagą accept_all | Bez opłaty |
| Emailable | Risky, z polem accept_all. Sprawdzenie accept-all jest domyślnie wyłączone. | Zwrot po zakończeniu przetwarzania listy |
| Bouncer | Risky, z polem acceptAll | Bez opłaty |
| NeverBounce | Status catchall | Nie podano |
| Reoon | Status catch_all, za 1 kredyt | Zwrot kredytu |
| DeBounce | Opcja gsuite wykrywa accept-all w domenach Google Workspace. Jego cennik podaje walidację catch-all w cenie 10 kredytów za adres. | Nie podano |

## Porównanie limitów zapytań, zadań wsadowych i SDK

| API | Opublikowany limit zapytań | Rozmiar zadania wsadowego | Wyniki masowe | Oficjalne SDK |
|---|---|---|---|---|
| ZeroBounce | 80 000 zapytań na 10 sekund na validate | Brak podanego limitu w API plikowym | Callback albo odpytywanie | 13, w tym Python, JavaScript, Java, PHP, Go, C# i Ruby |
| Kickbox | 8000 zapytań na minutę i 25 równoległych zapytań na IP | Do 1 miliona adresów | Callback albo odpytywanie | Node.js, PHP, Python, Ruby |
| Emailable | 25 na sekundę na verify, 5 na sekundę na batch | 50 000 adresów | Callback albo odpytywanie | Ruby, Node.js, Python i CLI |
| Bouncer | 1000 na minutę przy sprawdzeniach w czasie rzeczywistym | 100 000 adresów | Callback albo odpytywanie | Java |
| BounceBan | 25 na sekundę przy pojedynczych sprawdzeniach, 3 na sekundę przy masowych | Zalecane ok. 500 000; CSV do 25 MB | Webhooki albo odpytywanie | Brak |
| NeverBounce | 10 zadań naraz i 50 uruchomień dziennie; limit na sekundę nie jest podany | 25 MB na zapytanie | Callback albo odpytywanie | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | Od 45 do 190 zapytań na minutę, zależnie od wielkości pakietu | Nie podano | Odpytywanie | Node.js |
| DeBounce | 5 wywołań naraz | 200 000 adresów, jedno zadanie masowe naraz | Odpytywanie | Nie podano |
| Reoon | 5 wątków naraz przy pojedynczych sprawdzeniach | 50 000 adresów, jedno zadanie naraz | Odpytywanie | Brak |
| MillionVerifier | Nie podano | Nie podano | Odpytywanie | Brak |
| Giggal.ai | 300 zapytań na 15 minut; 30 zadań wsadowych na 15 minut; limity podnoszone na prośbę dla konkretnego konta | 50 000 adresów | Odpytywanie | Brak; serwer MCP, Zapier i n8n |

## 11 API do weryfikacji email po kolei

### Giggal.ai

Giggal.ai to nasz własny produkt. Jego [API do weryfikacji email](/email-verification-api) ma endpoint do pojedynczych sprawdzeń i endpoint wsadowy na maksymalnie 50 000 adresów w jednym zadaniu. Dla adresów catch-all i adresów chronionych przez bramkę sprawdza, czy skrzynka istnieje, i zwraca valid albo invalid z oceną zamiast statusu risky. Za wyniki nieznane kredyt jest zwracany, a kredyty nigdy nie wygasają. Nowe konta dostają 1000 darmowych kredytów bez podawania karty.

Jego słabe strony to limity zapytań i narzędzia. Standardowy limit 300 zapytań co 15 minut jest najniższy w tym przewodniku. Dla użytkowników o dużym wolumenie jest podnoszony indywidualnie dla konta, ale musisz o to poprosić. Nie ma oficjalnego SDK ani callbacku dla zadań wsadowych, więc twój kod musi odpytywać API o wyniki. Wyniki zadań wsadowych są przechowywane przez 48 godzin.

**Dobry wybór dla:** list sprzedażowych B2B i list do cold mailingu z wieloma adresami catch-all oraz dla kupujących, którzy chcą niskiej ceny przy wolumenie od 10 000 do 1 miliona sprawdzeń.

### ZeroBounce

ZeroBounce ma najwyższy opublikowany limit zapytań i najwięcej SDK w tym przewodniku. Jego endpoint do pojedynczych sprawdzeń przyjmuje timeout od 3 do 60 sekund. Jego API plikowe nie podaje limitu rozmiaru listy i może wysyłać wyniki na adres URL callbacku. Zwraca catch-all jako osobny status. Opcja Verify+ sprawdza wiersze catch-all w drugiej fazie w plikach masowych. Nie pobiera opłat za wyniki nieznane. To też najdroższe API w tym zestawieniu przy każdym porównanym wolumenie.

**Dobry wybór dla:** zespołów, które chcą długiej listy SDK i bardzo dużej liczby zapytań, a przy tym mogą za to zapłacić.

### NeverBounce

NeverBounce oferuje pojedyncze sprawdzenia i zadania masowe z adresem URL callbacku oraz SDK dla 7 języków. Jego dokumentacja ogranicza konta do 10 zadań naraz i 50 uruchomień dziennie. Adresy catch-all wracają ze statusem catchall. Jego kredyty wygasają 12 miesięcy po zakupie, co w tej grupie jest nietypowe.

**Dobry wybór dla:** zespołów, które pracują w jednym z jego języków SDK i zużywają kredyty w ciągu roku.

### Kickbox

Kickbox przyjmuje do 1 miliona adresów w jednym zapytaniu wsadowym, najwięcej w tym przewodniku. Jego endpoint do pojedynczych sprawdzeń ma domyślny timeout 6 sekund, który możesz podnieść do 30. Adresy catch-all zwraca jako risky z flagą accept_all. Wyniki nieznane nie zużywają kredytów, a klucze sandbox pozwalają testować bez wydawania kredytów.

**Dobry wybór dla:** dużych zadań wsadowych i zespołów, które chcą darmowego sandboxa do testów.

### Emailable

Endpoint Emailable do pojedynczych sprawdzeń przyjmuje timeout od 2 do 10 sekund. Jeśli sprawdzenie nie skończy się na czas, API zwraca kod statusu, który każe ponowić próbę, więc twój formularz się nie zawiesza. Zadania wsadowe mieszczą 50 000 adresów, a większe są dostępne dla kont enterprise. Sprawdzenie accept-all jest domyślnie wyłączone, bo spowalnia odpowiedzi. Klucze testowe nie zużywają kredytów, a kredyty nigdy nie wygasają.

**Dobry wybór dla:** formularzy rejestracji, w których najważniejszy jest szybki i przewidywalny czas odpowiedzi.

### MillionVerifier

MillionVerifier to najtańsze API w tym przewodniku przy 1 milionie sprawdzeń, w cenie 449 USD. Jego endpoint do pojedynczych sprawdzeń przyjmuje timeout od 2 do 60 sekund. Sprawdzenia masowe działają przez przesłanie pliku CSV, a o raport musisz odpytywać API. Adresy catch-all zwraca jako catch_all. Nie podaje żadnych SDK ani opublikowanego limitu zapytań.

**Dobry wybór dla:** czyszczenia list o dużym wolumenie, gdy cena za 1000 liczy się bardziej niż narzędzia.

### Bouncer

Bouncer przyjmuje zadania wsadowe do 100 000 adresów i może wysyłać wyniki na adres URL callbacku. Zaleca zadania od 1000 do 10 000 adresów. Adresy catch-all zwraca jako risky z polem acceptAll. Nie pobiera opłat za wyniki nieznane, a sandbox pozwala testować za darmo. Podaje SDK dla Javy.

**Dobry wybór dla:** zadań wsadowych średniej wielkości z callbackami.

### Clearout

Limit zapytań Clearout rośnie z wielkością kupionego pakietu: od 45 zapytań na minutę przy pakiecie 10 000 do 190 przy pakiecie 1 miliona. Jego funkcja Deep Verify może zwrócić dla adresów catch-all odpowiedź tak lub nie na pytanie, czy wysyłka jest bezpieczna (safe to send). Kosztuje to 5 kredytów za jednoznaczną odpowiedź. Domyślny limit listy dla Deep Verify to 1000 adresów. Podaje SDK dla Node.js.

**Dobry wybór dla:** zespołów, które potrzebują jednoznacznych odpowiedzi dla mniejszego zbioru adresów catch-all i akceptują za nie wyższy koszt sprawdzenia.

### Reoon

Reoon ma drugą najniższą cenę przy 10 000 i 100 000 sprawdzeń. Ma dwa tryby pojedynczych sprawdzeń. Quick mode (tryb szybki) odpowiada w mniej niż pół sekundy. Power mode (tryb pełny) wykonuje pełne sprawdzenie i może trwać od kilku sekund do ponad minuty. Zadania wsadowe mieszczą 50 000 adresów i są wykonywane jedno po drugim. Adresy catch-all wracają jako catch_all i kosztują 1 kredyt. Dostęp do produkcyjnego API wymaga najpierw przeglądu konta.

**Dobry wybór dla:** małych budżetów i formularzy, którym wystarczy szybki quick mode.

### DeBounce

DeBounce przyjmuje listy do 200 000 adresów, ale na jednym koncie działa naraz tylko jedno zadanie masowe. Pojedyncze sprawdzenia pozwalają na 5 wywołań naraz. Walidacja catch-all jest w cenniku za 10 kredytów za adres. Jego dokumentacja nie mówi, jak rozliczane są wyniki nieznane.

**Dobry wybór dla:** tanich sprawdzeń list, które nie potrzebują odpowiedzi dla adresów catch-all.

### BounceBan

BounceBan domyślnie sprawdza adresy catch-all i adresy chronione przez bramkę, za standardowy 1 kredyt. Możesz to wyłączyć jednym parametrem, a wtedy te adresy zwracają unknown bez opłaty. Jego standardowy endpoint do pojedynczych sprawdzeń czeka 15 sekund, a potem przełącza się na wynik asynchroniczny. Wysyła wyniki przez webhook albo pozwala odpytywać API. Nie ma SDK, a kredyty testowe daje na prośbę wysłaną e-mailem.

**Dobry wybór dla:** list B2B z wieloma adresami catch-all, w zespołach, które nie potrzebują SDK.

## Które API do weryfikacji email pasuje do twojego zastosowania

### Formularze rejestracji i pozyskiwania leadów

Potrzebujesz szybkiego endpointu do pojedynczych sprawdzeń z timeoutem, który sam ustawiasz. Formularz nigdy nie powinien czekać 30 sekund. Kickbox (domyślnie 6 sekund) i Emailable (od 2 do 10 sekund, z kodem ponowienia) jasno to dokumentują. Sprawdź też, czy API ma flagi dla adresów jednorazowych i funkcyjnych, aby móc blokować adresy tymczasowe.

### Cold mailing i listy sprzedażowe B2B

Potrzebujesz odpowiedzi dla adresów catch-all, bo wiele domen firmowych działa jako catch-all. API, które zwraca dla nich risky, zmusza cię do zgadywania albo do usuwania prawdziwych kupujących. Porównaj, co każde API zwraca dla adresów catch-all i ile to kosztuje. Pomoże ci w tym tabela catch-all powyżej.

### Czyszczenie CRM i importy danych

Potrzebujesz zadań wsadowych i wyników, które da się przypisać z powrotem do twoich rekordów. Callback oszczędza ci kodu do odpytywania. Sprawdź, jak długo przechowywane są wyniki, aby twoje zadanie synchronizacji zdążyło je pobrać. Jeśli twój CRM to HubSpot albo Salesforce, sprawdź, czy jest gotowa integracja, zanim napiszesz kod.

### Dostawcy danych i platformy SaaS

Potrzebujesz wysokich limitów zapytań, dużych zadań wsadowych i niskiej ceny przy milionach sprawdzeń. Zanim zaczniesz budować, poproś na piśmie o cenę wolumenową i wyższy limit zapytań. Jeśli planujesz odsprzedawać wyniki albo pokazywać je w swoim produkcie, sprawdź regulamin dostawcy. Niektórzy dostawcy, w tym my, nie pozwalają na odsprzedaż bez umowy. Ceny wolumenowe i wyższe limity Giggal.ai znajdziesz na stronie [weryfikacji email dla firm](/enterprise).

## Jak przetestować API do weryfikacji email, zanim się zdecydujesz

Deklaracji dokładności dostawców nie da się porównać, więc testuj na własnych danych.

1. **Zarejestruj się i odbierz darmowe kredyty** w dwóch lub trzech API z tabel powyżej.
2. **Zbuduj listę testową od 100 do 200 adresów**, dla których znasz już odpowiedź. Weź adresy, które dały odbicie w poprzednich kampaniach, adresy, z których przyszły odpowiedzi, i zestaw adresów z domen firmowych, o których wiesz, że są catch-all. Używaj tylko danych, które masz prawo przetwarzać.
3. **Przepuść tę samą listę przez każde API.** Użyj tego samego typu wywołania, którego użyjesz na produkcji: pojedynczego albo wsadowego.
4. **Policz wyniki.** Dla każdego API policz, ile znanych dobrych adresów wróciło jako valid, ile znanych odbić wróciło jako invalid, a ile wróciło jako unknown, risky albo catch-all.
5. **Zmierz czas pojedynczych sprawdzeń.** Zanotuj najwolniejszą odpowiedź, nie tylko średnią. Formularz odczuwa właśnie te wolne odpowiedzi.
6. **Sprawdź zużyte kredyty.** Porównaj wydane kredyty z liczbą użytecznych odpowiedzi. API, które jest tańsze za kredyt, ale zwraca wiele niejasnych wyników, może kosztować więcej za jedną użyteczną odpowiedź.

## Częste pytania o API do weryfikacji email

### Czy istnieje darmowe API do weryfikacji email?

Większość API w tym przewodniku daje na start darmowe kredyty, zwykle od 100 do 1000. Giggal.ai daje 1000 darmowych kredytów bez podawania karty. Kickbox, Emailable i Bouncer oferują też klucze testowe albo sandbox, które nie zużywają kredytów. Żaden dostawca z tego zestawienia nie oferuje nielimitowanych darmowych sprawdzeń przez API.

### Ile kosztuje API do weryfikacji email?

Przy 10 000 sprawdzeń API z tego przewodnika kosztują od 9,90 USD do 129 USD. Przy 1 milionie sprawdzeń kosztują od 449 USD do 3199 USD, czyli od 0,45 USD do 3,20 USD za 1000. Większość pobiera 1 kredyt za adres. Niektóre pobierają dodatkowo za sprawdzenia catch-all, a niektóre nie pobierają opłat za wyniki nieznane.

### Jak szybkie jest API do weryfikacji email?

To zależy od sprawdzanego serwera pocztowego, nie tylko od API. Dokumentacja ZeroBounce podaje, że pojedyncze sprawdzenie trwa od 1 do 30 sekund. Quick mode w Reoon odpowiada w mniej niż pół sekundy, ale pomija pełne sprawdzenie skrzynki. W formularzach ustaw timeout i zdecyduj, co zrobić, gdy czas minie.

### Czy API do weryfikacji email może sprawdzić adresy catch-all?

Większość API wykrywa domeny catch-all i zwraca status catch-all, accept-all albo risky. Mniej z nich sprawdza samą skrzynkę i zwraca valid albo invalid. W tym przewodniku BounceBan robi to za 1 kredyt. Giggal.ai robi to za 1 kredyt przy pojedynczych sprawdzeniach i za 1 dodatkowy kredyt za każdy adres catch-all w zadaniach wsadowych. Clearout robi to przez Deep Verify, za 5 kredytów za jednoznaczną odpowiedź.

### Czy weryfikacja email gwarantuje zero odbić?

Nie. Skrzynka może zostać usunięta po tym, jak ją sprawdzisz, a niektóre serwery przyjmują pocztę i odbijają ją później. Weryfikacja usuwa większość złych adresów przed wysyłką. Sprawdzaj listy ponownie przed każdą dużą wysyłką, bo adresy z czasem tracą ważność.

### Czy wysyłanie adresów e-mail do API weryfikacji jest bezpieczne?

Wysyłasz dane osobowe do innej firmy, więc sprawdź jej politykę prywatności, miejsce przetwarzania danych i czas przechowywania wyników. Pod kątem RODO zapytaj, czy dostawca podpisuje umowę powierzenia przetwarzania danych. Wysyłaj tylko adresy, które musisz sprawdzić, i trzymaj klucz API na swoim serwerze, nigdy w kodzie przeglądarki.
