---
title: "Un negocio reparado se abre de inmediato"
navTitle: "El negocio reparado se abre de inmediato"
description: "Después de que Manager actualizaba o reparaba el archivo de un negocio, podía seguir mostrando el error anterior hasta que usted lo reiniciaba. Ahora el negocio simplemente se abre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Actualizar"
  "Corrupt Database": "Base de Datos Corrupta"
---
Una pequeña corrección para un momento que ya es bastante estresante de por sí.

## Qué pasaba antes

Muy de vez en cuando, Manager no puede abrir un negocio tal como está y ofrece arreglarlo:

- El archivo está en un formato antiguo, de una generación anterior de Manager. Usted ve un botón `Upgrade`.
- El archivo está dañado, por ejemplo después de un problema con el disco. Usted ve `Corrupt Database` y, cuando es posible, un botón `Repair`.

Usted hacía clic en el botón, Manager hacía el trabajo y luego le mostraba otra vez la misma pantalla de error. Parecía que el arreglo había fallado.

No era así. Su negocio se había actualizado o reparado correctamente. Manager simplemente seguía mostrando lo que había visto un momento antes, y continuaba así hasta que usted lo cerraba y lo volvía a abrir.

## Qué pasa ahora

Cuando termina la actualización o la reparación, Manager vuelve a mirar el archivo desde cero. El negocio se abre de inmediato.

**Por qué importa:** cuando una reparación parece fallar, la gente vuelve a intentarlo, o recurre a una copia de seguridad antigua que no necesitaba. Ahora lo que usted ve coincide con lo que realmente ocurrió.

No cambia nada para un negocio que se abre con normalidad, que son casi todos, casi todo el tiempo. Una reparación debe seguir siendo su último recurso y no su plan: la guía sobre [copias de seguridad](https://guides.manager.io/admin/backup/) muestra cómo estar cubierto.
