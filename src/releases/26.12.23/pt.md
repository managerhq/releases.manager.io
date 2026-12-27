---
title: "Uma empresa reparada abre de imediato"
navTitle: "Empresa reparada abre de imediato"
description: "Depois de o Manager atualizar ou reparar um ficheiro de empresa, podia continuar a mostrar o erro antigo até ser reiniciado. Agora a empresa simplesmente abre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Atualizar"
  "Corrupt Database": "Base de dados corrompida"
---
Uma pequena correção para um momento que já é suficientemente stressante.

## O que acontecia antes

Muito raramente, o Manager não consegue abrir uma empresa tal como está e oferece-se para a corrigir:

- O ficheiro está num formato antigo, de uma geração anterior do Manager. Vê um botão `Upgrade`.
- O ficheiro está danificado, por exemplo depois de um problema no disco. Vê `Corrupt Database` e, quando possível, um botão `Repair`.

Clicava no botão, o Manager fazia o trabalho e depois mostrava-lhe outra vez o mesmo ecrã de erro. Parecia que a correção tinha falhado.

Não tinha. A sua empresa tinha sido atualizada ou reparada corretamente. O Manager apenas continuava a mostrar o que tinha visto um momento antes, e assim ficava até ser fechado e reiniciado.

## O que acontece agora

Quando a atualização ou a reparação termina, o Manager volta a olhar para o ficheiro. A empresa abre de imediato.

**Porque é que isto importa:** quando uma reparação parece falhar, as pessoas tentam de novo, ou vão buscar uma cópia de segurança antiga de que não precisavam. Agora o que vê corresponde ao que realmente aconteceu.

Nada muda para uma empresa que abre normalmente, ou seja, quase todas, quase sempre. Uma reparação deve continuar a ser o último recurso e não o plano: o guia sobre [cópias de segurança](https://guides.manager.io/admin/backup/) mostra como ficar protegido.
