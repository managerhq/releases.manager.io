---
title: "Os permisos dos usuarios aplícanse agora en máis sitios"
description: "Unha actualización de seguridade para as empresas con máis dun usuario. En varios sitios, Manager fiábase de non ofrecerlle a un usuario o que non ten permitido facer. Agora volve comprobar os límites que vostede fixou cando chega a petición."
labels:
  "Delete": "Borrar"
  "Users": "Usuarios"
sourceHash: "097f54acedef"
---
Se comparte Manager co seu persoal ou cun contable, vostede decide o que pode ver e facer cada persoa. Esta versión pecha varios ocos nos que eses límites se cumprían nas pantallas que a xente usa normalmente, pero non fronte a unha petición enviada directamente a Manager.

Nada se ve distinto despois de actualizar, e ninguén perde o acceso que se lle deu.

::: action
Se usa a edición Server e ten usuarios con acceso limitado, actualice a esta versión. A edición Cloud xa está ao día. A edición de escritorio ten un só usuario e non está afectada.
:::

## O que se reforzou

Cando un usuario non ten permiso para facer algo, Manager non llo ofrece: falta a lapela, ou o botón `Delete` non está. Iso funciona para todos os que usan Manager con normalidade.

Pero unha persoa decidida e con certa habilidade técnica non ten por que usar os botóns. Podía enviarlle a Manager unha petición que nunca se lle ofreceu. En varios sitios, Manager fiábase de que faltaba o botón e non volvía preguntar se o usuario tiña permiso.

Neses sitios, agora pregunta. É como revisar a entrada na porta ademais de no despacho de billetes.

## O que agora se comproba

- **Borrar.** Só poden borrar os usuarios aos que vostede lles permitiu borrar. Isto abrangue os rexistros soltos, borrar varios á vez e quitar anexos.
- **Crear.** Un usuario que pode editar rexistros existentes, pero non crear novos, non pode crear un rexistro pola porta de atrás.
- **Cada un no seu.** O permiso para un tipo de rexistro non se pode usar para cambiar outro tipo. Un usuario que só pode editar facturas de venta non pode chegar aos clientes, ás configuracións nin a ningunha outra cousa a través da pantalla das facturas.
- **Ver.** Unha pantalla que un usuario non pode ver rexéitase agora tamén cando só se pide unha parte dela, como as partes dunha páxina que Manager carga por separado.
- **A empresa correcta.** Un usuario só pode traballar nas empresas que vostede lle asignou.

As mesmas regras valen para os tokens de acceso que usan outros programas.

## Ten que facer algo?

Para case todo o mundo: actualizar, e nada máis.

Aínda así, é un bo momento para abrir `Users` e repasar quen pode facer que. A guía de [usuarios e permisos](https://guides.manager.io/admin/users-and-permissions/) percorre as opcións paso a paso.

::: note Para desenvolvedores
Un programa que se conecta a Manager cun token de acceso segue funcionando mentres se manteña dentro dos permisos dese token. Se deixa de funcionar despois desta actualización, é que estaba a crear ou borrar rexistros sen que se lle dese ese permiso. Déalle ao token o permiso que precisa. Consulte [a guía da API](https://guides.manager.io/admin/api/).
:::
