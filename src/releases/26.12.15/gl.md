---
title: "Inicios de sesión máis seguros, e os programas moi activos frean menos a Manager"
description: "Pechar a sesión e cambiar o contrasinal chegan agora a todos os dispositivos nos que ten a sesión iniciada. E cando outro programa lle envía a Manager unha enxurrada de peticións, esas peticións agardan agora a súa quenda, así que as persoas que usan Manager sofren menos demoras."
strings:
  "A copy of the laptop's login": "Unha copia da sesión do portátil"
  "Before": "Antes"
  "Change password on the office computer": "Cambiar o contrasinal no ordenador da oficina"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Todos os dispositivos teñen que volver iniciar sesión co novo contrasinal. Antes, o restablecemento non afectaba en nada a un dispositivo que xa tiña a sesión iniciada."
  "Laptop": "Portátil"
  "Log out on the laptop": "Pechar a sesión no portátil"
  "Logged in": "Sesión iniciada"
  "Logged out": "Sesión pechada"
  "Now": "Agora"
  "Office computer": "Ordenador da oficina"
  "Phone": "Teléfono"
  "Pick one of the three to see what happens to each device.": "Escolla unha das tres opcións para ver que pasa con cada dispositivo."
  "Refused": "Rexeitada"
  "Reset a forgotten password": "Restablecer un contrasinal esquecido"
  "Start again": "Comezar de novo"
  "Still works": "Aínda funciona"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "A sesión do portátil péchase nos dous casos, e os seus outros dispositivos quedan como estaban. A diferenza está entre bastidores: antes, o portátil só esquecía a súa sesión, e unha copia desa sesión aínda sería aceptada. Agora cancélase a propia sesión."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "O ordenador da oficina, onde fixo o cambio, segue coa sesión iniciada. O portátil e o teléfono teñen que volver iniciar sesión co novo contrasinal. Antes, simplemente seguían como se nada."
  "What do you do?": "Que fai vostede?"
  "You are logged in on three devices": "Ten a sesión iniciada en tres dispositivos"
labels:
  "Logout": "Saír"
sourceHash: "3e71089c334a"
---
Tres melloras para as empresas que usan Manager en liña: a edición Cloud e a edición Server. Dúas fan máis seguro o seu inicio de sesión. A outra fai que as persoas sufran menos demoras mentres outros programas teñen ocupado a Manager.

## Cambiar o contrasinal pecha a sesión nos seus outros dispositivos

O motivo habitual para cambiar un contrasinal é o temor de que alguén máis o coñeza. Ata agora, cambialo non tiña efecto ningún sobre quen xa tiña a sesión iniciada. Simplemente seguía dentro.

A partir desta versión:

- **Cambie o contrasinal**, e a sesión péchase en todos os demais sitios. O dispositivo no que fixo o cambio segue coa sesión iniciada.
- **Restableza un contrasinal esquecido**, e a sesión péchase en todas partes. Volve iniciar sesión co novo contrasinal.

Próbeo:

<div data-widget="sessions"></div>

| Vostede fai isto | Os outros dispositivos, antes | Os outros dispositivos, agora |
|---|---|---|
| Cambiar o contrasinal | Seguen coa sesión iniciada | Sesión pechada |
| Restablecer un contrasinal esquecido | Seguen coa sesión iniciada | Sesión pechada |

::: action
Non hai nada que configurar. Só teña presente que terá que volver iniciar sesión nos outros dispositivos despois de cambiar o contrasinal.
:::

## Pechar a sesión péchaa de verdade

`Logout` cancela agora o seu inicio de sesión no propio Manager, non só no navegador que está a usar.

Antes, o navegador esquecía que vostede tiña a sesión iniciada, pero Manager aínda tería aceptado esa mesma sesión se alguén conseguise copiala. Iso requiría esforzo e mala intención, pero nun ordenador compartido ou prestado é xusto o que un quere descartar. Agora queda descartado: en canto pecha a sesión, esa sesión remata en todas partes.

## Os programas moi activos frean menos a Manager

Moitas empresas conectan outro software a Manager: unha tenda web que crea facturas, un script que importa as transaccións bancarias durante a noite. Estes programas poden enviar peticións moito máis rápido do que unha persoa fai clic.

Cambiaron dúas cousas para que a xente que traballa en Manager o note menos:

- **As peticións dos programas agardan a súa quenda.** Cando un programa envía máis das que o servidor pode atender á vez, as peticións que sobran agardan nunha cola curta. O programa simplemente recibe as respostas un pouco máis tarde. As persoas que usan Manager nun navegador non agardan nesa cola.
- **Os programas recoñécense máis rápido.** Comprobar un contrasinal é lento adrede, para frear a quen tente adiviñalo. Antes, un programa pasaba por esa comprobación en cada petición. Agora Manager lembra un programa ao que xa deixou entrar, así que a comprobación faise unha soa vez. Os contrasinais incorrectos séguense comprobando por completo, todas as veces.

**Por que importa:** unha importación nocturna ou unha integración moi activa nunca debería ser o motivo de que a súa pantalla vaia lenta.

::: note Para desenvolvedores
Envíe unhas poucas peticións de cada vez, non centos. Se Manager responde que está demasiado ocupado (estado ``429``), agarde un segundo e envíe a petición de novo. Consulte [a guía da API](https://guides.manager.io/admin/api/).
:::
