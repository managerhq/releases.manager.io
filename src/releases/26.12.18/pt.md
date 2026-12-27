---
title: "Os lançamentos com data anterior aparecem agora em todas as datas"
navTitle: "Lançamentos com data anterior em todas as datas"
description: "Se introduziu uma transação com data anterior a tudo o que já existia numa conta, os saldos das datas intermédias podiam não a incluir. Agora estão certos em todas as datas."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 de março"
  "10 January": "10 de janeiro"
  "15 March": "15 de março"
  "28 February": "28 de fevereiro"
  "31 December": "31 de dezembro"
  "31 January": "31 de janeiro"
  "31 March": "31 de março"
  "A forgotten payment, entered late": "Um pagamento esquecido, introduzido mais tarde"
  "Amount": "Valor"
  "Before the fix": "Antes da correção"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "De 1 de março em diante, a renda de janeiro foi sempre contada. Só as datas anteriores eram afetadas."
  "Money put into the account": "Dinheiro depositado na conta"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Nesta data ainda não tinha acontecido nada, por isso zero está certo, antes e agora."
  "Now": "Agora"
  "Rent paid (entered late)": "Renda paga (introduzida mais tarde)"
  "Sale received": "Venda recebida"
  "Show the balance as at": "Mostrar o saldo à data de"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Esta data é anterior a 1 de março, que era o primeiro dia da conta. O Manager agia como se nada pudesse ter acontecido tão cedo e deixava de fora a renda de janeiro."
  "Transaction": "Transação"
---
Uma correção nesta versão, para uma situação rara em que o Manager mostrava um saldo ao qual faltava uma transação que tinha introduzido.

## O que pode ter visto

Imagine que a primeira transação de uma conta bancária tem a data de 1 de março. Mais tarde lembra-se de um pagamento de renda de 10 de janeiro e introduz esse pagamento.

Pedia o saldo no fim de março, e o pagamento de janeiro estava lá. Pedia o saldo no fim de janeiro, e o Manager mostrava zero, como se o pagamento não existisse.

| Saldo à data de | Antes da correção | Agora |
|---|---|---|
| 31 de março | Inclui o pagamento de janeiro | Inclui o pagamento de janeiro |
| 31 de janeiro | Zero | Inclui o pagamento de janeiro |

Escolha uma data e compare:

<div data-widget="early-balance"></div>

Um relatório de um período podia estar errado da mesma forma, quando o período começava nesse intervalo inicial.

## Quem podia deparar-se com isto

Apenas quem introduziu algo com data *anterior* à transação mais antiga já existente nessa conta e depois consultou uma data intermédia. Isso acontece sobretudo quando se começa a usar o Manager e se introduz o histórico fora de ordem, ou quando se corrige algo de antes do início da contabilidade.

Não se limitava às contas bancárias. O mesmo podia acontecer com qualquer conta, e com os saldos de trabalhadores, ativos fixos e itens de inventário.

## Os seus dados estiveram sempre seguros

Nada se perdeu nem ficou mal guardado. A transação foi guardada exatamente como a introduziu. O Manager mantém totais acumulados para que os saldos apareçam de imediato, e um desses totais ignorava o novo lançamento nas datas iniciais.

## O que mudou

O Manager passa a contar um lançamento com data anterior em todas as datas a partir do dia que ele indica, de imediato. Não precisa de fazer nada depois de atualizar.
