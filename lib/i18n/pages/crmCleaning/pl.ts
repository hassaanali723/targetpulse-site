import type { CrmCleaningStrings } from './types'

// Polish. Translated from en.ts, which is the binding source.
export const pl: CrmCleaningStrings = {
  metaTitle: 'Czyszczenie danych CRM i higiena CRM: poradnik | Giggal.ai',
  description:
    'Czyszczenie danych CRM w 7 krokach: znajdź złe rekordy, sprawdź każdy e-mail, zachowaj kontakty catch-all i zaplanuj higienę CRM w HubSpot, Salesforce lub CSV.',
  ogTitle: 'Czyszczenie danych CRM i higiena CRM: poradnik',
  ogAlt: 'Giggal.ai, czyszczenie danych CRM i higiena CRM',
  crumb: 'Czyszczenie danych CRM',

  softwareName: 'Giggal.ai Czyszczenie danych CRM',
  softwareSubCategory: 'Czyszczenie danych CRM i weryfikacja e-mail',
  softwareDescription:
    'Zweryfikuj każdy adres e-mail w swoim CRM. Czyść kontakty HubSpot bezpośrednio, a Salesforce i inne systemy CRM przez CSV, Zapier lub n8n. Adresy catch-all dostają wynik prawidłowy albo nieprawidłowy.',
  softwareFeatures: [
    'Bezpośrednia integracja z HubSpot, która zapisuje wyniki w pięciu właściwościach kontaktu',
    'Wgrywanie plików CSV i Excel z eksportów z Salesforce, Pipedrive i innych systemów CRM',
    'Wynik prawidłowy albo nieprawidłowy dla adresów catch-all i adresów chronionych przez SEG',
    'Oznaczenia adresów jednorazowych, funkcyjnych i z darmowej poczty',
    'Zapier, n8n i REST API do sprawdzania nowych rekordów',
    '1000 darmowych kredytów bez karty',
  ],

  h1Lead: 'Czyszczenie danych CRM i',
  h1Highlight: 'higiena CRM',
  heroIntro:
    'Czyszczenie danych CRM to wyszukiwanie i poprawianie złych rekordów w CRM: nieaktualnych adresów e-mail, duplikatów, niespójnych formatów i pustych pól. Ten poradnik pokazuje całe porządkowanie danych, krok po kroku. Giggal.ai zajmuje się częścią dotyczącą e-maili: weryfikuje każdy adres w HubSpot, Salesforce lub pliku CSV, także kontakty catch-all.',
  ctaPrimary: 'Wyczyść eksport z CRM za darmo',
  ctaSteps: 'Zobacz 7 kroków',
  heroChecks: [
    'Bezpośrednia integracja z HubSpot',
    'Salesforce przez CSV, Zapier lub n8n',
    'Kontakty catch-all dostają wynik prawidłowy albo nieprawidłowy',
    '1000 darmowych kredytów, bez karty',
  ],

  defTitle: 'Czym jest czyszczenie danych CRM?',
  defParas: [
    'Czyszczenie danych CRM to proces wyszukiwania w CRM rekordów, które są błędne, nieaktualne, zduplikowane lub niepełne, a potem ich poprawiania lub usuwania. Spotkasz też nazwy oczyszczanie danych CRM, czyszczenie bazy CRM lub porządkowanie danych CRM.',
    'Porządkowanie danych CRM to zwykle jednorazowy projekt, na przykład czyszczenie bazy przed migracją lub dużą kampanią. Higiena CRM to rutyna, która następuje potem. Nie wpuszcza nowych złych danych i według harmonogramu sprawdza stare rekordy.',
    'Czyszczenie to nie to samo co wzbogacanie danych. Czyszczenie poprawia lub usuwa złe dane. Wzbogacanie dodaje brakujące dane, takie jak stanowisko lub wielkość firmy. Większość zespołów potrzebuje obu, w tej kolejności: najpierw czyszczenie, potem wzbogacanie rekordów, które warto zachować.',
    'Dane w CRM same się dezaktualizują. Ludzie zmieniają pracę, firmy kończą działalność lub zmieniają nazwę, a formularze zbierają literówki. Rekord, który rok temu był poprawny, dziś może dać odbicie, nawet jeśli nikt go nie zmieniał.',
  ],

  badTitle: '6 rodzajów złych danych w CRM',
  badIntro: 'Każdy z nich wymaga innej poprawki. Giggal.ai rozwiązuje trzy problemy z adresami e-mail. Pozostałe trzy poprawiasz w swoim CRM.',
  badBadgeGiggal: 'Giggal to sprawdza',
  badBadgeCrm: 'Popraw w CRM',
  bad: [
    {
      title: 'Nieprawidłowe adresy e-mail',
      body: 'Literówki, wymyślone adresy i domeny bez serwera pocztowego. Każda wysyłka na nie kończy się twardym odbiciem.',
      fix: 'Weryfikacja e-mail je wykrywa.',
    },
    {
      title: 'Osoby, które odeszły z firmy',
      body: 'Gdy ktoś odchodzi, firma zwykle zamyka jego skrzynkę. Rekord w CRM wygląda dobrze, ale adres daje teraz odbicie.',
      fix: 'Weryfikacja e-mail wykrywa zamknięte skrzynki.',
    },
    {
      title: 'Kontakty catch-all i kontakty za bramką bez jasnego statusu',
      body: 'Większość weryfikatorów oznacza adresy catch-all jako ryzykowne lub accept-all, a adresy za bramką bezpieczeństwa poczty (secure email gateway) jako nieznane. Zespoły muszą wtedy zgadywać.',
      fix: 'Giggal zwraca dla obu wynik prawidłowy albo nieprawidłowy.',
    },
    {
      title: 'Zduplikowane rekordy',
      body: 'Ta sama osoba zapisana dwa razy, często z formularza i z importu listy. Duplikaty dzielą historię aktywności i zawyżają liczbę kontaktów.',
      fix: 'Scal je narzędziem do duplikatów w swoim CRM.',
    },
    {
      title: 'Niespójne formaty',
      body: 'Jeden kraj zapisany na trzy sposoby, numery telefonów z kierunkowym i bez niego, stanowiska wpisane jako wolny tekst. Filtry i raporty pomijają rekordy.',
      fix: 'Ustaw listy wyboru i popraw wartości w CRM.',
    },
    {
      title: 'Brakujące pola',
      body: 'Brak firmy, stanowiska lub etapu cyklu życia (lifecycle stage). Takich rekordów nie da się przypisać do właściciela, ocenić ani przydzielić do segmentu.',
      fix: 'Ustaw kluczowe pola jako wymagane albo wzbogać dane.',
    },
  ],

  stepsTitle: 'Jak wyczyścić dane w CRM w 7 krokach',
  stepsIntro:
    'Kolejność ma znaczenie. Scal duplikaty przed weryfikacją, aby nie płacić dwa razy za sprawdzenie tego samego adresu. Weryfikuj przed wzbogacaniem, aby nie płacić za wzbogacanie nieaktualnych kontaktów.',
  steps: [
    {
      title: '1. Zrób kopię zapasową',
      body: 'Wyeksportuj wszystkie kontakty, leady i konta firm, zanim cokolwiek zmienisz. Jeśli scalanie lub import pójdzie źle, przywrócisz stare wartości.',
    },
    {
      title: '2. Zapisz swoje zasady',
      body: 'Ustal, co uznajesz za duplikat, jakie pola musi mieć każdy rekord i co dzieje się z nieprawidłowymi adresami. Zapisz to w jednym krótkim dokumencie, aby sprzedaż, marketing i dział operacyjny stosowały te same zasady.',
    },
    {
      title: '3. Scal zduplikowane rekordy',
      body: 'Użyj narzędzia do duplikatów wbudowanego w CRM. HubSpot ma narzędzie do zarządzania duplikatami (duplicate management tool), a Salesforce używa reguł dopasowania (matching rules) i reguł duplikatów (duplicate rules). Zachowaj rekord z najdłuższą historią aktywności.',
    },
    {
      title: '4. Popraw formaty',
      body: 'Wybierz jeden format dla krajów, regionów, numerów telefonów i nazw firm. Tam, gdzie się da, zamień pola z wolnym tekstem na listy wyboru, aby nowe rekordy miały ten sam format.',
    },
    {
      title: '5. Zweryfikuj każdy adres e-mail',
      body: 'Ten krok chroni twoją domenę wysyłkową. W HubSpot podłącz [integrację Giggal.ai z HubSpot](/integrations/hubspot), wybierz listę i ją zweryfikuj. Wynik trafia do pięciu właściwości Giggal w każdym kontakcie. W przypadku Salesforce, Pipedrive lub innego CRM wyeksportuj plik CSV i wgraj go do [narzędzia do masowej weryfikacji e-mail](/bulk-email-verifier). Każdy plik może zawierać do 50 000 adresów.',
    },
    {
      title: '6. Działaj na podstawie wyników',
      body: 'Wyklucz nieprawidłowe adresy z wysyłek albo ustaw je jako kontakty niemarketingowe. Nie usuwaj rekordu, do którego są przypisane transakcje, rozmowy lub notatki. Zachowaj kontakty catch-all, które sprawdzono jako prawidłowe. Tabela poniżej pokazuje, co zrobić z każdym wynikiem.',
    },
    {
      title: '7. Nie wpuszczaj nowych złych danych',
      body: 'Sprawdzaj każdy nowy adres, gdy trafia do CRM. Połącz formularze i importy list z [API do weryfikacji email](/email-verification-api) albo użyj Zapier lub n8n, jeśli nie piszesz kodu. Potem stosuj harmonogram opisany niżej na tej stronie.',
    },
  ],

  resultsTitle: 'Co zrobić z każdym wynikiem weryfikacji e-mail w CRM',
  resultsIntro: 'Giggal.ai daje każdemu adresowi wynik prawidłowy albo nieprawidłowy oraz oznaczenia typu adresu.',
  resultsCols: ['Wynik', 'Co oznacza', 'Co zrobić w CRM'],
  resultRows: [
    ['Prawidłowy', 'Skrzynka istnieje i przyjmuje pocztę.', 'Zachowaj kontakt. Możesz bezpiecznie na niego wysyłać.'],
    ['Nieprawidłowy', 'Skrzynka lub domena nie istnieje.', 'Przestań na niego wysyłać. Wyklucz go z wysyłek albo ustaw jako kontakt niemarketingowy. Zachowaj rekord, jeśli ma historię transakcji.'],
    ['Catch-all, sprawdzony jako prawidłowy', 'Domena przyjmuje całą pocztę, a Giggal potwierdził, że ta skrzynka istnieje.', 'Zachowaj go. Większość narzędzi oznaczyłaby go jako ryzykowny.'],
    ['Catch-all, sprawdzony jako nieprawidłowy', 'Domena przyjmuje całą pocztę, ale ta skrzynka nie istnieje.', 'Traktuj go jako nieprawidłowy.'],
    ['Jednorazowy', 'Usługa tymczasowych skrzynek. Adres wkrótce przestanie działać.', 'Nie używaj go do kontaktu sprzedażowego. Poproś o służbowy e-mail.'],
    ['Funkcyjny', 'Wspólna skrzynka, na przykład info@ lub sales@, a nie jedna osoba.', 'Zachowaj go do spraw obsługi klienta lub rozliczeń. Nie dodawaj go do osobistych sekwencji sprzedażowych.'],
    ['Darmowa poczta', 'Prywatny adres Gmail, Outlook lub Yahoo.', 'Zachowaj go, ale oznacz jako prywatny, jeśli sprzedajesz firmom.'],
  ],
  resultsNote: 'Dlaczego inne narzędzia mają problem z kontaktami catch-all, wyjaśniamy na stronie o [weryfikacji catch-all](/catch-all-verification).',

  scheduleTitle: 'Harmonogram higieny CRM, który możesz stosować',
  scheduleIntro: 'Jednorazowe porządki nie wystarczają na długo. Tych sześć zadań utrzymuje CRM w czystości po nich.',
  scheduleCols: ['Zadanie', 'Jak często', 'Narzędzie'],
  scheduleRows: [
    ['Weryfikuj każdy nowy lead, gdy trafia do CRM', 'Każdy nowy rekord', 'API Giggal, Zapier lub n8n w formularzach i importach'],
    ['Weryfikuj segment, zanim na niego wyślesz', 'Przed każdą kampanią lub sekwencją', 'Integracja z HubSpot lub wgranie pliku CSV'],
    ['Weryfikuj całą bazę', 'Co kwartał (nasza sugestia)', 'Integracja z HubSpot lub wgranie pliku CSV'],
    ['Scalaj zduplikowane rekordy', 'Co miesiąc', 'Narzędzie do duplikatów w twoim CRM'],
    ['Przeglądaj rekordy bez kluczowych pól', 'Co miesiąc', 'Zapisany raport lub widok w CRM'],
    ['Wykluczaj adresy, które dały twarde odbicie', 'Po każdej wysyłce', 'Twój CRM lub platforma do e-mail marketingu'],
  ],

  crmsTitle: 'Czyszczenie danych CRM w HubSpot, Salesforce i innych systemach CRM',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Połącz Giggal.ai raz, wybierz wszystkie kontakty (All contacts) albo listę i ją zweryfikuj. Każdy kontakt dostaje pięć właściwości Giggal, takich jak Giggal email status i Giggal verified at. Używaj ich w filtrach i listach aktywnych (active lists).',
        'Dwie zasady HubSpot sprawiają, że warto to robić. W płatnych planach Marketing Hub płacisz za kontakty marketingowe (marketing contacts), więc ustawienie nieprawidłowych adresów jako kontaktów niemarketingowych (non-marketing) obniża koszty. Baza wiedzy HubSpot podaje też, że współczynnik twardych odbić na poziomie 5% w ciągu miesiąca może doprowadzić do zawieszenia wysyłki e-maili marketingowych.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Uruchom raport kontaktów lub leadów i wyeksportuj go jako CSV. Wgraj plik do Giggal.ai, a potem zaimportuj kolumnę z wynikiem z powrotem, na przykład kreatorem importu danych (Data Import Wizard). Utwórz widok listy, który ukrywa nieprawidłowe adresy.',
        'Aby sprawdzać nowe leady, gdy tylko się pojawią, połącz Salesforce z Giggal.ai przez Zapier lub n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho i inne systemy CRM',
      paras: [
        'Działa każdy CRM, który eksportuje CSV. Wyeksportuj dane, wgraj plik, pobierz wyniki jako CSV, Excel lub JSON i zaimportuj pole z wynikiem z powrotem.',
        'Do stałego sprawdzania nowych rekordów [integracja z Zapier](/integrations/zapier) łączy Giggal.ai z Pipedrive i wieloma innymi aplikacjami.',
      ],
    },
  ],

  servicesTitle: 'Usługi czyszczenia danych CRM czy oprogramowanie?',
  servicesParas: [
    'Dane w CRM możesz czyścić na dwa sposoby. Usługa lub firma zajmująca się czyszczeniem danych CRM wykonuje tę pracę za ciebie, zwykle jako płatny projekt. Oprogramowanie pozwala twojemu zespołowi zrobić to samodzielnie i powtarzać, kiedy tylko trzeba.',
    'Usługa ma sens przy jednorazowych porządkach, które wymagają wielu ręcznych decyzji, na przykład przy łączeniu dwóch CRM po fuzji firm. Oprogramowanie ma sens przy higienie, bo testy powtarzają się co miesiąc i przy każdej kampanii.',
    'Giggal.ai to oprogramowanie do części pracy związanej z adresami e-mail. Dla dużych baz, z setkami tysięcy lub milionami kontaktów, zobacz nasze plany [weryfikacji email dla firm](/enterprise). Obejmują ceny wolumenowe, wyższe limity API i pomoc w konfiguracji.',
  ],

  faqTitle: 'Czyszczenie danych CRM: pytania i odpowiedzi',
  faqs: [
    {
      q: 'Czym jest higiena CRM?',
      a: 'Higiena CRM to stały nawyk utrzymywania rekordów w CRM w dokładnym i kompletnym stanie. Obejmuje sprawdzanie adresów e-mail, scalanie duplikatów, poprawianie formatów i uzupełnianie kluczowych pól. To rutyna, którą powtarzasz, a nie jednorazowy projekt.',
    },
    {
      q: 'Czym różni się czyszczenie danych CRM od porządkowania danych CRM?',
      a: 'Oznaczają prawie to samo. Czyszczenie danych CRM to proces wyszukiwania i poprawiania złych rekordów. Porządkowanie danych CRM zwykle oznacza jeden projekt, w którym czyścisz całą bazę naraz. Higiena CRM to rutyna, która potem utrzymuje bazę w czystości.',
    },
    {
      q: 'Jak często czyścić dane w CRM?',
      a: 'Weryfikuj nowe rekordy, gdy trafiają do CRM, i sprawdzaj każdy segment, zanim na niego wyślesz. Potem weryfikuj całą bazę według stałego harmonogramu. Aktywnym zespołom sprzedaży B2B sugerujemy robić to co kwartał.',
    },
    {
      q: 'Czy czyszczenie danych CRM może obniżyć rachunek za HubSpot?',
      a: 'Może. W płatnych planach Marketing Hub HubSpot nalicza opłaty za kontakty marketingowe, czyli kontakty, do których wysyłasz e-maile marketingowe. HubSpot pozwala bezpłatnie przechowywać kontakty niemarketingowe, łącznie do 15 milionów kontaktów. Gdy ustawisz nieprawidłowe adresy jako niemarketingowe, przestajesz za nie płacić.',
    },
    {
      q: 'Czy Giggal.ai scala zduplikowane rekordy w CRM?',
      a: 'Nie. Giggal.ai weryfikuje adresy e-mail. Gdy wgrywasz plik, przed sprawdzeniem usuwa zduplikowane adresy e-mail w tym pliku. Zduplikowane rekordy kontaktów scalasz w swoim CRM, jego własnym narzędziem do duplikatów.',
    },
    {
      q: 'Czy Giggal.ai usuwa kontakty z naszego CRM?',
      a: 'Nie. Giggal.ai nigdy nie tworzy ani nie usuwa kontaktów. W HubSpot zapisuje wynik w pięciu właściwościach Giggal w każdym kontakcie. Ty decydujesz, co zrobić z każdym wynikiem.',
    },
    {
      q: 'Jak wyczyścić dane w Salesforce za pomocą Giggal.ai?',
      a: 'Wyeksportuj kontakty lub leady jako plik CSV i wgraj go do Giggal.ai. Potem zaimportuj kolumnę z wynikiem z powrotem do Salesforce, na przykład kreatorem importu danych, i filtruj według niej. Aby sprawdzać nowe leady, gdy tylko się pojawią, połącz Salesforce przez Zapier lub n8n.',
    },
    {
      q: 'Czy oferujecie usługi czyszczenia danych CRM dla dużych baz?',
      a: 'Giggal.ai to oprogramowanie, a czyszczenie przeprowadzasz samodzielnie. Dla baz z setkami tysięcy lub milionami kontaktów oferujemy ceny wolumenowe, wyższe limity i pomoc w przygotowaniu czyszczenia. Zapytaj o to na stronie weryfikacji email dla firm.',
    },
  ],

  ctaHeadline: 'Wyczyść jeden segment CRM za darmo',
  ctaSupporting: 'Wgraj eksport z HubSpot lub Salesforce i użyj 1000 darmowych kredytów. Bez karty.',
  ctaButton: 'Zacznij czyszczenie CRM',
}
