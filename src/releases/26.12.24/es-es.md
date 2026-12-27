---
title: "Los permisos de usuario son ahora a prueba de todo"
navTitle: "Permisos de usuario a prueba de todo"
description: "Una actualización de seguridad para empresas con más de un usuario. Los límites que usted fija para cada usuario se comprueban ahora dos veces, siempre, llegue como llegue una petición a Manager."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Eliminar"
  "Users": "Usuarios"
---
Si comparte Manager con su personal o con un asesor contable, usted decide qué puede ver y hacer cada persona. Esta versión se asegura de que esos límites se cumplan en todas las situaciones, no solo en las pantallas que la gente usa normalmente.

Nada se ve distinto después de actualizar, y nadie pierde el acceso que se le había dado.

::: action
Si usa la edición para servidor y tiene usuarios con acceso limitado, actualice a esta versión. La edición en la nube ya está al día. La edición de escritorio tiene un solo usuario y no se ve afectada.
:::

## Qué se ha reforzado

Cuando un usuario no tiene permiso para hacer algo, Manager no se lo ofrece: la pestaña no aparece, o el botón `Delete` no está. Eso funciona para todos los que usan Manager de forma normal.

Pero una persona decidida y con ciertos conocimientos técnicos no tiene por qué usar los botones. Podía enviar a Manager una petición que este nunca le había ofrecido. En varios sitios, Manager se fiaba de que el botón no estaba y no volvía a preguntar si el usuario tenía permiso.

Ahora pregunta siempre. Es como revisar la entrada en la puerta, además de en la taquilla.

## Qué se comprueba ahora todas las veces

- **Eliminar.** Solo pueden eliminar los usuarios a los que usted ha dado permiso para eliminar. Esto incluye registros sueltos, la eliminación de varios a la vez y la eliminación de archivos adjuntos.
- **Crear.** Un usuario que puede editar registros existentes, pero no crear nuevos, no puede crear un registro por la puerta de atrás.
- **Cada uno a lo suyo.** El permiso para un tipo de registro no se puede usar para modificar otro tipo. Un usuario que solo puede editar facturas de venta no puede llegar a los clientes, a la configuración ni a nada más a través de la pantalla de facturas.
- **Ver.** Las pantallas que un usuario no puede ver se rechazan en todas sus formas, incluidas las partes de una página que Manager carga por separado.
- **La empresa correcta.** Un usuario solo puede trabajar en las empresas que usted le ha asignado.

Las mismas reglas se aplican a los tokens de acceso que usan otros programas.

## ¿Tiene que hacer algo?

Para casi todo el mundo: actualizar, y nada más.

Aun así, es un buen momento para abrir `Users` y repasar quién puede hacer qué. La guía sobre [usuarios y permisos](https://guides.manager.io/admin/users-and-permissions/) explica las opciones paso a paso.

::: note Para desarrolladores
Un programa que se conecta a Manager con un token de acceso sigue funcionando mientras se mantenga dentro de los permisos de ese token. Si deja de funcionar después de esta actualización, es que estaba creando o eliminando registros sin que se le hubiera dado ese permiso. Dé al token el permiso que necesita. Consulte [la guía de la API](https://guides.manager.io/admin/api/).
:::
