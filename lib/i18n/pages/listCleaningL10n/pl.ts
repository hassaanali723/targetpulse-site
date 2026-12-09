import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Polish additions to the email list cleaning page (December 2026 update).
// Merged over the pl block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the pl block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Usługa weryfikacji listy mailingowej dla dużych list',
  largeParas: [
    'Każdy wgrany plik może zawierać do 50 000 adresów. Standardowe konto może ustawić w kolejce 2 pliki naraz, więc listę 500 000 kontaktów wgrywasz jako 10 plików. Wyniki wracają osobno dla każdego pliku, a każdy z nich możesz pobrać jako CSV, Excel lub JSON.',
    'Przy listach, które zmieniają się codziennie, zamiast plików użyj API. Jedno zadanie wsadowe mieści do 50 000 adresów, a standardowy klucz API może uruchomić 30 zadań wsadowych co 15 minut.',
    'Przy dużym wolumenie cena za adres spada. Pakiet 1 000 000 kredytów kosztuje 680 USD. W planie rocznym ten sam miesięczny wolumen kosztuje 408 USD miesięcznie, czyli około 0,41 USD za 1000 adresów.',
    'Czyścisz ponad 1 milion adresów miesięcznie albo prowadzisz agencję lub firmę zajmującą się danymi? Nasze plany [weryfikacji email dla firm](/enterprise) dodają indywidualne ceny wolumenowe, wyższe limity API, więcej plików naraz i dedykowaną pulę IP do weryfikacji.',
  ],

  chooseTitle: 'Jak wybrać najlepszą usługę czyszczenia listy mailingowej',
  chooseIntro:
    'Każda usługa czyszczenia listy mailingowej deklaruje wysoką dokładność. Tych siedem punktów pokazuje prawdziwe różnice. Przed zakupem przetestuj dwie lub trzy usługi na tej samej próbce własnej listy.',
  chooseCols: ['Co sprawdzić', 'Dlaczego to ważne', 'Giggal.ai'],
  chooseRows: [
    ['Wyniki dla adresów catch-all', 'Na listach B2B wiele adresów jest w domenach catch-all. Usługa, która oznacza je jako ryzykowne, zmusza cię do zgadywania.', 'Wynik prawidłowy albo nieprawidłowy dla każdego adresu catch-all'],
    ['Wyniki dla bramek bezpieczeństwa poczty', 'Proofpoint, Mimecast i podobne bramki ukrywają skrzynkę. Wiele usług zwraca dla tych adresów wynik „nieznany”.', 'Prawidłowy albo nieprawidłowy, wykrywamy 15 bramek'],
    ['Cena za adres przy twoim wolumenie', 'Porównaj koszt dla prawdziwego rozmiaru twojej listy, a nie dla najmniejszego pakietu.', 'Od 0,0017 USD do 0,0007 USD za kredyt'],
    ['Dodatkowy koszt za trudne adresy', 'Niektóre usługi pobierają więcej kredytów za testy catch-all.', '1 kredyt za każdy adres'],
    ['Wygasanie kredytów', 'Kredyty, które wygasają, zmuszają cię do ponownego zakupu przy kolejnej liście.', 'Kredyty nigdy nie wygasają'],
    ['Rozmiar i format plików', 'Duże listy wymagają dużych plików lub API.', 'CSV lub Excel do 50 000 adresów w pliku oraz API'],
    ['Darmowy test', 'Przed zapłatą przetestuj usługę na własnych danych.', '1000 darmowych kredytów, bez karty'],
  ],
  removesRows: [
    {
      result: 'Nieprawidłowy',
      meaning: 'Skrzynka lub domena nie istnieje. Wysyłka na ten adres kończy się twardym odbiciem.',
      action: 'Usuń',
    },
    {
      result: 'Jednorazowy',
      meaning: 'Tymczasowa skrzynka z usługi takiej jak Mailinator lub 10MinuteMail. Wkrótce przestanie istnieć.',
      action: 'Usuń',
    },
    {
      result: 'Funkcyjny',
      meaning: 'Wspólna skrzynka, na przykład info@, sales@ lub support@. Rzadko należy do osoby, która podejmuje decyzje.',
      action: 'Usuń z cold mailingu, zachowaj na listach obsługi klienta',
    },
    {
      result: 'Duplikat',
      meaning: 'Ten sam adres występuje więcej niż raz.',
      action: 'Zachowaj jedną kopię',
    },
    {
      result: 'Catch-all, sprawdzony',
      meaning: 'Domena przyjmuje każdy adres. Giggal sprawdza skrzynkę, która za nim stoi.',
      action: 'Zachowaj prawidłowe, usuń nieprawidłowe',
    },
    {
      result: 'Darmowa poczta',
      meaning: 'Prywatny adres Gmail, Outlook lub Yahoo, a nie adres służbowy.',
      action: 'Zachowaj na listach B2C, przejrzyj przed wysyłką B2B',
    },
  ],

  faqs: [
    {
      q: 'Co robi usługa czyszczenia listy mailingowej?',
      a: 'Sprawdza każdy adres na twojej liście i usuwa te, które dałyby odbicie lub zaszkodziłyby dostarczalności: adresy nieprawidłowe, jednorazowe, zduplikowane i funkcyjne. Giggal sprawdza też adresy catch-all i zwraca dla nich wynik prawidłowy albo nieprawidłowy, zamiast oznaczać je jako ryzykowne.',
    },
    {
      q: 'Ile kosztuje wyczyszczenie listy mailingowej?',
      a: 'Jeden kredyt za adres, a test catch-all jest w cenie. 10 000 adresów kosztuje 9,90 USD, a pierwsze 1000 kredytów dostajesz za darmo. Kredyty nigdy nie wygasają.',
    },
    {
      q: 'Czy mogę wyczyścić listę mailingową za darmo?',
      a: 'Tak, do 1000 adresów. Każde nowe konto dostaje 1000 darmowych kredytów, bez karty, a te kredyty nigdy nie wygasają. Potem 10 000 adresów kosztuje 9,90 USD.',
    },
    {
      q: 'Ile trwa czyszczenie listy mailingowej?',
      a: 'Większość list wraca po kilku minutach.',
    },
    {
      q: 'Czy moje kontakty dostaną e-mail?',
      a: 'Nie. Testy komunikują się z serwerem pocztowym odbiorcy i kończą się, zanim zostanie wysłana jakakolwiek wiadomość. Twoje kontakty niczego nie zobaczą.',
    },
    {
      q: 'Co dzieje się z adresami catch-all?',
      a: 'Każdy z nich jest sprawdzany i dostaje wynik prawidłowy albo nieprawidłowy, za ten sam 1 kredyt. Zachowujesz prawdziwe kontakty i usuwasz nieistniejące.',
    },
    {
      q: 'Jakie pliki mogę wgrać?',
      a: 'CSV lub Excel, do 50 000 adresów w jednym pliku. Czystą listę pobierasz jako plik CSV.',
    },
    {
      q: 'Czy scrubbing listy to to samo co czyszczenie listy mailingowej?',
      a: 'Tak. Scrubbing, czyszczenie listy i higiena list mailingowych to ta sama praca: usuwanie adresów, które nie odbiorą twojej poczty.',
    },
    {
      q: 'Czy możecie wyczyścić listę liczącą 1 milion adresów e-mail?',
      a: 'Tak. Wgraj ją jako pliki do 50 000 adresów albo wyślij przez API w zadaniach wsadowych o tym samym rozmiarze. Jeśli czyścisz ponad 1 milion adresów miesięcznie, zobacz nasze plany dla firm z cenami wolumenowymi i wyższymi limitami.',
    },
    {
      q: 'Jaka jest najlepsza usługa czyszczenia listy mailingowej?',
      a: 'Najlepsza jest ta, która daje jasne wyniki na twojej własnej liście, w cenie dopasowanej do twojego wolumenu. Sprawdź, jak obsługuje adresy catch-all i adresy za bramkami bezpieczeństwa, czy kredyty wygasają i ile kosztuje przy rozmiarze twojej listy. Potem przetestuj dwie lub trzy usługi na tej samej próbce.',
    },
  ],
}
