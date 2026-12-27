---
title: "Unha empresa reparada ábrese de inmediato"
navTitle: "A empresa reparada ábrese de inmediato"
description: "Despois de que Manager actualizase ou reparase o ficheiro dunha empresa, podía seguir mostrando o erro antigo ata que vostede o reiniciase. Agora a empresa simplemente ábrese."
sourceHash: "209551868144"
labels:
  "Upgrade": "Actualizar"
  "Corrupt Database": "Base de datos corrompida"
---
Unha pequena corrección para un momento que xa é abondo estresante.

## O que pasaba antes

Moi de cando en vez, Manager non pode abrir unha empresa tal como está, e ofrécese a arranxala:

- O ficheiro está nun formato antigo, dunha xeración anterior de Manager. Vostede ve un botón `Upgrade`.
- O ficheiro está danado, por exemplo despois dun problema co disco. Vostede ve `Corrupt Database` e, cando é posible, un botón `Repair`.

Vostede facía clic no botón, Manager facía o traballo, e despois mostráballe outra vez a mesma pantalla de erro. Parecía que o arranxo fallara.

Non fallara. A súa empresa actualizárase ou reparárase correctamente. Manager só seguía mostrando o que vira un momento antes, e continuaba así ata que vostede o pechaba e o reiniciaba.

## O que pasa agora

Cando remata a actualización ou a reparación, Manager volve mirar o ficheiro desde cero. A empresa ábrese de inmediato.

**Por que importa:** cando unha reparación parece fallar, a xente téntao de novo, ou bota man dunha copia de respaldo antiga que non precisaba. Agora o que ve coincide co que pasou de verdade.

Non cambia nada para unha empresa que se abre con normalidade, que son case todas, case sempre. Unha reparación debe seguir sendo o último recurso e non o seu plan: a guía das [copias de respaldo](https://guides.manager.io/admin/backup/) mostra como estar cuberto.
