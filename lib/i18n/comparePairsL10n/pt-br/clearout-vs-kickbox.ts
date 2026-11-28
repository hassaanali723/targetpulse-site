// pt-br clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox: preços e catch-all comparados | Giggal.ai',
  metaDescription:
    'Clearout vs Kickbox: preços em 10.000, 100.000 e 1.000.000 de e-mails, status catch-all, créditos grátis, validade e ferramentas extras. E a Giggal.ai.',
  ogTitle: 'Clearout vs Kickbox: suíte de verificação ou API para desenvolvedores',
  intro:
    'O Clearout é um verificador de e-mail que vem junto com um buscador de e-mails e validação de números de telefone. O Kickbox é um verificador puro, construído em torno de uma API para desenvolvedores e da sua pontuação Sendex. Os dois vendem créditos de compra única em vez de um plano mensal. Esta página sobre Clearout vs Kickbox compara preços, resultados em catch-all, créditos grátis e as ferramentas extras de cada um.',
  giggalTop:
    'O Clearout devolve um status Catch-All e o Kickbox ativa uma marcação accept_all, e nenhum dos dois anuncia verificação atrás de gateways. A Giggal.ai devolve entregável ou não entregável nesses endereços e verifica atrás de 15 gateways citados pelo nome, a partir de US$ 9,90 a cada 10.000.',
  sections: [
    {
      heading: 'O Clearout inclui busca e checagem de telefone, o Kickbox fica só na verificação',
      paragraphs: [
        'O Clearout faz mais do que verificar e-mails. Ele também inclui um buscador de e-mails e validação de números de telefone. Ele tem uma grande lista de integrações e uma API bem documentada.',
        'O Kickbox é um verificador puro. Ele verifica endereços por meio de uma API em tempo real com boa documentação, e acrescenta uma pontuação de entregabilidade Sendex.',
        'O Clearout declara 99% de precisão e oferece reverificação grátis. Essa declaração é do próprio fornecedor. O Kickbox não informa nenhum dado de precisão.',
      ],
    },
    {
      heading: 'Como o Clearout e o Kickbox informam endereços catch-all',
      paragraphs: [
        'Em um domínio catch-all, o servidor aceita qualquer endereço. Uma verificação simples não consegue saber se a caixa daquele nome existe.',
        'O Clearout devolve quatro status: Valid, Invalid, Catch-All e Unknown. Os resultados Catch-All são marcados como arriscados, e a caixa não é confirmada.',
        'O Kickbox devolve um resultado de entregabilidade junto com um campo accept_all. Quando essa marcação está ativa, a caixa não é confirmada.',
        'Nenhuma das duas ferramentas anuncia verificação atrás de secure email gateways.',
      ],
      giggalEdgeLabel: 'Catch-all na Giggal.ai.',
      giggalEdge:
        'A Giggal.ai dá aos endereços catch-all um resultado entregável ou não entregável, por 1 crédito cada. Ela também cobre 15 gateways citados pelo nome, como Mimecast e Proofpoint.',
    },
    {
      heading: 'Preços do Clearout e do Kickbox',
      paragraphs: [
        'O Clearout cobra por uso, e o preço por crédito cai conforme o volume. Ele custa US$ 65 por 10.000 e-mails, US$ 400 por 100.000 e US$ 1.400 por um milhão. O primeiro pacote é de 5.000 e-mails por US$ 40.',
        'O Kickbox vende pacotes fixos de compra única: US$ 70 por 10.000 e-mails, US$ 500 por 100.000 e US$ 2.999 por 1.000.000. Um pacote de 500 e-mails custa US$ 5.',
        'O Clearout e o Kickbox não cobram os resultados Unknown.',
      ],
      giggalEdgeLabel: 'Tabela de preços da Giggal.ai.',
      giggalEdge:
        'A Giggal.ai custa US$ 9,90 por 10.000 e-mails, US$ 76 por 100.000 e US$ 680 por 1.000.000. Não há assinatura nem mensalidade.',
    },
    {
      heading: 'Clearout vs Kickbox: créditos grátis e validade',
      paragraphs: [
        'O Clearout dá 100 créditos grátis. O Kickbox dá 100 verificações grátis, então a quantidade inicial é a mesma.',
        'Os créditos do Clearout nunca expiram e acumulam. O Kickbox não publica se os créditos dele expiram.',
      ],
      giggalEdgeLabel: 'Teste a Giggal.ai grátis.',
      giggalEdge:
        'Você recebe 1.000 créditos grátis sem cartão, e eles valem em um arquivo em massa. Os créditos pagos também nunca expiram.',
    },
    {
      heading: 'Clearout ou Kickbox: qual serve para a sua equipe',
      paragraphs: [
        'Escolha o Clearout se você quer busca, validação de telefone e verificação em uma só conta.',
        'Escolha o Kickbox se os desenvolvedores vão chamar a verificação a partir do seu app ou formulário de cadastro.',
        'Se você já tem a lista e só precisa verificá-la, um verificador simples basta. A página de [alternativa ao Kickbox](/kickbox-alternative) mostra como a Giggal.ai trata as linhas accept-all.',
      ],
    },
  ],
  faqs: [
    {
      q: 'O Clearout é melhor que o Kickbox?',
      a: 'O Clearout junta um buscador de e-mails e validação de telefone com a verificação. O Kickbox foca em uma API para desenvolvedores e na pontuação Sendex. Em 10.000 e-mails, o Clearout custa US$ 65 e o Kickbox custa US$ 70.',
    },
    {
      q: 'Quanto custam o Clearout e o Kickbox por 1.000.000 de e-mails?',
      a: 'O Clearout custa US$ 1.400 e o Kickbox custa US$ 2.999 por um milhão de e-mails. A Giggal.ai custa US$ 680.',
    },
    {
      q: 'O Clearout ou o Kickbox resolve e-mails catch-all?',
      a: 'Nenhum dos dois confirma a caixa. O Clearout devolve um status Catch-All marcado como arriscado. O Kickbox ativa uma marcação accept_all.',
    },
    {
      q: 'Os créditos do Clearout e do Kickbox expiram?',
      a: 'Os créditos do Clearout não expiram, e os não usados acumulam. O Kickbox não publicou uma regra de validade. Os créditos da Giggal.ai nunca expiram.',
    },
    {
      q: 'Quantos créditos grátis o Clearout e o Kickbox dão?',
      a: 'O Clearout dá 100 créditos grátis e o Kickbox dá 100 verificações grátis. A Giggal.ai dá 1.000.',
    },
    {
      q: 'Posso verificar minha lista na Giggal.ai de graça?',
      a: 'Sim. A Giggal.ai dá 1.000 créditos grátis sem cartão, e eles valem em envio em massa. Compare os resultados catch-all dela com o que o Clearout ou o Kickbox devolveu.',
    },
  ],
}

export default content
