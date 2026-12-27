---
title: "Sessões mais seguras, e os programas ocupados abrandam menos o Manager"
description: "Terminar sessão e alterar a palavra-passe passam a ter efeito em todos os dispositivos onde tem sessão iniciada. E quando outro programa envia ao Manager uma enxurrada de pedidos, esses pedidos esperam agora pela sua vez, para que as pessoas que usam o Manager sejam menos atrasadas."
strings:
  "A copy of the laptop's login": "Uma cópia da sessão do portátil"
  "Before": "Antes"
  "Change password on the office computer": "Alterar a palavra-passe no computador do escritório"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Todos os dispositivos têm de iniciar sessão de novo com a nova palavra-passe. Antes, um dispositivo que já tivesse sessão iniciada não era de todo afetado pela reposição."
  "Laptop": "Portátil"
  "Log out on the laptop": "Terminar sessão no portátil"
  "Logged in": "Sessão iniciada"
  "Logged out": "Sessão terminada"
  "Now": "Agora"
  "Office computer": "Computador do escritório"
  "Phone": "Telemóvel"
  "Pick one of the three to see what happens to each device.": "Escolha uma das três opções para ver o que acontece a cada dispositivo."
  "Refused": "Recusada"
  "Reset a forgotten password": "Repor uma palavra-passe esquecida"
  "Start again": "Recomeçar"
  "Still works": "Ainda funciona"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "A sessão do portátil é terminada em ambos os casos, e os seus outros dispositivos ficam como estão. A diferença está nos bastidores: antes, o portátil apenas esquecia a sua sessão, e uma cópia dessa sessão continuaria a ser aceite. Agora é a própria sessão que é cancelada."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "O computador do escritório, onde fez a alteração, mantém a sessão iniciada. O portátil e o telemóvel têm de iniciar sessão de novo com a nova palavra-passe. Antes, simplesmente continuavam."
  "What do you do?": "O que faz?"
  "You are logged in on three devices": "Tem sessão iniciada em três dispositivos"
labels:
  "Logout": "Terminar Sessão"
sourceHash: "3e71089c334a"
---
Três melhorias para as empresas que usam o Manager online: a edição na nuvem e a edição de servidor. Duas tornam o início de sessão mais seguro. Uma faz com que as pessoas sejam menos atrasadas enquanto outros programas estão ocupados com o Manager.

## Alterar a palavra-passe termina a sessão nos seus outros dispositivos

A razão habitual para alterar uma palavra-passe é o receio de que mais alguém a conheça. Até agora, alterá-la não fazia nada a quem já tivesse sessão iniciada. Essa pessoa simplesmente continuava lá dentro.

A partir desta versão:

- **Altere a sua palavra-passe**, e a sessão é terminada em todos os outros dispositivos. O dispositivo onde fez a alteração mantém a sessão iniciada.
- **Reponha uma palavra-passe esquecida**, e a sessão é terminada em todo o lado. Volta a iniciar sessão com a nova palavra-passe.

Experimente:

<div data-widget="sessions"></div>

| O que faz | Outros dispositivos antes | Outros dispositivos agora |
|---|---|---|
| Altera a sua palavra-passe | Mantêm a sessão iniciada | Sessão terminada |
| Repõe uma palavra-passe esquecida | Mantêm a sessão iniciada | Sessão terminada |

::: action
Não há nada para configurar. Conte apenas com ter de iniciar sessão de novo nos seus outros dispositivos depois de alterar a palavra-passe.
:::

## Terminar sessão termina mesmo a sessão

O botão `Logout` passa a cancelar a sua sessão no próprio Manager, e não apenas no navegador que está a usar.

Antes, o navegador esquecia que tinha sessão iniciada, mas o Manager continuaria a aceitar essa mesma sessão se alguém tivesse conseguido copiá-la. Isso exigia esforço e má intenção, mas num computador partilhado ou emprestado é exatamente o que quer excluir. Agora está excluído: depois de terminar sessão, essa sessão acabou em todo o lado.

## Os programas ocupados abrandam menos o Manager

Muitas empresas ligam outro software ao Manager: uma loja online que cria faturas, um script que importa transações bancárias durante a noite. Estes programas conseguem enviar pedidos muito mais depressa do que uma pessoa clica.

Mudaram duas coisas para que as pessoas que trabalham no Manager o sintam menos:

- **Os pedidos dos programas esperam pela sua vez.** Quando um programa envia mais do que o servidor consegue tratar de uma só vez, os pedidos a mais aguardam numa pequena fila. O programa apenas recebe as respostas um pouco mais tarde. As pessoas que usam o Manager num navegador não esperam nessa fila.
- **Os programas são reconhecidos mais depressa.** Verificar uma palavra-passe é lento de propósito, para atrasar quem tente adivinhá-la. Um programa passava por essa verificação em cada pedido. Agora o Manager lembra-se de um programa que já deixou entrar, e a verificação é feita uma só vez. As palavras-passe erradas continuam a ser verificadas por completo, todas as vezes.

**Porque é que isto importa:** uma importação noturna ou uma integração muito ativa nunca devem ser a razão para o seu ecrã parecer lento.

::: note Para programadores
Envie uns poucos pedidos de cada vez, não centenas. Se o Manager responder que está demasiado ocupado (estado ``429``), espere um segundo e envie o pedido de novo. Consulte [o guia da API](https://guides.manager.io/admin/api/).
:::
