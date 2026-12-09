import type { CrmCleaningStrings } from './types'

// Brazilian Portuguese. Translated from en.ts, which is the binding source.
export const ptBr: CrmCleaningStrings = {
  metaTitle: 'Limpeza de dados do CRM: guia de higiene do CRM | Giggal.ai',
  description:
    'Limpeza de dados do CRM em 7 passos: ache registros ruins, verifique cada e-mail, mantenha os catch-all e agende a higiene do CRM no HubSpot, Salesforce ou CSV.',
  ogTitle: 'Limpeza de dados do CRM: guia de higiene do CRM',
  ogAlt: 'Limpeza de dados e higiene do CRM com a Giggal.ai',
  crumb: 'Limpeza de dados do CRM',

  softwareName: 'Giggal.ai Limpeza de dados do CRM',
  softwareSubCategory: 'Limpeza de dados do CRM e verificação de e-mail',
  softwareDescription:
    'Verifique cada endereço de e-mail do seu CRM. Limpe os contatos do HubSpot diretamente, ou os do Salesforce e de outros CRMs por CSV, Zapier ou n8n. Os endereços catch-all recebem um resultado válido ou inválido.',
  softwareFeatures: [
    'Integração direta com o HubSpot, que grava os resultados em cinco propriedades de contato',
    'Envio de CSV e Excel para exportações do Salesforce, do Pipedrive e de outros CRMs',
    'Resultados válidos ou inválidos em endereços catch-all e protegidos por SEG',
    'Indicadores para endereços descartáveis, de função e de webmail gratuito',
    'Zapier, n8n e API REST para verificar registros novos',
    '1.000 créditos grátis, sem cartão',
  ],

  h1Lead: 'Limpeza de dados do CRM e',
  h1Highlight: 'higiene do CRM',
  heroIntro:
    'Limpeza de dados do CRM é encontrar e corrigir os registros ruins do seu CRM: endereços de e-mail mortos, duplicados, formatos desorganizados e campos vazios. Este guia mostra a limpeza completa, passo a passo. A Giggal.ai cuida da parte do e-mail: ela verifica cada endereço no HubSpot, no Salesforce ou em um arquivo CSV, incluindo os contatos catch-all.',
  ctaPrimary: 'Limpe uma exportação do CRM grátis',
  ctaSteps: 'Ver os 7 passos',
  heroChecks: [
    'Integração direta com o HubSpot',
    'Salesforce por CSV, Zapier ou n8n',
    'Contatos catch-all recebem válido ou inválido',
    '1.000 créditos grátis, sem cartão',
  ],

  defTitle: 'O que é limpeza de dados do CRM?',
  defParas: [
    'Limpeza de dados do CRM é o processo de encontrar os registros do seu CRM que estão errados, desatualizados, duplicados ou incompletos, e depois corrigir ou remover esses registros. Você também vai ver os nomes higienização do CRM, higienização de dados do CRM ou limpeza geral do CRM.',
    'Uma limpeza geral do CRM costuma ser um projeto único, como limpar a base antes de uma migração ou de uma grande campanha. A higiene do CRM é a rotina depois disso. Ela impede a entrada de novos dados ruins e verifica os registros antigos em datas definidas.',
    'Limpeza não é o mesmo que enriquecimento de dados. A limpeza corrige ou remove dados ruins. O enriquecimento adiciona dados que faltam, como o cargo ou o tamanho da empresa. A maioria dos times precisa dos dois, nesta ordem: primeiro limpar, depois enriquecer os registros que vale a pena manter.',
    'Os dados do CRM ficam ruins sozinhos. As pessoas mudam de emprego, as empresas fecham ou mudam de marca, e os formulários recebem erros de digitação. Um registro que estava correto no ano passado pode dar bounce hoje, mesmo que ninguém tenha mexido nele.',
  ],

  badTitle: 'Os 6 tipos de dados ruins no CRM',
  badIntro: 'Cada um precisa de uma correção diferente. A Giggal.ai cuida dos três problemas de e-mail. Os outros três são corrigidos dentro do seu CRM.',
  badBadgeGiggal: 'A Giggal verifica isto',
  badBadgeCrm: 'Corrija no seu CRM',
  bad: [
    {
      title: 'Endereços de e-mail inválidos',
      body: 'Erros de digitação, endereços inventados e domínios sem servidor de e-mail. Todo envio para eles é um hard bounce.',
      fix: 'A verificação de e-mail encontra esses endereços.',
    },
    {
      title: 'Contatos que saíram da empresa',
      body: 'Quando uma pessoa sai, a empresa costuma fechar a caixa dela. O registro parece normal no seu CRM, mas agora o endereço dá bounce.',
      fix: 'A verificação de e-mail encontra caixas fechadas.',
    },
    {
      title: 'Contatos catch-all e atrás de gateways sem status claro',
      body: 'A maioria dos verificadores marca os endereços catch-all como arriscados ou accept-all, e os endereços atrás de um gateway de e-mail seguro como desconhecidos. Aí os times precisam adivinhar.',
      fix: 'A Giggal devolve válido ou inválido para os dois.',
    },
    {
      title: 'Registros duplicados',
      body: 'A mesma pessoa salva duas vezes, muitas vezes por um formulário e por uma importação de lista. Os duplicados dividem o histórico de atividades e aumentam a contagem de contatos.',
      fix: 'Mescle os duplicados com a ferramenta de duplicados do seu CRM.',
    },
    {
      title: 'Formatos inconsistentes',
      body: 'Um mesmo país escrito de três jeitos, telefones com e sem código, cargos em texto livre. Filtros e relatórios deixam registros de fora.',
      fix: 'Crie listas de opções e corrija os valores no seu CRM.',
    },
    {
      title: 'Campos em branco',
      body: 'Sem empresa, sem cargo ou sem etapa do ciclo de vida. Esses registros não podem ser encaminhados, pontuados nem segmentados.',
      fix: 'Torne os campos principais obrigatórios ou enriqueça os dados.',
    },
  ],

  stepsTitle: 'Como limpar os dados do CRM em 7 passos',
  stepsIntro:
    'A ordem importa. Mescle os duplicados antes de verificar, para não pagar duas vezes pela verificação do mesmo endereço. Verifique antes de enriquecer, para não pagar para enriquecer contatos mortos.',
  steps: [
    {
      title: '1. Exporte um backup',
      body: 'Exporte todos os contatos, leads e contas antes de mudar qualquer coisa. Se uma mesclagem ou uma importação der errado, você pode restaurar os valores antigos.',
    },
    {
      title: '2. Escreva suas regras',
      body: 'Decida o que conta como duplicado, quais campos todo registro precisa ter e o que acontece com os endereços inválidos. Escreva isso em um documento curto, para que vendas, marketing e operações sigam as mesmas regras.',
    },
    {
      title: '3. Mescle os registros duplicados',
      body: 'Use a ferramenta de duplicados que já vem no seu CRM. O HubSpot tem uma ferramenta de gerenciamento de duplicados (duplicate management tool), e o Salesforce usa regras de correspondência (matching rules) e regras de duplicidade (duplicate rules). Mantenha o registro com mais histórico de atividades.',
    },
    {
      title: '4. Corrija os formatos',
      body: 'Escolha um formato para países, estados, telefones e nomes de empresas. Transforme campos de texto livre em listas de opções sempre que puder, para que os registros novos sigam o formato.',
    },
    {
      title: '5. Verifique cada endereço de e-mail',
      body: 'Este é o passo que protege o seu domínio de envio. No HubSpot, conecte a [integração da Giggal.ai com o HubSpot](/integrations/hubspot), escolha uma lista e verifique. O resultado é gravado em cinco propriedades da Giggal em cada contato. Para Salesforce, Pipedrive ou qualquer outro CRM, exporte um arquivo CSV e envie para o [validador de e-mail em massa](/bulk-email-verifier). Cada arquivo pode ter até 50.000 endereços.',
    },
    {
      title: '6. Aja de acordo com os resultados',
      body: 'Suprima os endereços inválidos ou defina esses contatos como contatos que não são de marketing (non-marketing). Não apague um registro que tenha negócios, ligações ou notas. Mantenha os contatos catch-all que foram verificados como válidos. A tabela abaixo mostra o que fazer com cada resultado.',
    },
    {
      title: '7. Impeça a entrada de novos dados ruins',
      body: 'Verifique cada endereço novo quando ele entra no CRM. Conecte seus formulários e importações de listas à [API de verificação de e-mail](/email-verification-api), ou use o Zapier ou o n8n se você não programa. Depois, siga a rotina mais abaixo nesta página.',
    },
  ],

  resultsTitle: 'O que fazer no CRM com cada resultado de e-mail',
  resultsIntro: 'A Giggal.ai dá a cada endereço um resultado válido ou inválido, além de indicadores do tipo de endereço.',
  resultsCols: ['Resultado', 'O que significa', 'O que fazer no CRM'],
  resultRows: [
    ['Válido', 'A caixa existe e aceita mensagens.', 'Mantenha o contato. É seguro enviar e-mail para ele.'],
    ['Inválido', 'A caixa ou o domínio não existe.', 'Pare de enviar e-mail para ele. Suprima o endereço ou marque o contato como um contato que não é de marketing. Mantenha o registro se ele tiver histórico de negócios.'],
    ['Catch-all, verificado como válido', 'O domínio aceita todas as mensagens, e a Giggal confirmou que esta caixa existe.', 'Mantenha. A maioria das ferramentas teria marcado como arriscado.'],
    ['Catch-all, verificado como inválido', 'O domínio aceita todas as mensagens, mas esta caixa não existe.', 'Trate como inválido.'],
    ['Descartável', 'Um serviço de caixa temporária. O endereço vai parar de funcionar em breve.', 'Não use para o acompanhamento de vendas. Peça um e-mail corporativo.'],
    ['De função', 'Uma caixa compartilhada como info@ ou sales@, não uma pessoa.', 'Mantenha para suporte ou cobrança. Deixe de fora das sequências de vendas individuais.'],
    ['Webmail gratuito', 'Um endereço pessoal do Gmail, Outlook ou Yahoo.', 'Mantenha, mas marque como pessoal se você vende para empresas.'],
  ],
  resultsNote: 'Por que os contatos catch-all são difíceis para outras ferramentas: [a verificação catch-all explicada](/catch-all-verification).',

  scheduleTitle: 'Uma rotina de higiene do CRM que você pode seguir',
  scheduleIntro: 'Uma limpeza única não dura. Estas seis tarefas mantêm o CRM limpo depois dela.',
  scheduleCols: ['Tarefa', 'Frequência', 'Ferramenta'],
  scheduleRows: [
    ['Verificar cada lead novo quando ele entra no CRM', 'Cada registro novo', 'API da Giggal, Zapier ou n8n nos seus formulários e importações'],
    ['Verificar um segmento antes de enviar e-mail para ele', 'Antes de cada campanha ou sequência', 'Integração com o HubSpot ou envio de CSV'],
    ['Verificar a base inteira', 'A cada trimestre (nossa sugestão)', 'Integração com o HubSpot ou envio de CSV'],
    ['Mesclar registros duplicados', 'Todo mês', 'A ferramenta de duplicados do seu CRM'],
    ['Revisar registros sem campos principais', 'Todo mês', 'Um relatório ou uma visualização salva no CRM'],
    ['Suprimir os endereços que deram hard bounce', 'Depois de cada envio', 'Seu CRM ou sua plataforma de e-mail'],
  ],

  crmsTitle: 'Limpeza de dados do CRM no HubSpot, no Salesforce e em outros CRMs',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Conecte a Giggal.ai uma vez, escolha Todos os contatos ou uma lista e verifique. Cada contato recebe cinco propriedades da Giggal, como Giggal email status e Giggal verified at. Use essas propriedades em filtros e em listas ativas.',
        'Duas regras do HubSpot fazem isso valer a pena. Nos planos pagos do Marketing Hub, você paga pelos contatos de marketing, então definir os endereços inválidos como contatos que não são de marketing economiza dinheiro. A base de conhecimento do HubSpot também diz que uma taxa de hard bounce de 5 % em um mês pode levar à suspensão dos e-mails de marketing.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Gere um relatório de contatos ou leads e exporte como CSV. Envie o arquivo para a Giggal.ai e depois importe de volta a coluna de resultado, por exemplo com o Assistente de importação de dados (Data Import Wizard). Crie uma visualização de lista que esconda os endereços inválidos.',
        'Para verificar os leads novos assim que eles chegam, conecte o Salesforce à Giggal.ai pelo Zapier ou pelo n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho e outros CRMs',
      paras: [
        'Qualquer CRM que exporta CSV funciona. Exporte, envie, baixe os resultados em CSV, Excel ou JSON e importe de volta o campo de resultado.',
        'Para verificações contínuas, a [integração com o Zapier](/integrations/zapier) conecta a Giggal.ai ao Pipedrive e a muitos outros apps.',
      ],
    },
  ],

  servicesTitle: 'Serviços ou software de limpeza de dados do CRM?',
  servicesParas: [
    'Você pode limpar os dados do CRM de duas formas. Um serviço ou uma empresa de limpeza de dados do CRM faz o trabalho por você, normalmente como um projeto pago. Um software permite que o seu próprio time faça o trabalho e repita sempre que precisar.',
    'Um serviço faz sentido para uma limpeza única que exige muitas decisões manuais, como juntar dois CRMs depois de uma fusão de empresas. Um software faz sentido para a higiene, porque as verificações se repetem todo mês e a cada campanha.',
    'A Giggal.ai é um software para a parte de e-mail do trabalho. Para bases grandes, com centenas de milhares ou milhões de contatos, veja nossos planos de [verificação de e-mail empresarial](/enterprise). Eles incluem preço por volume, limites maiores na API e ajuda com a configuração.',
  ],

  faqTitle: 'Perguntas sobre limpeza de dados do CRM',
  faqs: [
    {
      q: 'O que é higiene do CRM?',
      a: 'Higiene do CRM é o hábito contínuo de manter os registros do CRM corretos e completos. Ela inclui verificar endereços de e-mail, mesclar duplicados, corrigir formatos e preencher os campos principais. É uma rotina que você repete, não um projeto único.',
    },
    {
      q: 'Qual é a diferença entre limpeza de dados do CRM e limpeza geral do CRM?',
      a: 'Elas significam quase a mesma coisa. A limpeza de dados do CRM é o processo de encontrar e corrigir registros ruins. Uma limpeza geral do CRM costuma ser um projeto para limpar a base inteira de uma vez. A higiene do CRM é a rotina que mantém a base limpa depois disso.',
    },
    {
      q: 'Com que frequência devemos limpar os dados do CRM?',
      a: 'Verifique os registros novos quando eles entram no CRM e verifique cada segmento antes de enviar e-mail para ele. Depois, verifique a base inteira em intervalos regulares. Sugerimos a cada trimestre para um time de vendas B2B ativo.',
    },
    {
      q: 'A limpeza de dados do CRM pode reduzir a nossa fatura do HubSpot?',
      a: 'Pode. Nos planos pagos do Marketing Hub, o HubSpot cobra pelos contatos de marketing, os contatos para os quais você envia e-mail de marketing. O HubSpot permite guardar contatos que não são de marketing de graça, até 15 milhões de contatos no total. Quando você define os endereços inválidos como contatos que não são de marketing, deixa de pagar por eles.',
    },
    {
      q: 'A Giggal.ai mescla registros duplicados do CRM?',
      a: 'Não. A Giggal.ai verifica endereços de e-mail. Quando você envia um arquivo, ela remove os endereços de e-mail duplicados dentro desse arquivo antes da verificação. A mesclagem de registros de contato duplicados acontece no seu CRM, com a ferramenta de duplicados dele.',
    },
    {
      q: 'A Giggal.ai apaga contatos do nosso CRM?',
      a: 'Não. A Giggal.ai nunca cria nem apaga contatos. No HubSpot, ela grava o resultado em cinco propriedades da Giggal em cada contato. Você decide o que fazer com cada resultado.',
    },
    {
      q: 'Como limpamos os dados do Salesforce com a Giggal.ai?',
      a: 'Exporte seus contatos ou leads como um arquivo CSV e envie para a Giggal.ai. Depois, importe a coluna de resultado de volta no Salesforce, por exemplo com o Assistente de importação de dados, e filtre por ela. Para verificar os leads novos assim que eles chegam, conecte o Salesforce pelo Zapier ou pelo n8n.',
    },
    {
      q: 'Vocês oferecem serviços de limpeza de dados do CRM para bases grandes?',
      a: 'A Giggal.ai é um software, e você mesmo faz a limpeza. Para bases com centenas de milhares ou milhões de contatos, oferecemos preço por volume, limites maiores e ajuda para configurar a limpeza. Peça na página de planos para empresas.',
    },
  ],

  ctaHeadline: 'Limpe um segmento do CRM grátis',
  ctaSupporting: 'Envie uma exportação do HubSpot ou do Salesforce com 1.000 créditos grátis. Sem cartão.',
  ctaButton: 'Comece a limpeza do seu CRM',
}
