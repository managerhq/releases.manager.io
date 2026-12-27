---
title: "Os asentos con data anterior aparecen agora en todas as datas"
navTitle: "Asentos con data anterior en todas as datas"
description: "Se introducía unha transacción con data anterior a todo o que xa había nunha conta, os saldos das datas intermedias podían non incluíla. Agora son correctos en todas as datas."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 de marzo"
  "10 January": "10 de xaneiro"
  "15 March": "15 de marzo"
  "28 February": "28 de febreiro"
  "31 December": "31 de decembro"
  "31 January": "31 de xaneiro"
  "31 March": "31 de marzo"
  "A forgotten payment, entered late": "Un pago esquecido, introducido tarde"
  "Amount": "Cantidade"
  "Before the fix": "Antes da corrección"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Do 1 de marzo en diante, o aluguer de xaneiro sempre se contou. Só estaban afectadas as datas anteriores."
  "Money put into the account": "Cartos ingresados na conta"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Nesta data aínda non pasara nada, así que cero é o correcto, antes e agora."
  "Now": "Agora"
  "Rent paid (entered late)": "Aluguer pagado (introducido tarde)"
  "Sale received": "Venda cobrada"
  "Show the balance as at": "Mostrar o saldo a día"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Esta data é anterior ao 1 de marzo, que antes era o primeiro día da conta. Manager actuaba coma se nada puidese ter pasado tan cedo e deixaba fóra o aluguer de xaneiro."
  "Transaction": "Transacción"
---
Unha soa corrección nesta versión, para unha situación pouco frecuente na que Manager mostraba un saldo ao que lle faltaba unha transacción que vostede introducira.

## O que puido ver

Supoñamos que a primeira transacción dunha conta bancaria ten data do 1 de marzo. Máis adiante lembra un pago do aluguer do 10 de xaneiro e introdúceo.

Se pedía o saldo a finais de marzo, o pago de xaneiro estaba alí. Se pedía o saldo a finais de xaneiro, Manager mostraba cero, coma se o pago non existise.

| Saldo a día | Antes da corrección | Agora |
|---|---|---|
| 31 de marzo | Inclúe o pago de xaneiro | Inclúe o pago de xaneiro |
| 31 de xaneiro | Cero | Inclúe o pago de xaneiro |

Escolla unha data e compare:

<div data-widget="early-balance"></div>

Un informe dun período podía estar errado do mesmo xeito, cando o período comezaba nese tramo inicial.

## A quen lle puido pasar

Só se introduciu algo con data *anterior* á transacción máis antiga que xa había nesa conta, e despois consultou unha data intermedia. Isto ocorre sobre todo cando se é novo en Manager e se introduce o historial desordenado, ou cando se corrixe algo de antes de que comezase a súa contabilidade.

Non se limitaba ás contas bancarias. O mesmo podía pasar con calquera conta, e cos saldos de empregados, activos fixos e artigos de inventario.

## Os seus datos estiveron sempre a salvo

Non se perdeu nada nin se gardou nada mal. A transacción gardouse exactamente como vostede a introduciu. Manager mantén totais acumulados para que os saldos aparezan ao instante, e un deses totais pasaba por alto o novo asento nas datas temperás.

## O que cambiou

Manager conta agora un asento con data anterior en todas as datas a partir do día da súa data, de inmediato. Non ten que facer nada despois de actualizar.
