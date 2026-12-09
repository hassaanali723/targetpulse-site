import type { EnterpriseStrings } from './types'

// Polish. Translated from en.ts, which is the binding source.
export const pl: EnterpriseStrings = {
  metaTitle: 'Weryfikacja email dla firm i dużych list | Giggal.ai',
  description:
    'Weryfikacja email dla firm: agencji, dostawców danych i zespołów sprzedaży. Wynik prawidłowy lub nieprawidłowy dla adresów catch-all i SEG, ceny wolumenowe.',
  ogTitle: 'Weryfikacja email dla firm i dużych list | Giggal.ai',
  ogAlt: 'Giggal.ai, weryfikacja email dla firm',
  crumb: 'Dla firm',

  h1Lead: 'Weryfikacja email dla firm, które sprawdzają',
  h1Highlight: 'duże listy adresów',
  heroIntro:
    'Giggal.ai weryfikuje duże listy B2B dla agencji, dostawców danych, platform SaaS i zespołów sprzedaży. Większość weryfikatorów oznacza adresy catch-all jako ryzykowne, a adresy za bramką bezpieczeństwa poczty (secure email gateway, SEG) jako nieznane. Giggal zwraca dla obu wynik prawidłowy albo nieprawidłowy, w cenie 1 kredytu za adres.',
  ctaQuote: 'Poproś o wycenę',
  ctaFree: 'Przetestuj 1000 adresów za darmo',
  heroChecks: [
    '98,5% dokładności na listach firmowych',
    'Wykrywamy 15 bramek bezpieczeństwa poczty',
    '1 kredyt za adres, także catch-all',
    'Kredyty nigdy nie wygasają',
  ],

  teamsTitle: 'Kto korzysta z weryfikacji e-mail przy dużych wolumenach',
  teamsIntro: 'Plany wolumenowe Giggal.ai są przygotowane dla czterech rodzajów zespołów. Każdy z nich weryfikuje duże listy według stałego harmonogramu.',
  teams: [
    {
      title: 'Agencje generowania leadów i cold mailingu',
      body: 'Co tydzień czyścisz listy dla wielu klientów. Zweryfikuj listę każdego klienta, zanim trafi do domeny wysyłkowej, aby jedna zła lista nie zaszkodziła tej domenie. Kredyty nigdy nie wygasają, więc miesiąc z małą liczbą zleceń nic cię nie kosztuje.',
    },
    {
      title: 'Dostawcy danych B2B i bazy leadów',
      body: 'Klienci oceniają twoje dane po współczynniku odbić. Weryfikuj rekordy, zanim je sprzedasz lub odświeżysz. API przyjmuje zadania wsadowe, każde do 50 000 adresów.',
    },
    {
      title: 'Platformy SaaS',
      body: 'Sprawdzaj adresy przy rejestracji albo we własnym produkcie przez REST API. Każde wywołanie zwraca w jednej odpowiedzi JSON status, ocenę punktową od 0 do 100 i oznaczenia skrzynki.',
    },
    {
      title: 'Zespoły sprzedaży i marketingu z dużymi bazami w CRM',
      body: 'Dbaj o dokładność dużej bazy kontaktów. Weryfikuj kontakty HubSpot bezpośrednio albo połącz Salesforce i inne narzędzia przez Zapier lub n8n.',
    },
  ],

  whyTitle: 'Dlaczego wyniki dla adresów catch-all i SEG mają znaczenie przy dużych wolumenach',
  whyParas: [
    'Zwykły weryfikator pyta serwer pocztowy odbiorcy, czy skrzynka istnieje. Domena catch-all odpowiada „tak” dla każdego adresu, prawdziwego lub wymyślonego. Bramka bezpieczeństwa poczty, taka jak Proofpoint, Mimecast lub Barracuda, przyjmuje każdy adres na brzegu sieci i filtruje pocztę później.',
    'Dlatego większość weryfikatorów oznacza adresy catch-all jako ryzykowne lub accept-all, a adresy za bramką jako nieznane. Na liście B2B to często adresy firmowe, czyli kontakty, na których zespołom sprzedaży zależy najbardziej.',
    'Przy małej liście możesz sprawdzić te kontakty ręcznie. Przy milionie kontaktów masz dwa złe wyjścia. Możesz wysłać do nich wiadomości i ryzykować twarde odbicia albo je usunąć i stracić prawdziwych kupujących.',
    'Giggal.ai sprawdza także te adresy i zwraca wynik prawidłowy albo nieprawidłowy. Przeczytaj, jak działa [weryfikacja catch-all](/catch-all-verification) i sprawdzanie [adresów za bramkami bezpieczeństwa poczty](/seg-email-verification).',
  ],

  pricingTitle: 'Cennik weryfikacji email dla firm według wolumenu',
  pricingIntro:
    'Te ceny pochodzą z naszego publicznego cennika. Plany miesięczne mają {monthlyPct}% rabatu od ceny pakietu. Plany roczne mają {yearlyPct}% rabatu, a kredyty za wszystkie 12 miesięcy trafiają na konto od razu.',
  pricingCols: ['Kredyty na miesiąc', 'Pakiet jednorazowy', 'Plan miesięczny', 'Plan roczny, za miesiąc', 'Koszt za 1000 adresów w planie rocznym'],
  customRowLabel: 'Ponad 1 000 000',
  customRowText: 'Plan indywidualny.',
  customRowLink: 'Poproś o wycenę',
  pricingNote: 'Ceny w dolarach amerykańskich. Każdy plan obejmuje weryfikację catch-all i SEG. Wszystkie pakiety znajdziesz w [cenniku](/pricing).',

  includedTitle: 'Co dostają konta o dużym wolumenie',
  includedIntro: 'Każda funkcja działa w każdym planie. Duże konta dostają też indywidualny wolumen, wyższe limity i dedykowaną pulę adresów IP.',
  included: [
    {
      title: 'Indywidualny wolumen kredytów',
      body: 'Plany powyżej publicznego cennika, dopasowane do twojego miesięcznego wolumenu. Podaj wolumen, a przygotujemy wycenę.',
    },
    {
      title: 'Dedykowana pula IP do weryfikacji',
      body: 'Konta o dużym wolumenie mogą mieć osobną pulę adresów IP do weryfikacji, konfigurowaną na życzenie.',
    },
    {
      title: 'Wyższe limity zapytań API',
      body: 'Standardowy klucz API pozwala na 300 zapytań co 15 minut. Dla kont o dużym wolumenie podnosimy ten limit na twoim koncie, aby pasował do twojego ruchu.',
    },
    {
      title: 'Integracje',
      body: 'Bezpośrednia integracja z HubSpot, a także Zapier, n8n i serwer MCP dla Claude, ChatGPT, Cursor i VS Code.',
    },
    {
      title: 'Kredyty nigdy nie wygasają',
      body: 'W każdym planie kredyty zostają na twoim koncie, dopóki ich nie użyjesz. Kup raz i korzystaj z nich przez miesiące lub lata.',
    },
    {
      title: 'Więcej plików weryfikowanych naraz',
      body: 'Standardowe konto może w aplikacji ustawić w kolejce 2 pliki do masowej weryfikacji naraz. Konta o dużym wolumenie mogą przetwarzać więcej plików równolegle. Każdy plik mieści do 50 000 adresów.',
    },
  ],
  apiNote: 'Wbudowujesz weryfikację we własny produkt? Przeczytaj stronę [API do weryfikacji email](/email-verification-api).',

  stepsTitle: 'Jak zweryfikować dużą listę mailingową w Giggal.ai',
  steps: [
    {
      title: 'Przetestuj na własnych danych',
      body: 'Załóż konto i odbierz 1000 darmowych kredytów bez karty. Sprawdź próbkę swojej prawdziwej listy, także kontakty catch-all.',
    },
    {
      title: 'Wgraj plik lub połącz narzędzie',
      body: 'Wgraj pliki CSV lub Excel, wysyłaj zadania wsadowe przez API albo weryfikuj kontakty w HubSpot.',
    },
    {
      title: 'Przeczytaj wyniki',
      body: 'Każdy wiersz dostaje wynik prawidłowy albo nieprawidłowy oraz oznaczenia adresów catch-all, jednorazowych, funkcyjnych i z darmowej poczty.',
    },
    {
      title: 'Eksportuj lub synchronizuj',
      body: 'Pobierz plik CSV, Excel lub JSON albo odczytaj wyniki z właściwości kontaktu Giggal w HubSpot.',
    },
  ],

  dataTitle: 'Jak postępujemy z twoimi danymi',
  dataIntro: 'Duzi klienci często pytają przed podpisaniem umowy, jak przetwarzamy ich listy. Oto zasady, które dziś obowiązują każde konto.',
  dataItems: [
    'Operatorem Giggal.ai jest TargetPulse Ltd. Nasza polityka prywatności podaje podstawę prawną przetwarzania danych zgodnie z RODO.',
    'Dane są szyfrowane podczas przesyłania i przechowywania.',
    'Płatności kartą obsługuje Stripe. Nie przechowujemy danych kart.',
    'Dane osobowe przechowujemy tylko tak długo, jak wymagają tego cele opisane w polityce prywatności. Potem je usuwamy lub anonimizujemy.',
    'Jeśli twój zespół bezpieczeństwa ma kwestionariusz, wyślij go razem z formularzem wyceny poniżej.',
  ],
  dataNote: 'Wszystkie szczegóły znajdziesz w [polityce prywatności](/privacy-policy).',

  quoteTitle: 'Poproś o wycenę dla swojego wolumenu e-maili',
  quoteIntro: 'Napisz, ile adresów weryfikujesz co miesiąc i jak pracujesz. Odpowiemy e-mailem z propozycją planu i ceną.',
  quoteItems: [
    'Indywidualne ceny powyżej 1 miliona kredytów miesięcznie',
    'Wyższe limity zapytań API i więcej plików weryfikowanych naraz',
    'Dedykowana pula IP do weryfikacji na życzenie',
    'Konfiguracja dla masowej weryfikacji plików, API lub HubSpot',
    'Odpowiedzi dla twojego zespołu bezpieczeństwa',
  ],

  faqTitle: 'Weryfikacja email dla firm: pytania i odpowiedzi',
  faqs: [
    {
      q: 'Czym jest weryfikacja email dla firm (enterprise)?',
      a: 'To weryfikacja e-mail dla dużych i regularnych wolumenów, często setek tysięcy lub milionów adresów miesięcznie. Zwykle obejmuje indywidualne ceny, dostęp do API przy dużej skali i bezpośredni kontakt z dostawcą.',
    },
    {
      q: 'Ile kosztuje weryfikacja e-mail przy dużych wolumenach w Giggal.ai?',
      a: 'Pakiet 1 000 000 kredytów kosztuje {pay} przy jednorazowym zakupie. W planie rocznym ten sam miesięczny wolumen kosztuje {yearMonthly} miesięcznie, czyli {perThousand} za 1000 adresów. Powyżej 1 miliona kredytów miesięcznie przygotowujemy indywidualną wycenę.',
    },
    {
      q: 'Czy adresy catch-all i adresy chronione przez SEG kosztują więcej?',
      a: 'Nie. W aplikacji i w pojedynczych testach przez API każdy adres kosztuje 1 kredyt, także adresy catch-all, accept-all i chronione przez SEG. W zadaniach wsadowych API adresy catch-all są sprawdzane w drugim zadaniu, za 1 kredyt za każdy adres catch-all.',
    },
    {
      q: 'Czy możemy weryfikować duże listy przez API?',
      a: 'Tak. REST API przyjmuje zadania wsadowe, każde do 50 000 adresów. Zadanie wysyłasz jednym wywołaniem i sprawdzasz jego status, aż się zakończy. Dostępne są też pojedyncze testy w czasie rzeczywistym.',
    },
    {
      q: 'Jakie są limity zapytań API?',
      a: 'Standardowy klucz API pozwala na 300 zapytań co 15 minut. Może też utworzyć 30 zadań wsadowych i wykonać 600 sprawdzeń statusu zadań co 15 minut. Każde zadanie wsadowe mieści do 50 000 adresów. Dla kont o dużym wolumenie podnosimy limit zapytań na koncie, aby pasował do twojego ruchu.',
    },
    {
      q: 'Ile plików do masowej weryfikacji możemy wgrać naraz?',
      a: 'Standardowe konto może w aplikacji ustawić w kolejce 2 pliki do masowej weryfikacji naraz, każdy do 50 000 adresów. Konta o dużym wolumenie mogą przetwarzać więcej plików naraz. Zadania wsadowe wysyłane przez API mają osobny limit: 30 zadań co 15 minut.',
    },
    {
      q: 'Czy kredyty wygasają?',
      a: 'Nie. Kredyty zostają na twoim koncie, dopóki ich nie użyjesz. Dotyczy to pakietów jednorazowych, planów miesięcznych i planów rocznych.',
    },
    {
      q: 'Czy możemy przetestować Giggal.ai przed zakupem planu wolumenowego?',
      a: 'Tak. Każde nowe konto dostaje 1000 darmowych kredytów bez karty, a kredyty te działają też przy masowej weryfikacji plików. Użyj ich na próbce własnej listy.',
    },
    {
      q: 'Czy oferujecie dedykowaną pulę IP do weryfikacji?',
      a: 'Tak, dla kont o dużym wolumenie, na życzenie. Napisz o tym w formularzu wyceny, a uwzględnimy ją w twoim planie.',
    },
  ],

  ctaHeadline: 'Najpierw przetestuj Giggal.ai na własnej liście',
  ctaSupporting: '1000 darmowych kredytów, bez karty. Działają też przy masowej weryfikacji plików.',
  ctaButton: 'Zacznij od 1000 darmowych kredytów',

  form: {
    name: 'Imię i nazwisko *',
    email: 'Służbowy e-mail *',
    company: 'Firma *',
    volume: 'Miesięczny wolumen *',
    volumeChoose: 'Wybierz zakres',
    volumes: [
      'Poniżej 100 000 adresów miesięcznie',
      'Od 100 000 do 500 000 adresów miesięcznie',
      'Od 500 000 do 1 miliona adresów miesięcznie',
      'Od 1 miliona do 5 milionów adresów miesięcznie',
      'Ponad 5 milionów adresów miesięcznie',
    ],
    team: 'Twój zespół *',
    teamChoose: 'Wybierz jedną opcję',
    teams: [
      'Agencja generowania leadów lub cold mailingu',
      'Dostawca danych B2B lub baza leadów',
      'Platforma SaaS (testy przy rejestracji lub weryfikacja wbudowana w produkt)',
      'Zespół sprzedaży lub marketingu',
      'Inny',
    ],
    verifier: 'Obecny weryfikator e-mail',
    verifierPlaceholder: 'Na przykład żaden albo inne narzędzie',
    tools: 'CRM lub narzędzie do wysyłki',
    toolsPlaceholder: 'Na przykład HubSpot lub Salesforce',
    notes: 'Czego potrzebujesz?',
    notesPlaceholder: 'Wyższe limity API, więcej plików weryfikowanych naraz, dedykowana pula IP, rozliczenie roczne',
    submit: 'Poproś o wycenę',
    sending: 'Wysyłanie',
    error: 'Nie udało się wysłać formularza. Spróbuj ponownie albo skorzystaj ze strony kontaktowej.',
    sentTitle: 'Dziękujemy, mamy twoje zgłoszenie',
    sentBody: 'Odpowiemy e-mailem z planem dla twojego wolumenu. Już teraz możesz zacząć testy z 1000 darmowych kredytów.',
  },
}
