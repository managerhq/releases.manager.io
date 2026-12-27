---
title: "Los permisos de usuario ahora son a toda prueba"
navTitle: "Permisos de usuario a toda prueba"
description: "Una actualización de seguridad para negocios con más de un usuario. Los límites que usted fija para cada usuario ahora se verifican dos veces, siempre, sin importar cómo llegue una solicitud a Manager."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Eliminar"
  "Users": "Usuarios"
---
Si usted comparte Manager con su personal o con un contador, usted decide qué puede ver y hacer cada persona. Esta versión se asegura de que esos límites se cumplan en todas las situaciones, no solo en las pantallas que la gente usa normalmente.

Nada se ve distinto después de actualizar, y nadie pierde el acceso que se le había dado.

::: action
Si usa la edición para servidor y tiene usuarios con acceso limitado, actualice a esta versión. La edición en la nube ya está al día. La edición de escritorio tiene un solo usuario y no se ve afectada.
:::

## Qué se reforzó

Cuando un usuario no tiene permiso para hacer algo, Manager no se lo ofrece: la pestaña no aparece, o el botón `Delete` no está. Eso funciona para todos los que usan Manager de forma normal.

Pero una persona decidida y con ciertos conocimientos técnicos no tiene por qué usar los botones. Podía enviarle a Manager una solicitud que este nunca le había ofrecido. En varios lugares, Manager confiaba en que el botón no estaba y no volvía a preguntar si el usuario tenía permiso.

Ahora siempre pregunta. Es como revisar la entrada en la puerta, además de en la taquilla.

## Qué se verifica ahora todas las veces

- **Eliminar.** Solo pueden eliminar los usuarios a quienes usted les dio permiso para eliminar. Esto abarca registros individuales, la eliminación de varios a la vez y la eliminación de archivos adjuntos.
- **Crear.** Un usuario que puede editar registros existentes, pero no crear nuevos, no puede crear un registro por la puerta de atrás.
- **Cada quien en lo suyo.** El permiso para un tipo de registro no se puede usar para modificar otro tipo. Un usuario que solo puede editar facturas de venta no puede llegar a los clientes, a la configuración ni a nada más a través de la pantalla de facturas.
- **Ver.** Las pantallas que un usuario no puede ver se rechazan en todas sus formas, incluidas las partes de una página que Manager carga por separado.
- **El negocio correcto.** Un usuario solo puede trabajar en los negocios que usted le asignó.

Las mismas reglas se aplican a los tokens de acceso que usan otros programas.

## ¿Tiene que hacer algo?

Para casi todos: actualizar, y eso es todo.

De todos modos, es un buen momento para abrir `Users` y repasar quién puede hacer qué. La guía sobre [usuarios y permisos](https://guides.manager.io/admin/users-and-permissions/) explica las opciones paso a paso.

::: note Para desarrolladores
Un programa que se conecta a Manager con un token de acceso sigue funcionando mientras se mantenga dentro de los permisos de ese token. Si deja de funcionar después de esta actualización, es que estaba creando o eliminando registros sin que se le hubiera dado ese permiso. Dele al token el permiso que necesita. Consulte [la guía de la API](https://guides.manager.io/admin/api/).
:::
