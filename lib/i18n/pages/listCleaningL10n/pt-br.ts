import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Brazilian Portuguese additions to the email list cleaning page (December 2026 update).
// Merged over the pt-br block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the pt-br block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Serviço de verificação de lista de e-mail para listas grandes',
  largeParas: [
    'Cada arquivo que você envia pode ter até 50.000 endereços. Uma conta padrão pode colocar 2 arquivos na fila ao mesmo tempo, então uma lista de 500.000 contatos entra como 10 arquivos. Os resultados voltam por arquivo, e você pode baixar cada um em CSV, Excel ou JSON.',
    'Para listas que mudam todo dia, use a API em vez de arquivos. Um job em lote comporta até 50.000 endereços, e uma chave de API padrão pode iniciar 30 jobs em lote a cada 15 minutos.',
    'Em alto volume, o preço por endereço cai. Um pacote de 1.000.000 de créditos custa US$ 680. Na assinatura anual, o mesmo volume mensal custa US$ 408 por mês, ou seja, cerca de US$ 0,41 por 1.000 e-mails.',
    'Você limpa mais de 1 milhão de e-mails por mês ou tem uma agência ou um negócio de dados? Nossos planos de [verificação de e-mail empresarial](/enterprise) acrescentam preço personalizado por volume, limites maiores na API, mais arquivos ao mesmo tempo e um pool de IPs de verificação dedicado.',
  ],

  chooseTitle: 'Como escolher o melhor serviço de limpeza de lista de e-mail',
  chooseIntro:
    'Todo serviço de limpeza de lista de e-mail diz ter alta precisão. Estas sete verificações mostram as diferenças reais. Teste dois ou três serviços na mesma amostra da sua própria lista antes de comprar.',
  chooseCols: ['O que verificar', 'Por que isso importa', 'Giggal.ai'],
  chooseRows: [
    ['Resultados de catch-all', 'Em listas B2B, muitos endereços ficam em domínios catch-all. Um serviço que marca esses endereços como arriscados obriga você a adivinhar.', 'Válido ou inválido em todo endereço catch-all'],
    ['Resultados de gateways de e-mail seguros', 'Proofpoint, Mimecast e gateways parecidos escondem a caixa. Muitos serviços devolvem desconhecido para esses endereços.', 'Válido ou inválido, com 15 gateways detectados'],
    ['Preço por endereço no seu volume', 'Compare o custo do tamanho real da sua lista, não do menor pacote.', 'De US$ 0,0017 até US$ 0,0007 por crédito'],
    ['Custo extra para endereços difíceis', 'Alguns serviços cobram mais créditos pelas verificações catch-all.', '1 crédito para cada endereço'],
    ['Validade dos créditos', 'Créditos que expiram obrigam você a comprar de novo para a próxima lista.', 'Os créditos nunca expiram'],
    ['Tamanho e formato dos arquivos', 'Listas grandes precisam de arquivos grandes ou de uma API.', 'CSV ou Excel com até 50.000 por arquivo, além de uma API'],
    ['Teste grátis', 'Você deve testar com os seus próprios dados antes de pagar.', '1.000 créditos grátis, sem cartão'],
  ],

  removesRows: [
    {
      result: 'Inválido',
      meaning: 'A caixa ou o domínio não existe. Enviar para esse endereço causa um hard bounce.',
      action: 'Remover',
    },
    {
      result: 'Descartável',
      meaning: 'Uma caixa temporária de um serviço como Mailinator ou 10MinuteMail. Ela vai deixar de existir em breve.',
      action: 'Remover',
    },
    {
      result: 'De função',
      meaning: 'Uma caixa compartilhada como contato@, vendas@ ou suporte@. Raramente é uma pessoa que toma decisões.',
      action: 'Remover para prospecção, manter para listas de suporte',
    },
    {
      result: 'Duplicado',
      meaning: 'O mesmo endereço aparece mais de uma vez.',
      action: 'Manter uma cópia',
    },
    {
      result: 'Catch-all, resolvido',
      meaning: 'O domínio aceita qualquer endereço. A Giggal verifica a caixa por trás dele.',
      action: 'Manter se for válido, remover se for inválido',
    },
    {
      result: 'Webmail gratuito',
      meaning: 'Um endereço pessoal do Gmail, Outlook ou Yahoo, não um endereço de trabalho.',
      action: 'Manter para listas B2C, revisar para prospecção B2B',
    },
  ],

  faqs: [
    {
      q: 'O que faz um serviço de limpeza de lista de e-mail?',
      a: 'Ele verifica cada endereço da sua lista e remove os que dariam bounce ou prejudicariam sua entregabilidade: endereços inválidos, descartáveis, duplicados e de função. A Giggal também resolve os endereços catch-all como válidos ou inválidos em vez de marcá-los como arriscados.',
    },
    {
      q: 'Quanto custa limpar uma lista de e-mail?',
      a: 'Um crédito por endereço, com a verificação catch-all incluída. 10.000 endereços custam US$ 9,90, e seus primeiros 1.000 créditos são grátis. Os créditos nunca expiram.',
    },
    {
      q: 'Posso limpar minha lista de e-mail grátis?',
      a: 'Sim, até 1.000 endereços. Cada conta nova recebe 1.000 créditos grátis, sem cartão, e eles nunca expiram. Depois disso, 10.000 endereços custam US$ 9,90.',
    },
    {
      q: 'Quanto tempo leva a limpeza de lista de e-mail?',
      a: 'A maioria das listas fica pronta em minutos.',
    },
    {
      q: 'Meus contatos vão receber algum e-mail?',
      a: 'Não. As verificações falam com o servidor de e-mail de destino e param antes de qualquer mensagem ser enviada. Seus contatos não veem nada.',
    },
    {
      q: 'O que acontece com os endereços catch-all?',
      a: 'Cada um é verificado e devolvido como válido ou inválido, pelo mesmo 1 crédito. Você mantém os contatos reais e descarta os mortos.',
    },
    {
      q: 'Quais arquivos posso enviar?',
      a: 'CSV ou Excel, até 50.000 endereços por arquivo. Você baixa a lista limpa em CSV.',
    },
    {
      q: 'Higienização de lista é a mesma coisa que limpeza de lista de e-mail?',
      a: 'Sim. Higienização de lista (email scrubbing), limpeza de lista e higiene de e-mail descrevem o mesmo trabalho: remover os endereços que não vão receber suas mensagens.',
    },
    {
      q: 'Vocês conseguem limpar uma lista de 1 milhão de e-mails?',
      a: 'Sim. Envie a lista em arquivos de até 50.000 endereços ou mande pela API em jobs em lote do mesmo tamanho. Para mais de 1 milhão de e-mails por mês, veja nossos planos para empresas, com preço por volume e limites maiores.',
    },
    {
      q: 'Qual é o melhor serviço de limpeza de lista de e-mail?',
      a: 'O melhor é o que dá resultados claros na sua própria lista, por um preço que cabe no seu volume. Veja como ele trata os endereços catch-all e os endereços atrás de gateways, se os créditos expiram e quanto custa no tamanho da sua lista. Depois, teste dois ou três serviços na mesma amostra.',
    },
  ],
}
