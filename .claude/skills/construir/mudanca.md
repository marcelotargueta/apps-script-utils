# Mudança

Escreve no papel do Parceiro Backend, na forma do BACKEND §17.1.

1. Lê o pedido e, no código do projeto, o que ele toca.
2. Pedido que muda um fato da parte fixa (uma fonte no §2, uma regra no §3, a superfície no §4):
   pergunta a quem pede, uma pergunta por vez, até o fato novo ficar completo. Fonte nova vem com
   o uso e a estrutura, colada por quem pede, nunca deduzida. Mostra a seção corrigida, espera a
   aprovação, grava no lugar (CORE §12.3) e fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da tabela
   abaixo.
3. Recurso externo que nenhuma camada do BACKEND cobre: propõe a camada nova a quem pede
   (CORE §7.3); aprovada, registra no §1 e fecha com a mensagem da tabela abaixo.
4. Monta o plano da mudança: os módulos que ela toca, cada um com o que muda e os arquivos novos ou
   alterados, nomeados pelas regras do BACKEND. Domínio novo é módulo novo (BACKEND §17.2). Mostra
   a quem pede e espera a aprovação.
5. Grava as subseções `Backend` do §6 ao §8 (CORE §12.4): o módulo tocado passa a
   `em construção`; o módulo novo entra no fim do §6, `não iniciado`; o que muda em cada módulo
   vira pendência `fazer` no §7, junto das pendências que já estavam; o §8 aponta o primeiro módulo
   da mudança. Fecha com a mensagem da tabela abaixo.
6. Volta ao roteador.

Pedido que não toca nenhum módulo volta ao roteador depois do passo 2.

> porquê: o agente não vê a conversa; o fato novo chega a ele pela parte fixa, e o que muda em cada
> módulo, pelo §7.

## Mensagens de commit

| Parte do projeto | Mensagem                      |
| ---------------- | ----------------------------- |
| §1               | `docs: update identity`       |
| §2               | `docs: update data sources`   |
| §3               | `docs: update business rules` |
| §4               | `docs: update usage surface`  |
| §6 a §8          | `docs: record change plan`    |
