import type { EnterpriseStrings } from './types'

// Brazilian Portuguese. Translated from en.ts, which is the binding source.
export const ptBr: EnterpriseStrings = {
  metaTitle: 'Verificação de e-mail empresarial para alto volume | Giggal.ai',
  description:
    'Verificação de e-mail empresarial para agências, provedores de dados e times de vendas. Válido ou inválido em endereços catch-all e SEG, com preço por volume.',
  ogTitle: 'Verificação de e-mail empresarial para alto volume | Giggal.ai',
  ogAlt: 'Verificação de e-mail empresarial da Giggal.ai',
  crumb: 'Empresas',

  h1Lead: 'Verificação de e-mail empresarial para',
  h1Highlight: 'listas de alto volume',
  heroIntro:
    'A Giggal.ai verifica grandes listas B2B para agências, provedores de dados, plataformas SaaS e times de vendas. A maioria dos verificadores marca os endereços catch-all como arriscados e os endereços atrás de um gateway de e-mail seguro como desconhecidos. A Giggal devolve válido ou inválido para os dois, ao custo de 1 crédito por endereço.',
  ctaQuote: 'Pedir um orçamento por volume',
  ctaFree: 'Teste 1.000 e-mails grátis',
  heroChecks: [
    '98,5 % de precisão em listas corporativas',
    '15 gateways de e-mail seguros detectados',
    '1 crédito por endereço, catch-all incluído',
    'Os créditos nunca expiram',
  ],

  teamsTitle: 'Quem usa verificação de e-mail em alto volume',
  teamsIntro: 'Os planos por volume da Giggal.ai são feitos para quatro tipos de times. Cada um verifica listas grandes em intervalos regulares.',
  teams: [
    {
      title: 'Agências de geração de leads e de cold email',
      body: 'Você limpa listas de muitos clientes toda semana. Verifique a lista de cada cliente antes que ela chegue a um domínio de envio, para que uma lista ruim não prejudique esse domínio. Os créditos nunca expiram, então um mês com pouco trabalho não custa nada.',
    },
    {
      title: 'Provedores de dados B2B e bases de leads',
      body: 'Seus clientes julgam os seus dados pela taxa de bounce. Verifique os registros antes de vender ou atualizar esses dados. A API aceita jobs em lote de até 50.000 endereços cada.',
    },
    {
      title: 'Plataformas SaaS',
      body: 'Verifique endereços no cadastro ou dentro do seu próprio produto com a API REST. Cada chamada devolve um status, uma pontuação de 0 a 100 e indicadores da caixa de e-mail em uma única resposta JSON.',
    },
    {
      title: 'Times de vendas e marketing com CRMs grandes',
      body: 'Mantenha os dados de uma grande base de contatos corretos. Verifique os contatos do HubSpot diretamente, ou conecte o Salesforce e outras ferramentas pelo Zapier ou pelo n8n.',
    },
  ],

  whyTitle: 'Por que os resultados de catch-all e SEG importam em alto volume',
  whyParas: [
    'Um verificador comum pergunta ao servidor de e-mail do destinatário se uma caixa existe. Um domínio catch-all responde sim para qualquer endereço, real ou falso. Um gateway de e-mail seguro, como Proofpoint, Mimecast ou Barracuda, aceita todos os endereços logo na entrada e filtra as mensagens depois.',
    'Por isso, a maioria dos verificadores marca os endereços catch-all como arriscados ou accept-all, e marca os endereços atrás de um gateway como desconhecidos. Em uma lista B2B, muitas vezes esses são endereços de empresas, os contatos que os times de vendas mais querem.',
    'Com uma lista pequena, você pode verificar esses contatos à mão. Com um milhão de contatos, você tem duas opções ruins. Pode enviar para eles e arriscar hard bounces, ou apagá-los e perder compradores reais.',
    'A Giggal.ai também verifica esses endereços e devolve válido ou inválido. Veja como isso funciona na [verificação catch-all](/catch-all-verification) e nos [endereços atrás de gateways de e-mail seguros](/seg-email-verification).',
  ],

  pricingTitle: 'Preços da verificação de e-mail empresarial por volume',
  pricingIntro:
    'Estes preços vêm da nossa tabela pública de preços. As assinaturas mensais têm {monthlyPct} % de desconto sobre o preço do pacote. As assinaturas anuais têm {yearlyPct} % de desconto, com os créditos dos 12 meses adicionados de uma vez.',
  pricingCols: ['Créditos por mês', 'Pacote de compra única', 'Assinatura mensal', 'Assinatura anual, por mês', 'Custo por 1.000 e-mails na assinatura anual'],
  customRowLabel: 'Mais de 1.000.000',
  customRowText: 'Plano personalizado.',
  customRowLink: 'Pedir um orçamento por volume',
  pricingNote: 'Preços em dólares americanos. Todos os planos incluem a verificação catch-all e SEG. Veja todos os pacotes na [página de preços](/pricing).',

  includedTitle: 'O que as contas de alto volume recebem',
  includedIntro: 'Todos os recursos funcionam em todos os planos. As contas grandes também recebem volume personalizado, limites maiores e um pool de IPs dedicado.',
  included: [
    {
      title: 'Volume de créditos personalizado',
      body: 'Planos acima da tabela pública de preços, dimensionados para o seu volume mensal. Informe o volume e nós enviamos um orçamento.',
    },
    {
      title: 'Pool de IPs de verificação dedicado',
      body: 'As contas de alto volume podem ter um pool separado de endereços IP de verificação, configurado sob pedido.',
    },
    {
      title: 'Limites maiores na API',
      body: 'Uma chave de API padrão permite 300 requisições a cada 15 minutos. Para contas de alto volume, aumentamos esse limite na sua conta de acordo com o seu tráfego.',
    },
    {
      title: 'Integrações',
      body: 'Uma integração direta com o HubSpot, Zapier, n8n e um servidor MCP para Claude, ChatGPT, Cursor e VS Code.',
    },
    {
      title: 'Os créditos nunca expiram',
      body: 'Os créditos ficam na sua conta até você usá-los, em todos os planos. Compre uma vez e use os créditos ao longo de meses ou anos.',
    },
    {
      title: 'Mais arquivos em massa ao mesmo tempo',
      body: 'Uma conta padrão pode colocar 2 arquivos em massa na fila ao mesmo tempo no app. As contas de alto volume podem processar mais arquivos em paralelo. Cada arquivo comporta até 50.000 endereços.',
    },
  ],
  apiNote: 'Vai integrar a verificação ao seu próprio produto? Leia a página da [API de verificação de e-mail](/email-verification-api).',

  stepsTitle: 'Como verificar uma lista de e-mail grande com a Giggal.ai',
  steps: [
    {
      title: 'Teste com os seus próprios dados',
      body: 'Crie uma conta e receba 1.000 créditos grátis, sem cartão. Verifique uma amostra da sua lista real, incluindo os contatos catch-all.',
    },
    {
      title: 'Envie ou conecte',
      body: 'Envie arquivos CSV ou Excel, mande jobs em lote pela API ou verifique contatos dentro do HubSpot.',
    },
    {
      title: 'Leia os resultados',
      body: 'Cada linha recebe um resultado válido ou inválido, além de indicadores para endereços catch-all, descartáveis, de função e de webmail gratuito.',
    },
    {
      title: 'Exporte ou sincronize',
      body: 'Baixe em CSV, Excel ou JSON, ou leia os resultados nas propriedades de contato da Giggal no HubSpot.',
    },
  ],

  dataTitle: 'Como tratamos os seus dados',
  dataIntro: 'Compradores grandes costumam perguntar como suas listas são tratadas antes de assinar o contrato. Veja o que vale hoje para todas as contas.',
  dataItems: [
    'A Giggal.ai é operada pela TargetPulse Ltd. Nossa política de privacidade define a base legal do tratamento de dados segundo o GDPR.',
    'Os dados são criptografados em trânsito e em repouso.',
    'Os pagamentos com cartão passam pelo Stripe. Não guardamos os dados do cartão.',
    'Guardamos dados pessoais apenas pelo tempo que as finalidades da política de privacidade exigem. Depois, nós os apagamos ou anonimizamos.',
    'Se o seu time de segurança tiver um questionário, envie o questionário junto com o formulário de orçamento abaixo.',
  ],
  dataNote: 'Todos os detalhes estão na [política de privacidade](/privacy-policy).',

  quoteTitle: 'Peça um orçamento para o seu volume de e-mails',
  quoteIntro: 'Conte quantos e-mails você verifica por mês e como você trabalha. Respondemos por e-mail com um plano e um preço.',
  quoteItems: [
    'Preço personalizado acima de 1 milhão de créditos por mês',
    'Limites maiores na API e mais arquivos em massa ao mesmo tempo',
    'Pool de IPs de verificação dedicado, sob pedido',
    'Uma configuração para arquivos em massa, para a API ou para o HubSpot',
    'Respostas para o seu time de segurança',
  ],

  faqTitle: 'Perguntas sobre verificação de e-mail empresarial',
  faqs: [
    {
      q: 'O que é verificação de e-mail empresarial?',
      a: 'É a verificação de e-mail para volumes grandes e regulares, muitas vezes centenas de milhares ou milhões de endereços por mês. Ela costuma incluir preço personalizado, acesso à API em escala e um contato direto no fornecedor.',
    },
    {
      q: 'Quanto custa a verificação de e-mail em alto volume na Giggal.ai?',
      a: 'Um pacote de 1.000.000 de créditos custa {pay} em uma compra única. Na assinatura anual, o mesmo volume mensal custa {yearMonthly} por mês, ou seja, {perThousand} por 1.000 e-mails. Acima de 1 milhão de créditos por mês, enviamos um orçamento personalizado.',
    },
    {
      q: 'Endereços catch-all e protegidos por SEG custam mais?',
      a: 'Não. No app e nas verificações individuais pela API, cada endereço custa 1 crédito, incluindo endereços catch-all, accept-all e protegidos por SEG. Nos jobs em lote da API, os endereços catch-all são verificados em um segundo job, por 1 crédito para cada endereço catch-all.',
    },
    {
      q: 'Podemos verificar listas grandes pela API?',
      a: 'Sim. A API REST aceita jobs em lote de até 50.000 endereços cada. Você envia um job com uma chamada e consulta o status até ele terminar. Verificações individuais em tempo real também estão disponíveis.',
    },
    {
      q: 'Quais são os limites de requisição da API?',
      a: 'Uma chave de API padrão permite 300 requisições a cada 15 minutos. Ela também pode criar 30 jobs em lote e fazer 600 consultas de status de job a cada 15 minutos. Cada job em lote comporta até 50.000 endereços. Para contas de alto volume, aumentamos o limite de requisições da conta de acordo com o seu tráfego.',
    },
    {
      q: 'Quantos arquivos em massa podemos enviar ao mesmo tempo?',
      a: 'Uma conta padrão pode colocar 2 arquivos em massa na fila ao mesmo tempo no app, com até 50.000 endereços em cada arquivo. As contas de alto volume podem processar mais arquivos ao mesmo tempo. Os jobs em lote enviados pela API têm um limite próprio de 30 jobs a cada 15 minutos.',
    },
    {
      q: 'Os créditos expiram?',
      a: 'Não. Os créditos ficam na sua conta até você usá-los, nos pacotes de compra única, nas assinaturas mensais e nas assinaturas anuais.',
    },
    {
      q: 'Podemos testar a Giggal.ai antes de comprar um plano por volume?',
      a: 'Sim. Toda conta nova recebe 1.000 créditos grátis, sem cartão, e eles funcionam em arquivos em massa. Use os créditos em uma amostra da sua própria lista.',
    },
    {
      q: 'Vocês oferecem um pool de IPs de verificação dedicado?',
      a: 'Sim, para contas de alto volume, sob pedido. Mencione isso no formulário de orçamento e nós o incluímos no seu plano.',
    },
  ],

  ctaHeadline: 'Teste a Giggal.ai primeiro na sua própria lista',
  ctaSupporting: '1.000 créditos grátis, sem cartão. Eles funcionam em arquivos em massa.',
  ctaButton: 'Comece com 1.000 créditos grátis',

  form: {
    name: 'Nome *',
    email: 'E-mail corporativo *',
    company: 'Empresa *',
    volume: 'Volume mensal *',
    volumeChoose: 'Escolha uma faixa',
    volumes: [
      'Menos de 100.000 e-mails por mês',
      'De 100.000 a 500.000 e-mails por mês',
      'De 500.000 a 1 milhão de e-mails por mês',
      'De 1 milhão a 5 milhões de e-mails por mês',
      'Mais de 5 milhões de e-mails por mês',
    ],
    team: 'Seu time *',
    teamChoose: 'Escolha uma opção',
    teams: [
      'Agência de geração de leads ou de cold email',
      'Provedor de dados B2B ou base de leads',
      'Plataforma SaaS (verificação no cadastro ou verificação integrada)',
      'Time de vendas ou de marketing',
      'Outro',
    ],
    verifier: 'Verificador de e-mail atual',
    verifierPlaceholder: 'Por exemplo, nenhum ou outra ferramenta',
    tools: 'CRM ou ferramenta de envio',
    toolsPlaceholder: 'Por exemplo, HubSpot ou Salesforce',
    notes: 'Do que você precisa?',
    notesPlaceholder: 'Limites maiores na API, mais arquivos em massa ao mesmo tempo, um pool de IPs dedicado, cobrança anual',
    submit: 'Pedir orçamento',
    sending: 'Enviando',
    error: 'O formulário não foi enviado. Tente de novo ou use a página de contato.',
    sentTitle: 'Obrigado, recebemos o seu pedido',
    sentBody: 'Vamos responder por e-mail com um plano para o seu volume. Você já pode começar a testar com 1.000 créditos grátis.',
  },
}
