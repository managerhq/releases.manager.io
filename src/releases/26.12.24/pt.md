---
title: "As permissões dos utilizadores são agora aplicadas em mais sítios"
description: "Uma atualização de segurança para empresas com mais de um utilizador. Em vários sítios, o Manager confiava em não oferecer a um utilizador aquilo que este não pode fazer. Agora volta a verificar os limites que definiu quando o pedido chega."
labels:
  "Delete": "Eliminar"
  "Users": "Usuários"
sourceHash: "097f54acedef"
---
Se partilha o Manager com funcionários ou com um contabilista, é você quem decide o que cada pessoa pode ver e fazer. Esta versão fecha várias falhas em que esses limites se mantinham nos ecrãs que as pessoas normalmente usam, mas não perante um pedido enviado diretamente ao Manager.

Nada parece diferente depois de atualizar, e ninguém perde o acesso que lhe foi dado.

::: action
Se usa a edição de servidor e tem utilizadores com acesso limitado, atualize para esta versão. A edição na nuvem já está atualizada. A edição para desktop tem um só utilizador e não é afetada.
:::

## O que foi reforçado

Quando um utilizador não está autorizado a fazer algo, o Manager não lho oferece: o separador não aparece, ou o botão `Delete` não está lá. Isso funciona para todos os que usam o Manager normalmente.

Mas uma pessoa determinada e com alguns conhecimentos técnicos não tem de usar os botões. Podia enviar ao Manager um pedido que este nunca lhe ofereceu. Em vários sítios, o Manager confiava na ausência do botão e não voltava a perguntar se o utilizador tinha autorização.

Nesses sítios, agora pergunta. Pense nisto como verificar o bilhete à porta, além de na bilheteira.

## O que é agora verificado

- **Eliminar.** Só os utilizadores a quem deu permissão para eliminar podem eliminar. Isto abrange registos individuais, a eliminação de vários de uma vez e a remoção de anexos.
- **Criar.** Um utilizador que pode editar registos existentes, mas não criar novos, não consegue criar um registo pela porta das traseiras.
- **Cada um no seu lugar.** A permissão para um tipo de registo não pode ser usada para alterar outro tipo. Um utilizador que só pode editar faturas de venda não consegue chegar a clientes, a configurações nem a mais nada através do ecrã da fatura.
- **Ver.** Um ecrã que um utilizador não pode ver passa também a ser recusado quando só é pedida uma parte dele, como as partes de uma página que o Manager carrega em separado.
- **A empresa certa.** Um utilizador só pode trabalhar nas empresas que lhe atribuiu.

As mesmas regras aplicam-se aos tokens de acesso usados por outros programas.

## Precisa de fazer alguma coisa?

Para quase toda a gente: atualizar, e é tudo.

Ainda assim, é um bom momento para abrir `Users` e rever quem pode fazer o quê. O guia sobre [utilizadores e permissões](https://guides.manager.io/admin/users-and-permissions/) percorre as opções.

::: note Para programadores
Um programa que se liga ao Manager com um token de acesso continua a funcionar desde que se mantenha dentro das permissões desse token. Se deixar de funcionar depois desta atualização, é porque estava a criar ou a eliminar registos sem lhe ter sido dada essa permissão. Dê ao token a permissão de que precisa. Consulte [o guia da API](https://guides.manager.io/admin/api/).
:::
