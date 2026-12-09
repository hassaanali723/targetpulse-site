import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Brazilian Portuguese additions to the email verification API page (December 2026 update).
// Merged over the pt-br block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the pt-br block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API de verificação de e-mail para plataformas e provedores de dados',
  platformsIntro:
    'Alguns times enviam milhões de endereços pela API: provedores de dados B2B, bases de leads, plataformas SaaS e agências que verificam listas para clientes. Veja o que a API de verificação de e-mail oferece nesse volume.',
  platformsCards: [
    {
      title: 'Jobs em lote em grande volume',
      body: 'Um job em lote comporta até 50.000 endereços. Uma chave de API padrão pode criar 30 jobs em lote a cada 15 minutos, ou seja, até 1,5 milhão de endereços em cada janela.',
    },
    {
      title: 'Limites maiores sob pedido',
      body: 'O limite geral é de 300 requisições a cada 15 minutos por conta. Para contas de alto volume, aumentamos esse limite na sua conta. O seu código não muda.',
    },
    {
      title: 'Verifique os dados antes de vender',
      body: 'Provedores de dados podem verificar os registros antes de cada entrega ou atualização. Os contatos catch-all e atrás de gateways recebem válido ou inválido, para que os compradores não recebam muitas linhas arriscadas.',
    },
    {
      title: 'Verificação dentro do seu produto',
      body: 'Plataformas SaaS podem chamar a API de verificação de e-mail a partir do backend quando os usuários importam contatos ou se cadastram. Cada resultado volta em JSON com um status, uma pontuação e indicadores.',
    },
    {
      title: 'Preço por volume',
      body: 'Um pacote de 1.000.000 de créditos custa US$ 680. Na assinatura anual, o mesmo volume mensal custa US$ 408 por mês. Acima de 1 milhão de créditos por mês, enviamos um orçamento personalizado.',
    },
    {
      title: 'Revenda e white label mediante acordo',
      body: 'Nossos termos não permitem revender a verificação sem autorização. Se você quer revender a verificação ou oferecê-la com a sua própria marca, fale conosco antes e combinamos os termos.',
    },
  ],
  platformsNote: 'Veja preço por volume, limites maiores e um pool de IPs de verificação dedicado na página de [verificação de e-mail empresarial](/enterprise).',

  faqs: [
    {
      q: 'Existe uma API de verificação de e-mail grátis?',
      a: 'Sim. Cada conta nova recebe 1.000 créditos grátis logo no cadastro, sem cartão de crédito. Você pode gerar uma chave de API no seu painel de desenvolvedor e começar a enviar requisições de verificação na hora. Os créditos grátis nunca expiram e dão acesso completo a todos os endpoints, incluindo a verificação completa da caixa e a resolução completa de catch-all.',
    },
    {
      q: 'Como a API verifica um endereço sem enviar um e-mail?',
      a: 'A API verifica se a caixa existe. Ela faz consultas DNS e MX, se conecta ao servidor de e-mail de destino e confere se aquela caixa existe e pode receber mensagens. A conexão é encerrada de forma limpa antes de qualquer mensagem ser transmitida, então o destinatário nunca recebe um e-mail.',
    },
    {
      q: 'Como os endereços catch-all são tratados?',
      a: 'Em domínios catch-all, um servidor de e-mail comum informa que qualquer endereço é aceito, o que faz as ferramentas comuns devolverem "arriscado" ou "desconhecido". A Giggal verifica se a caixa existe e devolve um resultado válido ou inválido com um catch_all_score de 0 a 100, para você não descartar leads reais.',
    },
    {
      q: 'O que significa "desconhecido" e eu pago por isso?',
      a: 'O status "desconhecido" aparece quando o servidor de e-mail de destino não dá uma resposta clara dentro do nosso tempo limite, normalmente por greylisting agressivo ou por falhas temporárias do servidor. Você nunca paga por respostas inconclusivas: os créditos de qualquer verificação com status desconhecido voltam automaticamente para o saldo da sua conta.',
    },
    {
      q: 'Quantos e-mails posso verificar por requisição?',
      a: 'As requisições de verificação individual conferem um e-mail por chamada, de forma síncrona, com uma resposta JSON direta. Para verificar listas, nosso endpoint em massa aceita até 50.000 endereços de e-mail por job, de forma assíncrona. Você acompanha o progresso consultando o job e busca os resultados paginados quando o processamento termina.',
    },
    {
      q: 'A API de verificação de e-mail aguenta milhões de e-mails?',
      a: 'Sim. Envie os e-mails em jobs em lote de até 50.000 endereços cada. Uma chave de API padrão pode criar 30 jobs em lote a cada 15 minutos. Para volumes maiores ou constantes, aumentamos o limite de requisições da sua conta e enviamos um orçamento com preço por volume.',
    },
    {
      q: 'Posso verificar e-mails pelo Claude, ChatGPT ou Cursor?',
      a: 'Sim. A Giggal.ai hospeda um servidor MCP (Model Context Protocol) remoto oficial em https://mcp.giggal.ai/mcp. Claude e ChatGPT se conectam ao servidor hospedado por OAuth, sem chave de API. Para fluxos de desenvolvimento locais no Cursor, no VS Code e em outros clientes, você pode configurar o servidor local giggal-mcp com sua chave de API e verificar endereços direto do seu editor.',
    },
    {
      q: 'Qual é a diferença entre uma API de verificação de e-mail e uma API de validação de e-mail?',
      a: 'Uma API de verificação de e-mail confere se uma caixa realmente existe: ela fala direto com os servidores de e-mail de destino, verifica os registros DNS e resolve endereços catch-all em listas de vendas e bases de clientes. Uma API de validação de e-mail foca em verificações em tempo real nos formulários de cadastro: confere o formato, identifica domínios descartáveis e bloqueia contas falsas no envio do formulário. Se você precisa proteger formulários, conheça nossa API de validação de e-mail.',
    },
    {
      q: 'O que procurar em uma API de verificação de e-mail?',
      a: 'Procure três fatores: resolução real de catch-all, para não perder até 30 % dos seus contatos B2B no grupo dos "arriscados"; regras de cobrança claras, com reembolso automático dos resultados desconhecidos; e preço claro por verificação, sem taxas recorrentes escondidas nem mínimos mensais.',
    },
  ],
}
