---
title: "Una empresa reparada se abre al momento"
navTitle: "La empresa reparada se abre al momento"
description: "Después de que Manager actualizara o reparara el archivo de una empresa, podía seguir mostrando el error anterior hasta que usted lo reiniciaba. Ahora la empresa simplemente se abre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Actualizar"
  "Corrupt Database": "Base de datos corrupta"
---
Una pequeña corrección para un momento que ya es bastante estresante de por sí.

## Qué pasaba antes

Muy de vez en cuando, Manager no puede abrir una empresa tal como está y ofrece arreglarla:

- El archivo está en un formato antiguo, de una generación anterior de Manager. Usted ve un botón `Upgrade`.
- El archivo está dañado, por ejemplo tras un problema con el disco. Usted ve `Corrupt Database` y, cuando es posible, un botón `Repair`.

Usted hacía clic en el botón, Manager hacía el trabajo y después le mostraba otra vez la misma pantalla de error. Parecía que el arreglo había fallado.

No era así. Su empresa se había actualizado o reparado correctamente. Manager simplemente seguía mostrando lo que había visto un momento antes, y continuaba así hasta que usted lo cerraba y lo volvía a abrir.

## Qué pasa ahora

Cuando termina la actualización o la reparación, Manager vuelve a mirar el archivo desde cero. La empresa se abre al momento.

**Por qué importa:** cuando una reparación parece fallar, la gente vuelve a intentarlo, o echa mano de una copia de seguridad antigua que no necesitaba. Ahora lo que usted ve coincide con lo que ha ocurrido de verdad.

No cambia nada para una empresa que se abre con normalidad, que son casi todas, casi siempre. Una reparación debe seguir siendo su último recurso y no su plan: la guía sobre [copias de seguridad](https://guides.manager.io/admin/backup/) explica cómo estar cubierto.
