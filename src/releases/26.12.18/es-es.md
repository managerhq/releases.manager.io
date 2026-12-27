---
title: "Los apuntes con fecha anterior aparecen ahora en todas las fechas"
navTitle: "Apuntes con fecha anterior en todas las fechas"
description: "Si introducía una transacción con fecha anterior a todo lo que ya había en una cuenta, los saldos de las fechas intermedias podían no incluirla. Ahora son correctos en todas las fechas."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 de marzo"
  "10 January": "10 de enero"
  "15 March": "15 de marzo"
  "28 February": "28 de febrero"
  "31 December": "31 de diciembre"
  "31 January": "31 de enero"
  "31 March": "31 de marzo"
  "A forgotten payment, entered late": "Un pago olvidado, introducido tarde"
  "Amount": "Importe"
  "Before the fix": "Antes de la corrección"
  "Date": "Fecha"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Del 1 de marzo en adelante, el alquiler de enero siempre se contaba. Solo se veían afectadas las fechas anteriores."
  "Money put into the account": "Dinero ingresado en la cuenta"
  "Nothing had happened yet on this date, so zero is right, before and now.": "En esta fecha todavía no había pasado nada, así que cero es lo correcto, antes y ahora."
  "Now": "Ahora"
  "Rent paid (entered late)": "Alquiler pagado (introducido tarde)"
  "Sale received": "Venta cobrada"
  "Show the balance as at": "Mostrar el saldo a"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Esta fecha es anterior al 1 de marzo, que antes era el primer día de la cuenta. Manager actuaba como si nada pudiera haber ocurrido tan pronto y dejaba fuera el alquiler de enero."
  "Transaction": "Transacción"
---
Una sola corrección en esta versión, para una situación poco frecuente en la que Manager mostraba un saldo al que le faltaba una transacción que usted había introducido.

## Lo que quizá haya visto

Supongamos que la primera transacción de una cuenta bancaria tiene fecha del 1 de marzo. Más adelante usted recuerda un pago de alquiler del 10 de enero y lo introduce.

Si pedía el saldo a finales de marzo, el pago de enero estaba ahí. Si pedía el saldo a finales de enero, Manager mostraba cero, como si el pago no existiera.

| Saldo a | Antes de la corrección | Ahora |
|---|---|---|
| 31 de marzo | Incluye el pago de enero | Incluye el pago de enero |
| 31 de enero | Cero | Incluye el pago de enero |

Elija una fecha y compare:

<div data-widget="early-balance"></div>

Un informe de un periodo podía tener el mismo error, cuando el periodo empezaba en ese tramo inicial.

## A quién le podía pasar

Solo si usted introducía algo con fecha *anterior* a la transacción más antigua que ya había en esa cuenta, y luego consultaba una fecha intermedia. Eso ocurre sobre todo cuando acaba de empezar con Manager e introduce su historial sin seguir el orden, o cuando corrige algo de antes de que empezara su contabilidad.

No se limitaba a las cuentas bancarias. Lo mismo podía ocurrir con cualquier cuenta, y con los saldos de trabajadores, inmovilizado material y artículos de existencias.

## Sus datos siempre han estado a salvo

No se perdió nada ni se guardó nada mal. La transacción quedó guardada exactamente como usted la introdujo. Manager lleva totales acumulados para que los saldos aparezcan al instante, y uno de esos totales pasaba por alto el nuevo apunte en las fechas más tempranas.

## Qué ha cambiado

Manager cuenta ahora un apunte con fecha anterior en todas las fechas a partir del día que lleva por fecha, de inmediato. No tiene que hacer nada después de actualizar.
