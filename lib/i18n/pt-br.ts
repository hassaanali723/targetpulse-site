// Brazilian Portuguese strings for the shared chrome and the two interactive
// components. One page set for Brazil and Portugal (plans/12 section 2.1):
// Brazilian spelling ("e-mail" with the hyphen, as the pages that rank in BR
// write it), register "você". Technical terms stay: catch-all, SMTP, MX, DNS,
// bounce.

export const SIGNUP_URL = 'https://emailverifier.giggal.ai/sign-up'
export const SIGNIN_URL = 'https://emailverifier.giggal.ai/sign-in'

export const nav = {
  // Same links, in the same order, as the English navbar (components/Navbar.tsx).
  links: [
    { name: 'Verificação catch-all', href: '/pt-br/verificacao-catch-all' },
    { name: 'Integrações', href: '/pt-br/integracoes' },
    { name: 'MCP', href: '/pt-br/mcp' },
    { name: 'Preços', href: '/pt-br/precos' },
    { name: 'Ganhe conosco', href: '/pt-br/programa-de-afiliados' },
  ],
  login: 'Entrar',
  signup: 'Cadastre-se grátis',
  menu: 'Abrir o menu',
  homeAria: 'Giggal.ai, página inicial',
}

export const footer = {
  blurb:
    'Verificação de e-mail que confere se cada caixa de e-mail existe para que suas campanhas cheguem a caixas de entrada reais, incluindo os domínios catch-all e accept-all que outras ferramentas pulam.',
  solutions: {
    heading: 'Soluções',
    links: [
      { name: 'Verificação catch-all', href: '/pt-br/verificacao-catch-all' },
      { name: 'Servidor MCP', href: '/pt-br/mcp' },
    ],
  },
  resources: {
    heading: 'Recursos',
    links: [
      { name: 'Blog', href: '/pt-br/blog' },
      { name: 'Como saber se um e-mail existe?', href: '/pt-br/verificacao-de-email/como-saber-se-um-email-existe' },
      { name: 'Glossário', href: '/pt-br/glossario' },
      { name: 'Comparativo de verificadores (em inglês)', href: '/alternatives' },
      { name: 'Alternativa ao ZeroBounce', href: '/pt-br/alternativa-ao-zerobounce' },
      { name: 'Alternativa ao NeverBounce', href: '/pt-br/alternativa-ao-neverbounce' },
      { name: 'Alternativa ao Hunter', href: '/pt-br/alternativa-ao-hunter' },
      { name: 'Alternativa ao Snov.io', href: '/pt-br/alternativa-ao-snovio' },
      { name: 'Documentação da API', href: '/pt-br/documentacao-api' },
    ],
  },
  freeTools: {
    heading: 'Ferramentas gratuitas',
    links: [
      { name: 'Verificação de e-mail grátis', href: '/pt-br/verificacao-de-email' },
      { name: 'Verificador de e-mail descartável', href: '/pt-br/verificador-de-e-mail-descartavel' },
      { name: 'Provedores de e-mail descartável', href: '/pt-br/provedores-de-e-mail-descartavel' },
      { name: 'Provedores de e-mail gratuito', href: '/pt-br/provedores-de-email-gratuitos' },
      { name: 'Extrator de e-mail', href: '/pt-br/extrator-de-email' },
      { name: 'Gerador DKIM', href: '/pt-br/gerador-dkim' },
      { name: 'Gerador DMARC', href: '/pt-br/gerador-dmarc' },
      { name: 'Consulta de registros MX', href: '/pt-br/mx-lookup' },
      { name: 'Registro SPF', href: '/pt-br/registro-spf' },
      { name: 'Endereços do Gmail com +', href: '/pt-br/enderecos-gmail-com-mais' },
      { name: 'Calculadora de taxa de rejeição', href: '/pt-br/calculadora-taxa-de-bounce' },
      { name: 'Permutador de e-mails', href: '/pt-br/permutador-de-emails' },
      { name: 'Gerador BIMI', href: '/pt-br/gerador-bimi' },
      { name: 'Verificador de palavras de spam', href: '/pt-br/verificador-de-palavras-de-spam' },
      { name: 'Assinatura de e-mail', href: '/pt-br/assinatura-de-email' },
    ],
  },
  product: {
    heading: 'Produto',
    // Same order as the English footer: the paid product only.
    links: [
      { name: 'Serviço de verificação de e-mail', href: '/pt-br' },
      { name: 'Validador de e-mail em massa', href: '/pt-br/validador-de-email-em-massa' },
      { name: 'Limpeza de listas de e-mail', href: '/pt-br/limpeza-de-lista-de-email' },
      { name: 'Integrações', href: '/pt-br/integracoes' },
      { name: 'API de verificação de e-mail', href: '/pt-br/api-de-verificacao-de-email' },
      { name: 'Preços', href: '/pt-br/precos' },
      { name: 'Empresas', href: '/pt-br/verificacao-de-email-empresarial' },
    ],
  },
  company: {
    heading: 'Empresa',
    links: [
      { name: 'Contato', href: '/pt-br/contato' },
      { name: 'Programa de afiliados', href: '/pt-br/programa-de-afiliados' },
    ],
  },
  legal: [
    { name: 'Termos de serviço', href: '/pt-br/termos' },
    { name: 'Privacidade', href: '/pt-br/privacidade' },
    { name: 'Reembolsos', href: '/pt-br/reembolsos' },
  ],
  legalHeading: 'Legal',
  rights: 'Todos os direitos reservados.',
  operatedBy: 'O Giggal.ai é operado pela TargetPulse Ltd, Londres, Reino Unido.',
  abuseReports: 'Denúncias de abuso:',
  language: 'Idioma',
}

export const announcement = {
  text: 'Caixas de entrada dedicadas do Google e do Outlook com',
  brand: 'PureMail',
  tail: ', US$ 2,90 por caixa ao mês.',
  dismiss: 'Fechar aviso',
}

export const cta = {
  headline: 'Verifique uma lista inteira e compare os resultados',
  offer: '1.000 créditos grátis, sem cartão.',
  button: 'Comece a verificar grátis',
  trust: ['Teste grátis', 'Os créditos não expiram', 'Reembolso dos Desconhecidos'],
}

export const consoleStrings = {
  header: 'Teste em tempo real',
  live: 'Teste ao vivo',
  actionLabel: 'Ação',
  actionTitle: 'Verificação da caixa',
  placeholder: 'Digite um e-mail para verificar...',
  ariaInput: 'E-mail a verificar',
  button: 'Verificar',
  buttonRunning: 'Verificando',
  diagnostics: 'Status das verificações',
  checks: {
    basic: 'Verificações básicas',
    dns: 'Busca dos servidores de e-mail',
    catchall: 'Verificação catch-all',
    mailbox: 'Verificação da caixa de e-mail',
  },
  idleTitle: 'Pronto para verificar',
  idleText: 'Digite um endereço corporativo ou pessoal para verificar se a caixa existe.',
  spawning: 'INICIANDO VERIFICAÇÕES...',
  initLog: '[INIT] Abrindo o socket seguro de verificação...',
  limitTitle: 'Limite de visitante atingido',
  limitText: 'Você já usou as 5 verificações grátis desta hora. Cadastre-se para receber 1.000 créditos grátis, sem cartão, e verificar a lista inteira.',
  limitButton: 'Receber 1.000 créditos grátis',
  errorTitle: 'Erro na verificação',
  errorFailed: 'A verificação não foi concluída. Tente de novo em alguns segundos.',
  errorUnreachable: 'O serviço de verificação não está respondendo.',
  invalidSyntax: 'Isso não é um endereço de e-mail válido.',
  isCatchAll: 'é um domínio catch-all',
  notCatchAll: 'não é um domínio catch-all',
  catchAllText: 'Aceita e-mail para qualquer endereço, então uma verificação básica não consegue dizer se esta caixa existe.',
  notCatchAllText: 'Aqui uma verificação padrão é confiável.',
  resultLabel: 'Resultado',
  verdictTitle: {
    deliverable: 'Válido',
    undeliverable: 'Inválido',
    risky: 'Arriscado',
    unknown: 'Desconhecido',
    catchall: 'Catch-all',
    error: 'Erro',
  },
  verdictLine: {
    deliverable: 'Esta caixa existe.',
    undeliverable: 'Esta caixa não existe.',
    risky: 'O servidor aceita e-mail, mas não conseguimos confirmar esta caixa por completo.',
    unknown: 'Não conseguimos confirmar esta caixa.',
    catchall: 'Não conseguimos confirmar esta caixa.',
    error: '',
  },
}

export const pricing = {
  payg: 'Pague pelo uso (compra única)',
  subscription: 'Assinatura mensal',
  save: 'Economize 25 %',
  yearly: 'Assinatura anual',
  saveYearly: 'Economize 40 %',
  billedYearly: '{total} cobrados por ano',
  colVolume: 'Créditos',
  colRate: 'Preço por crédito',
  colSave: 'Economia',
  colTotal: 'Preço total',
  credits: 'créditos',
  popular: 'Mais escolhido',
  perCredit: '/ crédito',
  oneTime: 'compra única',
  perMonth: '/mês',
  saveBadge: 'Economize {pct} %',
  buy: 'Comprar',
  subscribe: 'Assinar',
  noDiscount: 'Sem desconto',
  mobVolume: 'Créditos',
  mobRate: 'Preço',
  mobSave: 'Economia',
  mobPrice: 'Total',
  numberLocale: 'pt-BR',
  currencySuffix: false,
  currencyPrefix: 'US$ ',
  formula: '1 verificação de e-mail',
  formulaNote: '(verificação catch-all/accept-all incluída)',
  formulaCredit: '1 crédito',
  customTitle: 'Precisa de um volume sob medida?',
  customText: 'Oferecemos planos personalizados e pools de IP dedicados para quem verifica grandes volumes.',
  customButton: 'Fale com a gente',
}

export const notFound = {
  kicker: '404',
  title: 'Esta página não existe',
  text: 'O endereço pode estar errado ou a página foi movida. O verificador de e-mail grátis e os preços estão a um clique.',
  primary: 'Verificar e-mail grátis',
  secondary: 'Voltar ao início',
}

export const legal = {
  updated: 'Última atualização',
  notice: 'Esta é uma tradução de cortesia. Em caso de divergência, prevalece a',
  noticeLink: 'versão em inglês',
  noticeTail: ', que é a única juridicamente vinculante.',
  breadcrumbHome: 'Início',
}

/** Brazilian number formatting: 10.000 and US$ 9,90 (currency stays USD). */
export function ptBrNumber(n: number, decimals = 0): string {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
export function ptBrUsd(n: number, decimals = 2): string {
  return `US$ ${ptBrNumber(n, decimals)}`
}

/** 2026-09-13 -> "13 de setembro de 2026" */
export function formatDatePtBr(iso: string): string {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  if (!y || !m || !d) return iso
  return `${d} de ${months[m - 1]} de ${y}`
}
