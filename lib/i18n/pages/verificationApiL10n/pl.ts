import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Polish additions to the email verification API page (December 2026 update).
// Merged over the pl block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the pl block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API do weryfikacji email dla platform i dostawców danych',
  platformsIntro:
    'Niektóre zespoły wysyłają przez API miliony adresów: dostawcy danych B2B, bazy leadów, platformy SaaS i agencje, które weryfikują listy dla klientów. Oto, co API weryfikatora email oferuje przy takim wolumenie.',
  platformsCards: [
    {
      title: 'Zadania wsadowe przy dużym wolumenie',
      body: 'Jedno zadanie wsadowe mieści do 50 000 adresów. Standardowy klucz API może utworzyć 30 zadań wsadowych co 15 minut, czyli do 1,5 miliona adresów w każdym takim oknie czasowym.',
    },
    {
      title: 'Wyższe limity zapytań na życzenie',
      body: 'Ogólny limit to 300 zapytań co 15 minut na konto. Dla kont o dużym wolumenie podnosimy ten limit na twoim koncie. Twój kod się nie zmienia.',
    },
    {
      title: 'Weryfikuj dane, zanim je sprzedasz',
      body: 'Dostawcy danych mogą weryfikować rekordy przed każdą dostawą lub odświeżeniem. Kontakty catch-all i kontakty za bramką bezpieczeństwa dostają wynik prawidłowy albo nieprawidłowy, więc kupujący nie dostają wielu ryzykownych wierszy.',
    },
    {
      title: 'Weryfikacja wewnątrz twojego produktu',
      body: 'Platformy SaaS mogą wywoływać API do sprawdzania email ze swojego backendu, gdy użytkownicy importują kontakty lub się rejestrują. Każdy wynik wraca jako JSON ze statusem, oceną punktową i oznaczeniami.',
    },
    {
      title: 'Ceny wolumenowe',
      body: 'Pakiet 1 000 000 kredytów kosztuje 680 USD. W planie rocznym ten sam miesięczny wolumen kosztuje 408 USD miesięcznie. Powyżej 1 miliona kredytów miesięcznie przygotowujemy indywidualną wycenę.',
    },
    {
      title: 'Odsprzedaż i white label na podstawie umowy',
      body: 'Nasz regulamin nie pozwala odsprzedawać weryfikacji bez zgody. Jeśli chcesz ją odsprzedawać lub oferować pod własną marką, najpierw skontaktuj się z nami, a uzgodnimy warunki.',
    },
  ],
  platformsNote: 'Ceny wolumenowe, wyższe limity i dedykowaną pulę IP do weryfikacji znajdziesz na stronie [weryfikacji email dla firm](/enterprise).',

  faqs: [
    {
      q: 'Czy jest darmowe API do weryfikacji email?',
      a: 'Tak. Każde nowe konto dostaje 1000 darmowych kredytów od razu po rejestracji, bez karty płatniczej. Klucz API wygenerujesz w panelu dewelopera i od razu możesz wysyłać zapytania o weryfikację. Darmowe kredyty nigdy nie wygasają i dają pełny dostęp do każdego endpointu, w tym do pełnych testów skrzynek i dokładnego sprawdzania catch-all.',
    },
    {
      q: 'Jak API sprawdza adres bez wysyłania e-maila?',
      a: 'API sprawdza, czy skrzynka istnieje. Wykonuje zapytania DNS i MX, łączy się z docelowym serwerem pocztowym i sprawdza, czy konkretna skrzynka istnieje i może odbierać pocztę. Połączenie jest zamykane, zanim zostanie przesłana jakakolwiek wiadomość, więc odbiorca nie dostaje żadnego e-maila.',
    },
    {
      q: 'Jak obsługiwane są adresy catch-all?',
      a: 'W domenach catch-all serwer pocztowy odpowiada, że przyjmie każdy adres. Dlatego zwykłe narzędzia zwracają wynik „ryzykowny” albo „nieznany”. Giggal sprawdza, czy skrzynka istnieje, i zwraca wynik prawidłowy albo nieprawidłowy oraz catch_all_score w skali od 0 do 100. Dzięki temu nie odrzucasz prawdziwych kontaktów.',
    },
    {
      q: 'Co oznacza wynik „nieznany” i czy za niego płacę?',
      a: 'Status „nieznany” pojawia się, gdy docelowy serwer pocztowy nie da jednoznacznej odpowiedzi w naszym limicie czasu. Zwykle powodem jest agresywny greylisting albo chwilowa awaria serwera. Nigdy nie płacisz za niejasne odpowiedzi: kredyty za każdą weryfikację z wynikiem nieznanym wracają automatycznie na saldo twojego konta.',
    },
    {
      q: 'Ile adresów mogę zweryfikować w jednym zapytaniu?',
      a: 'Pojedyncze zapytanie synchronicznie sprawdza jeden adres i zwraca bezpośrednio odpowiedź JSON. Do weryfikacji list służy masowy endpoint API, który asynchronicznie przyjmuje do 50 000 adresów w jednym zadaniu wsadowym. Postęp śledzisz przez odpytywanie zadania, a po zakończeniu pobierasz wyniki stronami.',
    },
    {
      q: 'Czy API do weryfikacji email obsłuży miliony adresów?',
      a: 'Tak. Wysyłaj je jako zadania wsadowe, każde do 50 000 adresów. Standardowy klucz API może utworzyć 30 zadań wsadowych co 15 minut. Przy większych lub stałych wolumenach podnosimy limit zapytań na twoim koncie i przygotowujemy wycenę dla twojego wolumenu.',
    },
    {
      q: 'Czy mogę weryfikować adresy e-mail w Claude, ChatGPT lub Cursor?',
      a: 'Tak. Giggal.ai udostępnia oficjalny zdalny serwer MCP (Model Context Protocol) pod adresem https://mcp.giggal.ai/mcp. Claude i ChatGPT łączą się z nim przez OAuth, bez klucza API. W lokalnej pracy w Cursor, VS Code i innych klientach możesz skonfigurować lokalny serwer giggal-mcp ze swoim kluczem API i weryfikować adresy bezpośrednio w edytorze.',
    },
    {
      q: 'Czym różni się API do weryfikacji email od API do walidacji email?',
      a: 'API do weryfikacji email sprawdza, czy skrzynka naprawdę istnieje. Łączy się bezpośrednio z docelowymi serwerami pocztowymi, sprawdza rekordy DNS i ustala wynik dla adresów catch-all na listach sprzedażowych i w bazach klientów. API do walidacji email służy głównie do testów w czasie rzeczywistym w formularzach rejestracji. Sprawdza format, wykrywa domeny jednorazowe i blokuje fałszywe konta przy wysłaniu formularza. Jeśli potrzebujesz ochrony formularzy, zobacz nasze API do walidacji email.',
    },
    {
      q: 'Na co zwrócić uwagę przy wyborze API do weryfikacji email?',
      a: 'Zwróć uwagę na trzy rzeczy. Pierwsza to prawdziwe sprawdzanie adresów catch-all, aby nie stracić do 30% kontaktów B2B w grupie „ryzykowne”. Druga to przejrzyste zasady rozliczeń z automatycznym zwrotem kredytów za nieznane wyniki. Trzecia to jasna cena za weryfikację, bez ukrytych opłat cyklicznych i bez miesięcznych minimów.',
    },
  ],
}
