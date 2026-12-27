---
title: "Nunca perca de vista a mercadoria que se mexeu antes da fatura"
navTitle: "Mercadoria por faturar e estado das encomendas"
description: "Duas novas colunas mostram o que entregou mas ainda não faturou, e o que recebeu mas ainda não lhe foi faturado. As encomendas passam a ter um único Status, bem claro. E as traduções em 62 línguas levaram uma arrumação."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 cadeiras (um item de inventário)"
  "10 hours of consulting": "10 horas de consultoria"
  "A cancelled order now says so. Before, it was shown like any other order.": "Uma encomenda cancelada passa a dizê-lo. Antes, era mostrada como qualquer outra encomenda."
  "Before": "Antes"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Antes, as {0} entregues sem fatura eram retiradas das {1} que ainda deve, e ficavam {2}. Agora vê os dois factos: {1} a entregar e {0} a faturar."
  "Before: Delivery Status": "Antes: Status de entrega"
  "Cancelled": "Cancelado"
  "Chairs, and two customers": "Cadeiras e dois clientes"
  "Completed": "Completo"
  "Customer A": "Cliente A"
  "Customer B": "Cliente B"
  "Deliver 2 chairs": "Entregar 2 cadeiras"
  "Delivered": "Entregue"
  "Delivered, waiting for {0} to be invoiced": "Entregue, com {0} à espera de fatura"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Todos os clientes foram faturados primeiro, por isso as duas versões coincidem: {0} cadeiras a entregar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tudo o que foi faturado foi entregue e tudo o que foi entregue foi faturado. Nada a acompanhar."
  "Invoice 2 chairs": "Faturar 2 cadeiras"
  "Invoiced": "Facturado"
  "Invoiced and delivered. Nothing left to do.": "Faturado e entregue. Não falta fazer nada."
  "Invoiced in full, so the order is Completed.": "Faturada na totalidade, por isso a encomenda está em Completo."
  "Invoiced, waiting for {0} to be delivered": "Faturado, com {0} à espera de entrega"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Ainda não aconteceu nada. As cadeiras estão reservadas para este cliente e a encomenda está à sua espera."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Não há nada à espera de entrega, mas {0} cadeiras saíram sem fatura. Antes, isso aparecia como um intrigante {1} a entregar. Agora é um lembrete claro para faturar."
  "Nothing outstanding": "Nada pendente"
  "Now": "Agora"
  "Now: Status": "Agora: Status"
  "One sales order": "Uma encomenda de vendas"
  "Pending": "Pendente"
  "Qty to deliver": "Qtde a entregar"
  "Qty to invoice": "Qnt a facturar"
  "Start again": "Recomeçar"
  "The item's columns": "As colunas do item"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "A encomenda cumpriu a sua função. As cadeiras que ainda falta faturar estão agora em Qnt a facturar, neste cliente."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "A encomenda cumpriu a sua função. As cadeiras que ainda falta entregar estão agora em Qtde a entregar, neste cliente. A coluna antiga dizia Entregue, e elas não tinham sido entregues."
  "The order is for": "A encomenda é de"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Não há nada para entregar, por isso a coluna antiga dava esta encomenda como Entregue logo que era criada. Agora fica em Pendente até a faturar."
  "What has happened": "O que aconteceu"
  "no column": "sem coluna"
labels:
  "Qty to invoice": "Qnt a facturar"
  "Customers": "Clientes"
  "Inventory Items": "Itens de Inventário"
  "Suppliers": "Fornecedores"
  "Edit columns": "Editar colunas"
  "Qty to deliver": "Qtde a entregar"
  "Qty to receive": "Qtde a receber"
  "Sales Orders": "Encomendas de Vendas"
  "Purchase Orders": "Ordens de Compra"
  "Delivery Status": "Status de entrega"
  "Pending": "Pendente"
  "Completed": "Completo"
  "Cancelled": "Cancelado"
  "Delivered": "Entregue"
---
Na vida real, a mercadoria mexe-se muitas vezes antes da papelada. Entrega cadeiras a um cliente hoje e fatura no fim do mês. Um fornecedor deixa uma palete e a fatura dele chega uma semana depois.

O Manager sempre registou isto corretamente. O que não fazia bem era *mostrá-lo*. Esta versão corrige isso.

## Duas novas colunas para mercadoria sem fatura

| Nova coluna | Onde a encontrar | O que lhe diz |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Entregou. Ainda não faturou. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Recebeu. O fornecedor ainda não lhe faturou. |

Ative-as com `Edit columns`. Clique em qualquer número para ver que clientes, fornecedores e itens estão por trás dele, e clique outra vez para abrir os próprios documentos.

**Porque é que é melhor:** esta é exatamente a mercadoria que fica esquecida. Stock que saiu sem fatura é dinheiro que ainda não pediu. Stock que chegou sem fatura é uma conta a caminho. Agora cada um tem um número que pode ver de relance e uma lista que pode percorrer.

## O que ainda deve já não fica escondido

Até agora, o Manager mostrava as entregas por faturar *subtraindo-as* de `Qty to deliver`. Isso podia esconder o que ainda devia a outra pessoa.

::: example
Faturou 10 cadeiras ao cliente A e ainda não as entregou. Entregou 4 cadeiras ao cliente B e ainda não as faturou.

| As colunas da cadeira | Antes | Agora |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | sem coluna | 4 |

Deve 10 cadeiras ao cliente A. O que aconteceu com o cliente B não altera isso.
:::

Experimente. Fature e entregue por qualquer ordem e observe as duas versões:

<div data-widget="uninvoiced-goods"></div>

O mesmo vale para os fornecedores: `Qty to receive` mostra agora tudo aquilo de que ainda está à espera, e a mercadoria que chegou antes da fatura é contada à parte em `Qty awaiting invoice`.

::: note
Se `Qty to deliver` ou `Qty to receive` subiu depois de atualizar, não há nada de errado. A diferença sempre lá esteve. Agora é mostrada na nova coluna ao lado, em vez de ser retirada do total.
:::

O seu stock disponível, o valor do seu stock e as suas contas não são afetados. Só mudou a forma como estas quantidades são apresentadas. O guia sobre [as quantidades que o Manager acompanha](https://guides.manager.io/inventory/quantities/) explica-as todas.

## As encomendas passam a ter um único Status, bem claro

Em `Sales Orders` e `Purchase Orders`, a coluna `Delivery Status` é agora simplesmente `Status`. Se tinha a coluna antiga ativada, a nova ocupou o lugar dela.

| Status | O que significa |
|---|---|
| `Pending` | A encomenda ainda precisa de si: há nela algo que não foi faturado nem entregue |
| `Completed` | A encomenda cumpriu a sua função |
| `Cancelled` | Cancelou-a |

Também dá respostas melhores do que a coluna antiga:

- Uma encomenda de serviços, sem nada para entregar, mostrava `Delivered` desde o momento em que era criada. Agora fica em `Pending` até a faturar.
- Uma encomenda cancelada passa a dizer `Cancelled`.

Veja a diferença por si:

<div data-widget="order-status"></div>

Uma encomenda de mercadoria fica em `Completed` assim que cada item nela é faturado *ou* entregue, o que acontecer primeiro. Pode parecer cedo, mas é de propósito. Uma encomenda é uma promessa. Depois de faturar ou entregar, a promessa tornou-se algo real, e o Manager continua a segui-la por si junto do cliente: em `Qty to deliver` se faturou primeiro, em `Qty to invoice` se entregou primeiro. Nada fica esquecido pelo caminho.

::: action
Se guardou uma consulta avançada que procura encomendas com o antigo estado `Delivered`, abra-a e confirme que ainda mostra o que espera.
:::

Mais nos guias: [cotações e encomendas de vendas](https://guides.manager.io/sales/quotes-and-orders/) e [ordens de compra](https://guides.manager.io/purchases/purchase-orders/).

## Traduções mais arrumadas em 62 línguas

O Manager é traduzido por voluntários de todo o mundo. Ao longo dos anos foram-se acumulando pequenas imperfeições: uma etiqueta entre aspas que não deviam lá estar, espaços a mais, algumas palavras que tinham ido parar ao ficheiro da língua errada.

Percorremos as 62 línguas e limpámos tudo isto. Nenhuma formulação foi alterada. Onde uma etiqueta tinha ido parar à língua errada, é mostrada em inglês até que um tradutor a preencha. A nova etiqueta `Qty awaiting invoice` também está em inglês por agora.

A partir de agora, uma verificação automática impede que imperfeições como estas voltem a entrar numa versão.
