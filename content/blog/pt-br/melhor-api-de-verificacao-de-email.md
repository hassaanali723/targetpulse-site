---
title: "Melhor API de verificação de e-mail em 2026: 11 APIs comparadas por preço, limites e catch-all"
seoTitle: "Melhor API de verificação de e-mail: 11 APIs (2026)"
description: "Compare 11 APIs de verificação de e-mail: preço por 1.000 verificações, limites, lote, catch-all e cobrança de unknown, pela documentação de cada fornecedor."
slug: melhor-api-de-verificacao-de-email
date: 2026-12-10
updated: 2026-12-10
keyword: melhor API de verificação de e-mail
image: /blog/covers/pt-br/melhor-api-de-verificacao-de-email.webp
imageAlt: "Capa da comparação da melhor API de verificação de e-mail: 11 APIs, de US$ 0,45 a US$ 3,20 por 1.000 verificações em 1 milhão, fatos conferidos em dezembro de 2026"
cta: "Teste a API de verificação de e-mail da Giggal.ai com 1.000 créditos grátis"
---

A melhor API de verificação de e-mail depende do que você envia por ela. Um formulário de cadastro precisa de verificações individuais rápidas. Uma equipe de cold email precisa de respostas sobre endereços catch-all. Um provedor de dados precisa de limites de requisições altos e de um preço baixo em milhões de verificações. Nenhuma API vence nos três pontos.

Este guia compara 11 APIs de verificação de e-mail pelos fatos que um desenvolvedor ou comprador pode conferir: preço em 10.000, 100.000 e 1 milhão de verificações, limites de requisições (rate limits), tamanho do lote, como voltam os resultados em massa, SDKs, tratamento de catch-all e se resultados desconhecidos custam um crédito. Cada fato vem da documentação da API e da página de preços de cada fornecedor, lidas em 9 e 10 de dezembro de 2026.

Duas coisas para saber antes de ler. Primeiro, a Giggal.ai desenvolve uma dessas APIs, então ela também está na lista. Apontamos os pontos fracos dela com a mesma clareza dos pontos fortes. Segundo, não fizemos um teste de precisão e não repetimos as alegações de precisão dos fornecedores. Cada fornecedor mede a precisão do seu próprio jeito, então esses números não podem ser comparados. A última seção explica como testar a precisão você mesmo, com os seus próprios dados.

## A melhor API de verificação de e-mail para cada necessidade

Estas escolhas vêm direto das tabelas abaixo. Cada uma cita o fato que a justifica.

- **Menor preço em 10.000 e 100.000 verificações:** Giggal.ai, com US$ 9,90 e US$ 76. O Reoon vem em seguida, com US$ 11,90 e US$ 116,40.
- **Menor preço em 1 milhão de verificações:** MillionVerifier, com US$ 449. O DeBounce custa US$ 750 e a Giggal.ai, US$ 680.
- **Maior limite de requisições publicado:** ZeroBounce, com 80.000 requisições a cada 10 segundos no seu endpoint validate.
- **Mais SDKs oficiais:** ZeroBounce, com bibliotecas para 13 linguagens e plataformas.
- **Maior lote único:** Kickbox, com até 1 milhão de endereços por requisição em lote.
- **Valid ou invalid em endereços catch-all:** Giggal.ai e BounceBan. O BounceBan cobra 1 crédito. A Giggal.ai cobra 1 crédito em verificações individuais e mais 1 crédito por endereço catch-all em jobs em lote. A maioria das outras APIs devolve um status catch-all ou risky.
- **Resultados em massa enviados ao seu servidor por callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer e BounceBan. Nas outras, você precisa consultar os resultados (polling).

## O que uma API de verificação de e-mail faz

Uma API de verificação de e-mail confere se um endereço de e-mail pode receber mensagens. O seu código envia um endereço, e a API devolve um status como valid, invalid ou unknown, além de flags que descrevem o endereço.

A verificação acontece em etapas. Primeiro a API confere a sintaxe. Depois ela consulta os registros MX do domínio para encontrar o servidor de e-mail. Em seguida ela se conecta a esse servidor e pergunta se a caixa de e-mail existe. Ela fecha a conexão antes de qualquer e-mail ser enviado, então a pessoa nunca recebe nada.

A maioria das APIs pode ser chamada de duas formas:

- **Verificações individuais (em tempo real).** Você envia um endereço e recebe o resultado na mesma resposta. Isso serve para formulários de cadastro, formulários de captura de leads e importações de poucos registros para o CRM.
- **Jobs em massa ou em lote.** Você envia uma lista em uma requisição. A API processa a lista em segundo plano, e você busca os resultados depois. Isso serve para limpeza de listas e importações grandes.

## API de verificação de e-mail vs API de validação de e-mail

As pessoas usam os dois nomes para a mesma coisa. Os fornecedores também misturam os dois. O ZeroBounce chama o seu produto de "email validation API" (API de validação de e-mail), enquanto o Kickbox chama o mesmo tipo de produto de "verification API" (API de verificação).

Quando alguém faz uma distinção, ela é esta. Validação muitas vezes significa verificações que não precisam do servidor de e-mail, como as de sintaxe, de domínio e de domínio descartável. Elas são rápidas, então servem para formulários. Verificação significa a checagem completa, incluindo a conexão com o servidor de e-mail para confirmar que a caixa existe. Todas as APIs deste guia fazem a checagem completa. Se a sua principal necessidade é conferir endereços enquanto os usuários digitam, veja a nossa [API de validação de e-mail](/email-validation-api) para verificações em formulários.

## Como escolher uma API de verificação de e-mail: 9 pontos para comparar

### 1. Os status de resultado

Toda API devolve um status principal. Os nomes mudam. Kickbox, Emailable, Bouncer e BounceBan usam deliverable, undeliverable, risky e unknown. O ZeroBounce usa valid, invalid, catch-all, unknown, spamtrap, abuse e do_not_mail. O NeverBounce usa valid, invalid, disposable, catchall e unknown.

Leia a documentação de cada status antes de escrever código. O seu código precisa de uma regra para cada um: enviar, remover ou verificar de novo mais tarde.

### 2. Como a API trata endereços catch-all

Um domínio catch-all aceita e-mail para qualquer endereço, real ou não. Então uma verificação normal não consegue distinguir uma caixa real de um erro de digitação. A maioria das APIs devolve um status como catch-all, accept-all ou risky para esses endereços e deixa a decisão com você.

Isso importa mais em listas B2B. Muitos domínios de empresas funcionam como catch-all, então uma boa parte de uma lista de vendas pode voltar sem uma resposta clara. Algumas APIs vão além, verificam se a caixa existe e devolvem valid ou invalid. Confira duas coisas na documentação: a API devolve uma resposta definitiva para endereços catch-all, e isso custa a mais? O nosso guia sobre [o que é um endereço de e-mail catch-all](/blog/what-is-a-catch-all-email-address) explica como isso funciona.

### 3. Se resultados desconhecidos custam um crédito

Um resultado desconhecido (unknown) significa que o servidor de e-mail não deu uma resposta clara. A maioria das APIs deste guia não cobra por ele, ou devolve o crédito. Algumas não informam. Se a sua lista tem muitos resultados desconhecidos, isso muda o seu custo real por resposta útil.

### 4. O preço no seu volume

O preço por 1.000 verificações cai conforme você compra mais, e cai em ritmos diferentes para cada fornecedor. A diferença é grande. Em 1 milhão de verificações, as APIs deste guia vão de US$ 449 a US$ 3.199. Compare o preço no volume que você vai usar de verdade, não o preço de entrada.

### 5. Limites de requisições

Os limites de requisições definem quantas requisições você pode enviar em um intervalo de tempo. Um formulário de cadastro precisa de poucas requisições por segundo. Uma plataforma que verifica milhões de registros por dia precisa de muito mais. Confira o limite para verificações individuais e para jobs em lote separadamente, porque muitas APIs definem limites diferentes para cada um. Pergunte se o fornecedor aumenta os limites para contas de alto volume.

### 6. Tamanho do lote e como os resultados voltam

Os tamanhos de lote publicados neste guia vão de 50.000 endereços por requisição a 1 milhão, e a API de arquivos do ZeroBounce não informa limite. Os resultados voltam de uma de duas formas. Com um callback (também chamado de webhook), a API envia os resultados para uma URL no seu servidor quando o job termina. Com polling, o seu código pergunta à API o status do job a cada poucos segundos até ele terminar. Callbacks exigem menos código. Polling não exige uma URL pública do seu lado.

### 7. SDKs e autenticação

Um SDK oficial poupa você de escrever código HTTP. O ZeroBounce lista 13. Várias APIs não listam nenhum, e você as chama como endpoints REST simples. Isso não é difícil, mas confira como a chave de API é enviada. Algumas APIs recebem a chave na query string da URL. Chaves em URLs podem acabar nos logs do servidor, então enviar a chave em um header é mais seguro.

### 8. Créditos grátis e modo de teste

A maioria dos fornecedores dá de 100 a 1.000 créditos grátis. Alguns também oferecem um sandbox ou uma chave de teste que não usa créditos. Uma chave de teste permite criar e testar a sua integração sem pagar por cada execução.

### 9. Se os créditos expiram

A maioria dos fornecedores deste guia diz que os seus créditos avulsos (pay-as-you-go) nunca expiram. Os créditos do NeverBounce expiram 12 meses após a compra. Isso importa se você compra um pacote grande para conseguir um preço menor por 1.000.

## Comparação de preços das APIs de verificação de e-mail

Preços normais de compra avulsa (pay-as-you-go) da página de preços de cada fornecedor, lidos em 9 e 10 de dezembro de 2026. São pacotes de créditos de compra única, não planos mensais. Preços promocionais por tempo limitado não estão incluídos.

| API | 10.000 verificações | 100.000 verificações | 1.000.000 de verificações | Por 1.000 em 1 milhão | Menor compra |
|---|---|---|---|---|---|
| Giggal.ai | US$ 9,90 | US$ 76 | US$ 680 | US$ 0,68 | 3.000 créditos por US$ 5 |
| MillionVerifier | US$ 39 | US$ 149 | US$ 449 | US$ 0,45 | 10.000 créditos por US$ 39 |
| DeBounce | US$ 25 | US$ 135 | US$ 750 | US$ 0,75 | 5.000 créditos por US$ 15 |
| Reoon | US$ 11,90 | US$ 116,40 | US$ 972 | US$ 0,97 | 10.000 créditos por US$ 11,90 |
| Clearout | US$ 65 | US$ 400 | US$ 1.400 | US$ 1,40 | 5.000 créditos por US$ 40 |
| BounceBan | cerca de US$ 40 | cerca de US$ 300 | cerca de US$ 1.700 | cerca de US$ 1,70 | 10.000 créditos |
| Bouncer | US$ 60 | US$ 400 | US$ 2.000 | US$ 2,00 | 1.000 créditos por US$ 8 |
| Emailable | US$ 60 | US$ 420 | US$ 2.100 | US$ 2,10 | 5.000 créditos |
| NeverBounce | US$ 50 | US$ 400 | US$ 2.500 | US$ 2,50 | 1.000 créditos por US$ 8 |
| Kickbox | US$ 70 | US$ 500 | US$ 2.999 | US$ 3,00 | 500 créditos por US$ 5 |
| ZeroBounce | US$ 129 | US$ 649 | US$ 3.199 | US$ 3,20 | 2.000 créditos por US$ 39 |

O BounceBan publica um preço por crédito para cada volume em um controle deslizante, então os totais acima são um cálculo nosso a partir dessas taxas. O Clearout mostra os seus preços como "onwards" (a partir de). Onde a documentação informa, uma verificação padrão pela API custa 1 crédito, o mesmo que no app web do fornecedor.

## Comparação do tratamento de catch-all e da cobrança de resultados desconhecidos

Esta tabela mostra o que cada API devolve para um endereço catch-all e se você paga por resultados desconhecidos, conforme a documentação e a página de preços de cada fornecedor.

| API | O que a API devolve para um endereço catch-all | Resultados desconhecidos |
|---|---|---|
| Giggal.ai | Valid ou invalid, com uma pontuação de catch-all de 0 a 100. Incluído no 1 crédito em verificações individuais. Jobs em lote verificam endereços catch-all em um segundo job, a 1 crédito cada. | Reembolsados |
| BounceBan | Verifica endereços catch-all e protegidos por gateway por padrão, a 1 crédito. Você pode desativar isso, e esses endereços passam a devolver unknown a 0 créditos. | Reembolsados nas verificações em massa; verificações individuais custam 1 crédito |
| ZeroBounce | Um status catch-all. Uma opção separada, a Verify+, roda uma segunda fase nas linhas catch-all de arquivos em massa; o preço dela não é informado na documentação. | Não cobrados |
| Clearout | Um status catch-all. O recurso Deep Verify pode devolver um sim ou não sobre ser seguro enviar (safe to send), a 5 créditos por um sim ou não e 1 crédito por risky. | Não cobrados |
| MillionVerifier | Um resultado catch_all. A página inicial dele diz que a verificação de catch-all está incluída sem custo extra. | Reembolsados |
| Kickbox | Risky, com uma flag accept_all | Não cobrados |
| Emailable | Risky, com um campo accept_all. A verificação accept-all vem desativada por padrão. | Reembolsados quando a lista termina |
| Bouncer | Risky, com um campo acceptAll | Não cobrados |
| NeverBounce | Um status catchall | Não informado |
| Reoon | Um status catch_all, cobrado a 1 crédito | Reembolsados |
| DeBounce | Uma opção gsuite detecta accept-all em domínios do Google Workspace. A página de preços dele lista a validação de catch-all a 10 créditos por endereço. | Não informado |

## Comparação de limites de requisições, jobs em lote e SDKs

| API | Limite de requisições publicado | Tamanho do lote | Resultados em massa | SDKs oficiais |
|---|---|---|---|---|
| ZeroBounce | 80.000 requisições a cada 10 segundos no validate | Sem limite informado na API de arquivos | Callback ou polling | 13, incluindo Python, JavaScript, Java, PHP, Go, C# e Ruby |
| Kickbox | 8.000 requisições por minuto e 25 requisições paralelas por IP | Até 1 milhão de endereços | Callback ou polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 por segundo no verify, 5 por segundo no batch | 50.000 endereços | Callback ou polling | Ruby, Node.js, Python e uma CLI |
| Bouncer | 1.000 por minuto em verificações em tempo real | 100.000 endereços | Callback ou polling | Java |
| BounceBan | 25 por segundo em verificações individuais, 3 por segundo em massa | Cerca de 500.000 recomendados; CSV de até 25 MB | Webhooks ou polling | Nenhum |
| NeverBounce | 10 jobs ao mesmo tempo e 50 execuções por dia; limite por segundo não informado | 25 MB por requisição | Callback ou polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 a 190 requisições por minuto, conforme o tamanho do pacote | Não informado | Polling | Node.js |
| DeBounce | 5 chamadas ao mesmo tempo | 200.000 endereços, um job em massa por vez | Polling | Nenhum informado |
| Reoon | 5 threads ao mesmo tempo em verificações individuais | 50.000 endereços, uma tarefa por vez | Polling | Nenhum |
| MillionVerifier | Não informado | Não informado | Polling | Nenhum |
| Giggal.ai | 300 requisições a cada 15 minutos; 30 jobs em lote a cada 15 minutos; aumentados por conta, sob pedido | 50.000 endereços | Polling | Nenhum; um servidor MCP, Zapier e n8n |

## As 11 APIs de verificação de e-mail, uma a uma

### Giggal.ai

A Giggal.ai é o nosso próprio produto. A [API de verificação de e-mail](/email-verification-api) dela tem um endpoint para verificações individuais e um endpoint de lote para até 50.000 endereços por job. Em endereços catch-all e protegidos por gateway, ela verifica se a caixa existe e devolve valid ou invalid com uma pontuação, em vez de um status risky. Resultados desconhecidos são reembolsados, e os créditos nunca expiram. Contas novas recebem 1.000 créditos grátis, sem cartão.

Os pontos fracos dela são os limites de requisições e as ferramentas. O limite padrão de 300 requisições a cada 15 minutos é o menor deste guia. Ele é aumentado por conta para usuários de alto volume, mas você precisa pedir. Não há SDK oficial nem callback para lotes, então o seu código faz polling dos resultados. Os resultados dos lotes ficam guardados por 48 horas.

**Boa escolha para:** listas B2B de vendas e de cold email com muitos endereços catch-all, e compradores que querem um preço baixo de 10.000 a 1 milhão de verificações.

### ZeroBounce

O ZeroBounce tem o maior limite de requisições publicado e o maior número de SDKs deste guia. O endpoint individual dele aceita um timeout de 3 a 60 segundos. A API de arquivos dele não informa limite para o tamanho da lista e pode enviar os resultados para uma URL de callback. Ele devolve catch-all como um status próprio. Uma opção Verify+ verifica as linhas catch-all em uma segunda fase nos arquivos em massa. Ele não cobra por resultados desconhecidos. Também é a API mais cara deste guia em todos os volumes que comparamos.

**Boa escolha para:** equipes que querem uma lista longa de SDKs e volumes de requisições muito altos, e podem pagar por isso.

### NeverBounce

O NeverBounce oferece verificações individuais e jobs em massa com uma URL de callback, além de SDKs para 7 linguagens. A documentação dele limita as contas a 10 jobs ao mesmo tempo e 50 execuções por dia. Endereços catch-all voltam com um status catchall. Os créditos dele expiram 12 meses após a compra, o que é incomum neste grupo.

**Boa escolha para:** equipes que trabalham em uma das linguagens dos SDKs dele e usam os créditos dentro de um ano.

### Kickbox

O Kickbox aceita até 1 milhão de endereços em uma única requisição em lote, o maior número deste guia. O endpoint individual dele tem um timeout padrão de 6 segundos que você pode aumentar para 30. Ele devolve endereços catch-all como risky, com uma flag accept_all. Resultados desconhecidos não usam créditos, e chaves de sandbox permitem testar sem gastar nenhum crédito.

**Boa escolha para:** jobs em lote grandes e equipes que querem um sandbox grátis para testes.

### Emailable

O endpoint individual do Emailable aceita um timeout de 2 a 10 segundos. Se a verificação não terminar a tempo, ele devolve um código de status que pede para você tentar de novo, então o seu formulário não fica travado. Jobs em lote comportam 50.000 endereços, e lotes maiores estão disponíveis para contas enterprise. A verificação accept-all vem desativada por padrão porque deixa as respostas mais lentas. Chaves de teste não usam créditos, e os créditos nunca expiram.

**Boa escolha para:** formulários de cadastro em que um tempo de resposta rápido e previsível é o que mais importa.

### MillionVerifier

O MillionVerifier é a API de menor preço deste guia em 1 milhão de verificações, com US$ 449. O endpoint individual dele aceita um timeout de 2 a 60 segundos. Verificações em massa rodam por upload de arquivo CSV, e você faz polling do relatório. Ele devolve endereços catch-all como catch_all. Ele não lista SDKs nem um limite de requisições publicado.

**Boa escolha para:** limpeza de listas de alto volume, em que o preço por 1.000 importa mais do que as ferramentas.

### Bouncer

O Bouncer aceita lotes de até 100.000 endereços e pode enviar os resultados para uma URL de callback. Ele recomenda lotes de 1.000 a 10.000. Ele devolve endereços catch-all como risky, com um campo acceptAll. Ele não cobra por resultados desconhecidos, e um sandbox permite testar de graça. Ele lista um SDK em Java.

**Boa escolha para:** trabalho em lote de porte médio com callbacks.

### Clearout

O limite de requisições do Clearout sobe com o tamanho do pacote que você compra, de 45 requisições por minuto em um pacote de 10.000 a 190 em um pacote de 1 milhão. O recurso Deep Verify dele pode devolver um sim ou não sobre ser seguro enviar (safe to send) em endereços catch-all, a 5 créditos por resposta definitiva. O limite de lista do Deep Verify é de 1.000 endereços por padrão. Ele lista um SDK em Node.js.

**Boa escolha para:** equipes que precisam de respostas definitivas em um conjunto menor de endereços catch-all e aceitam um custo maior por verificação nesses casos.

### Reoon

O Reoon tem o segundo menor preço em 10.000 e 100.000 verificações. Ele tem dois modos de verificação individual. O quick mode (modo rápido) responde em menos de meio segundo. O power mode (modo completo) faz a verificação completa e pode levar de alguns segundos a mais de um minuto. Tarefas em lote comportam 50.000 endereços e rodam uma depois da outra. Endereços catch-all voltam como catch_all e custam 1 crédito. A API em produção dele exige antes uma análise da conta.

**Boa escolha para:** orçamentos pequenos e formulários que só precisam do quick mode, que é rápido.

### DeBounce

O DeBounce aceita listas de até 200.000 endereços, mas roda um job em massa por conta de cada vez. Verificações individuais permitem 5 chamadas ao mesmo tempo. A validação de catch-all aparece na página de preços dele a 10 créditos por endereço. A documentação dele não diz como resultados desconhecidos são cobrados.

**Boa escolha para:** verificações de baixo custo em listas que não precisam de respostas sobre catch-all.

### BounceBan

O BounceBan verifica endereços catch-all e protegidos por gateway por padrão, pelo 1 crédito normal. Você pode desativar isso com um parâmetro, e esses endereços passam a devolver unknown sem custo. O endpoint individual padrão dele espera 15 segundos e depois passa para um resultado assíncrono. Ele envia os resultados por webhook ou deixa você fazer polling. Ele não tem SDKs, e créditos de teste são liberados mediante pedido por e-mail.

**Boa escolha para:** listas B2B com muitos endereços catch-all, para equipes que não precisam de SDKs.

## Qual API de verificação de e-mail serve para o seu caso de uso

### Formulários de cadastro e de captura de leads

Você precisa de um endpoint individual rápido, com um timeout que você controla. Um formulário nunca deve esperar 30 segundos. O Kickbox (padrão de 6 segundos) e o Emailable (2 a 10 segundos, com um código para tentar de novo) documentam isso com clareza. Confira também se a API tem flags de endereço descartável e de função (role-based), para bloquear endereços temporários.

### Cold email e listas de vendas B2B

Você precisa de respostas sobre endereços catch-all, porque muitos domínios de empresas são catch-all. Uma API que devolve risky para eles obriga você a adivinhar, ou a apagar compradores reais. Compare o que cada API devolve para endereços catch-all e quanto isso custa, usando a tabela de catch-all acima.

### Limpeza de CRM e importação de dados

Você precisa de jobs em lote e de resultados que possa associar de volta aos seus registros. Um callback poupa código de polling. Confira por quanto tempo os resultados ficam guardados, para que o seu job de sincronização consiga buscá-los a tempo. Se o seu CRM é o HubSpot ou o Salesforce, procure uma integração pronta antes de escrever código.

### Provedores de dados e plataformas SaaS

Você precisa de limites de requisições altos, lotes grandes e um preço baixo em milhões de verificações. Peça por escrito preços por volume e um limite de requisições maior antes de desenvolver a integração. Se você planeja revender resultados ou mostrá-los dentro do seu produto, confira os termos do fornecedor. Alguns, incluindo nós, não permitem revenda sem um contrato. Para preços por volume e limites maiores da Giggal.ai, veja [verificação de e-mail empresarial](/enterprise).

## Como testar uma API de verificação de e-mail antes de decidir

As alegações de precisão dos fornecedores não podem ser comparadas, então teste com os seus próprios dados.

1. **Cadastre-se para receber créditos grátis** em duas ou três APIs das tabelas acima.
2. **Monte uma lista de teste de 100 a 200 endereços** cuja resposta você já conhece. Pegue endereços que deram bounce em campanhas anteriores, endereços que responderam e um conjunto de domínios de empresas que você sabe que são catch-all. Use apenas dados que você tem o direito de tratar.
3. **Passe a mesma lista por cada API.** Use o mesmo tipo de chamada que vai usar em produção, individual ou em lote.
4. **Conte os resultados.** Para cada API, conte quantos endereços sabidamente bons voltaram valid, quantos bounces conhecidos voltaram invalid e quantos voltaram unknown, risky ou catch-all.
5. **Meça o tempo das verificações individuais.** Anote a resposta mais lenta, não só a média. Em um formulário, são as respostas lentas que o usuário percebe.
6. **Confira os créditos usados.** Compare os créditos gastos com o número de respostas úteis. Uma API mais barata por crédito, mas que devolve muitos resultados pouco claros, pode custar mais por resposta útil.

## Perguntas frequentes sobre APIs de verificação de e-mail

### Existe uma API de verificação de e-mail grátis?

A maioria das APIs deste guia dá créditos grátis para começar, normalmente de 100 a 1.000. A Giggal.ai dá 1.000 créditos grátis sem cartão. Kickbox, Emailable e Bouncer também oferecem chaves de teste ou um sandbox que não usam créditos. Nenhum fornecedor deste guia oferece verificações grátis ilimitadas pela API.

### Quanto custa uma API de verificação de e-mail?

Em 10.000 verificações, as APIs deste guia custam de US$ 9,90 a US$ 129. Em 1 milhão de verificações, custam de US$ 449 a US$ 3.199, o que dá de US$ 0,45 a US$ 3,20 por 1.000. A maioria cobra 1 crédito por endereço. Algumas cobram a mais pelas verificações de catch-all, e algumas não cobram por resultados desconhecidos.

### Qual é a velocidade de uma API de verificação de e-mail?

Depende do servidor de e-mail verificado, não só da API. A documentação do ZeroBounce diz que uma verificação individual leva de 1 a 30 segundos. O quick mode do Reoon responde em menos de meio segundo, mas pula a verificação completa da caixa. Em formulários, defina um timeout e decida o que fazer quando o tempo acabar.

### Uma API de verificação de e-mail consegue verificar endereços catch-all?

A maioria das APIs detecta domínios catch-all e devolve um status catch-all, accept-all ou risky. Menos APIs verificam a própria caixa e devolvem valid ou invalid. Neste guia, o BounceBan faz isso a 1 crédito. A Giggal.ai faz isso a 1 crédito em verificações individuais e cobra mais 1 crédito por endereço catch-all em jobs em lote. O Clearout faz isso com o Deep Verify, a 5 créditos por resposta definitiva.

### A verificação de e-mail garante zero bounces?

Não. Uma caixa pode ser apagada depois que você a verifica, e alguns servidores aceitam o e-mail e devolvem um bounce mais tarde. A verificação remove a maioria dos endereços ruins antes do envio. Verifique as listas de novo antes de cada envio grande, porque os endereços deixam de funcionar com o tempo.

### É seguro enviar endereços de e-mail para uma API de verificação?

Você está enviando dados pessoais para outra empresa, então confira a política de privacidade dela, onde ela processa os dados e por quanto tempo guarda os resultados. Pelo GDPR, pergunte se o fornecedor assina um acordo de processamento de dados. Envie apenas os endereços que você precisa verificar e mantenha a sua chave de API no seu servidor, nunca em código do navegador.
